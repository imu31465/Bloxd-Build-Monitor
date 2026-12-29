export const id = 110;
export const ids = [110, 134];
export const modules = {
    8502: (kk, ek, Ck) => {
        Ck.r(ek), Ck.d(ek, {
          default: () => Gw
        });
        var Xk = Ck(62),
          Sk = Ck(1363),
          Tk = Ck.n(Sk),
          wk = Ck(2085),
          ik = Ck(2092),
          Gk = Ck(21),
          Vk = Ck(83),
          Yk = Ck(8504),
          dk = Ck(8513),
          uk = Ck(8521),
          Kk = Ck(6025),
          Qk = Ck(1402);
        const Jk = "/textures/docs/icons";

        function Pk(kk) {
          let {
            name: ek,
            isTinted: Ck,
            className: Xk,
            style: Sk
          } = kk;
          const wk = `${Jk}/${ek}.png`;
          return Ck ? (0, Qk.jsxs)("span", {
            className: Tk()("DocsPixelIcon", "Tinted", Xk),
            "aria-hidden": "true",
            style: Sk,
            children: [(0, Qk.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${wk}")`,
                WebkitMaskImage: `url("${wk}")`
              }
            }), (0, Qk.jsx)("img", {
              src: wk,
              alt: ""
            })]
          }) : (0, Qk.jsx)("img", {
            className: Tk()("DocsPixelIcon", Xk),
            src: wk,
            alt: "",
            "aria-hidden": "true",
            style: Sk
          })
        }
        const xk = 1500;

        function ck() {
          const [kk, ek] = (0, Xk.useState)(null);
          (0, Xk.useEffect)((() => {
            if (null === kk) return;
            const Ck = setTimeout((() => {
              ek(null)
            }), xk);
            return () => {
              clearTimeout(Ck)
            }
          }), [kk]);
          return [kk, kk => {
            (0, Kk.k)(kk).then((() => {
              ek({
                text: kk,
                failed: !1
              })
            }), (Ck => {
              console.error("Could not copy to the clipboard", Ck), ek({
                text: kk,
                failed: !0
              })
            }))
          }]
        }

        function Ak(kk) {
          let {
            text: ek,
            label: Ck,
            className: Xk
          } = kk;
          const [Sk, wk] = ck(), ik = !1 === (null === Sk || void 0 === Sk ? void 0 : Sk.failed);
          return (0, Qk.jsxs)("button", {
            type: "button",
            className: Tk()("DocsCopyButton", Xk, {
              Copied: ik
            }),
            title: "Copy to clipboard",
            "aria-label": Ck ? void 0 : `Copy ${ek}`,
            onClick: kk => {
              kk.stopPropagation(), wk(ek)
            },
            children: [(0, Qk.jsx)(Pk, {
              name: ik ? "check" : "copy"
            }), Ck && (0, Qk.jsx)("span", {
              children: ik ? "Copied" : null !== Sk && void 0 !== Sk && Sk.failed ? "Copy failed" : Ck
            })]
          })
        }
        const yk = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          Uk = new RegExp(`(?:${yk}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Rk(kk, ek) {
          let Ck = "",
            Xk = 0;
          for (; Xk < kk.length;) {
            var Sk;
            const Tk = null !== (Sk = kk[Xk - 1]) && void 0 !== Sk ? Sk : " ",
              wk = !/[\w`#.]/.test(Tk) ? lk(kk, Xk, ek) : 0;
            wk > 0 ? (Ck += `\`${kk.slice(Xk,Xk+wk)}\``, Xk += wk) : (Ck += kk[Xk], Xk++)
          }
          return Ck
        }

        function lk(kk, ek, Ck) {
          var Xk;
          const Sk = kk.slice(ek),
            Tk = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(Sk);
          if (Tk) return Tk[0].length;
          const wk = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(Sk);
          if (wk) return wk[0].length;
          Uk.lastIndex = 0;
          const ik = Uk.exec(Sk);
          if (ik) return ik[0].length + nk(Sk, ik[0].length);
          const Gk = /^!?([A-Za-z_]\w*)/.exec(Sk);
          if (!Gk) return 0;
          const Vk = Gk[1],
            Yk = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Vk);
          let dk = Gk[0].length;
          if ((Yk || /^[a-z]/.test(Vk)) && "*" === Sk[dk] && !/\w/.test(null !== (Xk = Sk[dk + 1]) && void 0 !== Xk ? Xk : "")) return dk + 1;
          const uk = /^<[\w<>, ]*>/.exec(Sk.slice(dk)),
            Kk = dk + (uk && Ck.has(Vk) ? uk[0].length : 0),
            Qk = nk(Sk, Kk);
          if (Qk > 0 && (Yk || Ck.has(Vk))) dk = Kk + Qk;
          else if (!Yk && ! function(kk, ek) {
              return ek.has(kk) && !pk.has(kk) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(kk)
            }(Vk, Ck)) return 0;
          const Jk = /^(?:\.[A-Za-z_]\w*)+/.exec(Sk.slice(dk));
          return dk + (Jk ? Jk[0].length : 0)
        }
        const pk = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function nk(kk, ek) {
          if ("(" !== kk[ek]) return 0;
          let Ck = 0;
          for (let Xk = ek; Xk < kk.length; Xk++)
            if ("(" === kk[Xk]) Ck++;
            else if (")" === kk[Xk] && (Ck--, 0 === Ck)) return Xk - ek + 1;
          return 0
        }

        function fk(kk, ek) {
          const Ck = [];
          let Xk = [],
            Sk = [],
            Tk = !1;
          const wk = () => {
              Xk.length > 0 && (Ck.push(Rk(Xk.join(" "), ek)), Xk = [])
            },
            ik = () => {
              Sk.length > 0 && (Ck.push(Sk.map((kk => `- ${Rk(kk,ek)}`)).join("\n")), Sk = []), Tk = !1
            };
          for (const Gk of kk) {
            const kk = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(Gk);
            "" === Gk.trim() ? (wk(), ik()) : Gk.startsWith("- ") ? (wk(), Sk.push(Gk.slice(2))) : kk ? (wk(), Sk.push(`**${kk[1]}**: ${kk[2]}`)) : /^\s/.test(Gk) && Sk.length > 0 ? Sk[Sk.length - 1] += ` ${Gk.trim()}` : Tk ? Sk.push(Gk) : /^\w+:$/.test(Gk) && 0 === Xk.length ? (ik(), Xk.push(Gk), wk(), Tk = !0) : (ik(), Xk.push(Gk))
          }
          return wk(), ik(), Ck.join("\n\n")
        }
        Yk.b.registerLanguage("javascript", dk.c), Yk.b.registerLanguage("typescript", uk.e), Yk.b.registerLanguage("wgsl", (function(kk) {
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
              match: new RegExp(`\\b(?:${yk}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const Zk = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          ak = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          qk = 24;

        function bk(kk) {
          let {
            code: ek,
            lang: Ck,
            compact: Sk = !1
          } = kk;
          const wk = (0, Xk.useMemo)((() => function(kk, ek) {
              const Ck = Zk[ek];
              return Ck ? Yk.b.highlight(kk, {
                language: Ck
              }).value : kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(ek, Ck)), [ek, Ck]),
            ik = ek.split("\n").length,
            Gk = !Sk && ik > qk + 6,
            [Vk, dk] = (0, Xk.useState)(!1),
            uk = Zk[Ck];
          return (0, Qk.jsxs)("div", {
            className: Tk()("DocsCodeBlock", {
              Compact: Sk,
              Collapsed: Gk && !Vk
            }),
            children: [!Sk && (0, Qk.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Qk.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: uk ? ak[uk] : "Text"
              }), (0, Qk.jsx)(Ak, {
                text: ek,
                label: "Copy"
              })]
            }), (0, Qk.jsx)("pre", {
              children: (0, Qk.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: wk
                }
              })
            }), Gk && (0, Qk.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Vk,
              onClick: () => {
                dk(!Vk)
              },
              children: [(0, Qk.jsx)(Pk, {
                name: Vk ? "chevron-up" : "chevron-down"
              }), Vk ? "Show less" : `Show all ${ik} lines`]
            })]
          })
        }
        var rk = Ck(8567);
        var Mk = Ck(8528);
        const jk = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Lk(kk) {
          const ek = new Map;
          let Ck, Xk = [],
            Sk = !1;
          const Tk = () => {
            Ck && ek.set(Ck.name, Ck.lines.join("\n").trimEnd())
          };
          for (const wk of kk.split("\n")) {
            const kk = wk.match(jk);
            Sk || wk.startsWith("/*") ? (Sk || (Tk(), Ck = void 0), Xk.push(wk), Sk = !wk.includes("*/")) : kk ? (Tk(), Ck = {
              name: kk[1],
              lines: [...Xk, wk]
            }, Xk = []) : Ck && (wk.startsWith(" ") || wk.startsWith("\t") || /^[}\])|]/.test(wk)) ? Ck.lines.push(wk) : Ck && "" !== wk.trim() && (Tk(), Ck = void 0)
          }
          return Tk(), ek
        }
        var zk = Ck(8544),
          hk = Ck(8553),
          Dk = Ck(8562);
        const Ek = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          sk = "bloxdTextureId",
          Ik = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let tk = null;

        function Wk() {
          return tk ??= function(kk) {
            var ek, Ck;
            const Xk = kk.replace(/\r\n/g, "\n").split("\n"),
              Sk = Xk.findIndex((kk => kk.startsWith("|")));
            if (-1 === Sk) throw new Error("BLOCK_TEXTURES.md has no table");
            const Tk = Xk.slice(0, Sk),
              wk = null === (ek = /^# (.+)$/.exec(null !== (Ck = Tk[0]) && void 0 !== Ck ? Ck : "")) || void 0 === ek ? void 0 : ek[1];
            if (!wk) throw new Error("BLOCK_TEXTURES.md has no title");
            const ik = Xk.slice(Sk + 2).filter((kk => kk.startsWith("|"))).map((kk => {
              var ek;
              const Ck = Ik.exec(kk);
              if (!Ck) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${kk}`);
              return {
                name: Ck[1],
                file: Ck[2],
                frames: null !== (ek = Ck[3]) && void 0 !== ek ? ek : Ck[4] ? `to ${Ck[4]}` : null,
                blocks: Ck[5]
              }
            }));
            return {
              title: wk,
              intro: Tk.slice(1).join("\n").trim(),
              textures: ik
            }
          }(Ek), tk
        }

        function Hk() {
          return Wk().textures
        }

        function vk(kk) {
          return `texture-${kk.slice(sk.length)}`
        }
        const mk = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function Ok(kk) {
          return /^fn\b/.test(kk) ? "fn" : /^struct\b/.test(kk) ? "struct" : "const"
        }
        const gk = /^fn (bloxd\w+)\(/;

        function Nk(kk) {
          return kk.replace(/^\/\/ ?/, "")
        }

        function Bk(kk) {
          const ek = kk.replace(/\r\n/g, "\n").split("\n"),
            Ck = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let Xk = [],
            Sk = null,
            Tk = null,
            wk = -2,
            ik = 0;
          const Gk = (kk, ek, ik, Gk, Vk) => {
            const Yk = Ck.declarations.at(-1);
            var dk;
            "fn" !== kk || null !== Sk || 0 !== Xk.length || "fn" !== (null === Yk || void 0 === Yk ? void 0 : Yk.kind) || !Yk.names.includes(ek) && wk !== Gk - 1 || Yk.condition !== Tk ? (Ck.declarations.push({
              kind: kk,
              names: [ek],
              doc: null !== (dk = Sk) && void 0 !== dk ? dk : [],
              notes: Xk,
              code: ik,
              condition: Tk
            }), Xk = []) : (Yk.code.push(...wk === Gk - 1 ? [] : [""], ...ik), Yk.names.includes(ek) || Yk.names.push(ek));
            Sk = null, wk = Vk
          };
          for (; ik < ek.length;) {
            const kk = ek[ik];
            if (kk.startsWith("//")) {
              var Vk;
              const kk = ik,
                Tk = [];
              for (; ik < ek.length && ek[ik].startsWith("//");) Tk.push(Nk(ek[ik])), ik++;
              if (Tk.every((kk => gk.test(kk)))) {
                Tk.forEach(((ek, Ck) => {
                  Gk("hook", gk.exec(ek)[1], [ek], kk + Ck, kk + Ck)
                }));
                continue
              }
              const wk = null !== (Vk = ek[ik]) && void 0 !== Vk ? Vk : "";
              "" === wk.trim() || wk.startsWith("#") ? 0 === Ck.declarations.length && 0 === Xk.length && "" === wk.trim() ? Ck.intro.push(Tk) : Xk.push(Tk) : Sk = Tk;
              continue
            }
            if ("" === kk.trim()) {
              ik++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(kk)) {
              Tk = kk.trim(), ik++;
              continue
            }
            if ("#endif" === kk.trim()) {
              Tk = null, ik++;
              continue
            }
            const wk = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(kk);
            if (wk) {
              var Yk;
              Sk = wk[2] ? [wk[2]] : null !== (Yk = Sk) && void 0 !== Yk ? Yk : [], Gk("define", wk[1], [`#define ${wk[1]}`], ik, ik), ik++;
              continue
            }
            const dk = mk.exec(kk);
            if (!dk) throw new Error(`Unexpected line ${ik+1} of a kit .wgsl file: ${kk}`);
            const uk = ik,
              Kk = [kk],
              Qk = !kk.endsWith("{");
            if (!Qk)
              do {
                if (ik++, ik >= ek.length) throw new Error(`${dk[1]}, from line ${uk+1}, never closes`);
                Kk.push(ek[ik])
              } while ("}" !== ek[ik]);
            const Jk = Qk ? [kk.replace(/\s*\{ \.\.\. \}$/, "")] : Kk;
            Gk(Ok(kk), dk[1], Jk, uk, ik), ik++
          }
          return Ck.endNotes = Xk, Ck
        }

        function Fk(kk) {
          const ek = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kk.doc.map((kk => `// ${kk}`)) : [], ...kk.code];
          return (kk.condition ? [kk.condition, ...ek, "#endif"] : ek).join("\n")
        }

        function ke(kk) {
          var ek, Ck, Xk;
          const [Sk, ...Tk] = kk.split(/^(?=## )/m);
          return {
            title: null !== (ek = null === (Ck = /^# (.+)$/m.exec(Sk)) || void 0 === Ck || null === (Xk = Ck[1]) || void 0 === Xk ? void 0 : Xk.trim()) && void 0 !== ek ? ek : "",
            intro: Sk.replace(/^# .+\n/m, "").trim(),
            groups: Tk.map((kk => {
              var ek;
              const Ck = kk.indexOf("\n"),
                Xk = kk.slice(3, -1 === Ck ? void 0 : Ck).trim();
              let Sk = -1 === Ck ? "" : kk.slice(Ck + 1);
              const Tk = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(Sk);
              return Tk && (Sk = Sk.slice(Tk[0].length)), {
                heading: Xk,
                from: Tk ? null !== (ek = Tk[1]) && void 0 !== ek ? ek : "end" : null,
                prose: Sk.trim()
              }
            }))
          }
        }

        function ee(kk) {
          var ek;
          const {
            guide: Ck,
            declarations: Xk,
            functionNames: Sk
          } = kk, Tk = kk => kk.map((kk => fk(kk, Sk))), wk = new Map;
          let ik = -1;
          for (const uk of Ck.groups) {
            if (null === uk.from || "end" === uk.from) continue;
            const kk = Xk.findIndex((kk => kk.names.includes(uk.from)));
            if (-1 === kk) throw new Error(`"${Ck.title}" starts its group "${uk.heading}" at ${uk.from}, which it doesn't show`);
            if (kk <= ik) throw new Error(`"${Ck.title}"'s group "${uk.heading}" starts before the group above it`);
            wk.set(uk.heading, kk), ik = kk
          }
          if (Xk.length > 0 && (0 === wk.size || 0 !== Math.min(...wk.values()))) throw new Error(`"${Ck.title}" has no group for ${Xk[0].names[0]}`);
          const Gk = [...wk.values()].sort(((kk, ek) => kk - ek)),
            Vk = [];
          for (const uk of Ck.groups) {
            const ek = [`## ${uk.heading}`];
            var Yk;
            if ("end" === uk.from) ek.push(...Tk(null !== (Yk = kk.endNotes) && void 0 !== Yk ? Yk : []));
            const Ck = wk.get(uk.heading),
              Sk = [];
            if (void 0 !== Ck) {
              const wk = Gk.find((kk => kk > Ck));
              Xk.slice(Ck, wk).forEach(((Ck, Xk) => {
                var wk, ik;
                0 === Xk && ek.push(...Tk(Ck.notes), ...Tk(null !== (wk = null === (ik = kk.groupNotes) || void 0 === ik ? void 0 : ik.call(kk, Ck)) && void 0 !== wk ? wk : []));
                Sk.push(Ce(Ck, 0 === Xk ? [] : Ck.notes, kk))
              }))
            }
            ek.push(uk.prose, ...Sk), Vk.push(ek.filter(Boolean).join("\n\n"))
          }
          const dk = [Ck.intro, ...Tk(null !== (ek = kk.intro) && void 0 !== ek ? ek : [])];
          return [`# ${Ck.title}`, dk.filter(Boolean).join("\n\n"), ...Vk].join("\n\n") + "\n"
        }

        function Ce(kk, ek, Ck) {
          var Xk, Sk;
          const Tk = null !== (Xk = null === (Sk = Ck.source) || void 0 === Sk ? void 0 : Sk.call(Ck, kk)) && void 0 !== Xk ? Xk : Fk(kk),
            wk = [kk.doc, ...ek].filter((kk => kk.length > 0)).map((kk => fk(kk, Ck.functionNames)));
          return [`### ${kk.names.join(", ")}`, `\`\`\`wgsl\n${Tk}\n\`\`\``, ...wk].join("\n\n")
        }
        const Xe = new WeakMap;

        function Se(kk) {
          let ek = Xe.get(kk);
          if (!ek) {
            ek = {
              intro: [],
              cards: []
            };
            for (const Ck of kk.blocks) "heading" === Ck.kind && 3 === Ck.level ? ek.cards.push({
              heading: Ck,
              blocks: []
            }) : ek.cards.length > 0 ? ek.cards[ek.cards.length - 1].blocks.push(Ck) : ek.intro.push(Ck);
            Xe.set(kk, ek)
          }
          return ek
        }

        function oe(kk, ek, Ck) {
          return kk.toLowerCase().includes(Ck) || ek.some((kk => (0, rk.j)(kk).toLowerCase().includes(Ck)))
        }

        function Te(kk, ek) {
          const {
            cards: Ck
          } = Se(kk);
          return !ek || kk.heading.text.toLowerCase().includes(ek) ? Ck : Ck.filter((kk => oe(kk.heading.text, kk.blocks, ek)))
        }
        const we = "shaders",
          ie = "shaders";
        let Ge = null;

        function Ve() {
          return Ge ??= {
            api: Bk(zk),
            wgsl: Bk(hk),
            defaultPack: Bk(Dk)
          }, Ge
        }

        function Ye() {
          const {
            api: kk,
            wgsl: ek
          } = Ve();
          return new Set([...kk.declarations, ...ek.declarations].filter((kk => "fn" === kk.kind || "hook" === kk.kind)).flatMap((kk => kk.names)))
        }
        const de = {
            define: 0,
            const: 1,
            struct: 2
          },
          ue = [{
            id: we,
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
                api: ek,
                defaultPack: Ck
              } = Ve(), [Xk, ...Sk] = ek.declarations.filter((kk => "hook" === kk.kind)), Tk = new Map(Ck.declarations.map((kk => [kk.names[0], kk])));
              return ee({
                guide: ke(kk),
                intro: Xk.notes,
                declarations: [{
                  ...Xk,
                  notes: []
                }, ...Sk],
                functionNames: Ye(),
                source: kk => {
                  const ek = Tk.get(kk.names[0]);
                  return ek ? Fk(ek, !0) : Fk(kk)
                },
                groupNotes: kk => {
                  const ek = Tk.get(kk.names[0]);
                  return ek && ek.notes.length > 0 ? [ek.notes[ek.notes.length - 1]] : []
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
                api: ek
              } = Ve();
              return ee({
                guide: ke(kk),
                declarations: ek.declarations.filter((kk => "fn" === kk.kind)),
                intro: ek.intro,
                functionNames: Ye()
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
                api: ek
              } = Ve(), Ck = ek.declarations.filter((kk => void 0 !== de[kk.kind])).sort(((kk, ek) => de[kk.kind] - de[ek.kind]));
              return ee({
                guide: ke(kk),
                declarations: Ck,
                functionNames: Ye()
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
                wgsl: ek
              } = Ve();
              return ee({
                guide: ke(kk),
                declarations: ek.declarations,
                intro: ek.intro,
                endNotes: ek.endNotes,
                functionNames: Ye()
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
                intro: ek,
                textures: Ck
              } = Wk(), Xk = new Map;
              for (const Tk of Ck) {
                var Sk;
                const kk = Tk.name.charAt(sk.length).toUpperCase();
                Xk.set(kk, [...null !== (Sk = Xk.get(kk)) && void 0 !== Sk ? Sk : [], Tk])
              }
              return [`# ${kk}`, ek, ...[...Xk].map((kk => {
                let [ek, Ck] = kk;
                return [`## ${ek}`, "| Name | File | Blocks |\n|---|---|---|\n" + Ck.map((kk => {
                  const ek = kk.frames ? ` (${kk.frames})` : "";
                  return `| \`${kk.name}\` | \`${kk.file}\`${ek} | ${kk.blocks} |`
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
          Ke = Object.fromEntries(ue.flatMap((kk => kk.file ? [
            [kk.file, kk.id]
          ] : []))),
          Qe = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function Je(kk) {
          return "methods" === kk || "callbacks" === kk || "settings" === kk
        }
        const Pe = {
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
              setterSnippet: (kk, ek) => `api.setClientOption(playerId, "${kk}", ${ek})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (kk, ek) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${kk}", ${ek})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (kk, ek) => `api.setMobSetting(mobId, "${kk}", ${ek})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (kk, ek) => `api.setVehicleSetting(vehicleId, "${kk}", ${ek})`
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
          xe = {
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

        function ce(kk) {
          return kk.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Ae(kk) {
          let ek = !1;
          return kk.split("\n").map((kk => (kk.startsWith("```") && (ek = !ek), !ek && /^#{3,} /.test(kk) ? kk.slice(1) : kk))).join("\n")
        }

        function ye(kk, ek, Ck) {
          const Xk = Ck.trimStart(),
            Sk = Xk.search(/\n\s*\n/);
          if (-1 === Sk) throw new Error(`The "${kk}" How-To has a ${ek} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: ek,
            note: Xk.slice(0, Sk).replace(/\s*\n\s*/g, " ")
          }, Xk.slice(Sk).trimStart()]
        }

        function Ue(kk) {
          return "readme" === kk ? "getting-started" : ce(kk)
        }
        const Re = "## Glossary of Referenced Types";
        const le = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Mk.d.flatMap((kk => {
            const ek = {
              id: kk.id,
              slug: Ue(kk.id),
              section: "codeApi",
              title: kk.title,
              markdown: kk.content,
              ...Pe[kk.id]
            };
            if ("readme" === kk.id) return function(kk) {
              const ek = kk.markdown.indexOf(Re),
                Ck = kk.markdown.indexOf("\n```", ek),
                Xk = kk.markdown.indexOf("\n```", Ck + 1);
              if (-1 === ek || -1 === Ck || -1 === Xk) throw new Error(`Getting started has no "${Re}" section with a code block`);
              const Sk = kk.markdown.slice(ek + 31, Ck).trim(),
                Tk = [...Lk(kk.markdown.slice(kk.markdown.indexOf("\n", Ck + 1) + 1, Xk))].map((kk => {
                  let [ek, Ck] = kk;
                  return `## ${ek}\n\n\`\`\`ts\n${Ck}\n\`\`\`\n`
                })),
                wk = kk.markdown.slice(kk.markdown.indexOf("\n", Xk + 1) + 1);
              return [{
                ...kk,
                markdown: `${kk.markdown.slice(0,ek)}${wk}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Sk}\n\n${Tk.join("\n")}`
              }]
            }(ek);
            if ("howTo" === kk.id) {
              const {
                parent: kk,
                guides: Ck
              } = function(kk) {
                const [ek, ...Ck] = kk.markdown.split(/^(?=## )/m), Xk = [ek], Sk = [];
                for (const wk of Ck) {
                  var Tk;
                  const ek = wk.indexOf("\n"),
                    Ck = wk.slice(3, ek).trim(),
                    ik = wk.slice(ek + 1);
                  if (!ik.includes("```")) {
                    Xk.push(wk);
                    continue
                  }
                  const {
                    badge: Gk,
                    ...Vk
                  } = null !== (Tk = xe[Ck]) && void 0 !== Tk ? Tk : {
                    icon: "lightbulb",
                    summary: `How to use ${Ck.toLowerCase()} in World Code.`
                  }, [Yk, dk] = Gk ? ye(Ck, Gk, ik) : [void 0, ik];
                  Sk.push({
                    section: kk.section,
                    id: `${kk.id}${Ck.split(/[^A-Za-z0-9]+/).map((kk=>kk.charAt(0).toUpperCase()+kk.slice(1))).join("")}`,
                    slug: `${kk.slug}-${ce(Ck)}`,
                    title: Ck,
                    layout: "article",
                    sourceAnchor: (0, rk.p)(Ck),
                    markdown: `# ${Ck}\n\n${Ae(dk)}`,
                    badge: Yk,
                    ...Vk
                  })
                }
                return {
                  parent: {
                    ...kk,
                    markdown: Xk.join(""),
                    childPageIds: Sk.map((kk => kk.id))
                  },
                  guides: Sk
                }
              }(ek);
              return [kk, ...Ck]
            }
            return [ek]
          })), ... function() {
            const kk = ue.map((kk => {
              var ek, Ck;
              let {
                id: Xk,
                file: Sk,
                path: Tk,
                source: wk,
                build: ik,
                ...Gk
              } = kk;
              const Vk = function(kk) {
                  return kk.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((kk, ek, Ck) => {
                    var Xk;
                    const Sk = null !== (Xk = Ke[ek]) && void 0 !== Xk ? Xk : Qe[ek];
                    if (!Sk) throw new Error(`A link to ${ek}, which isn't a docs page`);
                    return `](#${Sk}${Ck?`-${Ck}`:""})`
                  }))
                }(null !== wk && void 0 !== wk ? wk : ""),
                Yk = function(kk) {
                  return kk.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Ke["BLOCK_TEXTURES.md"]})`)
                }(ik ? ik(Vk) : Vk),
                dk = null === (ek = /^# (.+)$/m.exec(Yk)) || void 0 === ek || null === (Ck = ek[1]) || void 0 === Ck ? void 0 : Ck.trim();
              if (!dk) throw new Error(`The shader docs page ${Xk} has no # title`);
              return {
                id: Xk,
                slug: Tk ? `${ie}/${Tk}` : ie,
                title: dk,
                markdown: Yk,
                section: "shaders",
                ...Gk
              }
            }));
            return kk[0].cardPageIds = kk.slice(1).map((kk => kk.id)), kk
          }()],
          pe = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...le.filter((kk => void 0 !== kk.sourceAnchor)).map((kk => kk.id))]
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
            pageIds: le.filter((kk => "shaders" === kk.section)).map((kk => kk.id))
          }];

        function ne(kk) {
          return le.find((ek => ek.id === kk))
        }
        const fe = new Map;

        function Ze(kk) {
          let ek = fe.get(kk.id);
          return ek || (ek = (0, rk.v)(kk.markdown, "changelog" === kk.layout ? 3 : 2), fe.set(kk.id, ek)), ek
        }

        function ae(kk, ek) {
          return Ze(kk).sections.some((kk => kk.heading.anchor === ek || kk.blocks.some((kk => "heading" === kk.kind && kk.anchor === ek))))
        }

        function qe(kk) {
          const [ek, ...Ck] = kk.replace(/^#/, "").split("-"), Xk = le.find((kk => kk.id === ek));
          if (!Xk) return null;
          const Sk = Ck.length > 0 ? (0, rk.p)(Ck.join("-")) : "";
          for (const wk of null !== (Tk = Xk.childPageIds) && void 0 !== Tk ? Tk : []) {
            var Tk;
            const kk = ne(wk);
            if (kk.sourceAnchor === Sk) return {
              page: kk,
              anchor: ""
            };
            if (ae(kk, Sk)) return {
              page: kk,
              anchor: Sk
            }
          }
          return {
            page: Xk,
            anchor: Sk
          }
        }
        const be = {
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

        function re(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Xk = ek.slug ? `${kk}/${ek.slug}` : kk;
          return Ck ? `${Xk}#${Ck}` : Xk
        }
        var Me = Ck(8575);
        const je = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Le = new Set(["GameApi", "Console", "_TypeOf"]),
          ze = 4;

        function he(kk) {
          let ek = kk.length;
          for (; ek > 0 && "" === kk[ek - 1].trim();) ek--;
          return kk.slice(0, ek)
        }

        function De(kk) {
          var ek;
          const Ck = he(kk);
          if (null === (ek = Ck.at(-1)) || void 0 === ek || !ek.trimEnd().endsWith("*/")) return {
            lines: Ck,
            doc: ""
          };
          const Xk = Ck.findLastIndex((kk => kk.startsWith("/**")));
          return -1 === Xk ? {
            lines: Ck,
            doc: ""
          } : {
            lines: he(Ck.slice(0, Xk)),
            doc: Ck.slice(Xk).join("\n")
          }
        }

        function Ee(kk) {
          var ek;
          const Ck = kk.split("\n"),
            Xk = Ck.flatMap(((kk, ek) => je.test(kk) ? [ek] : []));
          let Sk = De(Ck.slice(0, null !== (ek = Xk[0]) && void 0 !== ek ? ek : Ck.length)).doc;
          return Xk.map(((kk, ek) => {
            var Tk;
            const wk = De(Ck.slice(kk, null !== (Tk = Xk[ek + 1]) && void 0 !== Tk ? Tk : Ck.length)),
              ik = {
                name: Ck[kk].match(je)[1],
                doc: Sk,
                lines: wk.lines
              };
            return Sk = wk.doc, ik
          }))
        }

        function se(kk) {
          var ek;
          const Ck = kk.match(/^readonly \[([\s\S]*)\]$/);
          return Ck ? null !== (ek = Ck[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== ek ? ek : [] : null
        }

        function Ie(kk) {
          if (!kk.startsWith("{") || !kk.endsWith("}")) return null;
          const ek = {
              keys: [],
              values: []
            },
            Ck = kk => {
              const Ck = kk.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Ck && (ek.keys.push(Ck[1].startsWith('"') ? Ck[1] : `"${Ck[1]}"`), ek.values.push(Ck[2].trim()))
            };
          let Xk = 0,
            Sk = "";
          for (const Tk of kk.slice(1, -1)) "{[(".includes(Tk) ? Xk++ : "}])".includes(Tk) && Xk--, ";" === Tk && 0 === Xk ? (Ck(Sk), Sk = "") : Sk += Tk;
          return Ck(Sk), ek
        }

        function te(kk) {
          return kk.length > ze ? `\n\t| ${kk.join("\n\t| ")}` : kk.join(" | ")
        }

        function We(kk, ek) {
          const Ck = function(kk, ek) {
            return kk.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((kk, Ck) => {
              var Xk;
              const Sk = null === (Xk = ek.get(Ck)) || void 0 === Xk ? void 0 : Xk.object;
              return Sk ? te(Sk.values) : kk
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((kk, Ck) => {
              var Xk, Sk;
              const Tk = null === (Xk = ek.get(Ck)) || void 0 === Xk || null === (Sk = Xk.object) || void 0 === Sk ? void 0 : Sk.values.map(se);
              return null !== Tk && void 0 !== Tk && Tk.every((kk => null !== kk)) ? te([...new Set(Tk.flat())]) : kk
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((kk, Ck) => {
              var Xk;
              const Sk = null === (Xk = ek.get(Ck)) || void 0 === Xk ? void 0 : Xk.members;
              return Sk ? te(Sk) : kk
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((kk, Ck) => {
              var Xk;
              const Sk = null === (Xk = ek.get(Ck)) || void 0 === Xk ? void 0 : Xk.object;
              return Sk ? te(Sk.keys) : kk
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((kk, Ck) => {
              var Xk, Sk;
              return null !== (Xk = null === (Sk = ek.get(Ck)) || void 0 === Sk ? void 0 : Sk.text) && void 0 !== Xk ? Xk : kk
            }))
          }(kk.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), ek);
          return [kk.doc, Ck].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function He(kk) {
          const ek = Ee(kk),
            Ck = function(kk) {
              const ek = new Map,
                Ck = kk.find((kk => "_TypeOf" === kk.name));
              let Xk = null;
              const Sk = () => {
                if (Xk) {
                  const kk = Xk.lines.join("\n");
                  ek.set(Xk.name, {
                    text: kk,
                    members: se(kk),
                    object: Ie(kk)
                  })
                }
              };
              for (const Tk of Ck.lines.slice(1, -1)) {
                const kk = Tk.match(/^\t([\w$]+): (.+)$/);
                kk ? (Sk(), Xk = {
                  name: kk[1],
                  lines: [kk[2]]
                }) : Xk && Xk.lines.push(Tk.replace(/^\t/, ""))
              }
              return Sk(), ek
            }(ek),
            Xk = new Map;
          for (const Sk of ek) Le.has(Sk.name) || Xk.has(Sk.name) || Xk.set(Sk.name, We(Sk, Ck));
          return Xk
        }
        let ve, me, Oe;

        function ge() {
          return me ??= function(kk) {
            const ek = Ee(kk).find((kk => "GameApi" === kk.name)),
              Ck = new Map,
              Xk = ek.lines;
            for (let Tk = 0; Tk < Xk.length; Tk++) {
              var Sk;
              if (!Xk[Tk].trimStart().startsWith("/**")) continue;
              const kk = Tk;
              for (; Tk < Xk.length && !Xk[Tk].includes("*/");) Tk++;
              const ek = null === (Sk = Xk[Tk + 1]) || void 0 === Sk ? void 0 : Sk.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!ek) continue;
              let wk = null;
              const ik = [];
              let Gk = "description",
                Vk = !1;
              for (const Ck of Xk.slice(kk, Tk + 1).join("\n").split("\n").map((kk => kk.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const kk = Ck.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                kk ? (wk = kk[1].trim(), Gk = "deprecation") : Ck.startsWith("@") ? (Gk = "otherTag", Vk = !0) : "" === Ck.trim() ? Vk || (Gk = "description", ik.push(Ck)) : "deprecation" !== Gk || /^[A-Z]/.test(Ck.trim()) ? "otherTag" !== Gk && (Gk = "description", ik.push(Ck)) : wk = `${wk} ${Ck.trim()}`.trim()
              }
              Ck.set(ek[1], {
                deprecation: wk,
                description: ik.join("\n").trim()
              })
            }
            return Ck
          }(Me.default), me
        }

        function Ne() {
          if (!Oe) {
            Oe = new Map;
            for (const kk of le) {
              const ek = (0, rk.t)(Ze(kk)).flatMap((kk => kk.blocks));
              for (const kk of (0, rk.k)(ek))
                if ("ts" === kk.lang || "typescript" === kk.lang)
                  for (const [ek, Ck] of Lk(kk.code)) Oe.set(ek, Ck)
            }
            for (const [kk, ek] of(ve ??= He(Me.default), ve)) Oe.has(kk) || Oe.set(kk, ek)
          }
          return Oe
        }
        const Be = {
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
          Fe = new Map;

        function kC() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            ek = Fe.get(kk);
          if (!ek) {
            ek = new Map;
            const Ck = (kk, Ck) => {
              ek.has(kk) || ek.set(kk, Ck)
            };
            for (const ek of le)
              if (ek.section === kk)
                for (const kk of Ze(ek).sections)
                  if (Je(ek.layout)) Ck(kk.heading.text, {
                    pageId: ek.id,
                    anchor: kk.heading.anchor
                  });
                  else if ("wgsl" === ek.layout)
              for (const Xk of Se(kk).cards)
                for (const kk of Xk.heading.text.split(", ")) Ck(kk, {
                  pageId: ek.id,
                  anchor: Xk.heading.anchor
                });
            Fe.set(kk, ek)
          }
          return ek
        }

        function eC(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Ck = "shaders" === ek ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            Xk = kk.trim().match(Ck);
          return Xk ? kC(ek).get(Xk[1]) : void 0
        }
        var CC = Ck(1606),
          XC = Ck(2002);
        const SC = (0, Xk.createContext)("/docs"),
          oC = (0, Xk.createContext)("codeApi"),
          TC = (0, Xk.createContext)(null),
          wC = (0, Xk.createContext)(!1),
          iC = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function GC(kk) {
          const ek = kk.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return ek ? ek[1] : null
        }

        function VC(kk) {
          let {
            colour: ek
          } = kk;
          return (0, Qk.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: ek
            },
            "aria-hidden": "true"
          })
        }

        function YC(kk) {
          const ek = [];
          let Ck = 0;
          for (const Xk of kk.matchAll(iC)) ek.push(kk.slice(Ck, Xk.index), (0, Qk.jsx)(VC, {
            colour: Xk[0]
          }), Xk[0]), Ck = Xk.index + Xk[0].length;
          return ek.push(kk.slice(Ck)), ek
        }

        function dC(kk) {
          let {
            href: ek,
            children: Ck
          } = kk;
          const Sk = (0, Xk.useContext)(SC);
          if (ek.startsWith("#")) {
            const kk = qe(ek);
            if (kk) return (0, Qk.jsx)(wk.d, {
              to: re(Sk, kk.page, kk.anchor),
              children: (0, Qk.jsx)(wC.Provider, {
                value: !0,
                children: Ck
              })
            })
          }
          return (0, Qk.jsx)("a", {
            href: ek,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Qk.jsx)(wC.Provider, {
              value: !0,
              children: Ck
            })
          })
        }

        function uC(kk) {
          let {
            code: ek
          } = kk;
          const Ck = (0, Xk.useContext)(SC),
            Sk = (0, Xk.useContext)(oC);
          if ((0, Xk.useContext)(wC)) return (0, Qk.jsx)("code", {
            className: "DocsInlineCode",
            children: ek
          });
          if ("codeApi" === Sk && Ne().has(ek)) return (0, Qk.jsx)(PC, {
            type: ek
          });
          const Tk = eC(ek, Sk);
          if (Tk) return (0, Qk.jsx)(wk.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: re(Ck, ne(Tk.pageId), Tk.anchor),
            children: ek
          });
          const ik = GC(ek);
          return (0, Qk.jsxs)("code", {
            className: "DocsInlineCode",
            children: [ik && (0, Qk.jsx)(VC, {
              colour: ik
            }), ek]
          })
        }

        function KC(kk) {
          let {
            text: ek
          } = kk;
          const Ck = [];
          let Sk = 0;
          for (const Xk of ek.matchAll(rk.h)) {
            Xk.index > Sk && Ck.push(...YC(ek.slice(Sk, Xk.index)));
            const [, kk, Tk, wk, ik, Gk] = Xk;
            kk ? Ck.push((0, Qk.jsx)(uC, {
              code: (0, rk.m)(kk, Tk)
            })) : wk ? Ck.push((0, Qk.jsx)("strong", {
              children: (0, Qk.jsx)(KC, {
                text: wk
              })
            })) : Ck.push((0, Qk.jsx)(dC, {
              href: Gk,
              children: (0, Qk.jsx)(KC, {
                text: ik
              })
            })), Sk = Xk.index + Xk[0].length
          }
          return Sk < ek.length && Ck.push(...YC(ek.slice(Sk))), (0, Qk.jsx)(Qk.Fragment, {
            children: Ck.map(((kk, ek) => (0, Qk.jsx)(Xk.Fragment, {
              children: kk
            }, ek)))
          })
        }
        const QC = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          JC = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function PC(kk) {
          let {
            type: ek
          } = kk;
          const Ck = Ne(),
            Sk = [];
          for (const Xk of ek.trim().matchAll(QC)) {
            const [kk, ek, Tk, wk, ik] = Xk;
            ek ? Sk.push((0, Qk.jsx)("span", {
              className: "DocsTypeString",
              children: kk
            })) : Tk && Ck.has(Tk) ? Sk.push((0, Qk.jsx)(yC, {
              name: Tk,
              definition: Ck.get(Tk)
            })) : Tk ? Sk.push((0, Qk.jsx)("span", {
              className: JC.has(Tk) ? "DocsTypeKeyword" : "DocsTypeName",
              children: kk
            })) : wk ? Sk.push((0, Qk.jsx)("span", {
              className: "DocsTypeNumber",
              children: kk
            })) : ik ? Sk.push(" ") : Sk.push((0, Qk.jsx)("span", {
              className: "DocsTypePunctuation",
              children: kk
            }))
          }
          return (0, Qk.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Sk.map(((kk, ek) => (0, Qk.jsx)(Xk.Fragment, {
              children: kk
            }, ek)))
          })
        }
        const xC = 480,
          cC = 6;
        let AC = 0;

        function yC(kk) {
          let {
            name: ek,
            definition: Ck
          } = kk;
          const Sk = (0, Xk.useContext)(SC),
            Tk = Be[ek],
            ik = (0, Xk.useRef)(null),
            Gk = (0, Xk.useRef)(null),
            Yk = (0, Xk.useRef)(null),
            [dk, uk] = (0, Xk.useState)(!1),
            [Kk, Jk] = (0, Xk.useState)(null),
            xk = (0, Xk.useRef)(),
            ck = (0, Xk.useContext)(TC),
            [Ak] = (0, Xk.useState)((() => "DocsTypePopover-" + AC++)),
            yk = () => {
              clearTimeout(xk.current), uk(!0)
            },
            Uk = () => {
              clearTimeout(xk.current), xk.current = setTimeout((() => {
                uk(!1)
              }), 120)
            };
          return (0, Xk.useEffect)((() => {
            if (!dk) return;
            const kk = kk => {
              if ("Escape" === kk.key) {
                var ek, Ck;
                if (null !== (ek = Gk.current) && void 0 !== ek && ek.contains(document.activeElement)) null === (Ck = ik.current) || void 0 === Ck || Ck.focus();
                uk(!1)
              }
            };
            return document.addEventListener("keydown", kk), () => {
              document.removeEventListener("keydown", kk)
            }
          }), [dk]), (0, Xk.useEffect)((() => () => {
            clearTimeout(xk.current)
          }), []), (0, Xk.useLayoutEffect)((() => {
            if (!dk || !ik.current || !Gk.current) return void Jk(null);
            const kk = ik.current.getBoundingClientRect(),
              ek = Gk.current.offsetHeight,
              Ck = Math.min(xC, window.innerWidth - 32),
              Xk = Math.min(Math.max(16, kk.left), window.innerWidth - Ck - 16),
              Sk = kk.bottom + cC + ek < window.innerHeight;
            Jk({
              left: Xk,
              top: Sk ? kk.bottom + cC : Math.max(16, kk.top - cC - ek)
            })
          }), [dk]), (0, Qk.jsxs)(Qk.Fragment, {
            children: [(0, Qk.jsx)("button", {
              type: "button",
              ref: ik,
              className: "DocsTypeLink",
              "aria-expanded": dk,
              "aria-describedby": dk ? Ak : void 0,
              onMouseEnter: yk,
              onMouseLeave: Uk,
              onFocus: yk,
              onBlur: Uk,
              onKeyDown: kk => {
                "Tab" === kk.key && !kk.shiftKey && Yk.current && (kk.preventDefault(), Yk.current.focus())
              },
              onClick: yk,
              children: ek
            }), dk && (0, Vk.createPortal)((0, Qk.jsxs)("span", {
              ref: Gk,
              id: Ak,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Kk ? {
                left: Kk.left,
                top: Kk.top,
                maxWidth: xC
              } : {
                visibility: "hidden"
              },
              onMouseEnter: yk,
              onMouseLeave: Uk,
              onFocus: yk,
              onBlur: Uk,
              children: [(0, Qk.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Qk.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: ek
                }), Tk && (0, Qk.jsxs)(wk.d, {
                  ref: Yk,
                  className: "DocsTypePopoverLink",
                  to: re(Sk, ne(Tk)),
                  onClick: () => {
                    uk(!1)
                  },
                  onKeyDown: kk => {
                    if ("Tab" === kk.key) {
                      var ek;
                      if (kk.preventDefault(), kk.shiftKey || !ik.current || ! function(kk, ek) {
                          const Ck = [...document.querySelectorAll(CC.b)],
                            Xk = Ck.slice(Ck.indexOf(kk) + 1).find((kk => kk.getClientRects().length > 0 && !(null !== ek && void 0 !== ek && ek.contains(kk))));
                          return null === Xk || void 0 === Xk || Xk.focus(), void 0 !== Xk
                        }(ik.current, Gk.current)) null === (ek = ik.current) || void 0 === ek || ek.focus();
                      kk.shiftKey || uk(!1)
                    }
                  },
                  children: [ne(Tk).title, (0, Qk.jsx)(Pk, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Qk.jsx)(bk, {
                lang: "ts",
                code: Ck,
                compact: !0
              })]
            }), null !== ck && void 0 !== ck ? ck : (0, XC.d)())]
          })
        }

        function UC(kk) {
          let {
            label: ek,
            isTitle: Ck = !1
          } = kk;
          return (0, Qk.jsx)("span", {
            className: Tk()("DocsBadge", {
              Title: Ck
            }),
            children: ek
          })
        }
        var RC = Ck(900),
          lC = Ck(8579),
          pC = Ck(8588),
          nC = Ck(8593);
        const fC = {
          progressBar: {
            fS: 30,
            ZS: .075,
            aS: 5,
            qS: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            bS: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            MS: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            jS: !0,
            scale: 3,
            rotation: 15,
            LS: !1
          },
          gravityBar: {
            fS: 30,
            hS: .25,
            DS: 3,
            sS: .8,
            gravity: 1,
            tS: 1.5,
            WS: 8,
            HS: 4,
            qS: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            mS: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            gS: 5,
            NS: 1200,
            BS: .15,
            FS: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var ZC = Ck(447),
          aC = Ck(2736);

        function qC(kk) {
          return kk.startsWith("fa-")
        }
        const bC = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          rC = {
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

        function MC(kk) {
          return "string" === typeof kk ? "text" : "entityName" in kk || "translationKey" in kk ? "other" : (0, ZC.Ub)(kk) ? "progressBar" : (0, ZC.Qb)(kk) ? "keyBinding" : "icon" in kk ? "icon" : "str" in kk && "string" === typeof kk.str ? "text" : "other"
        }
        const jC = [{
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
          LC = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...jC],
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
                options: aC.l
              },
              isRequired: !0
            }, ...jC],
            other: []
          };

        function zC(kk) {
          return "string" === typeof kk ? {
            str: kk
          } : kk
        }

        function hC(kk, ek) {
          let Ck = zC(kk);
          for (const Xk of ek) Ck = Ck && "object" === typeof Ck ? Ck[Xk] : void 0;
          return Ck
        }

        function DC(kk, ek, Ck) {
          const Xk = (kk, Sk) => {
            var Tk;
            const wk = ek[Sk],
              ik = {
                ...kk
              };
            if (Sk === ek.length - 1) return void 0 === Ck ? delete ik[wk] : ik[wk] = Ck, ik;
            const Gk = Xk(null !== (Tk = kk[wk]) && void 0 !== Tk ? Tk : {}, Sk + 1);
            return 0 === Object.keys(Gk).length ? delete ik[wk] : ik[wk] = Gk, ik
          };
          return function(kk) {
            const ek = Object.keys(kk);
            return "string" === typeof kk.str && 1 === ek.length ? kk.str : kk
          }(Xk(zC(kk), 0))
        }

        function EC(kk, ek) {
          const Ck = MC(kk),
            Xk = LC[Ck].find((kk => kk.path.join(".") === ek.join("."))),
            Sk = null !== Xk && void 0 !== Xk && Xk.isRequired && "other" !== Ck ? hC(rC[Ck], ek) : void 0;
          return DC(kk, ek, Sk)
        }

        function sC(kk) {
          switch (MC(kk)) {
            case "text":
              return String(hC(kk, ["str"]));
            case "icon":
              return String(hC(kk, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(hC(kk,["progress"])))}%`;
            case "keyBinding":
              return String(hC(kk, ["action"]));
            case "other":
              return JSON.stringify(kk)
          }
        }
        const IC = /^[A-Za-z_$][\w$]*$/;

        function tC(kk) {
          if (Array.isArray(kk)) return `[${kk.map(tC).join(", ")}]`;
          if (kk && "object" === typeof kk) {
            const ek = Object.entries(kk).map((kk => {
              let [ek, Ck] = kk;
              return `${IC.test(ek)?ek:JSON.stringify(ek)}: ${tC(Ck)}`
            }));
            return 0 === ek.length ? "{}" : `{ ${ek.join(", ")} }`
          }
          return JSON.stringify(kk)
        }

        function WC(kk) {
          const ek = kk.map(tC),
            Ck = `[${ek.join(", ")}]`;
          return Ck.length <= 60 ? Ck : `[\n${ek.map((kk=>`    ${kk},`)).join("\n")}\n]`
        }
        const HC = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function vC(kk) {
          let ek = "";
          for (let Sk = 0; Sk < kk.length; Sk++) {
            const Tk = kk[Sk];
            if ("\\" === Tk) {
              var Ck;
              const Xk = null !== (Ck = kk[Sk + 1]) && void 0 !== Ck ? Ck : "";
              ek += "'" === Xk ? "'" : Tk + Xk, Sk++
            } else if ('"' === Tk) ek += '\\"';
            else {
              var Xk;
              ek += null !== (Xk = HC[Tk]) && void 0 !== Xk ? Xk : Tk
            }
          }
          return `"${ek}"`
        }

        function mC(kk) {
          if ("string" === typeof kk) return !0;
          if (!kk || "object" !== typeof kk || Array.isArray(kk)) return !1;
          const ek = kk;
          return "ProgressBar" === ek.type ? "number" === typeof ek.progress : "StyledKeyBinding" === ek.type ? aC.l.includes(ek.action) : "string" === typeof ek.icon || "string" === typeof ek.str || "string" === typeof ek.entityName || "string" === typeof ek.translationKey
        }

        function OC(kk) {
          let ek;
          try {
            ek = function(kk) {
              let ek = "",
                Ck = "",
                Xk = 0;
              const Sk = () => {
                ek += Ck.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Ck = ""
              };
              for (; Xk < kk.length;) {
                const Tk = kk.slice(Xk).search(/["'`]|\/\//);
                if (-1 === Tk) {
                  Ck += kk.slice(Xk);
                  break
                }
                Ck += kk.slice(Xk, Xk + Tk);
                const wk = Xk + Tk,
                  ik = kk[wk];
                if ("/" === ik) {
                  const ek = kk.indexOf("\n", wk);
                  Xk = -1 === ek ? kk.length : ek;
                  continue
                }
                if (Sk(), "`" === ik) throw new Error("Use quotes rather than template strings.");
                let Gk = wk + 1;
                for (; Gk < kk.length && kk[Gk] !== ik;) Gk += "\\" === kk[Gk] ? 2 : 1;
                if (Gk >= kk.length) throw new Error("A string is missing its closing quote.");
                const Vk = kk.slice(wk + 1, Gk);
                ek += vC(Vk), Xk = Gk + 1
              }
              return Sk(), JSON.parse(ek)
            }(kk.trim())
          } catch (Xk) {
            return {
              parts: null,
              error: Xk instanceof SyntaxError ? "This isn't a valid array yet." : Xk.message
            }
          }
          if (!Array.isArray(ek)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Ck = ek.findIndex((kk => !mC(kk)));
          return -1 !== Ck ? {
            parts: null,
            error: `Part ${Ck+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: ek,
            error: null
          }
        }
        const gC = 1 / RC.k.clientTicksPerSecond,
          NC = 700,
          BC = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          FC = {
            progressBar: fC.progressBar.bS,
            timedClick: fC.timedClick.icon,
            gravityBar: fC.gravityBar.icon,
            precisionBar: fC.precisionBar.icon,
            rhythmClick: fC.rhythmClick.icon
          };

        function kX(kk) {
          let {
            type: ek
          } = kk;
          const [Ck, Sk] = (0, Xk.useState)("ready"), [wk, ik] = (0, Xk.useState)(1), [Gk, Vk] = (0, Xk.useState)(!0), Yk = (0, Xk.useRef)(null), dk = (0, Xk.useRef)(null), uk = (0, Xk.useRef)(null), Kk = (0, Xk.useRef)(new Set), Jk = (0, Xk.useRef)(!1), xk = FC[ek], ck = (0, Xk.useMemo)((() => ({
            getState: () => {
              var kk, ek;
              return null !== (kk = null === (ek = uk.current) || void 0 === ek ? void 0 : ek.getState()) && void 0 !== kk ? kk : BC
            },
            onFrame: kk => (Kk.current.add(kk), () => {
              Kk.current.delete(kk)
            })
          })), []);
          (0, Xk.useEffect)((() => {
            const kk = Yk.current,
              ek = dk.current;
            if (!kk || !ek) return;
            const Ck = new ResizeObserver((() => {
              ik(kk.clientWidth / Math.max(1, ek.offsetWidth))
            }));
            return Ck.observe(kk), () => {
              Ck.disconnect()
            }
          }), []), (0, Xk.useEffect)((() => {
            var kk;
            if ("playing" !== Ck) return;
            let Xk = !1;
            const Tk = new nC.h[ek](fC[ek], (kk => {
              Xk = !0, Vk(!1), Sk(kk ? "succeeded" : "failed")
            }), (() => {}));
            uk.current = Tk;
            let wk = 0,
              ik = performance.now(),
              Gk = requestAnimationFrame((function kk(ek) {
                for (wk += Math.min(.25, (ek - ik) / 1e3), ik = ek; wk >= gC && !Xk;) wk -= gC, Tk.handleTick(gC);
                for (const Ck of Kk.current) Ck();
                Xk || (Gk = requestAnimationFrame(kk))
              }));
            return null === (kk = Yk.current) || void 0 === kk || kk.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Gk), Tk.tearDown(), uk.current = null, Jk.current = !1
            }
          }), [Ck, ek]), (0, Xk.useEffect)((() => {
            if (Gk) return;
            const kk = setTimeout((() => {
              Vk(!0)
            }), NC);
            return () => {
              clearTimeout(kk)
            }
          }), [Gk]);
          const Ak = kk => {
            var ek;
            "playing" === Ck && Jk.current !== kk && (Jk.current = kk, null === (ek = uk.current) || void 0 === ek || ek.handleMouseInput(kk))
          };
          return (0, Qk.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Qk.jsxs)("div", {
              ref: Yk,
              className: Tk()("DocsQteStage", {
                Playing: "playing" === Ck
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === Ck ? 0 : -1,
              role: "playing" === Ck ? "button" : void 0,
              "aria-label": "playing" === Ck ? `${ek} quick time event: click or press Space` : void 0,
              onPointerDown: kk => {
                0 === kk.button && Ak(!0)
              },
              onPointerUp: () => {
                Ak(!1)
              },
              onPointerLeave: () => {
                Ak(!1)
              },
              onPointerCancel: () => {
                Ak(!1)
              },
              onKeyDown: kk => {
                "playing" !== Ck || " " !== kk.key && "Enter" !== kk.key || (kk.preventDefault(), Ak(!0))
              },
              onKeyUp: kk => {
                "playing" !== Ck || " " !== kk.key && "Enter" !== kk.key || Ak(!1)
              },
              children: [(0, Qk.jsx)("div", {
                ref: dk,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${wk})`
                },
                children: "playing" === Ck && (0, Qk.jsx)(pC.b.Provider, {
                  value: ck,
                  children: (0, Qk.jsx)(lC.e, {
                    qte: {
                      type: ek,
                      parameters: fC[ek]
                    }
                  })
                })
              }), "playing" !== Ck && (0, Qk.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Ck && (0, Qk.jsxs)("div", {
                  className: Tk()("DocsQteResult", "succeeded" === Ck ? "Succeeded" : "Failed"),
                  children: [(0, Qk.jsx)(Pk, {
                    name: "succeeded" === Ck ? "check" : "cross",
                    isTinted: !0
                  }), (0, Qk.jsx)("span", {
                    children: "succeeded" === Ck ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Qk.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Gk,
                  onClick: () => {
                    Sk("playing")
                  },
                  children: [(0, Qk.jsx)(Pk, {
                    name: "ready" === Ck ? "play" : "replay"
                  }), (0, Qk.jsx)("span", {
                    children: "ready" === Ck ? `Try ${ek}` : "Play again"
                  })]
                })]
              })]
            }), xk && !qC(xk) && (0, Qk.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Qk.jsx)("code", {
                children: xk
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function eX(kk) {
          let {
            level: ek,
            text: Ck,
            anchor: Xk,
            className: Sk
          } = kk;
          const wk = `h${Math.min(ek,6)}`;
          return (0, Qk.jsxs)(wk, {
                id: Xk,
                className: Tk()("DocsHeading", Sk),
                children: [(0, Qk.jsx)(KC, {
                      text: Ck
                    }), (0, Qk.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Xk}`,
                        "aria-label": `Link to ${Ck.replace(/`/g,"")}`,children:"#"})]})}function CX(kk){let{items:ek,ordered:Ck}=kk;const Xk=Ck?"ol":"ul";return(0,Qk.jsx)(Xk,{className:"DocsList",children:ek.map(((kk,ek)=>(0,Qk.jsxs)("li",{children:[(0,Qk.jsx)(KC,{text:kk.text}),kk.children.length>0&&(0,Qk.jsx)(CX,{items:kk.children,ordered:Ck})]},ek)))})}function XX(kk){const ek=kk[0],Ck="paragraph"===(null===ek||void 0===ek?void 0:ek.kind)?ek.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Ck)?"warning":/^\*\*(tip|prefer)/.test(Ck)?"tip":"note"}function SX(kk){let{block:ek}=kk;switch(ek.kind){case"heading":return(0,Qk.jsx)(eX,{level:ek.level,text:ek.text,anchor:ek.anchor});case"paragraph":return(0,Qk.jsx)("p",{children:(0,Qk.jsx)(KC,{text:ek.text})});case"code":{const kk="ts"===ek.lang?function(kk){const ek=kk.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return ek&&Object.hasOwn(fC,ek[1])?ek[1]:null}(ek.code):null;return(0,Qk.jsxs)(Qk.Fragment,{children:[(0,Qk.jsx)(bk,{code:ek.code,lang:ek.lang}),kk&&(0,Qk.jsx)(kX,{type:kk})]})}case"table":return(0,Qk.jsx)("div",{className:"DocsTableScroll",children:(0,Qk.jsxs)("table",{className:"DocsTable",children:[(0,Qk.jsx)("thead",{children:(0,Qk.jsx)("tr",{children:ek.header.map(((kk,ek)=>(0,Qk.jsx)("th",{children:(0,Qk.jsx)(KC,{text:kk})},ek)))})}),(0,Qk.jsx)("tbody",{children:ek.rows.map(((kk,ek)=>(0,Qk.jsx)("tr",{children:kk.map(((kk,ek)=>(0,Qk.jsx)("td",{children:(0,Qk.jsx)(KC,{text:kk})},ek)))},ek)))})]})});case"list":return(0,Qk.jsx)(CX,{items:ek.items,ordered:ek.ordered});case"quote":return(0,Qk.jsx)("aside",{className:Tk()("DocsCallout",XX(ek.blocks)),children:(0,Qk.jsx)(oX,{blocks:ek.blocks})});case"image":return(0,Qk.jsx)("img",{className:"DocsImage",src:ek.src,alt:ek.alt,loading:"lazy"});case"rule":return(0,Qk.jsx)("hr",{className:"DocsRule"})}}function oX(kk){let{blocks:ek}=kk;return(0,Qk.jsx)(Qk.Fragment,{children:ek.map(((kk,ek)=>(0,Qk.jsx)(SX,{block:kk},ek)))})}var TX=Ck(8532),wX=Ck(8540);function iX(kk){return"blocks"===kk||"items"===kk}const GX=new Map;function VX(kk){let ek=GX.get(kk);return ek||(ek=function(kk){const ek={entries:[],legend:[],notes:[],examples:[]};let Ck=!1;for(const Tk of kk.split(/\r?\n/).slice(1)){if(Tk.startsWith("#")){const kk=Tk.replace(/^# ?/,""),Xk=kk.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Xk?ek.legend.push({code:Xk[1],meaning:Xk[2],usage:Xk[3].trim()}):/^Examples:/.test(kk.trim())?Ck=!0:Ck&&kk.trim()?ek.examples.push(kk.trim()):kk.trim()&&!/^\s/.test(kk)&&ek.notes.push(kk.trim());continue}const kk=Tk.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Xk,Sk;kk&&ek.entries.push({name:kk[1],variants:null!==(Xk=null===(Sk=kk[2])||void 0===Sk?void 0:Sk.split(","))&&void 0!==Xk?Xk:[]})}return ek}("blocks"===kk?TX:wX),GX.set(kk,ek)),ek}function YX(kk){let{className:ek,value:Ck,placeholder:Xk,label:Sk,onChange:Tk,count:wk,children:ik}=kk;return(0,Qk.jsxs)("div",{className:ek,children:[(0,Qk.jsx)(Pk,{name:"magnifying-glass"}),(0,Qk.jsx)("input",{type:"search",value:Ck,placeholder:Xk,"aria-label":Sk,onChange:kk=>{Tk(kk.target.value)}}),ik,wk&&(0,Qk.jsxs)("span",{className:"DocsFilterCount",children:[wk.visible," of ",wk.total]})]})}var dX=Ck(1917);function uX(kk){const ek=kk.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return ek?ek[2]:null}function KX(kk){return"paragraph"===kk.kind&&""===kk.text.trim()}function QX(kk){const ek={name:kk.heading.text,description:[],params:[],returns:null};let Ck="description";for(const Sk of kk.blocks)if(!KX(Sk))if("heading"===Sk.kind&&/^Parameters:?$/.test(Sk.text))Ck="params";else if("heading"===Sk.kind&&/^Returns:?$/.test(Sk.text))Ck="returns",ek.returns={type:"",description:[]};else if("params"!==Ck||"table"!==Sk.kind){if("returns"===Ck&&"paragraph"===Sk.kind&&""===ek.returns.type){const kk=uX(Sk.text);if(null!==kk){ek.returns.type=kk.replaceAll("\\|","|");continue}}"returns"===Ck?ek.returns.description.push(Sk):ek.description.push(Sk)}else for(const[kk,Ck,Tk]of Sk.rows){var Xk;ek.params.push({name:kk,type:null!==(Xk=uX(Ck))&&void 0!==Xk?Xk:Ck,description:null!==Tk&&void 0!==Tk?Tk:""})}return ek}const JX=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function PX(kk){return kk.filter((kk=>!KX(kk)))}const xX=/^[\w][\w .'&!:()-]*$/,cX=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function AX(kk){var ek;if("code"===kk.kind&&"text"===kk.lang){const ek=kk.code.split("\n").map((kk=>kk.trim())).filter(Boolean);return ek.length>0&&ek.every((kk=>xX.test(kk)))?ek.map((kk=>({name:kk}))):null}return"paragraph"===kk.kind&&cX.test(kk.text.trim())?[...kk.text.matchAll(/`([ ^ `]+)` / g)].flatMap((kk => kk[1].split(/,\s*/).map((kk => ({
                              name: kk.trim()
                            }))))): "table" === kk.kind && null !== (ek = kk.header[0]) && void 0 !== ek && ek.startsWith("Song") ? kk.rows.map((kk => {
                              let [ek, Ck] = kk;
                              return {
                                name: ek.replace(/`/g, ""),
                                caption: Ck
                              }
                            })) : null
                          }

                          function yX(kk) {
                            const ek = [];
                            for (const Ck of kk) {
                              const kk = AX(Ck),
                                Xk = ek.at(-1),
                                Sk = "table" === Ck.kind;
                              kk ? "names" === (null === Xk || void 0 === Xk ? void 0 : Xk.kind) && Xk.isSongs === Sk ? Xk.names.push(...kk) : ek.push({
                                kind: "names",
                                names: kk,
                                isSongs: Sk
                              }) : ek.push({
                                kind: "block",
                                block: Ck
                              })
                            }
                            return ek
                          }
                          const UX = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function RX(kk, ek) {
                            return `${UX[kk]}-${(0,rk.p)(ek)}`
                          }
                          const lX = new WeakMap;

                          function pX(kk, ek, Ck) {
                            let Xk = lX.get(ek);
                            if (!Xk) {
                              Xk = new Map;
                              const Ck = new Set;
                              for (const Sk of (0, rk.t)(ek)) {
                                const ek = yX(PX(Sk.blocks)).map((ek => {
                                  if ("block" === ek.kind) return ek;
                                  return {
                                    kind: "names",
                                    names: ek.names.map((ek => {
                                      var Xk, Tk;
                                      const wk = RX(kk, ek.name);
                                      let ik = wk;
                                      for (let kk = 2; Ck.has(ik); kk++) ik = `${wk}-${kk}`;
                                      return Ck.add(ik), {
                                        ...ek,
                                        anchor: ik,
                                        heading: null !== (Xk = null === (Tk = Sk.heading) || void 0 === Tk ? void 0 : Tk.text) && void 0 !== Xk ? Xk : ""
                                      }
                                    })),
                                    isSongs: ek.isSongs
                                  }
                                }));
                                Xk.set(Sk.blocks, ek)
                              }
                              lX.set(ek, Xk)
                            }
                            const Sk = Xk.get(Ck);
                            if (!Sk) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Sk
                          }
                          const nX = "/textures/docs/skinPreviews",
                            fX = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var ZX = Ck(4143),
                            aX = Ck(4162);

                          function qX(kk) {
                            return Object.hasOwn(ZX.f, kk) ? ZX.f[kk] : null
                          }
                          const bX = {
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
                            blendMode: aX.c.Standard
                          };

                          function rX(kk, ek, Ck) {
                            return ek + (Ck - ek) * kk()
                          }

                          function MX(kk, ek, Ck) {
                            return kk + (ek - kk) * Ck
                          }

                          function jX(kk) {
                            return kk.length > 0 && "timeFraction" in kk[0]
                          }

                          function LX(kk, ek) {
                            if (0 === kk.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!jX(kk.colorGradients)) {
                              const Ck = kk.colorGradients,
                                {
                                  color: Xk
                                } = Ck[Math.floor(ek() * Ck.length) % Ck.length];
                              return [{
                                at: 0,
                                colour: [Xk[0] / 255, Xk[1] / 255, Xk[2] / 255, 1]
                              }]
                            }
                            return [...kk.colorGradients].sort(((kk, ek) => kk.timeFraction - ek.timeFraction)).map((kk => {
                              var Ck, Xk, Sk;
                              const Tk = kk.minColor,
                                wk = null !== (Ck = kk.maxColor) && void 0 !== Ck ? Ck : Tk,
                                ik = ek(),
                                Gk = [MX(Tk[0], wk[0], ik) / 255, MX(Tk[1], wk[1], ik) / 255, MX(Tk[2], wk[2], ik) / 255, MX(null !== (Xk = Tk[3]) && void 0 !== Xk ? Xk : 1, null !== (Sk = wk[3]) && void 0 !== Sk ? Sk : 1, ik)];
                              return {
                                at: kk.timeFraction,
                                colour: Gk
                              }
                            }))
                          }

                          function zX(kk, ek, Ck, Xk) {
                            const Sk = rX(Xk, kk.minEmitPower, kk.maxEmitPower),
                              Tk = ek => rX(Xk, Math.min(kk.dir1[ek], kk.dir2[ek]), Math.max(kk.dir1[ek], kk.dir2[ek])) * Sk,
                              wk = [...kk.velocityGradients].sort(((kk, ek) => kk.timeFraction - ek.timeFraction)).map((kk => ({
                                at: kk.timeFraction,
                                factor: rX(Xk, kk.factor, kk.factor2)
                              })));
                            return {
                              pos: [rX(Xk, ek[0], Ck[0]), rX(Xk, ek[1], Ck[1]), rX(Xk, ek[2], Ck[2])],
                              dir: [Tk(0), Tk(1), Tk(2)],
                              age: 0,
                              life: rX(Xk, kk.minLifeTime, kk.maxLifeTime),
                              size: rX(Xk, kk.minSize, kk.maxSize),
                              colours: LX(kk, Xk),
                              velocityFactors: wk
                            }
                          }

                          function hX(kk, ek, Ck, Xk) {
                            if (ek < kk[0].at) return Ck(Math.min(1, kk.length - 1));
                            for (let Sk = 0; Sk < kk.length - 1; Sk++)
                              if (ek <= kk[Sk + 1].at) {
                                const Tk = kk[Sk + 1].at - kk[Sk].at;
                                return Xk(Ck(Sk), Ck(Sk + 1), Tk > 0 ? (ek - kk[Sk].at) / Tk : 1)
                              } return Ck(kk.length - 1)
                          }

                          function DX(kk) {
                            return hX(kk.colours, kk.age / kk.life, (ek => kk.colours[ek].colour), ((kk, ek, Ck) => [MX(kk[0], ek[0], Ck), MX(kk[1], ek[1], Ck), MX(kk[2], ek[2], Ck), MX(kk[3], ek[3], Ck)]))
                          }

                          function EX(kk, ek, Ck) {
                            if (kk.age += Ck, kk.age >= kk.life) return !1;
                            const Xk = function(kk) {
                              return 0 === kk.velocityFactors.length ? 1 : hX(kk.velocityFactors, kk.age / kk.life, (ek => kk.velocityFactors[ek].factor), MX)
                            }(kk) * Ck;
                            for (let Tk = 0; Tk < 3; Tk++) {
                              var Sk;
                              kk.pos[Tk] += kk.dir[Tk] * Xk, kk.dir[Tk] += (null !== (Sk = ek[Tk]) && void 0 !== Sk ? Sk : 0) * Ck
                            }
                            return !0
                          }

                          function sX(kk) {
                            return String(Math.round(1e6 * kk) / 1e6)
                          }

                          function IX(kk) {
                            return `[${kk.map(sX).join(", ")}]`
                          }

                          function tX(kk, ek) {
                            const Ck = `${ek}    `;
                            return `[\n${(jX(kk)?kk.map((kk=>{const ek=[`${Ck}    timeFraction: ${sX(kk.timeFraction)},`,`${Ck}    minColor: ${IX(kk.minColor)},`];return kk.maxColor&&ek.push(`${Ck}    maxColor: ${IX(kk.maxColor)},`),`${Ck}{\n${ek.join("\n")}\n${Ck}},`})):kk.map((kk=>`
                            $ {
                              Ck
                            } {
                              color: $ {
                                IX(kk.color)
                              }
                            }, `))).join("\n")}\n${ek}]`
                          }
                          const WX = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            HX = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const vX = .6;

                          function mX(kk, ek) {
                            return `${ek?"song":"sound"}:${kk}`
                          }
                          let OX = {
                              track: null,
                              volume: vX
                            },
                            gX = null,
                            NX = 0,
                            BX = 0;
                          const FX = new Set;

                          function kS(kk) {
                            OX = {
                              ...OX,
                              ...kk
                            }, FX.forEach((kk => {
                              kk()
                            }))
                          }

                          function eS(kk) {
                            OX.track && kS({
                              track: {
                                ...OX.track,
                                ...kk
                              }
                            })
                          }

                          function CS(kk) {
                            const [ek, Ck] = (0, Xk.useState)((() => kk(OX))), Sk = (0, Xk.useRef)(kk);
                            return Sk.current = kk, (0, Xk.useEffect)((() => {
                              const kk = () => {
                                Ck((() => Sk.current(OX)))
                              };
                              return FX.add(kk), kk(), () => {
                                FX.delete(kk)
                              }
                            }), []), ek
                          }

                          function XS() {
                            NX++;
                            const kk = gX;
                            gX = null, null === kk || void 0 === kk || kk.stop()
                          }

                          function SS(kk, ek) {
                            let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            XS();
                            const Sk = NX,
                              {
                                track: Tk
                              } = OX,
                              wk = Tk && Tk.name === kk && Tk.isSong === ek ? Tk.duration : 0;
                            BX = Xk, kS({
                              track: {
                                name: kk,
                                isSong: ek,
                                status: "loading",
                                duration: wk
                              }
                            }), Promise.all([Ck.e(265), Ck.e(337)]).then((() => Ck(43713))).then((Ck => {
                              let {
                                playDocsSound: Tk
                              } = Ck;
                              Sk === NX && (gX = Tk(kk, ek, OX.volume, Xk, {
                                onPlay: kk => {
                                  Sk === NX && eS({
                                    status: "playing",
                                    duration: kk
                                  })
                                },
                                onEnd: kk => {
                                  var ek, Ck;
                                  Sk === NX && (gX = null, kk ? kS({
                                    track: null
                                  }) : (BX = null !== (ek = null === (Ck = OX.track) || void 0 === Ck ? void 0 : Ck.duration) && void 0 !== ek ? ek : 0, eS({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((ek => {
                              console.error(`Could not play docs sound ${kk}`, ek), Sk === NX && kS({
                                track: null
                              })
                            }))
                          }

                          function oS() {
                            const {
                              track: kk
                            } = OX;
                            if (!kk) return;
                            if ("playing" === kk.status && gX) return BX = gX.Fy(), gX.pause(), void eS({
                              status: "paused"
                            });
                            if ("loading" === kk.status) return XS(), void eS({
                              status: "paused"
                            });
                            if (gX) return void gX.resume();
                            const ek = kk.duration > 0 && BX >= kk.duration - .05;
                            SS(kk.name, kk.isSong, ek ? 0 : BX)
                          }

                          function TS() {
                            var kk;
                            return gX && "playing" === (null === (kk = OX.track) || void 0 === kk ? void 0 : kk.status) ? gX.Fy() : BX
                          }

                          function wS(kk) {
                            var ek;
                            null === (ek = gX) || void 0 === ek || ek.setVolume(kk), kS({
                              volume: kk
                            })
                          }

                          function iS() {
                            XS(), BX = 0, kS({
                              track: null
                            })
                          }
                          var GS = Ck(8626);
                          const VS = (0, Xk.createContext)(null),
                            YS = 24,
                            dS = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function uS(kk, ek) {
                            const Ck = "skins" === kk ? function(kk, ek) {
                              const Ck = fX.find((ek => kk.startsWith(ek.heading)));
                              return Ck ? function(kk, ek) {
                                return `${kk}-${ek}`
                              }(Ck.prefix, ek) : null
                            }(ek.heading, ek.name) : null;
                            return null === Ck ? null : `${nX}/${Ck}.webp`
                          }

                          function KS(kk) {
                            let {
                              kind: ek,
                              entry: Ck,
                              assets: Sk,
                              renderedUrl: wk
                            } = kk;
                            const {
                              name: ik
                            } = Ck, [Gk, Vk] = (0, Xk.useState)(!1);
                            if ("icons" === ek && qC(ik)) return (0, Qk.jsx)(dX.c, {
                              className: "DocsTileIcon",
                              name: ik
                            });
                            let Yk = null;
                            var dk;
                            if ("icons" === ek) Yk = null !== (dk = null === Sk || void 0 === Sk ? void 0 : Sk.getIngameIconUrl(ik)) && void 0 !== dk ? dk : null;
                            else if ("particles" === ek) {
                              var uk, Kk, Jk;
                              Yk = null !== (uk = null === Sk || void 0 === Sk ? void 0 : Sk.getParticleTextureUrl(null !== (Kk = null === (Jk = qX(ik)) || void 0 === Jk ? void 0 : Jk.texture) && void 0 !== Kk ? Kk : ik)) && void 0 !== uk ? uk : null
                            } else "skins" === ek && (Yk = null !== wk && void 0 !== wk ? wk : dS.test(ik) ? `/textures/charSkins/previews/${ik}_preview.png` : null);
                            return !Yk || Gk ? (0, Qk.jsx)(Pk, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === ek ? "person" : "image"
                            }) : (0, Qk.jsx)("img", {
                              className: Tk()("DocsTileImage", {
                                Pixelated: "skins" !== ek
                              }),
                              src: Yk,
                              srcSet: Yk === wk ? `${Yk} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Yk}`), Vk(!0)
                              }
                            })
                          }

                          function QS(kk) {
                            let {
                              entry: ek,
                              isSong: Ck
                            } = kk;
                            const Xk = CS((kk => {
                                let {
                                  track: Xk
                                } = kk;
                                return (null === Xk || void 0 === Xk ? void 0 : Xk.name) === ek.name && Xk.isSong === Ck ? Xk.status : null
                              })),
                              Sk = null !== Xk && "paused" !== Xk;
                            return (0, Qk.jsxs)("button", {
                              type: "button",
                              id: ek.anchor,
                              className: Tk()("DocsSoundTile", {
                                Playing: Sk
                              }),
                              "data-docs-track": mX(ek.name, Ck),
                              "aria-label": Sk ? `Pause ${ek.name}` : `Play ${ek.name}`,
                              onClick: () => {
                                null !== Xk ? oS() : SS(ek.name, Ck)
                              },
                              children: [(0, Qk.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Qk.jsx)(Pk, {
                                  name: Sk ? "pause" : "play"
                                })
                              }), (0, Qk.jsx)("code", {
                                className: "DocsSoundName",
                                children: ek.name
                              }), ek.caption && (0, Qk.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: ek.caption
                              })]
                            })
                          }

                          function JS(kk) {
                            let {
                              kind: ek,
                              names: Ck,
                              isSongs: Sk
                            } = kk;
                            const wk = (0, GS.e)(),
                              [ik, Gk] = ck(),
                              Vk = !1 === (null === ik || void 0 === ik ? void 0 : ik.failed) ? ik.text : null,
                              Yk = (0, Xk.useContext)(VS),
                              [dk, uk] = (0, Xk.useState)(""),
                              Kk = dk.trim().toLowerCase(),
                              Jk = Kk ? Ck.filter((kk => kk.name.toLowerCase().includes(Kk))) : Ck;
                            return (0, Qk.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Ck.length > YS && (0, Qk.jsx)(YX, {
                                className: "DocsGalleryFilter",
                                value: dk,
                                placeholder: `Filter ${Ck.length} names\u2026`,
                                label: "Filter names",
                                onChange: uk,
                                count: Kk ? {
                                  visible: Jk.length,
                                  total: Ck.length
                                } : null
                              }), (0, Qk.jsx)("div", {
                                className: Tk()("DocsGalleryGrid", `Kind-${ek}`, {
                                  Songs: Sk
                                }),
                                children: Jk.map((kk => {
                                  if ("sounds" === ek) return (0, Qk.jsx)(QS, {
                                    entry: kk,
                                    isSong: Sk
                                  }, kk.anchor);
                                  if (Yk && "particles" === ek && qX(kk.name)) return (0, Qk.jsxs)("button", {
                                    type: "button",
                                    id: kk.anchor,
                                    className: Tk()("DocsTile Previewable", {
                                      Copied: Vk === kk.name
                                    }),
                                    title: `Play "${kk.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Yk(kk.name), Gk(kk.name)
                                    },
                                    children: [(0, Qk.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Qk.jsx)(KS, {
                                        kind: ek,
                                        entry: kk,
                                        assets: wk,
                                        renderedUrl: null
                                      }), (0, Qk.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Qk.jsx)(Pk, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Qk.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Vk === kk.name ? "Copied!" : kk.name
                                    })]
                                  }, kk.anchor);
                                  const Ck = uS(ek, kk);
                                  return (0, Qk.jsxs)("button", {
                                    type: "button",
                                    id: kk.anchor,
                                    className: Tk()("DocsTile", {
                                      Copied: Vk === kk.name
                                    }),
                                    title: `Copy "${kk.name}"`,
                                    onClick: () => {
                                      Gk(kk.name)
                                    },
                                    children: [(0, Qk.jsx)("span", {
                                      className: Tk()("DocsTilePreview", {
                                        Rendered: null !== Ck
                                      }),
                                      children: (0, Qk.jsx)(KS, {
                                        kind: ek,
                                        entry: kk,
                                        assets: wk,
                                        renderedUrl: Ck
                                      })
                                    }), (0, Qk.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Vk === kk.name ? "Copied!" : kk.name
                                    })]
                                  }, kk.anchor)
                                }))
                              })]
                            })
                          }

                          function PS(kk) {
                            let {
                              kind: ek,
                              content: Ck,
                              blocks: Xk
                            } = kk;
                            return (0, Qk.jsx)(Qk.Fragment, {
                              children: pX(ek, Ck, Xk).map(((kk, Ck) => "block" === kk.kind ? (0, Qk.jsx)(SX, {
                                block: kk.block
                              }, Ck) : (0, Qk.jsx)(JS, {
                                kind: ek,
                                names: kk.names,
                                isSongs: kk.isSongs
                              }, Ck)))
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

                          function cS(kk) {
                            let {
                              cards: ek = xS,
                              label: Ck = "Start here"
                            } = kk;
                            const Sk = (0, Xk.useContext)(SC);
                            return (0, Qk.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Ck,
                              children: ek.map((kk => {
                                let {
                                  pageId: ek,
                                  countNoun: Ck
                                } = kk;
                                const Xk = ne(ek);
                                return (0, Qk.jsxs)(wk.d, {
                                  to: re(Sk, Xk),
                                  className: "DocsLandingCard",
                                  children: [(0, Qk.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Qk.jsx)(Pk, {
                                      name: Xk.icon
                                    })
                                  }), (0, Qk.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [Xk.title, Xk.badge && (0, Qk.jsx)(UC, {
                                      label: Xk.badge.label
                                    })]
                                  }), (0, Qk.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Xk.summary
                                  }), Ck && (0, Qk.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Ze(Xk).sections.length, " ", Ck]
                                  })]
                                }, ek)
                              }))
                            })
                          }

                          function AS(kk, ek, Ck) {
                            const Sk = (0, ik.x)(),
                              [Tk, wk] = (0, Xk.useState)(""),
                              [Gk, Vk] = (0, Xk.useState)(null),
                              Yk = (0, Xk.useRef)(null);
                            return (0, Xk.useEffect)((() => {
                              const Xk = (0, rk.o)(Sk.hash),
                                Tk = kk.find((kk => ek(kk) === Xk));
                              if (void 0 !== Tk) Yk.current = Tk, wk(Tk), null === Ck || void 0 === Ck || Ck(), Vk(Tk);
                              else if (null !== Yk.current) {
                                const kk = Yk.current;
                                Yk.current = null, wk((ek => ek === kk ? "" : ek)), Vk(null)
                              }
                            }), [kk, ek, Ck, Sk.hash, Sk.key]), (0, Xk.useEffect)((() => {
                              var kk;
                              null !== Gk && (null === (kk = document.getElementById(ek(Gk))) || void 0 === kk || kk.scrollIntoView({
                                block: "center"
                              }))
                            }), [ek, Gk]), {
                              filter: Tk,
                              setFilter: wk,
                              targetName: Gk
                            }
                          }
                          const yS = 240;

                          function US(kk) {
                            let {
                              faces: ek
                            } = kk;
                            return (0, Qk.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Qk.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${ek.top}")`
                                }
                              }), (0, Qk.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${ek.left}")`
                                }
                              }), (0, Qk.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${ek.right}")`
                                }
                              })]
                            })
                          }

                          function RS(kk) {
                            let {
                              src: ek
                            } = kk;
                            const [Ck, Sk] = (0, Xk.useState)(!1);
                            return Ck ? null : (0, Qk.jsx)("img", {
                              src: ek,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${ek}`), Sk(!0)
                              }
                            })
                          }

                          function lS(kk) {
                            let {
                              kind: ek
                            } = kk;
                            const Ck = VX(ek),
                              Sk = (0, GS.e)(),
                              [wk, ik] = (0, Xk.useState)(null),
                              [Gk, Vk] = (0, Xk.useState)(yS),
                              Yk = (0, Xk.useMemo)((() => Ck.entries.map((kk => kk.name))), [Ck]),
                              dk = (0, Xk.useCallback)((kk => RX(ek, kk)), [ek]),
                              uk = (0, Xk.useCallback)((() => {
                                ik(null)
                              }), []),
                              {
                                filter: Kk,
                                setFilter: Jk,
                                targetName: xk
                              } = AS(Yk, dk, uk),
                              ck = Kk.trim().toLowerCase(),
                              yk = Ck.entries.filter((kk => (!ck || kk.name.toLowerCase().includes(ck)) && (!wk || kk.variants.includes(wk))));
                            return (0, Qk.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Ck.notes.length > 0 && (0, Qk.jsx)("div", {
                                className: "DocsProse",
                                children: Ck.notes.map((kk => (0, Qk.jsx)("p", {
                                  children: kk
                                }, kk)))
                              }), Ck.legend.length > 0 && (0, Qk.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Qk.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Qk.jsx)("thead", {
                                    children: (0, Qk.jsxs)("tr", {
                                      children: [(0, Qk.jsx)("th", {
                                        children: "Code"
                                      }), (0, Qk.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Qk.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Qk.jsx)("tbody", {
                                    children: Ck.legend.map((kk => (0, Qk.jsxs)("tr", {
                                      children: [(0, Qk.jsx)("td", {
                                        children: (0, Qk.jsx)("button", {
                                          type: "button",
                                          className: Tk()("DocsVariantChip", {
                                            Active: wk === kk.code
                                          }),
                                          "aria-pressed": wk === kk.code,
                                          title: `Show only ${ek} with ${kk.meaning} variants`,
                                          onClick: () => {
                                            ik(wk === kk.code ? null : kk.code)
                                          },
                                          children: kk.code
                                        })
                                      }), (0, Qk.jsx)("td", {
                                        children: kk.meaning
                                      }), (0, Qk.jsx)("td", {
                                        children: (0, Qk.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: kk.usage
                                        })
                                      })]
                                    }, kk.code)))
                                  })]
                                })
                              }), Ck.examples.length > 0 && (0, Qk.jsx)(bk, {
                                lang: "text",
                                code: Ck.examples.join("\n")
                              }), (0, Qk.jsx)(YX, {
                                className: "DocsFilterBar",
                                value: Kk,
                                placeholder: `Search ${Ck.entries.length} ${ek}\u2026`,
                                label: `Search ${ek}`,
                                onChange: kk => {
                                  Jk(kk), Vk(yS)
                                },
                                count: ck || wk ? {
                                  visible: yk.length,
                                  total: Ck.entries.length
                                } : null,
                                children: wk && (0, Qk.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    ik(null)
                                  },
                                  children: [wk, " ", (0, Qk.jsx)(Pk, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Qk.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: yk.slice(0, Gk).map((kk => {
                                  const Ck = "blocks" === ek ? null === Sk || void 0 === Sk ? void 0 : Sk.getBlockFaces(kk.name) : null,
                                    Xk = Sk && !Ck ? Sk.getItemTextureUrl(kk.name) : null;
                                  return (0, Qk.jsxs)("div", {
                                    id: RX(ek, kk.name),
                                    className: Tk()("DocsCatalogueTile", {
                                      Linked: kk.name === xk
                                    }),
                                    children: [(0, Qk.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Ck && (0, Qk.jsx)(US, {
                                        faces: Ck
                                      }), Xk && (0, Qk.jsx)(RS, {
                                        src: Xk
                                      })]
                                    }), (0, Qk.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: kk.name
                                    }), kk.variants.length > 0 && (0, Qk.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: kk.variants.map((kk => (0, Qk.jsx)("span", {
                                        children: kk
                                      }, kk)))
                                    }), (0, Qk.jsx)(Ak, {
                                      text: kk.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, kk.name)
                                }))
                              }), yk.length > Gk && (0, Qk.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Vk(yk.length)
                                },
                                children: ["Show all ", yk.length]
                              }), 0 === yk.length && (0, Qk.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", ek, " match."]
                              })]
                            })
                          }
                          var pS = Ck(2153),
                            nS = Ck(764);
                          const fS = .95 * pS.c;

                          function ZS(kk) {
                            return /^\s*```/.test(kk)
                          }

                          function aS(kk, ek) {
                            const Ck = [
                              []
                            ];
                            let Xk = !1;
                            for (const Sk of kk.split("\n")) !Xk && ek(Sk) && Ck.at(-1).length > 0 && Ck.push([]), ZS(Sk) && (Xk = !Xk), Ck.at(-1).push(Sk);
                            return Ck.map((kk => kk.join("\n").trim())).filter(Boolean)
                          }

                          function qS(kk, ek) {
                            const Ck = `${"#".repeat(ek)} `,
                              Xk = [];
                            let Sk = !1;
                            for (const Tk of kk.split("\n")) ZS(Tk) ? Sk = !Sk : !Sk && Tk.startsWith(Ck) && Xk.push(Tk.slice(Ck.length).trim());
                            return Xk
                          }

                          function bS(kk) {
                            const ek = kk.markdown.replace(/^\s*# .*\n/, "").trim();
                            return kk.badge ? `${kk.badge.note}\n\n${ek}` : ek
                          }

                          function rS(kk) {
                            return kk.badge ? `${kk.title} (${kk.badge.label})` : kk.title
                          }
                          class MS {
                            constructor(kk, ek) {
                              this.origin = ek, this.pages = void 0, this.partPaths = new Map;
                              const Ck = kk.map((kk => {
                                const ek = ek => this.resolveLinks(kk, ek).length,
                                  Ck = function(kk, ek) {
                                    const Ck = kk.map((kk => ek(kk.markdown) + 2)),
                                      Xk = Ck.reduce(((kk, ek) => kk + ek), 0),
                                      Sk = Xk / Math.ceil(Xk / fS),
                                      Tk = [];
                                    let wk = 0;
                                    return kk.forEach(((kk, ek) => {
                                      const Xk = Ck[ek];
                                      (0 === Tk.length || wk + Xk > fS || wk + Xk / 2 > Sk) && (Tk.push([]), wk = 0), Tk.at(-1).push(kk), wk += Xk
                                    })), Tk
                                  }(function(kk, ek) {
                                    return aS(kk, (kk => kk.startsWith("## "))).flatMap((kk => {
                                      var Ck;
                                      const Xk = null !== (Ck = qS(kk, 2)[0]) && void 0 !== Ck ? Ck : "";
                                      if (ek(kk) <= fS) return [{
                                        markdown: kk,
                                        section: Xk
                                      }];
                                      let Sk = !1,
                                        Tk = "";
                                      return aS(kk, (kk => {
                                        const ek = Sk && "" !== kk.trim();
                                        return Sk = "" === kk.trim(), ek
                                      })).map((kk => {
                                        var ek;
                                        const Ck = qS(kk, 3),
                                          Sk = kk.startsWith("### ") ? Ck[0] : Tk;
                                        return Tk = null !== (ek = Ck.at(-1)) && void 0 !== ek ? ek : Tk, {
                                          markdown: kk,
                                          section: Xk || Sk
                                        }
                                      }))
                                    }))
                                  }(bS(kk), ek), ek);
                                return {
                                  page: kk,
                                  groups: Ck.length > 1 ? Ck : []
                                }
                              }));
                              for (const {
                                  page: Xk,
                                  groups: Sk
                                }
                                of Ck) Sk.forEach(((kk, ek) => {
                                const Ck = (0, pS.u)(Xk.slug, ek);
                                for (const Sk of kk.flatMap((kk => [...qS(kk.markdown, 2), ...qS(kk.markdown, 3)]))) {
                                  const kk = `${Xk.id}#${(0,rk.p)(Sk)}`;
                                  this.partPaths.has(kk) || this.partPaths.set(kk, Ck)
                                }
                              }));
                              this.pages = Ck.map((kk => {
                                let {
                                  page: ek,
                                  groups: Ck
                                } = kk;
                                return {
                                  page: ek,
                                  path: (0, pS.q)(ek.slug),
                                  markdown: `# ${rS(ek)}\n\n${this.resolveLinks(ek,bS(ek))}\n`,
                                  parts: Ck.map(((kk, Xk) => this.renderPart(ek, kk, Xk, Ck.length)))
                                }
                              }))
                            }
                            url(kk) {
                              return `${this.origin}${kk}`
                            }
                            getPage(kk) {
                              return this.pages.find((ek => ek.page.id === kk))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((kk => (kk.parts.length > 0 ? kk.parts : [{
                                path: kk.path,
                                label: "",
                                markdown: kk.markdown
                              }]).filter((kk => kk.markdown.length > pS.c))))
                            }
                            markdownUrl(kk, ek) {
                              const Ck = ek && this.partPaths.get(`${kk.id}#${ek}`) || (0, pS.q)(kk.slug);
                              return this.url(ek ? `${Ck}#${ek}` : Ck)
                            }
                            resolveLinks(kk, ek) {
                              return ek.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((ek, Ck) => {
                                var Xk;
                                if (Ck.startsWith("/")) return `](${this.url(Ck)})`;
                                const Sk = null !== (Xk = qe(Ck)) && void 0 !== Xk ? Xk : this.samePageTarget(kk, Ck);
                                return Sk ? `](${this.markdownUrl(Sk.page,Sk.anchor)})` : ek
                              }))
                            }
                            samePageTarget(kk, ek) {
                              const Ck = (0, rk.p)(ek.slice(1));
                              return ae(kk, Ck) ? {
                                page: kk,
                                anchor: Ck
                              } : null
                            }
                            renderPart(kk, ek, Ck, Xk) {
                              const Sk = function(kk) {
                                  const ek = kk.map((kk => kk.section)).filter(Boolean);
                                  if (0 === ek.length) return "";
                                  const Ck = ek[0],
                                    Xk = ek.at(-1);
                                  return Ck === Xk ? Ck : `${Ck} to ${Xk}`
                                }(ek),
                                Tk = ek.map((kk => kk.markdown)).join("\n\n"),
                                wk = Sk ? `It covers ${Sk}. ` : "",
                                ik = `Part ${Ck+1} of ${Xk} of [${rS(kk)}](${this.url((0,pS.q)(kk.slug))}). ${wk}[llms.txt](${this.url(pS.f)}) lists every part.`;
                              return {
                                path: (0, pS.u)(kk.slug, Ck),
                                label: Sk,
                                markdown: `# ${rS(kk)}, part ${Ck+1} of ${Xk}\n\n${ik}\n\n${this.resolveLinks(kk,Tk)}\n`
                              }
                            }
                            llmsTxt(kk) {
                              const ek = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${jS(pS.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Ck of pe) {
                                ek.push("", `## ${Ck.title}`, "");
                                for (const kk of Ck.pageIds) {
                                  const Ck = this.getPage(kk),
                                    {
                                      page: Xk,
                                      parts: Sk
                                    } = Ck,
                                    Tk = `About ${jS(Ck.markdown.length)} tokens${Sk.length>0?`, in ${Sk.length} parts:`:"."}`;
                                  ek.push(`- [${rS(Xk)}](${this.url(Ck.path)}): ${Xk.summary} ${Tk}`), Sk.forEach(((kk, Ck) => {
                                    ek.push(`  - [Part ${Ck+1}${kk.label?`: ${kk.label}`:""}](${this.url(kk.path)})`)
                                  }))
                                }
                              }
                              return ek.push("", "## Optional", "", `- [Every page in one file](${this.url(pS.e)}): About ${jS(kk.length)} tokens, for a model with a large context window.`, ""), ek.join("\n")
                            }
                            llmsFullTxt() {
                              return pe.flatMap((kk => kk.pageIds.map((kk => this.getPage(kk).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const kk = this.llmsFullTxt(),
                                ek = this.llmsTxt(kk),
                                Ck = new Map([
                                  [pS.k, ek],
                                  [pS.f, ek],
                                  [pS.e, kk]
                                ]);
                              for (const Xk of this.pages) {
                                Ck.set(Xk.path, Xk.markdown);
                                for (const kk of Xk.parts) Ck.set(kk.path, kk.markdown)
                              }
                              return Ck
                            }
                          }

                          function jS(kk) {
                            return `${Math.max(1,Math.round(kk/4e3))}K`
                          }
                          let LS = null;

                          function zS() {
                            return LS ??= new MS(le, nS.e), LS
                          }
                          var hS = Ck(8635);
                          const DS = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: hS.j
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: we,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${pS.g} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function ES(kk, ek) {
                            const Ck = new Set;
                            return pe.flatMap((Xk => {
                              if (Xk.section === kk) return [{
                                key: Xk.title,
                                title: Xk.title,
                                links: Xk.pageIds.map((kk => ({
                                  pageId: kk
                                })))
                              }];
                              const Sk = DS[Xk.section];
                              return Ck.has(Xk.section) || ek && !Sk.inStudio ? [] : (Ck.add(Xk.section), [{
                                key: Xk.section,
                                title: Sk.groupTitle,
                                links: [{
                                  pageId: Sk.landingPageId,
                                  label: Sk.linkTitle
                                }]
                              }])
                            }))
                          }
                          const sS = [hS.g, hS.n];

                          function IS(kk) {
                            return zS().getPage(kk.id).parts.length > 0 ? `Read ${pS.g}, then the parts of ${DS[kk.section].promptOwner} ${kk.title} page it lists, so I can ask questions about it.` : `Read ${nS.e}${(0,pS.q)(kk.slug)} so I can ask questions about it. ${DS[kk.section].promptIndex}`
                          }

                          function tS(kk) {
                            let {
                              page: ek
                            } = kk;
                            const [Ck, Xk] = ck();
                            return (0, Qk.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Qk.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Xk(zS().getPage(ek.id).markdown)
                                },
                                children: [(0, Qk.jsx)(Pk, {
                                  name: !1 === (null === Ck || void 0 === Ck ? void 0 : Ck.failed) ? "check" : "copy"
                                }), (0, Qk.jsx)("span", {
                                  children: Ck ? Ck.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), sS.map((kk => (0, Qk.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, hS.e)(kk, IS(ek)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Qk.jsx)(Pk, {
                                  name: "external-link"
                                }), (0, Qk.jsxs)("span", {
                                  children: ["Open in ", kk.name]
                                })]
                              }, kk.name)))]
                            })
                          }
                          var WS = Ck(8639);

                          function HS(kk) {
                            let {
                              label: ek,
                              min: Ck,
                              max: Xk,
                              step: Sk,
                              low: Tk,
                              high: wk,
                              onChange: ik
                            } = kk;
                            return (0, Qk.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Qk.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Qk.jsx)("span", {
                                  children: ek
                                }), (0, Qk.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Tk === wk ? Tk : `${Tk}\u2013${wk}`
                                })]
                              }), (0, Qk.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Qk.jsx)("input", {
                                  type: "range",
                                  min: Ck,
                                  max: Xk,
                                  step: Sk,
                                  value: Math.min(Xk, Tk),
                                  "aria-label": `Minimum ${ek.toLowerCase()}`,
                                  onChange: kk => {
                                    const ek = Number(kk.target.value);
                                    ik(ek, Math.max(ek, wk))
                                  }
                                }), (0, Qk.jsx)("input", {
                                  type: "range",
                                  min: Ck,
                                  max: Xk,
                                  step: Sk,
                                  value: Math.min(Xk, wk),
                                  "aria-label": `Maximum ${ek.toLowerCase()}`,
                                  onChange: kk => {
                                    const ek = Number(kk.target.value);
                                    ik(Math.min(ek, Tk), ek)
                                  }
                                })]
                              })]
                            })
                          }

                          function vS(kk) {
                            let {
                              label: ek,
                              min: Ck,
                              max: Xk,
                              step: Sk,
                              value: Tk,
                              onChange: wk,
                              format: ik = String
                            } = kk;
                            return (0, Qk.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Qk.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Qk.jsx)("span", {
                                  children: ek
                                }), (0, Qk.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: ik(Tk)
                                })]
                              }), (0, Qk.jsx)("input", {
                                type: "range",
                                min: Ck,
                                max: Xk,
                                step: Sk,
                                value: Math.min(Xk, Math.max(Ck, Tk)),
                                "aria-label": ek,
                                onChange: kk => {
                                  wk(Number(kk.target.value))
                                }
                              })]
                            })
                          }

                          function mS(kk) {
                            let {
                              opts: ek,
                              onChange: Ck
                            } = kk;
                            const Xk = ek.colorGradients;
                            if (!jX(Xk)) return (0, Qk.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Qk.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Qk.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Qk.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Xk.map(((kk, ek) => (0, Qk.jsx)("input", {
                                  type: "color",
                                  value: (0, WS.e)(kk.color),
                                  "aria-label": `Colour ${ek+1}`,
                                  onChange: kk => {
                                    const Sk = [...Xk];
                                    Sk[ek] = {
                                      color: (0, WS.b)(kk.target.value)
                                    }, Ck(Sk)
                                  }
                                }, ek)))
                              })]
                            });
                            const Sk = (kk, ek) => {
                              const Sk = [...Xk];
                              Sk[kk] = ek, Ck(Sk)
                            };
                            return (0, Qk.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Qk.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Qk.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Qk.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Xk.map(((kk, ek) => {
                                var Ck;
                                const Xk = null !== (Ck = kk.maxColor) && void 0 !== Ck ? Ck : kk.minColor;
                                return (0, Qk.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Qk.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * kk.timeFraction), "%"]
                                  }), (0, Qk.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,WS.e)(kk.minColor)}, ${(0,WS.e)(Xk)})`
                                    }
                                  }), (0, Qk.jsx)("input", {
                                    type: "color",
                                    value: (0, WS.e)(kk.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*kk.timeFraction)}%`,
                                    onChange: Ck => {
                                      Sk(ek, {
                                        ...kk,
                                        minColor: [...(0, WS.b)(Ck.target.value), kk.minColor[3]]
                                      })
                                    }
                                  }), (0, Qk.jsx)("input", {
                                    type: "color",
                                    value: (0, WS.e)(Xk),
                                    "aria-label": `Maximum colour at ${Math.round(100*kk.timeFraction)}%`,
                                    onChange: Ck => {
                                      Sk(ek, {
                                        ...kk,
                                        maxColor: [...(0, WS.b)(Ck.target.value), Xk[3]]
                                      })
                                    }
                                  })]
                                }, ek)
                              }))]
                            })
                          }
                          const OS = [-.5, -.5, -.5],
                            gS = [.5, .5, .5],
                            NS = [0, 1, 2, 3, 4, 5, 6, 7].map((kk => [1 & kk ? gS[0] : OS[0], 2 & kk ? gS[1] : OS[1], 4 & kk ? gS[2] : OS[2]]));class BS {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(kk, ek, Ck, Xk) {
                              const Sk = Math.round(31 * ek),
                                Tk = Math.round(31 * Ck),
                                wk = Math.round(31 * Xk),
                                ik = `${Sk}|${Tk}|${wk}`;
                              let Gk = this.tints.get(kk);
                              (!Gk || Gk.size > 2e3) && (Gk = new Map, this.tints.set(kk, Gk));
                              let Vk = Gk.get(ik);
                              if (Vk) return Vk;
                              Vk = document.createElement("canvas"), Vk.width = kk.naturalWidth || 16, Vk.height = kk.naturalHeight || 16;
                              const Yk = Vk.getContext("2d");
                              return Yk ? (Yk.imageSmoothingEnabled = !1, Yk.drawImage(kk, 0, 0, Vk.width, Vk.height), Yk.globalCompositeOperation = "multiply", Yk.fillStyle = `rgb(${Sk/31*255}, ${Tk/31*255}, ${wk/31*255})`, Yk.fillRect(0, 0, Vk.width, Vk.height), Yk.globalCompositeOperation = "destination-in", Yk.drawImage(kk, 0, 0, Vk.width, Vk.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Gk.set(ik, Vk), Vk
                            }
                          }

                          function FS(kk) {
                            let {
                              opts: ek,
                              textureUrl: Ck,
                              burst: Sk,
                              paused: Tk
                            } = kk;
                            const wk = (0, Xk.useRef)(null),
                              ik = (0, Xk.useRef)(ek);
                            ik.current = ek;
                            const Gk = (0, Xk.useRef)(Tk);
                            Gk.current = Tk;
                            const Vk = (0, Xk.useRef)(null),
                              Yk = (0, Xk.useRef)(null),
                              dk = (0, Xk.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(kk) {
                                let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Ck = [-.5, -.5, -.5],
                                  Xk = [.5, .5, .5];
                                let Sk = .5;
                                for (let Tk = 0; Tk < 40; Tk++) {
                                  const Tk = zX(kk, Ck, Xk, ek),
                                    wk = Math.max(Tk.life / 30, .001);
                                  for (; EX(Tk, kk.gravity, wk);) Sk = Math.max(Sk, Math.hypot(Tk.pos[0], Tk.pos[1], Tk.pos[2]) + Tk.size / 2)
                                }
                                return Sk
                              }(ek)))), [ek]),
                              uk = (0, Xk.useRef)(dk);
                            return uk.current = dk, (0, Xk.useEffect)((() => {
                              if (Vk.current = null, !Ck) return;
                              const kk = new Image;
                              let ek = !1;
                              return kk.onload = () => {
                                ek || (Vk.current = kk)
                              }, kk.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Ck}`)
                              }, kk.src = Ck, () => {
                                ek = !0
                              }
                            }), [Ck]), (0, Xk.useEffect)((() => {
                              var kk;
                              null === (kk = Yk.current) || void 0 === kk || kk.call(Yk)
                            }), [ek, Sk]), (0, Xk.useEffect)((() => {
                              const kk = wk.current,
                                ek = null === kk || void 0 === kk ? void 0 : kk.getContext("2d");
                              if (!kk || !ek) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Ck = new BS;
                              let Xk = [],
                                Sk = 0,
                                Tk = -.7,
                                dk = uk.current,
                                Kk = performance.now(),
                                Qk = 0,
                                Jk = !0,
                                Pk = null;
                              const xk = () => {
                                const kk = ik.current,
                                  ek = Math.min(400, Math.max(0, Math.ceil(kk.manualEmitCount)));
                                Xk = [];
                                for (let Ck = 0; Ck < ek; Ck++) Xk.push(zX(kk, OS, gS, Math.random));
                                Sk = 0
                              };
                              Yk.current = xk, xk();
                              const ck = wk => {
                                Qk = requestAnimationFrame(ck);
                                const Yk = Math.min(.05, (wk - Kk) / 1e3);
                                if (Kk = wk, !Jk) return;
                                const Ak = window.devicePixelRatio || 1,
                                  yk = Math.round(kk.clientWidth * Ak),
                                  Uk = Math.round(kk.clientHeight * Ak);
                                if (0 === yk || 0 === Uk) return;
                                kk.width === yk && kk.height === Uk || (kk.width = yk, kk.height = Uk);
                                const Rk = ik.current;
                                null === Pk && (Tk += .18 * Yk), dk += (uk.current - dk) * Math.min(1, 4 * Yk);
                                const lk = .6 * Yk;
                                Xk = Xk.filter((kk => EX(kk, Rk.gravity, lk))), 0 !== Xk.length || Gk.current || (Sk += Yk, Sk > .6 && xk());
                                const pk = function(kk, ek, Ck, Xk) {
                                  const Sk = 3.2 * Xk,
                                    Tk = .44 * Math.min(kk, ek) * Sk / Xk,
                                    wk = Math.cos(Ck),
                                    ik = Math.sin(Ck),
                                    Gk = Math.cos(.42),
                                    Vk = Math.sin(.42);
                                  return (Ck, Xk, Yk) => {
                                    const dk = Ck * ik + Yk * wk,
                                      uk = Sk - (Xk * Vk + dk * Gk);
                                    if (uk < .05) return null;
                                    const Kk = Tk / uk;
                                    return {
                                      x: kk / 2 + (Ck * wk - Yk * ik) * Kk,
                                      y: ek / 2 - (Xk * Gk - dk * Vk) * Kk,
                                      scale: Kk,
                                      depth: uk
                                    }
                                  }
                                }(yk, Uk, Tk, dk);
                                ! function(kk, ek, Ck, Xk, Sk) {
                                  const Tk = kk.createLinearGradient(0, 0, 0, Ck);
                                  Tk.addColorStop(0, "#23262d"), Tk.addColorStop(1, "#16181c"), kk.globalCompositeOperation = "source-over", kk.globalAlpha = 1, kk.fillStyle = Tk, kk.fillRect(0, 0, ek, Ck);
                                  const wk = (ek, Ck) => {
                                      const Sk = Xk(ek[0], ek[1], ek[2]),
                                        Tk = Xk(Ck[0], Ck[1], Ck[2]);
                                      Sk && Tk && (kk.beginPath(), kk.moveTo(Sk.x, Sk.y), kk.lineTo(Tk.x, Tk.y), kk.stroke())
                                    },
                                    ik = Math.ceil(Sk) + 1,
                                    Gk = OS[1];
                                  kk.lineWidth = 1, kk.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Vk = -ik; Vk <= ik; Vk++) wk([Vk + .5, Gk, .5 - ik], [Vk + .5, Gk, ik + .5]), wk([.5 - ik, Gk, Vk + .5], [ik + .5, Gk, Vk + .5]);
                                  kk.strokeStyle = "rgba(255, 255, 255, 0.28)", kk.setLineDash([4, 4]);
                                  for (const Vk of NS)
                                    for (const kk of NS) {
                                      const ek = [0, 1, 2].filter((ek => Vk[ek] !== kk[ek]));
                                      1 === ek.length && Vk[ek[0]] < kk[ek[0]] && wk(Vk, kk)
                                    }
                                  kk.setLineDash([])
                                }(ek, yk, Uk, pk, dk);
                                const nk = Vk.current,
                                  fk = Xk.map((kk => ({
                                    particle: kk,
                                    at: pk(kk.pos[0], kk.pos[1], kk.pos[2])
                                  }))).filter((kk => null !== kk.at)).sort(((kk, ek) => ek.at.depth - kk.at.depth));
                                ek.imageSmoothingEnabled = !1;
                                for (const kk of function(kk) {
                                    switch (kk) {
                                      case aX.c.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case aX.c.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case aX.c.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case aX.c.MultiplyAdd:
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
                                  }(Rk.blendMode)) {
                                  ek.globalCompositeOperation = kk.operation;
                                  for (const {
                                      particle: Xk,
                                      at: Sk
                                    }
                                    of fk) {
                                    const [Tk, wk, ik, Gk] = DX(Xk), Vk = Math.max(1, Xk.size * Sk.scale);
                                    ek.globalAlpha = kk.usesAlpha ? Math.min(1, Math.max(0, Gk)) : 1, nk ? ek.drawImage(Ck.get(nk, Tk, wk, ik), Sk.x - Vk / 2, Sk.y - Vk / 2, Vk, Vk) : (ek.fillStyle = `rgb(${255*Tk}, ${255*wk}, ${255*ik})`, ek.fillRect(Sk.x - Vk / 2, Sk.y - Vk / 2, Vk, Vk))
                                  }
                                }
                                ek.globalCompositeOperation = "source-over", ek.globalAlpha = 1
                              };
                              Qk = requestAnimationFrame(ck);
                              const Ak = new IntersectionObserver((kk => {
                                let [ek] = kk;
                                Jk = ek.isIntersecting
                              }));
                              Ak.observe(kk);
                              const yk = ek => {
                                  Pk = ek.clientX, kk.setPointerCapture(ek.pointerId)
                                },
                                Uk = kk => {
                                  null !== Pk && (Tk += .01 * (kk.clientX - Pk), Pk = kk.clientX)
                                },
                                Rk = () => {
                                  Pk = null
                                };
                              return kk.addEventListener("pointerdown", yk), kk.addEventListener("pointermove", Uk), kk.addEventListener("pointerup", Rk), kk.addEventListener("pointercancel", Rk), () => {
                                cancelAnimationFrame(Qk), Ak.disconnect(), Yk.current = null, kk.removeEventListener("pointerdown", yk), kk.removeEventListener("pointermove", Uk), kk.removeEventListener("pointerup", Rk), kk.removeEventListener("pointercancel", Rk)
                              }
                            }), []), (0, Qk.jsx)("canvas", {
                              ref: wk,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${ek.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const ko = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            eo = [{
                              mode: aX.c.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: aX.c.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: aX.c.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: aX.c.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: aX.c.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Co = (0, Xk.forwardRef)((function(kk, ek) {
                              var Ck, Sk;
                              let {
                                textures: wk
                              } = kk;
                              const ik = (0, GS.e)(),
                                Gk = (0, Xk.useRef)(null),
                                [Vk, Yk] = (0, Xk.useState)(bX),
                                [dk, uk] = (0, Xk.useState)("example"),
                                [Kk, Jk] = (0, Xk.useState)(0),
                                [xk, ck] = (0, Xk.useState)(!1),
                                yk = kk => {
                                  const ek = "example" === kk ? bX : qX(kk);
                                  ek && (Yk(ek), uk(kk))
                                };
                              (0, Xk.useImperativeHandle)(ek, (() => ({
                                preview: kk => {
                                  var ek;
                                  yk(kk), null === (ek = Gk.current) || void 0 === ek || ek.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Uk = kk => {
                                  Yk({
                                    ...Vk,
                                    ...kk
                                  }), uk(null)
                                },
                                Rk = function(kk, ek) {
                                  if (null !== ek) return `${WX}    presetId: "${ek}",\n${HX}\n})`;
                                  const Ck = kk.velocityGradients.map((kk => `        {\n            timeFraction: ${sX(kk.timeFraction)},\n            factor: ${sX(kk.factor)},\n            factor2: ${sX(kk.factor2)},\n        },`)),
                                    Xk = [`    dir1: ${IX(kk.dir1)},`, `    dir2: ${IX(kk.dir2)},`, HX, `    texture: "${kk.texture}",`, `    minLifeTime: ${sX(kk.minLifeTime)},`, `    maxLifeTime: ${sX(kk.maxLifeTime)},`, `    minEmitPower: ${sX(kk.minEmitPower)},`, `    maxEmitPower: ${sX(kk.maxEmitPower)},`, `    minSize: ${sX(kk.minSize)},`, `    maxSize: ${sX(kk.maxSize)},`, `    manualEmitCount: ${sX(kk.manualEmitCount)},`, `    gravity: ${IX(kk.gravity)},`, `    colorGradients: ${tX(kk.colorGradients,"    ")},`, `    velocityGradients: ${Ck.length>0?`[\n${Ck.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${sX(kk.blendMode)},`];
                                  return void 0 !== kk.hideDist && Xk.push(`    hideDist: ${sX(kk.hideDist)},`), `${WX}${Xk.join("\n")}\n})`
                                }(Vk, null === dk || "example" === dk ? null : dk),
                                lk = wk.includes(Vk.texture) ? wk : [...wk, Vk.texture];
                              return (0, Qk.jsxs)("section", {
                                ref: Gk,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Qk.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Qk.jsxs)("div", {
                                    children: [(0, Qk.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Qk.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Qk.jsx)(Ak, {
                                    text: Rk,
                                    label: "Copy code"
                                  })]
                                }), (0, Qk.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Qk.jsx)("button", {
                                    type: "button",
                                    className: Tk()("DocsVariantChip", {
                                      Active: "example" === dk
                                    }),
                                    onClick: () => {
                                      yk("example")
                                    },
                                    children: "Example"
                                  }), ko.filter((kk => null !== qX(kk))).map((kk => (0, Qk.jsx)("button", {
                                    type: "button",
                                    className: Tk()("DocsVariantChip", {
                                      Active: dk === kk
                                    }),
                                    onClick: () => {
                                      yk(kk)
                                    },
                                    children: kk
                                  }, kk))), (0, Qk.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== dk && void 0 !== dk ? dk : "custom",
                                    "aria-label": "Preset",
                                    onChange: kk => {
                                      yk(kk.target.value)
                                    },
                                    children: [(0, Qk.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === dk && (0, Qk.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), ZX.d.map((kk => (0, Qk.jsx)("option", {
                                      value: kk,
                                      children: kk
                                    }, kk)))]
                                  })]
                                }), (0, Qk.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Qk.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Qk.jsx)(FS, {
                                      opts: Vk,
                                      textureUrl: null !== (Ck = null === ik || void 0 === ik ? void 0 : ik.getParticleTextureUrl(Vk.texture)) && void 0 !== Ck ? Ck : null,
                                      burst: Kk,
                                      paused: xk
                                    }), (0, Qk.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Qk.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Jk(Kk + 1)
                                        },
                                        children: [(0, Qk.jsx)(Pk, {
                                          name: "replay"
                                        }), (0, Qk.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Qk.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": xk,
                                        onClick: () => {
                                          ck(!xk)
                                        },
                                        children: [(0, Qk.jsx)(Pk, {
                                          name: xk ? "play" : "pause"
                                        }), (0, Qk.jsx)("span", {
                                          children: xk ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Qk.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Qk.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Qk.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Qk.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Qk.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Vk.texture
                                        })]
                                      }), (0, Qk.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: lk.map((kk => {
                                          var ek;
                                          const Ck = null !== (ek = null === ik || void 0 === ik ? void 0 : ik.getParticleTextureUrl(kk)) && void 0 !== ek ? ek : null;
                                          return (0, Qk.jsx)("button", {
                                            type: "button",
                                            className: Tk()("DocsParticleTexture", {
                                              Active: Vk.texture === kk
                                            }),
                                            title: kk,
                                            "aria-label": kk,
                                            "aria-pressed": Vk.texture === kk,
                                            onClick: () => {
                                              Uk({
                                                texture: kk
                                              })
                                            },
                                            children: Ck ? (0, Qk.jsx)("img", {
                                              src: Ck,
                                              alt: ""
                                            }) : (0, Qk.jsx)(Pk, {
                                              name: "image"
                                            })
                                          }, kk)
                                        }))
                                      })]
                                    }), (0, Qk.jsx)(vS, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Vk.manualEmitCount,
                                      onChange: kk => {
                                        Uk({
                                          manualEmitCount: kk
                                        })
                                      }
                                    }), (0, Qk.jsx)(HS, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Vk.minLifeTime,
                                      high: Vk.maxLifeTime,
                                      onChange: (kk, ek) => {
                                        Uk({
                                          minLifeTime: kk,
                                          maxLifeTime: ek
                                        })
                                      }
                                    }), (0, Qk.jsx)(HS, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Vk.minEmitPower,
                                      high: Vk.maxEmitPower,
                                      onChange: (kk, ek) => {
                                        Uk({
                                          minEmitPower: kk,
                                          maxEmitPower: ek
                                        })
                                      }
                                    }), (0, Qk.jsx)(HS, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Vk.minSize,
                                      high: Vk.maxSize,
                                      onChange: (kk, ek) => {
                                        Uk({
                                          minSize: kk,
                                          maxSize: ek
                                        })
                                      }
                                    }), (0, Qk.jsx)(vS, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Sk = Vk.gravity[1]) && void 0 !== Sk ? Sk : 0,
                                      onChange: kk => {
                                        var ek, Ck;
                                        Uk({
                                          gravity: [null !== (ek = Vk.gravity[0]) && void 0 !== ek ? ek : 0, kk, null !== (Ck = Vk.gravity[2]) && void 0 !== Ck ? Ck : 0]
                                        })
                                      }
                                    }), (0, Qk.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Qk.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Qk.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Qk.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Vk.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: kk => {
                                          Uk({
                                            blendMode: Number(kk.target.value)
                                          })
                                        },
                                        children: eo.map((kk => {
                                          let {
                                            mode: ek,
                                            label: Ck
                                          } = kk;
                                          return (0, Qk.jsx)("option", {
                                            value: ek,
                                            children: Ck
                                          }, ek)
                                        }))
                                      })]
                                    }), (0, Qk.jsx)(mS, {
                                      opts: Vk,
                                      onChange: kk => {
                                        Uk({
                                          colorGradients: kk
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Qk.jsx)(bk, {
                                  code: Rk,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Xo = Ck(8647),
                            So = Ck(2721);

                          function oo(kk, ek) {
                            return kk ? Xo.e.includes(ek) ? kk.getIngameIconUrl(ek) : kk.getItemIconUrl(ek) : null
                          }

                          function To(kk) {
                            var ek, Ck, Xk;
                            let {
                              part: Sk,
                              assets: wk
                            } = kk;
                            const ik = oo(wk, Sk.icon),
                              Gk = null !== (ek = null === (Ck = Sk.style) || void 0 === Ck ? void 0 : Ck.fontSize) && void 0 !== ek ? ek : "1.8em",
                              Vk = (0, ZC.zc)(Sk.style);
                            return (0, Qk.jsxs)("span", {
                              className: Tk()("DocsBloxdTextIcon", {
                                Missing: !ik
                              }),
                              style: {
                                width: Gk,
                                height: Gk,
                                opacity: null === (Xk = Sk.style) || void 0 === Xk ? void 0 : Xk.opacity
                              },
                              title: ik ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [ik && Vk && (0, Qk.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Vk,
                                  maskImage: `url("${ik}")`,
                                  WebkitMaskImage: `url("${ik}")`
                                }
                              }), ik ? (0, Qk.jsx)("img", {
                                src: ik,
                                alt: "",
                                className: Tk()({
                                  Tinted: Vk
                                })
                              }) : (0, Qk.jsx)(Pk, {
                                name: "image"
                              })]
                            })
                          }

                          function wo(kk) {
                            let {
                              parts: ek,
                              className: Ck
                            } = kk;
                            const Xk = (0, GS.e)(),
                              Sk = [];
                            let wk = [];
                            const ik = kk => {
                              wk.length > 0 && (Sk.push((0, Qk.jsx)(So.c, {
                                text: wk
                              }, `run-${kk}`)), wk = [])
                            };
                            return ek.forEach(((kk, ek) => {
                              "icon" !== MC(kk) || qC(kk.icon) ? wk.push(kk) : (ik(ek), Sk.push((0, Qk.jsx)(To, {
                                part: kk,
                                assets: Xk
                              }, `icon-${ek}`)))
                            })), ik(ek.length), (0, Qk.jsx)("div", {
                              className: Tk()("DocsStyledTextPreview", Ck),
                              children: Sk
                            })
                          }
                          const io = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Go = null;

                          function Vo(kk) {
                            if (Go ??= document.createElement("canvas").getContext("2d"), !Go) return "#000000";
                            Go.fillStyle = "#000000", Go.fillStyle = kk;
                            const ek = Go.fillStyle;
                            return ek.startsWith("#") ? ek : "#000000"
                          }

                          function Yo(kk) {
                            let {
                              value: ek,
                              label: Ck,
                              onChange: Xk
                            } = kk;
                            return (0, Qk.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Qk.jsx)("input", {
                                type: "color",
                                value: Vo(ek),
                                "aria-label": `${Ck} picker`,
                                onChange: kk => {
                                  Xk(kk.target.value)
                                }
                              }), (0, Qk.jsx)("input", {
                                type: "text",
                                value: ek,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Ck,
                                spellCheck: !1,
                                onChange: kk => {
                                  Xk(kk.target.value)
                                }
                              })]
                            })
                          }

                          function uo(kk) {
                            let {
                              value: ek,
                              fontAwesomeIcons: Ck,
                              onChange: Sk
                            } = kk;
                            const wk = (0, GS.e)(),
                              [ik, Gk] = (0, Xk.useState)(qC(ek) ? "fontAwesome" : "bloxd"),
                              [Vk, Yk] = (0, Xk.useState)(""),
                              dk = Vk.trim().toLowerCase(),
                              uk = "bloxd" === ik ? Xo.e : Ck,
                              Kk = dk ? uk.filter((kk => kk.toLowerCase().includes(dk))) : uk;
                            return (0, Qk.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Qk.jsx)("input", {
                                type: "text",
                                value: ek,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: kk => {
                                  Sk(kk.target.value)
                                }
                              }), (0, Qk.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Qk.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((kk => (0, Qk.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": ik === kk,
                                    className: Tk()("DocsVariantChip", {
                                      Active: ik === kk
                                    }),
                                    onClick: () => {
                                      Gk(kk)
                                    },
                                    children: "bloxd" === kk ? `Bloxd icons (${Xo.e.length})` : `Font Awesome (${Ck.length})`
                                  }, kk))), (0, Qk.jsx)("input", {
                                    type: "search",
                                    value: Vk,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: kk => {
                                      Yk(kk.target.value)
                                    }
                                  })
                                ]
                              }), (0, Qk.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Kk.map((kk => {
                                  const Ck = "bloxd" === ik ? oo(wk, kk) : null;
                                  return (0, Qk.jsx)("button", {
                                    type: "button",
                                    title: kk,
                                    "aria-label": kk,
                                    "aria-pressed": kk === ek,
                                    className: Tk()("DocsIconPickerOption", {
                                      Active: kk === ek
                                    }),
                                    onClick: () => {
                                      Sk(kk)
                                    },
                                    children: "fontAwesome" === ik ? (0, Qk.jsx)(dX.c, {
                                      name: kk
                                    }) : Ck ? (0, Qk.jsx)("img", {
                                      src: Ck,
                                      alt: ""
                                    }) : (0, Qk.jsx)(Pk, {
                                      name: "image"
                                    })
                                  }, kk)
                                })), 0 === Kk.length && (0, Qk.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Vk, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Ko(kk) {
                            let {
                              property: ek,
                              value: Ck,
                              fontAwesomeIcons: Xk,
                              onChange: Sk
                            } = kk;
                            const {
                              field: Tk,
                              label: wk
                            } = ek, ik = kk => "" !== kk || ek.isRequired ? kk : void 0;
                            switch (Tk.kind) {
                              case "text":
                                return Tk.multiline ? (0, Qk.jsx)("textarea", {
                                  value: String(null !== Ck && void 0 !== Ck ? Ck : ""),
                                  rows: 2,
                                  "aria-label": wk,
                                  onChange: kk => {
                                    Sk(kk.target.value)
                                  }
                                }) : (0, Qk.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Ck && void 0 !== Ck ? Ck : ""),
                                  "aria-label": wk,
                                  onChange: kk => {
                                    Sk(ik(kk.target.value))
                                  }
                                });
                              case "size":
                                return (0, Qk.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Ck && void 0 !== Ck ? Ck : ""),
                                  placeholder: ek.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": wk,
                                  spellCheck: !1,
                                  onChange: kk => {
                                    Sk(ik(kk.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Qk.jsx)(Yo, {
                                  value: String(null !== Ck && void 0 !== Ck ? Ck : ""),
                                  label: wk,
                                  onChange: kk => {
                                    Sk(ik(kk))
                                  }
                                });
                              case "colours": {
                                const kk = Array.isArray(Ck) ? Ck : [],
                                  ek = kk => {
                                    Sk(kk.length > 0 ? kk : void 0)
                                  };
                                return (0, Qk.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [kk.map(((Ck, Xk) => (0, Qk.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Qk.jsx)(Yo, {
                                      value: Ck,
                                      label: `${wk} ${Xk+1}`,
                                      onChange: Ck => {
                                        ek(kk.map(((kk, ek) => ek === Xk ? Ck : kk)))
                                      }
                                    }), (0, Qk.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Xk+1}`,
                                      onClick: () => {
                                        ek(kk.filter(((kk, ek) => ek !== Xk)))
                                      },
                                      children: (0, Qk.jsx)(Pk, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Xk))), (0, Qk.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Ck;
                                      ek([...kk, null !== (Ck = kk.at(-1)) && void 0 !== Ck ? Ck : "#ffffff"])
                                    },
                                    children: [(0, Qk.jsx)(Pk, {
                                      name: "plus"
                                    }), 0 === kk.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Gk;
                                const kk = "number" === typeof Ck ? Ck : Number(null !== (Gk = ek.defaultText) && void 0 !== Gk ? Gk : 0);
                                return (0, Qk.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Qk.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: kk,
                                    "aria-label": wk,
                                    onChange: kk => {
                                      Sk(Number(kk.target.value))
                                    }
                                  }), (0, Qk.jsx)("output", {
                                    children: kk.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Qk.jsxs)("select", {
                                  value: String(null !== Ck && void 0 !== Ck ? Ck : ""),
                                  "aria-label": wk,
                                  onChange: kk => {
                                    Sk(ik(kk.target.value))
                                  },
                                  children: [!ek.isRequired && (0, Qk.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", ek.defaultText, ")"]
                                  }), Tk.options.map((kk => (0, Qk.jsx)("option", {
                                    value: kk,
                                    children: kk
                                  }, kk)))]
                                });
                              case "icon":
                                return (0, Qk.jsx)(uo, {
                                  value: String(null !== Ck && void 0 !== Ck ? Ck : ""),
                                  fontAwesomeIcons: Xk,
                                  onChange: Sk
                                })
                            }
                          }

                          function Qo(kk) {
                            let ek;
                            try {
                              ek = JSON.parse(kk)
                            } catch (Ck) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Ck.message}`
                              }
                            }
                            return mC(ek) ? {
                              part: ek,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Jo(kk) {
                            let {
                              parts: ek,
                              index: Ck,
                              fontAwesomeIcons: Sk,
                              onChange: Tk,
                              pD: wk,
                              onClose: ik
                            } = kk;
                            const Gk = (0, Xk.useContext)(TC),
                              Yk = (0, Xk.useRef)(null),
                              dk = ek[Ck],
                              uk = MC(dk),
                              [Kk, Jk] = (0, Xk.useState)((() => JSON.stringify(dk, null, 2))),
                              xk = (0, Xk.useMemo)((() => "other" === uk ? Qo(Kk).error : null), [uk, Kk]);
                            (0, Xk.useEffect)((() => {
                              var kk;
                              null === (kk = Yk.current) || void 0 === kk || kk.focus()
                            }), []);
                            const ck = (0, Qk.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: kk => {
                                kk.target === kk.currentTarget && ik()
                              },
                              children: (0, Qk.jsxs)("div", {
                                ref: Yk,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Ck+1}: ${bC[uk]}`,
                                tabIndex: -1,
                                onKeyDown: kk => {
                                  "Escape" === kk.key ? (kk.stopPropagation(), ik()) : "Tab" === kk.key && Yk.current && function(kk, ek) {
                                    const Ck = Array.from(kk.querySelectorAll(CC.b)),
                                      Xk = Ck[0],
                                      Sk = Ck.at(-1);
                                    if (!Xk || !Sk) return;
                                    const Tk = document.activeElement;
                                    !ek.shiftKey || Tk !== Xk && Tk !== kk ? ek.shiftKey || Tk !== Sk || (ek.preventDefault(), Xk.focus()) : (ek.preventDefault(), Sk.focus())
                                  }(Yk.current, kk)
                                },
                                children: [(0, Qk.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Qk.jsxs)("div", {
                                    children: [(0, Qk.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Ck + 1]
                                    }), (0, Qk.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: bC[uk]
                                    })]
                                  }), (0, Qk.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: ik,
                                    children: (0, Qk.jsx)(Pk, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Qk.jsx)(wo, {
                                  parts: ek,
                                  className: "DocsTextDialogPreview"
                                }), (0, Qk.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === uk ? (0, Qk.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Qk.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Qk.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Kk,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: kk => {
                                        Jk(kk.target.value);
                                        const ek = Qo(kk.target.value);
                                        null !== ek.part && Tk(ek.part)
                                      }
                                    }), xk && (0, Qk.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: xk
                                    })]
                                  }) : LC[uk].map((kk => {
                                    const ek = hC(dk, kk.path),
                                      Ck = kk.isRequired ? JSON.stringify(EC(dk, kk.path)) === JSON.stringify(dk) : void 0 === ek;
                                    return (0, Qk.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Qk.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Qk.jsx)("span", {
                                          children: kk.label
                                        }), (0, Qk.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Ck,
                                          "aria-label": `Reset ${kk.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Tk(EC(dk, kk.path))
                                          },
                                          children: [(0, Qk.jsx)(Pk, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Qk.jsx)(Ko, {
                                        property: kk,
                                        value: ek,
                                        fontAwesomeIcons: Sk,
                                        onChange: ek => {
                                          Tk(DC(dk, kk.path, ek))
                                        }
                                      }), !kk.isRequired && (0, Qk.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", kk.defaultText]
                                      })]
                                    }, kk.path.join("."))
                                  }))
                                }), (0, Qk.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Qk.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: wk,
                                    children: [(0, Qk.jsx)(Pk, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Qk.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: ik,
                                    children: "Done"
                                  })]
                                }), (0, Qk.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: io.map((kk => (0, Qk.jsx)("option", {
                                    value: kk
                                  }, kk)))
                                })]
                              })
                            });
                            return Gk ? (0, Vk.createPortal)(ck, Gk) : ck
                          }
                          const Po = [{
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
                            xo = Object.keys(rC);

                          function co(kk) {
                            let {
                              fontAwesomeIcons: ek
                            } = kk;
                            const [Ck, Sk] = (0, Xk.useState)(Po[0].parts), [wk, ik] = (0, Xk.useState)((() => WC(Po[0].parts))), [Gk, Vk] = (0, Xk.useState)(null), [Yk, dk] = (0, Xk.useState)(!1), [uk, Kk] = (0, Xk.useState)(null), [Jk, xk] = (0, Xk.useState)(!1), [ck, Ak] = (0, Xk.useState)(null), yk = (0, Xk.useRef)(null), Uk = WC(Ck);
                            (0, Xk.useLayoutEffect)((() => {
                              var kk;
                              if (!ck) return;
                              const ek = kk => {
                                  var ek;
                                  return null === (ek = yk.current) || void 0 === ek ? void 0 : ek.querySelector(`[data-focus-key="${kk}"]`)
                                },
                                Ck = ek(ck.key);
                              null === (kk = Ck && !Ck.disabled ? Ck : ek(ck.fallback)) || void 0 === kk || kk.focus(), Ak(null)
                            }), [ck]);
                            const Rk = kk => {
                                Sk(kk), ik(WC(kk)), Vk(null)
                              },
                              lk = kk => {
                                Rk(Ck.filter(((ek, Ck) => Ck !== kk))), Ak({
                                  key: `edit-${Math.min(kk,Ck.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              pk = (kk, ek) => {
                                const Xk = [...Ck],
                                  [Sk] = Xk.splice(kk, 1);
                                Xk.splice(kk + ek, 0, Sk), Rk(Xk);
                                Ak({
                                  key: `${ek<0?"up":"down"}-${kk+ek}`,
                                  fallback: `edit-${kk+ek}`
                                })
                              };
                            return (0, Qk.jsxs)("section", {
                              ref: yk,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Qk.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Qk.jsxs)("div", {
                                  children: [(0, Qk.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Qk.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Qk.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Po.map((kk => (0, Qk.jsx)("button", {
                                  type: "button",
                                  className: Tk()("DocsVariantChip", {
                                    Active: Uk === WC(kk.parts)
                                  }),
                                  onClick: () => {
                                    Rk(kk.parts)
                                  },
                                  children: kk.label
                                }, kk.label)))
                              }), (0, Qk.jsx)(wo, {
                                parts: Ck,
                                className: "DocsTextEditorPreview"
                              }), (0, Qk.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Qk.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Qk.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Qk.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Ck.map(((kk, ek) => {
                                      const Xk = MC(kk);
                                      return (0, Qk.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Qk.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${ek}`,
                                          "aria-label": `Edit part ${ek+1}, ${bC[Xk]}`,
                                          onClick: () => {
                                            Kk(ek)
                                          },
                                          children: [(0, Qk.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: bC[Xk]
                                          }), (0, Qk.jsx)(wo, {
                                            parts: [kk],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Xk && (0, Qk.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: sC(kk)
                                          })]
                                        }), (0, Qk.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Qk.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ek+1} up`,
                                            "data-focus-key": `up-${ek}`,
                                            disabled: 0 === ek,
                                            onClick: () => {
                                              pk(ek, -1)
                                            },
                                            children: (0, Qk.jsx)(Pk, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Qk.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ek+1} down`,
                                            "data-focus-key": `down-${ek}`,
                                            disabled: ek === Ck.length - 1,
                                            onClick: () => {
                                              pk(ek, 1)
                                            },
                                            children: (0, Qk.jsx)(Pk, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Qk.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${ek+1}`,
                                            onClick: () => {
                                              lk(ek)
                                            },
                                            children: (0, Qk.jsx)(Pk, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, ek)
                                    })), 0 === Ck.length && (0, Qk.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Qk.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: kk => {
                                      "Escape" === kk.key && Jk && (kk.stopPropagation(), xk(!1), Ak({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Qk.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Jk,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        xk(!Jk)
                                      },
                                      children: [(0, Qk.jsx)(Pk, {
                                        name: "plus"
                                      }), "Add a part", (0, Qk.jsx)(Pk, {
                                        name: Jk ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Jk && (0, Qk.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: xo.map((kk => (0, Qk.jsx)("li", {
                                        children: (0, Qk.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (kk => {
                                              Rk([...Ck, rC[kk]]), xk(!1), Kk(Ck.length)
                                            })(kk)
                                          },
                                          children: bC[kk]
                                        })
                                      }, kk)))
                                    })]
                                  })]
                                }), (0, Qk.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Qk.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Qk.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Yk,
                                      onClick: () => {
                                        dk(!Yk)
                                      },
                                      children: [(0, Qk.jsx)(Pk, {
                                        name: Yk ? "check" : "pencil"
                                      }), Yk ? "Done" : "Edit"]
                                    })]
                                  }), Yk ? (0, Qk.jsxs)(Qk.Fragment, {
                                    children: [(0, Qk.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: wk,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: kk => {
                                        ik(kk.target.value);
                                        const ek = OC(kk.target.value);
                                        Vk(ek.error), ek.parts && Sk(ek.parts)
                                      }
                                    }), Gk && (0, Qk.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Gk
                                    })]
                                  }) : (0, Qk.jsx)(bk, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Uk})`
                                  })]
                                })]
                              }), null !== uk && uk < Ck.length && (0, Qk.jsx)(Jo, {
                                parts: Ck,
                                index: uk,
                                fontAwesomeIcons: ek,
                                onChange: kk => {
                                  ((kk, ek) => {
                                    Rk(Ck.map(((Ck, Xk) => Xk === kk ? ek : Ck)))
                                  })(uk, kk)
                                },
                                pD: () => {
                                  lk(uk), Kk(null)
                                },
                                onClose: () => {
                                  Kk(null), Ak({
                                    key: `edit-${uk}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Ao = Ck(8667),
                            yo = Ck(8653),
                            Uo = Ck(8662),
                            Ro = Ck(8671),
                            po = Ck(7495);
                          const no = 40,
                            fo = 800,
                            Zo = 150,
                            ao = 8e3,
                            qo = 2e3;

                          function bo(kk, ek) {
                            return 12 * Math.log2(ek / kk)
                          }

                          function ro(kk, ek) {
                            return Math.round(kk * 2 ** (ek / 12) * 10) / 10
                          }

                          function Mo(kk) {
                            return `${kk} ms`
                          }

                          function jo(kk) {
                            return `${kk} st`
                          }
                          const Lo = [{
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

                          function zo(kk) {
                            let {
                              synth: ek,
                              onChange: Ck
                            } = kk;
                            const Xk = (0, Ao.j)(ek);
                            return (0, Qk.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Qk.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Qk.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Qk.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Qk.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Qk.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Qk.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Ao.e.map((kk => (0, Qk.jsx)("button", {
                                      type: "button",
                                      className: Tk()("DocsVariantChip", {
                                        Active: ek.waveform === kk
                                      }),
                                      "aria-pressed": ek.waveform === kk,
                                      onClick: () => {
                                        Ck({
                                          waveform: kk
                                        })
                                      },
                                      children: kk
                                    }, kk)))
                                  })]
                                }), (0, Qk.jsx)(vS, {
                                  label: "Pitch",
                                  min: 0,
                                  max: bo(no, fo),
                                  step: .1,
                                  value: bo(no, ek.pitchHz),
                                  format: () => `${ek.pitchHz} Hz`,
                                  onChange: kk => {
                                    Ck({
                                      pitchHz: ro(no, kk)
                                    })
                                  }
                                }), (0, Qk.jsx)(vS, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: ek.syllableMs,
                                  format: Mo,
                                  onChange: kk => {
                                    Ck({
                                      syllableMs: kk
                                    })
                                  }
                                }), (0, Qk.jsx)(vS, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: ek.volume,
                                  onChange: kk => {
                                    Ck({
                                      volume: kk
                                    })
                                  }
                                })]
                              }), (0, Qk.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Qk.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Qk.jsx)(vS, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: ek.durationMs,
                                  format: Mo,
                                  onChange: kk => {
                                    Ck({
                                      durationMs: kk
                                    })
                                  }
                                }), (0, Qk.jsx)(vS, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Xk.durationMs,
                                  step: 1,
                                  value: Xk.attackMs,
                                  format: Mo,
                                  onChange: kk => {
                                    Ck({
                                      attackMs: kk
                                    })
                                  }
                                }), (0, Qk.jsx)(vS, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Xk.durationMs - Xk.attackMs,
                                  step: 1,
                                  value: Xk.releaseMs,
                                  format: Mo,
                                  onChange: kk => {
                                    Ck({
                                      releaseMs: kk
                                    })
                                  }
                                }), (0, Qk.jsx)(vS, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: ek.glideSemitones,
                                  format: jo,
                                  onChange: kk => {
                                    Ck({
                                      glideSemitones: kk
                                    })
                                  }
                                }), (0, Qk.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Qk.jsx)(po.b, {
                                    checked: null !== ek.lowpassHz,
                                    onChange: kk => {
                                      Ck({
                                        lowpassHz: kk.target.checked ? qo : null
                                      })
                                    }
                                  }), (0, Qk.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== ek.lowpassHz && (0, Qk.jsx)(vS, {
                                  label: "Filter",
                                  min: 0,
                                  max: bo(Zo, ao),
                                  step: .1,
                                  value: bo(Zo, ek.lowpassHz),
                                  format: () => `${ek.lowpassHz} Hz`,
                                  onChange: kk => {
                                    Ck({
                                      lowpassHz: ro(Zo, kk)
                                    })
                                  }
                                })]
                              }), (0, Qk.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Qk.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Lo.map((kk => {
                                  let {
                                    key: Xk,
                                    label: Sk,
                                    max: Tk
                                  } = kk;
                                  return (0, Qk.jsx)(vS, {
                                    label: Sk,
                                    min: 0,
                                    max: Tk,
                                    step: .1,
                                    value: ek.intonation[Xk],
                                    format: jo,
                                    onChange: kk => {
                                      Ck({
                                        intonation: {
                                          ...ek.intonation,
                                          [Xk]: kk
                                        }
                                      })
                                    }
                                  }, Xk)
                                }))]
                              })]
                            })
                          }
                          const ho = Object.keys(Ao.g),
                            Do = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Eo(kk) {
                            var ek;
                            const Ck = JSON.stringify((0, Ao.j)(kk));
                            return null !== (ek = ho.find((kk => JSON.stringify((0, Ao.j)(Ao.g[kk])) === Ck))) && void 0 !== ek ? ek : null
                          }

                          function so(kk) {
                            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof kk || null === kk) return JSON.stringify(kk);
                            return `{\n${Object.entries(kk).map((kk=>{let[Ck,Xk]=kk;return`${ek}    ${Ck}: ${so(Xk,`${ek}    `)},`})).join("\n")}\n${ek}}`
                          }

                          function Io(kk, ek, Ck) {
                            const Xk = Eo(kk),
                              Sk = [`    line: ${JSON.stringify(ek)},`];
                            return Ck && Sk.push(`    speakerName: ${JSON.stringify(Ck)},`), Sk.push("    voice,"), `const voice = ${Xk?JSON.stringify(Xk):so((0,Ao.j)(kk))}\n\napi.setClientOption(playerId, "dialogue", {\n${Sk.join("\n")}\n})`
                          }
                          const to = 400,
                            Wo = 90;
                          let Ho = null;

                          function vo(kk, ek, Ck) {
                            return Ho ??= new AudioContext, Ho.resume(), (0, Ro.e)(Ho, Ho.destination, kk, ek, Ck, (() => {}))
                          }

                          function mo() {
                            const [kk, ek] = (0, Xk.useState)(Ao.g.regular), [Ck, Sk] = (0, Xk.useState)(Do[0]), [wk, ik] = (0, Xk.useState)("Innkeeper"), [Gk, Vk] = (0, Xk.useState)(0), Yk = CS((kk => kk.volume)), dk = (0, Xk.useRef)(null), uk = (0, Xk.useRef)(0), Kk = (0, Xk.useRef)(0), Jk = () => {
                              var kk;
                              null === (kk = dk.current) || void 0 === kk || kk.call(dk), dk.current = null
                            };
                            (0, Xk.useEffect)((() => () => {
                              var kk;
                              null === (kk = dk.current) || void 0 === kk || kk.call(dk), window.clearTimeout(uk.current)
                            }), []);
                            const xk = (0, Xk.useMemo)((() => ({
                                line: Ck,
                                speakerName: wk || void 0,
                                voice: kk
                              })), [Ck, wk, kk]),
                              ck = (0, Xk.useRef)(xk);
                            ck.current = xk;
                            const yk = Eo(kk),
                              Uk = kk => {
                                window.clearTimeout(uk.current), Jk();
                                const {
                                  plan: ek,
                                  synth: Ck
                                } = (0, Uo.i)(kk);
                                Ck && (dk.current = vo(Ck, ek.blips, Yk)), Vk((kk => kk + 1))
                              },
                              Rk = Io(kk, Ck, wk);
                            return (0, Qk.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Qk.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Qk.jsxs)("div", {
                                  children: [(0, Qk.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Qk.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Qk.jsx)(Ak, {
                                  text: Rk,
                                  label: "Copy code"
                                })]
                              }), (0, Qk.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [ho.map((kk => (0, Qk.jsx)("button", {
                                  type: "button",
                                  className: Tk()("DocsVariantChip", {
                                    Active: yk === kk
                                  }),
                                  "aria-pressed": yk === kk,
                                  onClick: () => {
                                    (kk => {
                                      const Ck = Ao.g[kk];
                                      ek(Ck), Uk({
                                        ...xk,
                                        voice: Ck
                                      })
                                    })(kk)
                                  },
                                  children: kk
                                }, kk))), !yk && (0, Qk.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Qk.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Qk.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Qk.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Qk.jsx)(yo.b, {
                                      display: xk
                                    }, Gk)
                                  }), (0, Qk.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: kk => {
                                      kk.preventDefault(), Uk(xk)
                                    },
                                    children: [(0, Qk.jsx)("input", {
                                      value: Ck,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: kk => {
                                        Sk(kk.target.value)
                                      }
                                    }), (0, Qk.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Qk.jsx)(Pk, {
                                        name: "play"
                                      }), (0, Qk.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Qk.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Do.map((kk => (0, Qk.jsx)("button", {
                                      type: "button",
                                      className: Tk()("DocsVariantChip", {
                                        Active: Ck === kk
                                      }),
                                      onClick: () => {
                                        var ek;
                                        Sk(ek = kk), Uk({
                                          ...xk,
                                          line: ek
                                        })
                                      },
                                      children: kk
                                    }, kk)))
                                  }), (0, Qk.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Qk.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Qk.jsx)("input", {
                                      value: wk,
                                      placeholder: "No name",
                                      onChange: kk => {
                                        ik(kk.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Qk.jsx)(zo, {
                                  synth: kk,
                                  onChange: Ck => {
                                    const Xk = {
                                      ...kk,
                                      ...Ck
                                    };
                                    ek(Xk);
                                    const Sk = {
                                        ...xk,
                                        voice: Xk
                                      },
                                      Tk = performance.now();
                                    if (Tk - Kk.current >= Wo) {
                                      Kk.current = Tk, Jk();
                                      const kk = (0, Uo.i)(Sk).plan.blips[0];
                                      kk && (dk.current = vo((0, Ao.j)(Xk), [{
                                        ...kk,
                                        atMs: 0
                                      }], Yk))
                                    }
                                    window.clearTimeout(uk.current), uk.current = window.setTimeout((() => {
                                      Uk(ck.current)
                                    }), to)
                                  }
                                })]
                              }), (0, Qk.jsx)(bk, {
                                code: Rk,
                                lang: "ts"
                              })]
                            })
                          }
                          var Oo = Ck(8686);
                          const go = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            No = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Bo = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${No}`, "g"), Oo.g],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Oo.g]
                            ];

                          function Fo(kk) {
                            return `${kk.pageId}#${kk.anchor}`
                          }
                          let kT, eT, CT;

                          function XT(kk) {
                            const ek = (0, rk.j)(kk),
                              Ck = new Set;
                            for (const [, , Xk] of ek.matchAll(rk.e)) {
                              const kk = Xk.startsWith("#") ? qe(Xk) : null,
                                ek = kk ? Fo({
                                  pageId: kk.page.id,
                                  anchor: kk.anchor
                                }) : null;
                              null !== ek && (kT || (kT = new Set(le.flatMap((kk => Je(kk.layout) ? Ze(kk).sections.map((ek => Fo({
                                pageId: kk.id,
                                anchor: ek.heading.anchor
                              }))) : [])))), kT).has(ek) && Ck.add(ek)
                            }
                            for (const [, , Xk] of ek.matchAll(go)) {
                              const kk = eC(Xk);
                              kk && Ck.add(Fo(kk))
                            }
                            return Ck
                          }

                          function ST(kk, ek) {
                            const Ck = new Set,
                              Xk = function(kk) {
                                return kk.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(kk);
                            for (const [, Sk] of Xk.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Ck.add(Sk);
                            for (const [Sk, Tk] of Bo)
                              for (const [, kk] of(0, Oo.c)(Xk, Sk, Tk)) ek.has(kk) && Ck.add(kk);
                            return Ck
                          }

                          function oT(kk, ek, Ck, Xk) {
                            const Sk = kk.get(ek);
                            Sk ? !Xk && Sk.some((kk => kk.pageId === Ck.pageId)) || Sk.push(Ck) : kk.set(ek, [Ck])
                          }
                          const TT = /^[A-Za-z_$][\w$]*$/;

                          function wT(kk) {
                            return TT.test(kk.name) ? kk.name : "options"
                          }

                          function iT(kk, ek) {
                            const Ck = kk.params.map(wT).join(", ");
                            return ek ? `${kk.name} = (${Ck}) => {\n\t\n}` : `api.${kk.name}(${Ck})`
                          }

                          function GT(kk) {
                            let {
                              method: ek,
                              isCallback: Ck
                            } = kk;
                            return (0, Qk.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Qk.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Ck ? (0, Qk.jsxs)(Qk.Fragment, {
                                  children: [(0, Qk.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ek.name
                                  }), (0, Qk.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Qk.jsxs)(Qk.Fragment, {
                                  children: [(0, Qk.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Qk.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ek.name
                                  }), (0, Qk.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), ek.params.map(((kk, Ck) => (0, Qk.jsxs)(Xk.Fragment, {
                                  children: [Ck > 0 && (0, Qk.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Qk.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${ek.name}-${wT(kk)}`,
                                    children: kk.name
                                  })]
                                }, kk.name))), (0, Qk.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Ck ? ") => " : ")"
                                }), Ck && !ek.returns && (0, Qk.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), ek.returns && ek.returns.type && (0, Qk.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Ck && (0, Qk.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Qk.jsx)(PC, {
                                  type: ek.returns.type
                                })]
                              })]
                            })
                          }

                          function VT(kk) {
                            let {
                              title: ek,
                              references: Ck
                            } = kk;
                            const Sk = (0, Xk.useContext)(SC);
                            return (0, Qk.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Qk.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: ek
                              }), Ck.map((kk => (0, Qk.jsx)(wk.d, {
                                to: re(Sk, ne(kk.pageId), kk.anchor),
                                children: kk.label
                              }, `${kk.pageId}#${kk.anchor}`)))]
                            })
                          }

                          function YT(kk) {
                            var ek, Ck;
                            let {
                              pageId: Xk,
                              anchor: Sk
                            } = kk;
                            const Tk = Fo({
                                pageId: Xk,
                                anchor: Sk
                              }),
                              wk = null !== (ek = function() {
                                if (!CT) {
                                  CT = new Map;
                                  const Xk = new Set(le.filter((kk => "callbacks" === kk.layout)).flatMap((kk => Ze(kk).sections.map((kk => kk.heading.text)))));
                                  for (const Sk of le)
                                    if (("article" === Sk.layout || "snippets" === Sk.layout) && "codeApi" === Sk.section)
                                      for (const Tk of (0, rk.t)(Ze(Sk)))
                                        for (const {
                                            code: wk
                                          }
                                          of(0, rk.k)(Tk.blocks))
                                          for (const ik of ST(wk, Xk)) {
                                            const Xk = kC().get(ik);
                                            if (Xk) {
                                              var kk, ek, Ck;
                                              const wk = {
                                                pageId: Sk.id,
                                                anchor: null !== (kk = null === (ek = Tk.heading) || void 0 === ek ? void 0 : ek.anchor) && void 0 !== kk ? kk : "",
                                                label: null !== (Ck = Sk.navTitle) && void 0 !== Ck ? Ck : Sk.title
                                              };
                                              oT(CT, Fo(Xk), wk, !1)
                                            }
                                          }
                                }
                                return CT
                              }().get(Tk)) && void 0 !== ek ? ek : [],
                              ik = null !== (Ck = function() {
                                if (!eT) {
                                  eT = new Map;
                                  const kk = ne("changelog");
                                  for (const ek of Ze(kk).sections) {
                                    const Ck = new Set(ek.blocks.flatMap((kk => [...XT(kk)])));
                                    for (const Xk of Ck) {
                                      const Ck = {
                                        pageId: kk.id,
                                        anchor: ek.heading.anchor,
                                        label: ek.heading.text
                                      };
                                      oT(eT, Xk, Ck, !0)
                                    }
                                  }
                                }
                                return eT
                              }().get(Tk)) && void 0 !== Ck ? Ck : [];
                            return 0 === wk.length && 0 === ik.length ? null : (0, Qk.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [wk.length > 0 && (0, Qk.jsx)(VT, {
                                title: "Used in",
                                references: wk
                              }), ik.length > 0 && (0, Qk.jsx)(VT, {
                                title: "Changelog",
                                references: ik
                              })]
                            })
                          }

                          function dT(kk) {
                            let {
                              method: ek,
                              pageId: Ck,
                              anchor: Xk,
                              isCallback: Sk
                            } = kk;
                            const Tk = Sk ? void 0 : ge().get(ek.name),
                              wk = ek.description.length > 0 || null === Tk || void 0 === Tk || !Tk.description ? ek.description : (0, rk.z)(Tk.description);
                            return (0, Qk.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Qk.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Qk.jsx)(eX, {
                                  level: 2,
                                  text: ek.name,
                                  anchor: Xk,
                                  className: "DocsCardTitle"
                                }), (0, Qk.jsx)(Ak, {
                                  text: iT(ek, Sk),
                                  label: Sk ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Qk.jsx)(GT, {
                                method: ek,
                                isCallback: Sk
                              }), Tk && null !== Tk.deprecation && (0, Qk.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Qk.jsx)("strong", {
                                  children: "Deprecated"
                                }), Tk.deprecation && (0, Qk.jsxs)(Qk.Fragment, {
                                  children: [": ", (0, Qk.jsx)(KC, {
                                    text: (ik = Tk.deprecation, (0, Oo.m)(ik, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Oo.f)("`\\w"), (kk => {
                                      let [ek] = kk;
                                      return kC().has(ek) ? `\`${ek}\`` : ek
                                    })))
                                  })]
                                })]
                              }), wk.length > 0 && (0, Qk.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Qk.jsx)(oX, {
                                  blocks: wk
                                })
                              }), ek.params.length > 0 && (0, Qk.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Qk.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Qk.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: ek.params.map((kk => (0, Qk.jsxs)("div", {
                                    id: `${ek.name}-${wT(kk)}`,
                                    className: "DocsParam",
                                    children: [(0, Qk.jsxs)("dt", {
                                      children: [(0, Qk.jsx)("code", {
                                        className: "DocsParamName",
                                        children: kk.name
                                      }), (0, Qk.jsx)(PC, {
                                        type: kk.type
                                      })]
                                    }), kk.description && (0, Qk.jsx)("dd", {
                                      children: (0, Qk.jsx)(KC, {
                                        text: kk.description
                                      })
                                    })]
                                  }, kk.name)))
                                })]
                              }), ek.returns && (ek.returns.type || ek.returns.description.length > 0) && (0, Qk.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Qk.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Qk.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [ek.returns.type && (0, Qk.jsx)(PC, {
                                    type: ek.returns.type
                                  }), ek.returns.description.length > 0 && (0, Qk.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Qk.jsx)(oX, {
                                      blocks: ek.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Qk.jsx)(YT, {
                                pageId: Ck,
                                anchor: Xk
                              })]
                            });
                            var ik
                          }

                          function uT(kk) {
                            var ek;
                            return null !== kk.defaultValue && "undefined" !== kk.defaultValue ? kk.defaultValue : null !== (ek = kk.example) && void 0 !== ek ? ek : "value"
                          }

                          function KT(kk) {
                            let {
                              setting: ek,
                              pageId: Ck,
                              anchor: Xk,
                              setterSnippet: Sk
                            } = kk;
                            const Tk = null === ek.defaultValue ? null : GC(ek.defaultValue);
                            return (0, Qk.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Qk.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Qk.jsx)(eX, {
                                  level: 2,
                                  text: ek.name,
                                  anchor: Xk,
                                  className: "DocsCardTitle"
                                }), (0, Qk.jsx)(Ak, {
                                  text: Sk(ek.name, uT(ek)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Qk.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Qk.jsxs)("div", {
                                  children: [(0, Qk.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Qk.jsx)("dd", {
                                    children: (0, Qk.jsx)(PC, {
                                      type: ek.type
                                    })
                                  })]
                                }), null !== ek.defaultValue && (0, Qk.jsxs)("div", {
                                  children: [(0, Qk.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Qk.jsx)("dd", {
                                    children: (0, Qk.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Tk && (0, Qk.jsx)(VC, {
                                        colour: Tk
                                      }), ek.defaultValue]
                                    })
                                  })]
                                }), null !== ek.example && (0, Qk.jsxs)("div", {
                                  children: [(0, Qk.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Qk.jsx)("dd", {
                                    children: (0, Qk.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: ek.example
                                    })
                                  })]
                                })]
                              }), ek.description.length > 0 && (0, Qk.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Qk.jsx)(oX, {
                                  blocks: ek.description
                                })
                              }), (0, Qk.jsx)(YT, {
                                pageId: Ck,
                                anchor: Xk
                              })]
                            })
                          }

                          function QT(kk) {
                            let {
                              section: ek
                            } = kk;
                            return (0, Qk.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Qk.jsx)(eX, {
                                level: 2,
                                text: ek.heading.text,
                                anchor: ek.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Qk.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Qk.jsx)(oX, {
                                  blocks: ek.blocks
                                })
                              })]
                            })
                          }

                          function JT(kk) {
                            let {
                              section: ek
                            } = kk;
                            return (0, Qk.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Qk.jsx)(eX, {
                                level: ek.heading.level,
                                text: ek.heading.text,
                                anchor: ek.heading.anchor
                              }), (0, Qk.jsx)(oX, {
                                blocks: ek.blocks
                              })]
                            })
                          }
                          var PT = Ck(2504);

                          function xT(kk) {
                            let {
                              action: ek,
                              detail: Ck
                            } = kk;
                            return (0, Qk.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [ek, (0, Qk.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Ck
                              })]
                            })
                          }

                          function cT(kk) {
                            let {
                              label: ek,
                              fileName: Ck,
                              detail: Xk,
                              blob: Sk
                            } = kk;
                            return (0, Qk.jsx)(xT, {
                              action: (0, Qk.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, PT.c)(Sk(), Ck)
                                },
                                "aria-label": `Download ${Ck}`,
                                children: [(0, Qk.jsx)(Pk, {
                                  name: "layers"
                                }), (0, Qk.jsx)("span", {
                                  children: ek
                                })]
                              }),
                              detail: (0, Qk.jsxs)(Qk.Fragment, {
                                children: [(0, Qk.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Ck
                                }), Xk && (0, Qk.jsx)("span", {
                                  children: Xk
                                })]
                              })
                            })
                          }

                          function AT(kk) {
                            let {
                              title: ek,
                              downloads: Ck
                            } = kk;
                            return (0, Qk.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Qk.jsx)(eX, {
                                level: 2,
                                text: ek,
                                anchor: (0, rk.p)(ek)
                              }), Ck.map((kk => (0, Qk.jsx)(cT, {
                                label: kk.name,
                                fileName: kk.fileName,
                                detail: kk.detail,
                                blob: kk.blob
                              }, kk.fileName)))]
                            })
                          }

                          function yT() {
                            const [kk, ek] = (0, Xk.useState)(null), [Sk, Tk] = (0, Xk.useState)(!1);
                            return (0, Xk.useEffect)((() => {
                              let kk = !1;
                              return Ck.e(173).then((() => Ck(43719))).then((Ck => {
                                const Xk = Ck.getShaderKitDownloads();
                                kk || ek(Xk)
                              })).catch((ek => {
                                console.error("Could not load the shader pack downloads", ek), kk || Tk(!0)
                              })), () => {
                                kk = !0
                              }
                            }), []), Sk ? (0, Qk.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : kk ? (0, Qk.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, Qk.jsx)(AT, {
                                title: "Packs",
                                downloads: kk.packs
                              }), (0, Qk.jsx)(AT, {
                                title: "Presets",
                                downloads: kk.presets
                              }), (0, Qk.jsx)(AT, {
                                title: "API files",
                                downloads: kk.apiFiles
                              })]
                            }) : (0, Qk.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var UT = Ck(8025);

                          function RT() {
                            return (0, Qk.jsx)(xT, {
                              action: (0, Qk.jsxs)(wk.d, {
                                className: "DocsActionButton",
                                to: UT.f,
                                children: [(0, Qk.jsx)(Pk, {
                                  name: "sparkle"
                                }), (0, Qk.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function lT() {
                            const kk = Hk(),
                              ek = (0, GS.e)(),
                              [Ck, Sk] = (0, Xk.useState)(yS),
                              wk = (0, Xk.useMemo)((() => kk.map((kk => kk.name))), [kk]),
                              {
                                filter: ik,
                                setFilter: Gk,
                                targetName: Vk
                              } = AS(wk, vk),
                              Yk = ik.trim().toLowerCase(),
                              dk = (0, Xk.useMemo)((() => Yk ? kk.filter((kk => [kk.name, kk.file, kk.blocks].some((kk => kk.toLowerCase().includes(Yk))))) : kk), [kk, Yk]);
                            return (0, Qk.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, Qk.jsx)(cT, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([Ek], {
                                  type: "text/markdown"
                                })
                              }), (0, Qk.jsx)(YX, {
                                className: "DocsFilterBar",
                                value: ik,
                                placeholder: `Search ${kk.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: kk => {
                                  Gk(kk), Sk(yS)
                                },
                                count: Yk ? {
                                  visible: dk.length,
                                  total: kk.length
                                } : null
                              }), (0, Qk.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: dk.slice(0, Ck).map((kk => {
                                  var Ck;
                                  const Xk = null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.getBlockTextureUrl(kk.file)) && void 0 !== Ck ? Ck : null;
                                  return (0, Qk.jsxs)("div", {
                                    id: vk(kk.name),
                                    className: Tk()("DocsCatalogueTile", {
                                      Linked: kk.name === Vk
                                    }),
                                    children: [(0, Qk.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: Xk && (0, Qk.jsx)(RS, {
                                        src: Xk
                                      })
                                    }), (0, Qk.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: kk.name,
                                      children: [(0, Qk.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: sk
                                      }), kk.name.slice(sk.length)]
                                    }), (0, Qk.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [kk.file, kk.frames && ` (${kk.frames})`]
                                    }), kk.blocks && (0, Qk.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: kk.blocks
                                    }), (0, Qk.jsx)(Ak, {
                                      text: kk.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, kk.name)
                                }))
                              }), dk.length > Ck && (0, Qk.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Sk(dk.length)
                                },
                                children: ["Show all ", dk.length]
                              }), 0 === dk.length && (0, Qk.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function pT(kk) {
                            let {
                              section: ek,
                              query: Ck
                            } = kk;
                            const {
                              intro: Xk
                            } = Se(ek);
                            return (0, Qk.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, Qk.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, Qk.jsx)(eX, {
                                  level: ek.heading.level,
                                  text: ek.heading.text,
                                  anchor: ek.heading.anchor
                                }), (!Ck || oe("", Xk, Ck)) && (0, Qk.jsx)(oX, {
                                  blocks: Xk
                                })]
                              }), Te(ek, Ck).map((kk => (0, Qk.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, Qk.jsx)(eX, {
                                  level: 3,
                                  text: kk.heading.text,
                                  anchor: kk.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, Qk.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, Qk.jsx)(oX, {
                                    blocks: kk.blocks
                                  })
                                })]
                              }, kk.heading.anchor)))]
                            })
                          }
                          const nT = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function fT(kk) {
                            var ek, Ck;
                            return null !== (ek = null === (Ck = kk.cardKind) || void 0 === Ck ? void 0 : Ck.many) && void 0 !== ek ? ek : nT[kk.layout]
                          }

                          function ZT(kk, ek, Ck) {
                            return "wgsl" !== kk.layout ? ek.length : ek.reduce(((kk, ek) => kk + Te(ek, Ck).length), 0)
                          }

                          function aT(kk) {
                            let {
                              page: ek,
                              section: Ck,
                              query: Xk
                            } = kk;
                            if ("wgsl" === ek.layout) return (0, Qk.jsx)(pT, {
                              section: Ck,
                              query: Xk
                            });
                            if ("methods" === ek.layout || "callbacks" === ek.layout) return (0, Qk.jsx)(dT, {
                              method: QX(Ck),
                              pageId: ek.id,
                              anchor: Ck.heading.anchor,
                              isCallback: "callbacks" === ek.layout
                            });
                            if ("settings" === ek.layout) {
                              const kk = function(kk) {
                                const ek = {
                                  name: kk.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Xk of kk.blocks) {
                                  var Ck;
                                  if (KX(Xk)) continue;
                                  const kk = "paragraph" === Xk.kind ? Xk.text.match(JX) : null;
                                  if (!kk) {
                                    ek.description.push(Xk);
                                    continue
                                  }
                                  const Sk = null !== (Ck = uX(kk[2])) && void 0 !== Ck ? Ck : kk[2];
                                  "Type" === kk[1] ? ek.type = Sk : "Default" === kk[1] ? ek.defaultValue = Sk : "" !== Sk && (ek.example = Sk)
                                }
                                return ek.type ? ek : null
                              }(Ck);
                              if (kk) return (0, Qk.jsx)(KT, {
                                setting: kk,
                                pageId: ek.id,
                                anchor: Ck.heading.anchor,
                                setterSnippet: ek.setterSnippet
                              })
                            }
                            return "snippets" === ek.layout ? (0, Qk.jsx)(QT, {
                              section: Ck
                            }) : "changelog" === ek.layout ? (0, Qk.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Qk.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Qk.jsx)(eX, {
                                  level: 2,
                                  text: Ck.heading.text,
                                  anchor: Ck.heading.anchor
                                })
                              }), (0, Qk.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Qk.jsx)(oX, {
                                  blocks: PX(Ck.blocks)
                                })
                              })]
                            }) : ek.gallery ? (0, Qk.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Qk.jsx)(eX, {
                                level: Ck.heading.level,
                                text: Ck.heading.text,
                                anchor: Ck.heading.anchor
                              }), (0, Qk.jsx)(PS, {
                                kind: ek.gallery,
                                content: Ze(ek),
                                blocks: Ck.blocks
                              })]
                            }) : (0, Qk.jsx)(JT, {
                              section: Ck
                            })
                          }

                          function qT(kk) {
                            var ek, Ck, Sk;
                            let {
                              page: Tk,
                              onTocChange: wk
                            } = kk;
                            const ik = Ze(Tk),
                              [Gk, Vk] = (0, Xk.useState)(""),
                              Yk = "article" !== Tk.layout,
                              dk = iX(Tk.gallery) ? Tk.gallery : null,
                              uk = null !== dk,
                              Kk = Gk.trim().toLowerCase(),
                              Jk = (0, Xk.useRef)(null),
                              Pk = (0, Xk.useCallback)((kk => {
                                var ek;
                                null === (ek = Jk.current) || void 0 === ek || ek.preview(kk)
                              }), []),
                              xk = (0, Xk.useMemo)((() => {
                                if (!Tk.hasParticlePlayground) return [];
                                const kk = yX(ik.intro).find((kk => "names" === kk.kind && !kk.names.some((kk => null !== qX(kk.name)))));
                                return "names" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.names.map((kk => kk.name)) : []
                              }), [Tk, ik]),
                              ck = (0, Xk.useMemo)((() => {
                                if (!Tk.hasTextPlayground) return [];
                                const kk = ik.sections.flatMap((kk => kk.blocks.flatMap((kk => {
                                  var ek;
                                  return (null !== (ek = AX(kk)) && void 0 !== ek ? ek : []).flatMap((kk => qC(kk.name) ? [kk.name] : []))
                                }))));
                                return [...new Set(kk)]
                              }), [Tk, ik]),
                              Ak = (0, Xk.useMemo)((() => Kk ? ik.sections.filter((kk => oe(kk.heading.text, kk.blocks, Kk))) : ik.sections), [ik, Kk]),
                              yk = (0, Xk.useMemo)((() => function(kk, ek) {
                                let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return kk.hasTextureCatalogue ? [] : "wgsl" === kk.layout ? ek.flatMap((kk => {
                                  const ek = Te(kk, Ck).map((kk => ({
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 2
                                  }, ...ek]
                                })) : "article" !== kk.layout ? ek.map((kk => ({
                                  anchor: kk.heading.anchor,
                                  text: kk.heading.text,
                                  level: 2
                                }))) : ek.flatMap((kk => {
                                  const ek = kk.blocks.flatMap((kk => "heading" === kk.kind && 3 === kk.level ? [{
                                    anchor: kk.anchor,
                                    text: kk.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 2
                                  }, ...ek]
                                }))
                              }(Tk, Ak, Kk)), [Tk, Ak, Kk]),
                              Uk = ZT(Tk, ik.sections, ""),
                              Rk = null !== (ek = Tk.childPageIds) && void 0 !== ek ? ek : Tk.cardPageIds;
                            return (0, Xk.useEffect)((() => {
                              wk(yk)
                            }), [yk, wk]), (0, Qk.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Qk.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Qk.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [ik.title || Tk.title, Tk.badge && (0, Qk.jsx)(UC, {
                                    label: Tk.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, Qk.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (Ck = null === (Sk = Tk.badge) || void 0 === Sk ? void 0 : Sk.note) && void 0 !== Ck ? Ck : Tk.summary
                                }), (0, Qk.jsx)(tS, {
                                  page: Tk
                                }), Yk && (0, Qk.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Qk.jsxs)("span", {
                                    children: [(0, Qk.jsx)("strong", {
                                      children: Uk
                                    }), " ", fT(Tk)]
                                  })
                                })]
                              }), "" === Tk.slug && (0, Qk.jsx)(cS, {}), dk && (0, Qk.jsx)(lS, {
                                kind: dk
                              }, dk), Tk.hasParticlePlayground && (0, Qk.jsx)(Co, {
                                ref: Jk,
                                textures: xk
                              }), !uk && ik.intro.length > 0 && (0, Qk.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Tk.gallery ? (0, Qk.jsx)(VS.Provider, {
                                  value: Tk.hasParticlePlayground ? Pk : null,
                                  children: (0, Qk.jsx)(PS, {
                                    kind: Tk.gallery,
                                    content: ik,
                                    blocks: ik.intro
                                  })
                                }) : (0, Qk.jsx)(oX, {
                                  blocks: PX(ik.intro)
                                })
                              }), Tk.hasShaderPackBrowse && (0, Qk.jsx)(RT, {}), Tk.hasTextPlayground && (0, Qk.jsx)(co, {
                                fontAwesomeIcons: ck
                              }), Tk.hasVoicePlayground && (0, Qk.jsx)(mo, {}), Rk && (0, Qk.jsx)(cS, {
                                cards: Rk.map((kk => ({
                                  pageId: kk
                                }))),
                                label: Tk.title
                              }), Tk.hasTextureCatalogue && (0, Qk.jsx)(lT, {}), Tk.hasShaderDownloads && (0, Qk.jsx)(yT, {}), Yk && (0, Qk.jsx)(YX, {
                                className: "DocsFilterBar",
                                value: Gk,
                                placeholder: `Filter ${Uk} ${fT(Tk)}\u2026`,
                                label: `Filter ${fT(Tk)}`,
                                onChange: Vk,
                                count: Kk ? {
                                  visible: ZT(Tk, Ak, Kk),
                                  total: Uk
                                } : null
                              }), !uk && !Tk.hasTextureCatalogue && (0, Qk.jsxs)("div", {
                                className: `DocsSections Layout-${Tk.layout}`,
                                children: [Ak.map((kk => (0, Qk.jsx)(aT, {
                                  page: Tk,
                                  section: kk,
                                  query: Kk
                                }, kk.heading.anchor))), Kk && 0 === Ak.length && (0, Qk.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", fT(Tk), " match \u201c", Gk, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const bT = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function rT(kk) {
                            let {
                              entry: ek,
                              isActive: Ck,
                              onNavigate: Xk,
                              label: Sk,
                              children: wk
                            } = kk;
                            return (0, Qk.jsx)("a", {
                              href: `#${ek.anchor}`,
                              "aria-label": Sk,
                              className: Tk()(`Level${ek.level}`, {
                                Active: Ck
                              }),
                              "aria-current": Ck ? "location" : void 0,
                              onClick: kk => {
                                kk.preventDefault(), Xk(ek.anchor)
                              },
                              children: wk
                            })
                          }

                          function MT(kk) {
                            let {
                              toc: ek,
                              activeAnchor: Ck,
                              onNavigate: Sk
                            } = kk;
                            const wk = Math.max(0, ek.findIndex((kk => kk.anchor === Ck))),
                              ik = (0, Xk.useRef)(null),
                              Gk = (0, Xk.useRef)(!1);
                            (0, Xk.useEffect)((() => {
                              var kk, Ck;
                              const Xk = null === (kk = ik.current) || void 0 === kk ? void 0 : kk.closest(".DocsToc"),
                                Sk = null === (Ck = ik.current) || void 0 === Ck ? void 0 : Ck.querySelector(".DocsTimelineNotch.Active");
                              if (!Xk || !Sk) return;
                              let Tk = 0;
                              if (wk === ek.length - 1) Tk = Xk.scrollHeight;
                              else if (wk > 0) {
                                const kk = Xk.getBoundingClientRect(),
                                  ek = Sk.getBoundingClientRect();
                                Tk = Xk.scrollTop + ek.top + ek.height / 2 - (kk.top + Xk.clientHeight / 2)
                              }
                              Xk.scrollTo({
                                top: Tk,
                                behavior: Gk.current ? "smooth" : "auto"
                              }), Gk.current = !0
                            }), [wk, ek.length]);
                            const Vk = [];
                            return ek.forEach(((kk, ek) => {
                              var Ck, Xk, Sk;
                              const Tk = function(kk) {
                                  const ek = kk.trim().match(bT);
                                  return ek ? {
                                    day: ek[1],
                                    month: `${ek[2]} ${ek[3]}`
                                  } : null
                                }(kk.text),
                                wk = null !== (Ck = null === Tk || void 0 === Tk ? void 0 : Tk.month) && void 0 !== Ck ? Ck : null;
                              null !== wk && (null === (Xk = Vk.at(-1)) || void 0 === Xk ? void 0 : Xk.month) === wk || Vk.push({
                                month: wk,
                                entries: []
                              }), Vk.at(-1).entries.push({
                                entry: kk,
                                day: null !== (Sk = null === Tk || void 0 === Tk ? void 0 : Tk.day) && void 0 !== Sk ? Sk : null,
                                index: ek
                              })
                            })), (0, Qk.jsx)("ol", {
                              ref: ik,
                              className: "DocsTimeline",
                              children: Vk.map((kk => {
                                let {
                                  month: ek,
                                  entries: Ck
                                } = kk;
                                return (0, Qk.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [ek && (0, Qk.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: ek
                                  }), (0, Qk.jsx)("ol", {
                                    children: Ck.map((kk => {
                                      let {
                                        entry: ek,
                                        day: Ck,
                                        index: Xk
                                      } = kk;
                                      return (0, Qk.jsx)("li", {
                                        className: Tk()("DocsTimelineNotch", {
                                          Passed: Xk < wk,
                                          Active: Xk === wk
                                        }),
                                        children: (0, Qk.jsx)(rT, {
                                          entry: ek,
                                          isActive: Xk === wk,
                                          onNavigate: Sk,
                                          label: ek.text,
                                          children: (0, Qk.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Ck && void 0 !== Ck ? Ck : ek.text
                                          })
                                        })
                                      }, ek.anchor)
                                    }))
                                  })]
                                }, Ck[0].entry.anchor)
                              }))
                            })
                          }

                          function jT(kk) {
                            let {
                              isChangelog: ek,
                              toc: Ck,
                              activeAnchor: Xk,
                              onNavigate: Sk
                            } = kk;
                            return 0 === Ck.length ? null : (0, Qk.jsxs)(Qk.Fragment, {
                              children: [(0, Qk.jsx)("div", {
                                className: "DocsTocTitle",
                                children: ek ? "Updates" : "On this page"
                              }), ek ? (0, Qk.jsx)(MT, {
                                toc: Ck,
                                activeAnchor: Xk,
                                onNavigate: Sk
                              }) : (0, Qk.jsx)("ul", {
                                children: Ck.map((kk => (0, Qk.jsx)("li", {
                                  children: (0, Qk.jsx)(rT, {
                                    entry: kk,
                                    isActive: kk.anchor === Xk,
                                    onNavigate: Sk,
                                    children: kk.text.replace(/`/g, "")
                                  })
                                }, kk.anchor)))
                              })]
                            })
                          }
                          const LT = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            zT = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            hT = 20,
                            DT = 10,
                            ET = 40,
                            sT = 120,
                            IT = new Map;

                          function tT(kk) {
                            if (kk.hasTextureCatalogue) return Hk().map((ek => ({
                              page: kk,
                              anchor: vk(ek.name),
                              title: ek.name,
                              kind: "Texture",
                              text: ek.blocks,
                              listedUnder: kk.title
                            })));
                            const ek = kk.gallery;
                            if (!ek) return [];
                            if (iX(ek)) return function(kk) {
                              return VX(kk).entries.map((kk => kk.name))
                            }(ek).map((Ck => ({
                              page: kk,
                              anchor: RX(ek, Ck),
                              title: Ck,
                              kind: zT[ek],
                              text: "",
                              listedUnder: kk.title
                            })));
                            const Ck = Ze(kk);
                            return (0, rk.t)(Ck).flatMap((Xk => {
                              const Sk = Xk.heading ? `${kk.title} \u203a ${Xk.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : kk.title;
                              return pX(ek, Ck, Xk.blocks).flatMap((Ck => "names" !== Ck.kind ? [] : Ck.names.map((Xk => {
                                const Tk = Ck.isSongs ? "Song" : zT[ek];
                                return {
                                  page: kk,
                                  anchor: Xk.anchor,
                                  title: Xk.name,
                                  kind: Tk,
                                  text: "",
                                  listedUnder: Sk
                                }
                              }))))
                            }))
                          }

                          function WT(kk) {
                            return kk.filter((kk => "paragraph" === kk.kind)).map(rk.j).join(" ").replace(/[`*]/g, "")
                          }

                          function HT(kk) {
                            return Ze(kk).sections.flatMap((ek => Se(ek).cards.map((ek => {
                              var Ck, Xk;
                              return {
                                page: kk,
                                anchor: ek.heading.anchor,
                                title: ek.heading.text,
                                kind: null !== (Ck = null === (Xk = kk.cardKind) || void 0 === Xk ? void 0 : Xk.one) && void 0 !== Ck ? Ck : "Section",
                                text: WT(ek.blocks)
                              }
                            }))))
                          }

                          function vT(kk, ek, Ck) {
                            const Xk = kk.title.toLowerCase();
                            let Sk = 0;
                            if (Xk === ek) Sk = 100;
                            else if (Xk.startsWith(ek)) Sk = 80;
                            else if (Xk.includes(ek)) Sk = 60;
                            else if (Ck.every((kk => Xk.includes(kk)))) Sk = 45;
                            else {
                              if (!kk.text.toLowerCase().includes(ek)) return 0;
                              Sk = 20
                            }
                            return Sk - Math.min(Xk.length / 10, 9) + ("Page" === kk.kind ? 8 : "Method" === kk.kind ? 3 : 0) - (kk.listedUnder ? hT : 0)
                          }

                          function mT(kk, ek) {
                            const Ck = kk.toLowerCase().indexOf(ek),
                              Xk = Math.max(0, Ck - sT / 3);
                            return `${Xk>0?"\u2026":""}${kk.slice(Xk,Xk+sT)}${Xk+sT<kk.length?"\u2026":""}`
                          }

                          function OT(kk) {
                            let {
                              text: ek,
                              query: Ck
                            } = kk;
                            const Xk = Ck ? ek.toLowerCase().indexOf(Ck) : -1;
                            return -1 === Xk ? (0, Qk.jsx)(Qk.Fragment, {
                              children: ek
                            }) : (0, Qk.jsxs)(Qk.Fragment, {
                              children: [ek.slice(0, Xk), (0, Qk.jsx)("mark", {
                                children: ek.slice(Xk, Xk + Ck.length)
                              }), ek.slice(Xk + Ck.length)]
                            })
                          }

                          function gT(kk) {
                            let {
                              basePath: ek,
                              section: Ck,
                              onClose: Sk
                            } = kk;
                            const wk = (0, ik.z)(),
                              [Gk, Vk] = (0, Xk.useState)(""),
                              [Yk, dk] = (0, Xk.useState)(0),
                              uk = (0, Xk.useRef)(null),
                              Kk = (0, Xk.useRef)(null),
                              Jk = Gk.trim().toLowerCase(),
                              xk = (0, Xk.useMemo)((() => {
                                const kk = function(kk) {
                                  let ek = IT.get(kk);
                                  ek || (ek = le.filter((ek => ek.section === kk)).flatMap((kk => {
                                    const ek = Ze(kk),
                                      Ck = {
                                        page: kk,
                                        anchor: "",
                                        title: kk.title,
                                        kind: "Page",
                                        text: kk.summary
                                      };
                                    if (kk.hasTextureCatalogue) return [Ck, ...tT(kk)];
                                    if ("wgsl" === kk.layout) return [Ck, ...ek.sections.map((ek => ({
                                      page: kk,
                                      anchor: ek.heading.anchor,
                                      title: ek.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...HT(kk)];
                                    const Xk = ek.sections.flatMap((ek => {
                                      const Ck = {
                                          page: kk,
                                          anchor: ek.heading.anchor,
                                          title: ek.heading.text.replace(/`/g, ""),
                                          kind: LT[kk.layout],
                                          text: WT(ek.blocks)
                                        },
                                        Xk = ek.blocks.flatMap((ek => "article" === kk.layout && "heading" === ek.kind && 3 === ek.level ? [{
                                          page: kk,
                                          anchor: ek.anchor,
                                          title: ek.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Ck.title
                                        }] : []));
                                      return [Ck, ...Xk]
                                    }));
                                    return [Ck, ...Xk, ...tT(kk)]
                                  })), IT.set(kk, ek));
                                  return ek
                                }(Ck);
                                if (!Jk) return kk.filter((kk => "Page" === kk.kind));
                                const ek = Jk.split(/\s+/);
                                let Xk = 0;
                                return kk.map((kk => ({
                                  entry: kk,
                                  score: vT(kk, Jk, ek)
                                }))).filter((kk => kk.score > 0)).sort(((kk, ek) => ek.score - kk.score)).filter((kk => !kk.entry.listedUnder || (Xk++, Xk <= DT))).slice(0, ET).map((kk => kk.entry))
                              }), [Jk, Ck]);
                            (0, Xk.useEffect)((() => {
                              dk(0)
                            }), [Jk]), (0, Xk.useEffect)((() => {
                              const kk = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === kk || void 0 === kk || kk.focus()
                              }
                            }), []), (0, Xk.useEffect)((() => {
                              var kk, ek;
                              null === (kk = uk.current) || void 0 === kk || null === (ek = kk.querySelector(".Active")) || void 0 === ek || ek.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Yk]);
                            const ck = kk => {
                              wk(re(ek, kk.page, kk.anchor)), Sk()
                            };
                            return (0, Qk.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: kk => {
                                kk.target === kk.currentTarget && Sk()
                              },
                              children: (0, Qk.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: kk => {
                                  kk.target !== Kk.current && kk.preventDefault()
                                },
                                onKeyDown: kk => {
                                  if ("Escape" === kk.key) Sk();
                                  else if ("Tab" === kk.key) {
                                    var ek;
                                    kk.preventDefault(), null === (ek = Kk.current) || void 0 === ek || ek.focus()
                                  }
                                },
                                children: [(0, Qk.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Qk.jsx)(Pk, {
                                    name: "magnifying-glass"
                                  }), (0, Qk.jsx)("input", {
                                    ref: Kk,
                                    autoFocus: !0,
                                    value: Gk,
                                    placeholder: DS[Ck].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": xk.length > 0 ? `DocsSearchResult-${Yk}` : void 0,
                                    onChange: kk => {
                                      Vk(kk.target.value)
                                    },
                                    onKeyDown: kk => {
                                      if ("ArrowDown" === kk.key || "ArrowUp" === kk.key) {
                                        kk.preventDefault();
                                        const ek = "ArrowDown" === kk.key ? 1 : -1;
                                        dk((Yk + ek + xk.length) % Math.max(xk.length, 1))
                                      } else "Enter" === kk.key && xk[Yk] && ck(xk[Yk])
                                    }
                                  }), (0, Qk.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Qk.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: uk,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Jk && (0, Qk.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), xk.map(((kk, ek) => {
                                    var Ck;
                                    return (0, Qk.jsxs)("li", {
                                      id: `DocsSearchResult-${ek}`,
                                      role: "option",
                                      "aria-selected": ek === Yk,
                                      className: Tk()("DocsSearchResult", {
                                        Active: ek === Yk
                                      }),
                                      onMouseMove: () => {
                                        dk(ek)
                                      },
                                      onClick: () => {
                                        ck(kk)
                                      },
                                      children: [(0, Qk.jsx)(Pk, {
                                        name: kk.page.icon
                                      }), (0, Qk.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Qk.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, Qk.jsx)(OT, {
                                            text: kk.title,
                                            query: Jk
                                          }), "Page" === kk.kind && kk.page.badge && (0, Qk.jsx)(UC, {
                                            label: kk.page.badge.label
                                          })]
                                        }), kk.text && (0, Qk.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Qk.jsx)(OT, {
                                            text: mT(kk.text, Jk),
                                            query: Jk
                                          })
                                        })]
                                      }), (0, Qk.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === kk.kind ? "Page" : null !== (Ck = kk.listedUnder) && void 0 !== Ck ? Ck : `${kk.kind} \xb7 ${kk.page.title}`
                                      })]
                                    }, `${kk.page.id}#${kk.anchor}`)
                                  })), Jk && 0 === xk.length && (0, Qk.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Gk, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function NT(kk, ek) {
                            if (ek < 10) return `${kk.toFixed(1)}s`;
                            const Ck = Math.floor(kk);
                            return `${Math.floor(Ck/60)}:${String(Ck%60).padStart(2,"0")}`
                          }

                          function BT() {
                            const kk = CS((kk => kk.track)),
                              ek = CS((kk => kk.volume)),
                              [Ck, Sk] = (0, Xk.useState)(0),
                              wk = (0, Xk.useRef)(vX);
                            if ((0, Xk.useEffect)((() => {
                                if (!kk) return;
                                if (Sk(TS()), "playing" !== kk.status) return;
                                let ek = 0;
                                const Ck = () => {
                                  Sk(TS()), ek = requestAnimationFrame(Ck)
                                };
                                return ek = requestAnimationFrame(Ck), () => {
                                  cancelAnimationFrame(ek)
                                }
                              }), [kk]), !kk) return null;
                            const ik = "paused" !== kk.status,
                              Gk = Math.min(Ck, kk.duration);
                            return (0, Qk.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Qk.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Qk.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": ik ? `Pause ${kk.name}` : `Play ${kk.name}`,
                                  onClick: oS,
                                  children: (0, Qk.jsx)(Pk, {
                                    name: ik ? "pause" : "play"
                                  })
                                }), (0, Qk.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Qk.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Qk.jsx)("code", {
                                      children: kk.name
                                    }), (0, Qk.jsx)("span", {
                                      children: kk.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Qk.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Qk.jsx)("span", {
                                      children: NT(Gk, kk.duration)
                                    }), (0, Qk.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: kk.duration || 1,
                                      step: .01,
                                      value: Gk,
                                      disabled: 0 === kk.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${NT(Gk,kk.duration)} of ${NT(kk.duration,kk.duration)}`,
                                      onChange: kk => {
                                        const ek = Number(kk.target.value);
                                        ! function(kk) {
                                          var ek;
                                          BX = kk, null === (ek = gX) || void 0 === ek || ek.seek(kk)
                                        }(ek), Sk(ek)
                                      }
                                    }), (0, Qk.jsx)("span", {
                                      children: kk.duration > 0 ? NT(kk.duration, kk.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Qk.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Qk.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === ek ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === ek ? wS(wk.current) : (wk.current = ek, wS(0))
                                    },
                                    children: (0, Qk.jsx)(Pk, {
                                      name: "volume",
                                      className: Tk()({
                                        Muted: 0 === ek
                                      })
                                    })
                                  }), (0, Qk.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ek,
                                    "aria-label": "Volume",
                                    onChange: kk => {
                                      wS(Number(kk.target.value))
                                    }
                                  })]
                                }), (0, Qk.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var ek;
                                    null === (ek = document.querySelector(`[data-docs-track="${CSS.escape(mX(kk.name,kk.isSong))}"]`)) || void 0 === ek || ek.focus(), iS()
                                  },
                                  children: (0, Qk.jsx)(Pk, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var FT = Ck(34);
                          const kw = "docsTheme",
                            ew = window.matchMedia("(prefers-color-scheme: light)");

                          function Cw(kk) {
                            let {
                              theme: ek,
                              onChange: Ck
                            } = kk;
                            const Xk = "dark" === ek ? "light" : "dark";
                            return (0, Qk.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Xk} theme`,
                              title: `Switch to ${Xk} theme`,
                              onClick: () => {
                                Ck(Xk)
                              },
                              children: (0, Qk.jsx)(Pk, {
                                name: "dark" === ek ? "moon" : "sun"
                              })
                            })
                          }
                          const Xw = "https://github.com/Bloxdy/code-api",
                            Sw = "https://discord.gg/playbloxd",
                            ow = 180,
                            Tw = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function ww(kk) {
                            let {
                              basePath: ek,
                              activePage: Ck,
                              embedded: Xk,
                              onNavigate: Sk
                            } = kk;
                            return (0, Qk.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: ES(Ck.section, Xk).map((kk => (0, Qk.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Qk.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: kk.title
                                }), kk.links.map((kk => {
                                  var Xk;
                                  let {
                                    pageId: ik,
                                    label: Gk
                                  } = kk;
                                  const Vk = ne(ik);
                                  return (0, Qk.jsxs)(wk.d, {
                                    to: re(ek, Vk),
                                    className: Tk()("DocsNavLink", {
                                      Active: Vk.id === Ck.id
                                    }),
                                    "aria-current": Vk.id === Ck.id ? "page" : void 0,
                                    onClick: Sk,
                                    children: [(0, Qk.jsx)(Pk, {
                                      name: Vk.icon
                                    }), (0, Qk.jsxs)("span", {
                                      children: [null !== (Xk = null !== Gk && void 0 !== Gk ? Gk : Vk.navTitle) && void 0 !== Xk ? Xk : Vk.title, Vk.badge && (0, Qk.jsx)(UC, {
                                        label: Vk.badge.label
                                      })]
                                    })]
                                  }, Vk.id)
                                }))]
                              }, kk.key)))
                            })
                          }

                          function iw(kk) {
                            let {
                              basePath: ek,
                              page: Ck
                            } = kk;
                            const Xk = (Sk = Ck.section, pe.filter((kk => kk.section === Sk)).flatMap((kk => kk.pageIds)));
                            var Sk;
                            const Tk = Xk.indexOf(Ck.id),
                              ik = Tk > 0 ? ne(Xk[Tk - 1]) : null,
                              Gk = Tk < Xk.length - 1 ? ne(Xk[Tk + 1]) : null;
                            return (0, Qk.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [ik ? (0, Qk.jsxs)(wk.d, {
                                className: "DocsPagerLink Previous",
                                to: re(ek, ik),
                                children: [(0, Qk.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Qk.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: ik.title
                                })]
                              }) : (0, Qk.jsx)("span", {}), Gk && (0, Qk.jsxs)(wk.d, {
                                className: "DocsPagerLink Next",
                                to: re(ek, Gk),
                                children: [(0, Qk.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Qk.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Gk.title
                                })]
                              })]
                            })
                          }

                          function Gw(kk) {
                            let {
                              basePath: ek,
                              embedded: Ck = !1
                            } = kk;
                            const {
                              pageSlug: Sk = "",
                              subPageSlug: Vk
                            } = (0, ik.F)(), Yk = (0, ik.x)(), dk = (0, ik.z)(), uk = (Kk = Vk ? `${Sk}/${Vk}` : Sk, le.find((kk => kk.slug === Kk)));
                            var Kk;
                            const [Jk, xk] = function() {
                              const [kk, ek] = (0, Xk.useState)((() => {
                                const kk = FT.f.getItem(kw);
                                return "dark" === kk || "light" === kk ? kk : null
                              })), [Ck, Sk] = (0, Xk.useState)(ew.matches ? "light" : "dark");
                              return (0, Xk.useEffect)((() => {
                                const kk = () => {
                                  Sk(ew.matches ? "light" : "dark")
                                };
                                return ew.addEventListener("change", kk), () => {
                                  ew.removeEventListener("change", kk)
                                }
                              }), []), [null !== kk && void 0 !== kk ? kk : Ck, kk => {
                                FT.f.setItem(kw, kk), ek(kk)
                              }]
                            }(), [ck, Ak] = (0, Xk.useState)(null), [yk, Uk] = (0, Xk.useState)(!1), [Rk, lk] = (0, Xk.useState)(!1), [pk, nk] = (0, Xk.useState)([]), fk = function(kk, ek) {
                              const [Ck, Sk] = (0, Xk.useState)("");
                              return (0, Xk.useEffect)((() => {
                                if (!ek) return;
                                let Ck = 0;
                                const Xk = () => {
                                    var Xk, Tk;
                                    Ck = 0;
                                    const wk = ek.getBoundingClientRect().top + ow;
                                    let ik = null !== (Xk = null === (Tk = kk[0]) || void 0 === Tk ? void 0 : Tk.anchor) && void 0 !== Xk ? Xk : "";
                                    for (const ek of kk) {
                                      const kk = document.getElementById(ek.anchor);
                                      kk && kk.getBoundingClientRect().top <= wk && (ik = ek.anchor)
                                    }
                                    ek.scrollTop + ek.clientHeight >= ek.scrollHeight - 2 && ek.scrollTop > 0 && kk.length > 0 && (ik = kk[kk.length - 1].anchor), Sk(ik)
                                  },
                                  Tk = () => {
                                    Ck || (Ck = requestAnimationFrame(Xk))
                                  };
                                return Xk(), ek.addEventListener("scroll", Tk, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Ck), ek.removeEventListener("scroll", Tk)
                                }
                              }), [kk, ek]), Ck
                            }(pk, ck), Zk = "" === Sk && Yk.hash ? function(kk) {
                              const ek = (0, rk.o)(kk);
                              if (ae(ne("welcome"), ek)) return null;
                              const Ck = Object.hasOwn(be, ek) ? be[ek] : null;
                              if (Ck) return {
                                page: ne(Ck.pageId),
                                anchor: Ck.anchor
                              };
                              const Xk = ne("readme");
                              return ae(Xk, ek) ? {
                                page: Xk,
                                anchor: ek
                              } : qe(`#${ek}`)
                            }(Yk.hash) : null;
                            (0, Xk.useEffect)((() => (Gk.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              Gk.b.set({
                                musicOnFromPage: !0
                              }), iS()
                            })), []), (0, Xk.useEffect)((() => {
                              const kk = kk => {
                                const ek = kk.target;
                                if (ek.closest(".DocsTextDialog")) return;
                                const Ck = ek.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(ek.tagName);
                                "k" === kk.key && (kk.metaKey || kk.ctrlKey) || "/" === kk.key && !Ck ? (kk.preventDefault(), lk(!0)) : "Escape" === kk.key && Uk(!1)
                              };
                              return window.addEventListener("keydown", kk), () => {
                                window.removeEventListener("keydown", kk)
                              }
                            }), []);
                            const ak = (0, Xk.useRef)(null);
                            (0, Xk.useLayoutEffect)((() => {
                              var kk, ek;
                              if (!ck) return;
                              const Ck = ak.current === Yk.pathname;
                              ak.current = Yk.pathname;
                              const Xk = (0, rk.o)(Yk.hash),
                                Sk = Xk ? document.getElementById(Xk) : null;
                              if (null === (kk = ck.querySelector(".DocsTargeted")) || void 0 === kk || kk.classList.remove("DocsTargeted"), null === Sk || void 0 === Sk || null === (ek = Sk.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === ek || ek.classList.add("DocsTargeted"), Sk) {
                                var Tk;
                                const kk = Sk.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Tk = Sk.closest(".DocsChangelogEntry")) && void 0 !== Tk ? Tk : Sk).scrollIntoView({
                                  block: kk ? "center" : "start",
                                  behavior: Ck ? "smooth" : "auto"
                                })
                              } else Ck || ck.scrollTo({
                                top: 0
                              })
                            }), [ck, Yk.pathname, Yk.hash, Yk.key]);
                            const qk = (0, Xk.useCallback)((() => {
                                Uk(!1)
                              }), []),
                              bk = (0, Xk.useCallback)((kk => {
                                dk({
                                  hash: kk
                                })
                              }), [dk]);
                            if (Zk) return (0, Qk.jsx)(ik.e, {
                              replace: !0,
                              to: re(ek, Zk.page, Zk.anchor)
                            });
                            if (!uk) return (0, Qk.jsx)(ik.e, {
                              replace: !0,
                              to: ek
                            });
                            const Mk = Ck ? "div" : "main",
                              jk = DS[uk.section];
                            return (0, Qk.jsx)(SC.Provider, {
                              value: ek,
                              children: (0, Qk.jsx)(TC.Provider, {
                                value: ck,
                                children: (0, Qk.jsxs)("div", {
                                  ref: Ak,
                                  className: Tk()("DocsSite", {
                                    Embedded: Ck,
                                    NavOpen: yk
                                  }),
                                  "data-theme": Jk,
                                  children: [(0, Qk.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Qk.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": yk ? "Close menu" : "Open menu",
                                      "aria-expanded": yk,
                                      onClick: () => {
                                        Uk(!yk)
                                      },
                                      children: (0, Qk.jsx)(Pk, {
                                        name: yk ? "cross" : "menu"
                                      })
                                    }), (0, Qk.jsxs)(wk.d, {
                                      to: re(ek, ne(jk.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, Qk.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Qk.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Qk.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: jk.name
                                      })]
                                    }), (0, Qk.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        lk(!0)
                                      },
                                      children: [(0, Qk.jsx)(Pk, {
                                        name: "magnifying-glass"
                                      }), (0, Qk.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Qk.jsxs)("kbd", {
                                        children: [Tw ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Qk.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Qk.jsxs)("a", {
                                        href: Sw,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Qk.jsx)(Pk, {
                                          name: "discord"
                                        }), (0, Qk.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === uk.section && (0, Qk.jsxs)("a", {
                                        href: Xw,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Qk.jsx)(Pk, {
                                          name: "external-link"
                                        }), (0, Qk.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Ck && (0, Qk.jsxs)(wk.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Qk.jsx)(Pk, {
                                          name: "play"
                                        }), (0, Qk.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Qk.jsx)(Cw, {
                                        theme: Jk,
                                        onChange: xk
                                      })]
                                    })]
                                  }), (0, Qk.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Qk.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Qk.jsx)(ww, {
                                        basePath: ek,
                                        activePage: uk,
                                        embedded: Ck,
                                        onNavigate: qk
                                      })
                                    }), (0, Qk.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: qk
                                    }), (0, Qk.jsxs)(Mk, {
                                      className: "DocsMain",
                                      children: [(0, Qk.jsx)(oC.Provider, {
                                        value: uk.section,
                                        children: (0, Qk.jsx)(qT, {
                                          page: uk,
                                          onTocChange: nk
                                        }, uk.id)
                                      }), (0, Qk.jsx)(iw, {
                                        basePath: ek,
                                        page: uk
                                      })]
                                    }), (0, Qk.jsx)("aside", {
                                      className: Tk()("DocsToc", {
                                        Timeline: "changelog" === uk.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Qk.jsx)(jT, {
                                        isChangelog: "changelog" === uk.layout,
                                        toc: pk,
                                        activeAnchor: fk,
                                        onNavigate: bk
                                      })
                                    })]
                                  }), (0, Qk.jsx)(BT, {}), Rk && (0, Qk.jsx)(gT, {
                                    basePath: ek,
                                    section: uk.section,
                                    onClose: () => {
                                      lk(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8626: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            e: () => Tk
                          });
                          var Xk = Ck(62);
                          let Sk = null;

                          function Tk() {
                            const [kk, ek] = (0, Xk.useState)(null);
                            return (0, Xk.useEffect)((() => {
                              let kk = !1;
                              return Sk ??= Promise.all([Ck.e(102), Ck.e(104), Ck.e(103), Ck.e(105), Ck.e(101), Ck.e(39), Ck.e(179)]).then((() => Ck(43715))), Sk.then((Ck => {
                                kk || ek(Ck)
                              }), (kk => {
                                console.error("Could not load the default textures", kk), Sk = null
                              })), () => {
                                kk = !0
                              }
                            }), []), kk
                          }
                        }, 8671: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            e: () => Yk,
                            i: () => dk
                          });
                          var Xk = Ck(8679),
                            Sk = Ck(21);
                          const Tk = .25,
                            wk = .85,
                            ik = .02,
                            Gk = .01;

                          function Vk(kk, ek, Ck, Xk, Sk, Tk, ik) {
                            const {
                              waveform: Gk,
                              pitchHz: Vk,
                              attackMs: Yk,
                              releaseMs: dk,
                              lowpassHz: uk
                            } = Ck, Kk = Sk + Xk.durationMs / 1e3, Qk = Vk * 2 ** (Xk.semitones / 12), Jk = kk.createOscillator();
                            Jk.type = Gk, Jk.frequency.setValueAtTime(Qk, Sk), Jk.frequency.exponentialRampToValueAtTime(Qk * 2 ** (Xk.glideSemitones / 12), Kk);
                            const Pk = Sk + Math.min(Yk, Xk.durationMs) / 1e3,
                              xk = kk.createGain();
                            xk.gain.setValueAtTime(0, Sk), xk.gain.linearRampToValueAtTime(Tk, Pk), xk.gain.linearRampToValueAtTime(Tk * wk, Math.max(Pk, Kk - dk / 1e3)), xk.gain.linearRampToValueAtTime(0, Kk);
                            const ck = [Jk];
                            if (null !== uk) {
                              const ek = kk.createBiquadFilter();
                              ek.type = "lowpass", ek.frequency.value = uk, ck.push(ek)
                            }
                            ck.push(xk, ek);
                            for (let wk = 1; wk < ck.length; wk++) ck[wk - 1].connect(ck[wk]);
                            return Jk.onended = () => {
                              for (const kk of ck.slice(0, -1)) kk.disconnect();
                              ik()
                            }, Jk.start(Sk), Jk.stop(Kk), Jk
                          }

                          function Yk(kk, ek, Ck, Xk, Sk, wk) {
                            if (0 === Xk.length) return wk(), () => {};
                            const Yk = Tk * Ck.volume * Sk,
                              dk = kk.createGain();
                            dk.connect(ek);
                            const uk = kk.currentTime + ik,
                              Kk = new Set;
                            for (const Tk of Xk) {
                              const ek = Vk(kk, dk, Ck, Tk, uk + Tk.atMs / 1e3, Yk * Tk.level, (() => {
                                Kk.delete(ek), 0 === Kk.size && (dk.disconnect(), wk())
                              }));
                              Kk.add(ek)
                            }
                            return () => {
                              const ek = kk.currentTime;
                              dk.gain.setTargetAtTime(0, ek, Gk);
                              for (const kk of Kk) try {
                                kk.stop(ek + 5 * Gk)
                              } catch {}
                            }
                          }

                          function dk(kk, ek) {
                            var Ck;
                            const Tk = Xk.Howler.ctx,
                              wk = Xk.Howler.masterGain;
                            if (!Tk || !wk || !Sk.b.get("soundOnFromAd")) return () => {};
                            const ik = Xk.Howler;
                            return null === (Ck = ik._autoResume) || void 0 === Ck || Ck.call(ik), Yk(Tk, wk, kk, ek, Sk.b.get("soundVolume"), (() => {
                              var kk;
                              null === (kk = ik._autoSuspend) || void 0 === kk || kk.call(ik)
                            }))
                          }
                        }, 8635: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            e: () => ik,
                            g: () => Sk,
                            i: () => Gk,
                            j: () => wk,
                            n: () => Tk
                          });
                          var Xk = Ck(2153);
                          const Sk = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Tk = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            wk = `${Xk.g} lists every page of the Bloxd Code API docs.`;

                          function ik(kk, ek) {
                            return `${kk.url}${encodeURIComponent(ek.toWellFormed())}`
                          }

                          function Gk(kk) {
                            const ek = ik(Sk, kk);
                            return ek.length <= 3e4 ? {
                              url: ek,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Sk.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8639: (kk, ek, Ck) => {
                          function Xk(kk) {
                            return `#${[0,1,2].map((ek=>Math.round(Math.min(255,Math.max(0,kk[ek]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Sk(kk) {
                            return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
                          }
                          Ck.d(ek, {
                            b: () => Sk,
                            e: () => Xk
                          })
                        }, 8679: (kk, ek, Ck) => {
                          Ck.r(ek), Ck.d(ek, {
                            Howl: () => Sk.Howl,
                            Howler: () => Sk.Howler,
                            howlerOutput: () => Gk,
                            howlerResumed: () => lk,
                            musicOutput: () => yk,
                            readyAudioContext: () => nk,
                            resumeHowler: () => Rk,
                            whenAudioOutput: () => Pk
                          });
                          var Xk, Sk = Ck(8684),
                            Tk = Ck(1175),
                            wk = Ck(7909);
                          const ik = Sk.Howler,
                            Gk = ik;

                          function Vk() {
                            var kk, ek;
                            if (ik.ctx || !ik.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.h)()) return;
                            const Ck = navigator.audioSession;
                            let Xk;
                            "auto" === (null === Ck || void 0 === Ck ? void 0 : Ck.type) && (Ck.type = "ambient");
                            try {
                              Xk = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Sk = Xk.createGain();
                            Sk.gain.setValueAtTime(ik._muted ? 0 : null !== (kk = ik._volume) && void 0 !== kk ? kk : 1, Xk.currentTime), Sk.connect(Xk.destination), ik.ctx = Xk, ik.masterGain = Sk, null === (ek = ik._setup) || void 0 === ek || ek.call(ik)
                          }
                          ik._mobileUnloaded = !0;
                          const Yk = ik.volume.bind(Sk.Howler);
                          ik.volume = function() {
                            return Vk(), Yk(...arguments)
                          };
                          const dk = ik.mute.bind(Sk.Howler);
                          ik.mute = kk => (Vk(), dk(kk));
                          const uk = Sk.Howl.prototype,
                            Kk = uk.init;
                          uk.init = function(kk) {
                            return Vk(), Kk.call(this, kk)
                          };
                          let Qk = [];
                          const Jk = ik._setup;

                          function Pk(kk) {
                            ik.ctx && ik.masterGain ? kk() : Qk.push(kk)
                          }

                          function xk() {
                            for (; ik._html5AudioPool.length < ik.html5PoolSize;) {
                              const kk = new Audio;
                              kk._unlocked = !0, ik._releaseHtml5Audio(kk)
                            }
                            for (const ek of ik._howls)
                              if (!ek._webAudio)
                                for (const Ck of ek._getSoundIds()) {
                                  var kk;
                                  const Xk = null === (kk = ek._soundById(Ck)) || void 0 === kk ? void 0 : kk._node;
                                  Xk && !Xk._unlocked && (Xk._unlocked = !0, Xk.load())
                                }
                          }
                          ik._setup = function() {
                            if (null === Jk || void 0 === Jk || Jk.call(this), ik.ctx && ik.masterGain && Qk.length > 0) {
                              const ek = Qk;
                              Qk = [];
                              for (const Ck of ek) try {
                                Ck()
                              } catch (kk) {
                                console.error("Audio output waiter failed", kk)
                              }
                            }
                          }, (0, wk.h)() && (ik._unlockAudio = () => {
                            const kk = ik.ctx;
                            if (ik._audioUnlocked || !kk) return;
                            ik.autoUnlock = !1;
                            const ek = kk.createBuffer(1, 1, 22050);
                            ik._scratchBuffer = ek;
                            const Ck = new AbortController;
                            let Xk = "afterPaint";
                            const Sk = () => {
                                var Xk;
                                if (ik._audioUnlocked) return;
                                null === (Xk = ik._autoResume) || void 0 === Xk || Xk.call(ik);
                                const Sk = kk.createBufferSource();
                                Sk.buffer = ek, Sk.connect(kk.destination), Sk.start(0), kk.resume().catch((() => {})), Sk.onended = () => {
                                  Sk.disconnect(0), ik._audioUnlocked = !0, Ck.abort();
                                  for (const kk of ik._howls) kk._emit("unlock")
                                }
                              },
                              Gk = () => {
                                xk(), Sk()
                              },
                              Vk = ek => {
                                if (xk(), "inTap" === Xk) {
                                  if ("running" === kk.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Sk()
                                } else "afterPaint" === Xk && (Xk = "queued", (0, Tk.e)(ek.timeStamp, (() => {
                                  Xk = "inTap", Sk()
                                })))
                              };
                            for (const Tk of ["touchstart", "touchend"]) document.addEventListener(Tk, Gk, {
                              capture: !0,
                              signal: Ck.signal
                            });
                            for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
                              capture: !0,
                              signal: Ck.signal
                            })
                          });
                          let ck = 0;
                          const Ak = null === (Xk = ik._autoSuspend) || void 0 === Xk ? void 0 : Xk.bind(Sk.Howler);

                          function yk() {
                            nk();
                            const {
                              ctx: kk,
                              masterGain: ek
                            } = ik;
                            return kk && ek ? {
                              ctx: kk,
                              destination: ek,
                              holdAwake: kk => {
                                var ek, Ck;
                                (ck += kk ? 1 : -1, kk) ? null === (ek = ik._autoResume) || void 0 === ek || ek.call(ik): null === (Ck = ik._autoSuspend) || void 0 === Ck || Ck.call(ik)
                              },
                              sleep: () => {
                                var ek;
                                if (ck > 0 || "suspending" === ik.state || "running" !== kk.state) return;
                                Uk(), null === (ek = ik._autoSuspend) || void 0 === ek || ek.call(ik);
                                const Ck = ik._suspendTimer;
                                if (null === Ck || void 0 === Ck) return;
                                clearTimeout(Ck), ik._suspendTimer = null, ik.state = "suspending";
                                const Xk = () => {
                                  var kk, ek;
                                  (ik.state = "suspended", ik._resumeAfterSuspend) && (delete ik._resumeAfterSuspend, null === (kk = ik._autoResume) || void 0 === kk || kk.call(ik), null === (ek = ik._autoSuspend) || void 0 === ek || ek.call(ik))
                                };
                                kk.suspend().then(Xk, Xk)
                              },
                              wake: Rk
                            } : null
                          }

                          function Uk() {
                            ik._suspendTimer && (clearTimeout(ik._suspendTimer), ik._suspendTimer = null)
                          }

                          function Rk() {
                            const kk = ik.ctx;
                            if (kk && "running" !== kk.state) {
                              if ("suspending" === ik.state) return ik._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
                              Uk(), kk.resume().then(pk, (() => {}))
                            }
                          }

                          function lk() {
                            "suspending" !== ik.state ? pk() : ik._resumeAfterSuspend = !0
                          }

                          function pk() {
                            var kk;
                            ik.state = "running";
                            for (const ek of ik._howls) ek._emit("resume");
                            null === (kk = ik._autoSuspend) || void 0 === kk || kk.call(ik)
                          }

                          function nk() {
                            var kk;
                            (ik.volume(), ik.ctx && ik.autoUnlock) && (null === (kk = ik._unlockAudio) || void 0 === kk || kk.call(ik))
                          }
                          Ak && (ik._autoSuspend = () => ck > 0 ? Sk.Howler : Ak()), Promise.all([Ck.e(265), Ck.e(264)]).then((() => Ck(14263))).catch((kk => {
                            console.error("Button click sound failed to load", kk)
                          }))
                        }, 8612: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            B: () => qk,
                            Bb: () => Kk,
                            Bc: () => ak,
                            Cb: () => dk,
                            Dc: () => Ik,
                            Eb: () => Yk,
                            F: () => Ge,
                            Fc: () => sk,
                            Hb: () => Gk,
                            Hc: () => Nk,
                            I: () => ck,
                            J: () => xk,
                            Jc: () => Se,
                            Lb: () => jk,
                            Lc: () => Fk,
                            M: () => rk,
                            Nc: () => ee,
                            Oc: () => Ce,
                            P: () => ie,
                            Pb: () => Vk,
                            Qb: () => fk,
                            Sc: () => Dk,
                            T: () => Qk,
                            Tc: () => Ek,
                            Ub: () => nk,
                            Uc: () => Te,
                            V: () => hk,
                            Vc: () => Sk,
                            Wb: () => tk,
                            Wc: () => Ve,
                            Yb: () => Hk,
                            Z: () => we,
                            _: () => Pk,
                            ab: () => zk,
                            ac: () => vk,
                            c: () => pk,
                            cb: () => Lk,
                            ec: () => Wk,
                            fb: () => wk,
                            fc: () => mk,
                            g: () => lk,
                            h: () => Uk,
                            jb: () => ik,
                            jc: () => oe,
                            l: () => Rk,
                            lc: () => Xe,
                            mb: () => Xk,
                            ob: () => Tk,
                            p: () => Ak,
                            pc: () => ke,
                            q: () => yk,
                            qc: () => Ok,
                            rc: () => Bk,
                            sb: () => Mk,
                            u: () => Jk,
                            vb: () => Ye,
                            vc: () => gk,
                            x: () => bk,
                            xb: () => uk,
                            xc: () => Zk
                          });
                          const Xk = 42,
                            Sk = 33.333333333333336,
                            Tk = {
                              AbiVersion: 0,
                              Status: 1,
                              LastError: 2,
                              ErrorCount: 3,
                              FrameIndex: 4,
                              TicksRun: 5,
                              TicksDropped: 6,
                              Alpha: 7,
                              NetOutPtr: 8,
                              NetOutLen: 9,
                              WorkerOutPtr: 10,
                              WorkerOutLen: 11,
                              EventsPtr: 12,
                              EventsLen: 13,
                              ScenePtr: 14,
                              SceneLen: 15,
                              TickIndex: 16,
                              LastErrorDetail: 17,
                              RenderPending: 18,
                              GpuSampled: 19,
                              GpuTimed: 20,
                              GpuFrameUs: 21,
                              TickUs: 22,
                              RenderUs: 23,
                              FirstView: 24,
                              ChunksCancelled: 25,
                              PingSent: 26,
                              NetInKept: 27,
                              FrameDraw: 28,
                              Pacing: 29,
                              PacingLagUs: 30,
                              LoadSteps: 31,
                              NetDrainUs: 32,
                              NetKeptStreak: 33,
                              RenderSendsUs: 34,
                              RenderPrepUs: 35,
                              RenderDrawUs: 36,
                              RenderEmitUs: 37,
                              UploadBytes: 38,
                              UploadImageBytes: 39,
                              UploadLargestImage: 40,
                              GrowthCopyBytes: 41
                            },
                            wk = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            ik = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            Gk = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            Vk = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            Yk = {
                              TerrainDrawn: 1,
                              ChunkRequested: 2,
                              ChunkStored: 4,
                              MeshLanded: 8,
                              PlayerChunk: 16,
                              WorldgenQueued: 128,
                              WorldgenGenerated: 256,
                              PlaceWaitOut: 512,
                              PlacedLateNear: 1024,
                              PlacedLateFar: 2048
                            },
                            dk = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            uk = 22,
                            Kk = {
                              ChunksReceived: 0,
                              ChunksStored: 1,
                              JobsSent: 2,
                              JobsDone: 3,
                              JobsInFlight: 4,
                              WorkersLive: 5,
                              WorkersRetired: 6,
                              ViewQueuedPrograms: 7,
                              FirstViewLinkMs: 8,
                              FirstViewTerrainMs: 9,
                              FirstViewHeldMs: 10,
                              FirstViewOtherMs: 11,
                              FirstViewGaps: 12,
                              FirstViewGapMs: 13,
                              WorldgenResults: 14,
                              WorldgenWorkerMs: 15,
                              WorldgenKept: 16,
                              WorldgenReplaced: 17,
                              RequestsWaiting: 18,
                              OldestRequestMs: 19,
                              ChunksWanted: 20,
                              JobsQueued: 21
                            },
                            Qk = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            Jk = {
                              Block: 0,
                              CanChange: 1,
                              Rule: 2,
                              Area: 3,
                              Refused: 6,
                              Capture: 12,
                              Undos: 13,
                              UndoAgeMs: 14,
                              AltHeld: 15,
                              BreakHeld: 16,
                              Words: 17
                            },
                            Pk = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            xk = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            ck = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            Ak = {
                              Leaves: 1,
                              SnowDrop: 2,
                              SnowFlurry: 4,
                              Ice: 8,
                              Fireflies: 16,
                              Water: 32,
                              WaterDrip: 64,
                              CrystalGlint: 128,
                              OreGlint: 256
                            },
                            yk = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            Uk = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            Rk = 16,
                            lk = 524288,
                            pk = 1048576,
                            nk = 8,
                            fk = 1,
                            Zk = {
                              Edit: 0,
                              Sent: 1,
                              Done: 2,
                              Failed: 3,
                              Shown: 4,
                              Replaced: 5,
                              Emptied: 6,
                              Stale: 7,
                              Audit: 8
                            },
                            ak = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            qk = 6,
                            bk = 1,
                            rk = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            Mk = {
                              KeyDown: 1,
                              KeyUp: 2,
                              MouseMove: 3,
                              MouseDown: 4,
                              MouseUp: 5,
                              Wheel: 6,
                              TouchStart: 7,
                              TouchMove: 8,
                              TouchEnd: 9,
                              TouchCancel: 10,
                              PointerLock: 11,
                              Resize: 12,
                              Focus: 13,
                              Blur: 14,
                              UiPrefs: 15,
                              Binding: 16,
                              UiCapture: 17,
                              Sensitivity: 18,
                              Joystick: 19,
                              TouchButton: 20,
                              TouchZone: 21,
                              Options: 22,
                              AntiCheat: 23,
                              PadAction: 24,
                              PadLook: 25,
                              EnvPrefs: 32
                            },
                            jk = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            Lk = {
                              RawMessage: 1,
                              CoreErrors: 2,
                              LocalHurt: 16,
                              AttackHit: 17,
                              HealthChanged: 18,
                              LocalPlayerBound: 19,
                              ConnectionState: 20,
                              ReconnectGrace: 5,
                              GameCalls: 96,
                              JoinPreloadEnded: 6,
                              LocalTeleported: 21,
                              PhysicsType: 22,
                              VehicleEffect: 23,
                              InputAction: 24,
                              ZoomChanged: 25,
                              ZoomDisabled: 26,
                              SendRefused: 27,
                              KeepAliveDue: 28,
                              GameCamera: 29,
                              BhopDisabled: 30,
                              TickEnd: 32,
                              EntitySpawned: 33,
                              EntityDespawned: 34,
                              ChangeBlockFail: 39,
                              ChangeBlockFailEnd: 46,
                              InventoryEvent: 48,
                              HeldItemChanged: 49,
                              ShotDamage: 50,
                              EnchantOffer: 51,
                              UiEvent: 52,
                              EntityInfoChanged: 53,
                              ChunkSlot: 55,
                              PlaySound: 40,
                              SoundPos: 41,
                              SoundSet: 42,
                              SoundFade: 43,
                              SoundStop: 44,
                              SoundReset: 45,
                              EnvLighting: 54,
                              SkyImages: 64,
                              ReplayFailed: 56,
                              ReplayOption: 57,
                              ReplayFilePart: 58,
                              ReplayFileReady: 59,
                              ReplayOpened: 60,
                              ReplayUiEvent: 61,
                              RecorderEvent: 62,
                              Images: 128,
                              ModelRequests: 129,
                              ModelTaken: 130,
                              RenderReload: 3,
                              TerrainTexturesWanted: 4
                            },
                            zk = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            hk = 4,
                            Dk = 4,
                            Ek = 65535,
                            sk = {
                              Open: 1,
                              TooLarge: 2,
                              NothingStaged: 3,
                              NotPlayback: 4,
                              NotOpen: 5,
                              BadValue: 6,
                              Crop: 7,
                              NotLive: 8,
                              ModuleLoad: 9,
                              ModuleTrap: 10,
                              Port: 11
                            },
                            Ik = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            tk = 88,
                            Wk = 0,
                            Hk = 24,
                            vk = 48,
                            mk = 80,
                            Ok = {
                              FilePartDone: 526,
                              FileDone: 527,
                              Control: 528,
                              Prefs: 529,
                              Option: 530,
                              FlyingText: 531,
                              PlayerKilled: 532,
                              Killfeed: 533,
                              Session: 534
                            },
                            gk = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            Nk = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            Bk = {
                              RecordingStarted: 0,
                              RecordingStopped: 1,
                              RecordingDiscarded: 2,
                              ClipSaved: 3,
                              ClipEmpty: 4,
                              ClippingNotOn: 5,
                              Disallowed: 6,
                              ClippingOn: 7,
                              ClippingOff: 8,
                              LimitReached: 9,
                              ClipSettingsChanged: 10,
                              SaveBusy: 11,
                              CloseViewerFirst: 12,
                              FileDiscarded: 13,
                              SaveFailed: 14,
                              RecordingTurnedOff: 15
                            },
                            Fk = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            ke = 65535,
                            ee = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            Ce = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            Xe = 2,
                            Se = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            oe = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            Te = {
                              SkyTable: 600,
                              SkyImagesReady: 601,
                              SkyTableHeaderBytes: 8,
                              SkyTableEntryBytes: 92,
                              SkyImagesReadyBytes: 32,
                              KindNone: 0,
                              KindCustom: 1,
                              KindEarth: 2,
                              AddedId: 65534,
                              MaxAdded: 32,
                              CubeFaces: 6,
                              Failed: 0
                            },
                            we = {
                              Bytes: 88,
                              Inclination: 0,
                              Turbidity: 1,
                              Luminance: 2,
                              Rayleigh: 3,
                              MieCoefficient: 4,
                              MieDirectionalG: 5,
                              Distance: 6,
                              Azimuth: 7,
                              Params: 8,
                              SunPosition: 256,
                              CameraOffsetX: 512,
                              CameraOffsetY: 1024,
                              CameraOffsetZ: 2048,
                              Up: 4096,
                              VertexTint: 8192,
                              UseSunPosition: 16384,
                              Dithering: 32768,
                              InfiniteDistance: 65536,
                              SunPositionAt: 32,
                              CameraOffsetAt: 44,
                              UpAt: 56,
                              VertexTintAt: 68,
                              PresentAt: 80,
                              FlagsAt: 84
                            },
                            ie = {
                              None: 0,
                              InputOverCapacity: 1,
                              InputTruncated: 2,
                              InputUnknownKind: 3,
                              InputNonFinite: 4,
                              NetOverCapacity: 16,
                              NetTruncated: 17,
                              NetOversize: 18,
                              NetBadKind: 19,
                              NetConnUnknown: 20,
                              NetConnBackwards: 21,
                              WorkerOverCapacity: 32,
                              WorkerTruncated: 33,
                              WorkerUnknownKind: 34,
                              TimeNonFinite: 48,
                              TimeBackwards: 49,
                              GameCallThrew: 50,
                              ResumeUnconsumed: 51,
                              CallLogMismatch: 52,
                              TerrainTextureRefused: 53,
                              TerrainTextureMissing: 54,
                              ShaderPackRefused: 55,
                              ReserveTooLarge: 64,
                              ReserveFailed: 65,
                              GrowFailed: 66,
                              EventOversize: 80,
                              OutputFull: 81,
                              StateCorrupt: 128,
                              OriginRefused: 129,
                              CoreBusy: 138,
                              WorldWorldgenRefused: 88,
                              WorldWorldgenResultMalformed: 89,
                              WorldBlockDataInvalid: 90,
                              WorldNetDecode: 96,
                              WorldChunkId: 97,
                              WorldChunkVoxels: 98,
                              WorldChunkLight: 99,
                              WorldSendFailed: 100,
                              WorldEditInvalid: 101,
                              WorldPlayerInvalid: 102,
                              WorldNoVoxels: 103,
                              WorldStoreCorrupt: 224,
                              WorldWorldgenTrapped: 226,
                              WorldRegistryInvalid: 227,
                              WorldStreamStartInvalid: 228,
                              PresentationRigRefused: 160,
                              PresentationSceneRefused: 161,
                              PresentationModelMissing: 162,
                              PresentationAnimDecode: 163,
                              PresentationSettingDecode: 164,
                              PresentationParticleDecode: 165,
                              PresentationNodeUnknown: 166,
                              PresentationStateFull: 167,
                              PresentationBindingUnfit: 168,
                              PresentationClipUnplayable: 169,
                              PresentationObjectOpsDropped: 170,
                              PresentationImageFailed: 171,
                              PresentationDracoFailure: 144,
                              NetNotGameRoom: 184,
                              NetEnvelope: 185,
                              NetMessageDecode: 186,
                              NetNoHandshake: 187,
                              NetRejoin: 188,
                              NetHandshake: 189,
                              NetSchemaDesync: 136,
                              ReplicationUnknownType: 192,
                              ReplicationBadId: 193,
                              ReplicationFull: 194,
                              ReplicationNamesFull: 195,
                              ReplicationRosterFull: 196,
                              ReplicationEffectsFull: 197,
                              ReplicationNoDecoder: 198,
                              ReplicationResetFailed: 137,
                              OptionsMalformed: 56,
                              OptionsRecordBad: 57,
                              ItemsDeadlinesFull: 73,
                              ItemsThrowablesFull: 75,
                              ItemsSendLatchFull: 76,
                              ItemsBadSlotJson: 77,
                              ItemsUnknownItem: 78,
                              ItemsMessageDecode: 79,
                              ItemsRecipeBad: 82,
                              ItemsSendFailed: 83,
                              ItemsMarkerLost: 84,
                              ItemsCallStackFull: 85,
                              ItemsUiDropsFull: 272,
                              ItemsReplayRefused: 273,
                              ApiCmdUnknownKind: 67,
                              ApiCmdBadLength: 68,
                              ApiCmdTruncated: 69,
                              ApiQueryBadArgs: 70,
                              ApiScratchTooLarge: 71,
                              AudioUnknownSound: 86,
                              JobsRefused: 104,
                              JobsResultMalformed: 105,
                              JobsUnknownJob: 106,
                              JobsWorkerIndexInvalid: 107,
                              JobsWorkerOutFull: 108,
                              JobsTablesRefused: 109,
                              JobsVisInputRefused: 110,
                              JobsKeyInvalid: 111,
                              JobsTrapped: 288,
                              JobsTrapGaveUp: 289,
                              JobsTablesRetired: 290,
                              JobsHeapGaveUp: 291,
                              JobsTablesTrapped: 232,
                              JobsWorkerTablesRefused: 233,
                              EffectsUnknownPreset: 256,
                              EffectsParticleCmdBad: 257,
                              EffectsParticleKeysFull: 258,
                              EffectsUnknownAnchor: 259,
                              EffectsGrowingFull: 260,
                              EffectsMessageDecode: 261,
                              EnvUnknownSky: 264,
                              EnvSkyTableBad: 265,
                              EnvSkyRowsRefused: 266,
                              EnvSkyReleasesLost: 267,
                              EnvOverlayRowsRefused: 268,
                              SendsSendRefused: 58,
                              SendsSendMalformed: 59,
                              SendsSendQueueFull: 60,
                              SendsAntiCheatRecordBad: 61,
                              SendsSendFailed: 62,
                              RenderDeviceLost: 176,
                              RenderSceneRowNotDrawn: 177,
                              RenderChunkMeshNotDrawn: 178,
                              RenderShaderPackNotRun: 179,
                              RenderInternal: 180,
                              RenderCaveCullingOff: 181,
                              RenderGlErrorAfterRestore: 182,
                              RenderSerialLinks: 183,
                              RenderOutOfMemory: 200,
                              RenderValidation: 201,
                              RenderSurfaceUnusable: 202,
                              RenderPipelineFailed: 203,
                              RenderStateCorrupt: 204,
                              RenderDeviceUnrecoverable: 205,
                              PlayerMessageDecode: 112,
                              PlayerMovementFailed: 113,
                              PlayerPhysicsFailed: 114,
                              PlayerConfirmQueueFull: 115,
                              PlayerSendFailed: 116,
                              PlayerBadPhysicsState: 117,
                              PlayerBadOverride: 118,
                              PlayerNonFinitePosition: 119,
                              PlayerEventsFull: 120,
                              PlayerMultiplierSetDropped: 121,
                              CameraNonFinite: 126,
                              CameraCmdBad: 127,
                              CameraScriptedPoseRefused: 296,
                              InputBadKey: 122,
                              InputBadAction: 123,
                              InputBadTouch: 124,
                              InputEdgesFull: 125,
                              ReplayDrops: 87,
                              ReplayRecorderDrops: 304
                            },
                            Ge = 8,
                            Ve = {
                              GameCodeMessage: 4,
                              NewOtherEntitySettings: 23,
                              NewClientOptions: 37,
                              Chat: 64,
                              ChatRemoved: 108,
                              UiRequestPopup: 8,
                              TaskProgress: 9,
                              CustomKillfeed: 15,
                              TopRightHelper: 24,
                              NewUiRequest: 51,
                              PlayerKilled: 61,
                              OverShopInfo: 43,
                              ShowShopTutorial: 76,
                              SetCookie: 0,
                              LeaveValues: 85,
                              CustomAnalyticsEvent: 31,
                              ProgressionEvent: 19,
                              ResourceEvent: 22,
                              LeaderboardResponse: 30,
                              ResumeComplete: 105,
                              ProgressBarUpdate: 33,
                              RemoveMiddleScreenBar: 90,
                              WorldVariation: 5,
                              EditItemCraftingRecipes: 78
                            },
                            Ye = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8602: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            D: () => ak,
                            H: () => ck,
                            I: () => wk,
                            K: () => ik,
                            N: () => nk,
                            d: () => pk,
                            g: () => yk,
                            k: () => bk,
                            o: () => qk,
                            q: () => xk,
                            t: () => Rk,
                            u: () => Ak,
                            v: () => Uk,
                            w: () => fk,
                            z: () => Zk
                          });
                          var Xk = Ck(8607);
                          const Sk = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let Tk = Sk;

                          function wk(kk) {
                            Tk = null !== kk && void 0 !== kk ? kk : Sk
                          }

                          function ik() {
                            return Tk
                          }
                          const Gk = new Set,
                            Vk = new Set;
                          let Yk = -1;
                          const dk = new Set,
                            uk = new Set;
                          let Kk = 0,
                            Qk = 0;
                          const Jk = new Set,
                            Pk = new Set;

                          function xk(kk) {
                            return Gk.add(kk), () => {
                              Gk.delete(kk)
                            }
                          }

                          function ck(kk, ek) {
                            for (const Xk of Gk) try {
                              Xk(kk)
                            } catch (Ck) {
                              ek(Ck)
                            }
                          }

                          function Ak(kk) {
                            return Vk.add(kk), () => {
                              Vk.delete(kk)
                            }
                          }

                          function yk(kk, ek) {
                            const Ck = Yk < 0 ? 0 : kk - Yk;
                            Yk = kk;
                            for (const Sk of Vk) try {
                              Sk(Ck)
                            } catch (Xk) {
                              ek(Xk)
                            }
                          }

                          function Uk(kk) {
                            return dk.add(kk), () => {
                              dk.delete(kk)
                            }
                          }

                          function Rk(kk) {
                            return uk.add(kk), () => {
                              uk.delete(kk)
                            }
                          }
                          let lk = 0;

                          function pk(kk) {
                            lk += kk
                          }

                          function nk() {
                            const kk = lk;
                            return lk = 0, kk
                          }

                          function fk(kk) {
                            return Jk.add(kk), () => {
                              Jk.delete(kk)
                            }
                          }

                          function Zk(kk) {
                            return Pk.add(kk), () => {
                              Pk.delete(kk)
                            }
                          }

                          function ak() {
                            Kk = 0, Qk = 0, Yk = -1
                          }

                          function qk(kk, ek) {
                            if ("paced" === kk) return Qk += ek, null;
                            if ("drawn" !== kk && "skipped" !== kk) return null;
                            const Ck = ek + Qk;
                            return Qk = 0, Ck
                          }

                          function bk(kk, ek, Ck, Sk) {
                            const Tk = (0, Xk.d)(ek),
                              wk = kk > 0 ? performance.now() : 0;
                            for (let Xk = 0; Xk < kk; Xk++)
                              for (const kk of Jk) try {
                                kk()
                              } catch (ik) {
                                Sk(ik)
                              }
                            if (kk > 0 && pk(performance.now() - wk), null !== Ck) {
                              for (const kk of dk) try {
                                kk(Ck)
                              } catch (ik) {
                                Sk(ik)
                              }
                              Kk += Ck
                            }
                            if ("drawn" === ek) {
                              const kk = Kk;
                              Kk = 0;
                              for (const ek of uk) try {
                                ek(kk)
                              } catch (ik) {
                                Sk(ik)
                              }
                            }
                            for (const Xk of Pk) try {
                              Xk(kk, Tk)
                            } catch (ik) {
                              Sk(ik)
                            }
                          }
                        }, 8620: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            e: () => Gk,
                            f: () => Tk,
                            g: () => ik
                          });
                          var Xk = Ck(4728),
                            Sk = Ck(8623);

                          function Tk(kk) {
                            let {
                              action: ek,
                              flags: Ck
                            } = kk;
                            return "mid-fire" === ek && 0 !== (Ck & Xk.b.AltLeftClick)
                          }
                          const wk = new Set;

                          function ik(kk) {
                            return wk.add(kk), () => {
                              wk.delete(kk)
                            }
                          }

                          function Gk(kk) {
                            const ek = Sk.e[255 & kk];
                            if (void 0 === ek) return;
                            const Ck = kk >>> 8 & 255,
                              Tk = {
                                action: ek,
                                down: 0 !== (Ck & Xk.b.Down),
                                flags: Ck,
                                press: kk >>> 16
                              };
                            for (const Xk of wk) Xk(Tk)
                          }
                        }, 8623: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            e: () => Sk,
                            i: () => Tk,
                            m: () => wk,
                            q: () => Xk,
                            r: () => ik
                          });
                          const Xk = {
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
                            Sk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            Tk = {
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
                              OpenSettingsPage: [],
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
                            ik = [16]
                        }, 8398: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            c: () => ik,
                            f: () => wk,
                            h: () => Vk
                          });
                          var Xk = Ck(4728),
                            Sk = Ck(4737);
                          const Tk = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function wk(kk) {
                            return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Tk.has(kk.type))
                          }

                          function ik(kk) {
                            let ek = null;
                            const Ck = Ck => {
                                const Sk = wk(Ck);
                                Sk !== ek && (ek = Sk, kk(Xk.g.UiCapture, Xk.x.Keyboard, 0, 0, Sk ? Xk.x.Keyboard : 0))
                              },
                              Sk = kk => {
                                Ck(kk.target)
                              },
                              Tk = kk => {
                                Ck(kk.relatedTarget)
                              },
                              ik = () => {
                                Ck(document.activeElement)
                              },
                              Gk = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", Sk, Gk), document.addEventListener("focusout", Tk, Gk), document.addEventListener("keydown", ik, Gk), Ck(document.activeElement), () => {
                              document.removeEventListener("focusin", Sk, Gk), document.removeEventListener("focusout", Tk, Gk), document.removeEventListener("keydown", ik, Gk)
                            }
                          }
                          const Gk = new Map;

                          function Vk(kk, ek) {
                            var Ck;
                            let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Gk.set(Xk, (null !== (Ck = Gk.get(Xk)) && void 0 !== Ck ? Ck : 0) & ~kk | ek & kk);
                            let Tk = 0;
                            for (const Sk of Gk.values()) Tk |= Sk;
                            return (0, Sk.t)(kk, Tk & kk)
                          }
                        }, 8686: (kk, ek, Ck) => {
                          function Xk(kk) {
                            return {
                              notAfter: kk
                            }
                          }
                          Ck.d(ek, {
                            b: () => Gk,
                            c: () => Vk,
                            d: () => ik,
                            f: () => Xk,
                            g: () => Sk,
                            k: () => Tk,
                            l: () => wk,
                            m: () => Yk,
                            q: () => dk
                          });
                          const Sk = Xk("\\w$."),
                            Tk = Xk("\\w.,");

                          function wk(kk) {
                            return ek => Gk(ek, kk)
                          }

                          function ik(kk) {
                            return ek => !kk.test(ek.input.slice(0, ek.index))
                          }

                          function Gk(kk, ek) {
                            return kk.index > 0 && new RegExp(`[${ek}]`).test(kk.input[kk.index - 1])
                          }

                          function Vk(kk, ek, Ck) {
                            return function(kk) {
                              return void 0 !== kk && "function" !== typeof kk
                            }(Ck) ? function(kk, ek, Ck) {
                              const Xk = ek.flags.replace(/[gy]/g, ""),
                                Sk = new RegExp(`[^${Ck}](?:${ek.source})`, `${Xk}g`),
                                Tk = [],
                                wk = Ck => {
                                  const Xk = Ck.index + Ck[0].length;
                                  return ("" === Ck[0] ? uk(kk, ek, Xk) : Xk) - 1
                                },
                                ik = new RegExp(`(?:${ek.source})`, `${Xk}y`).exec(kk);
                              if (ik) {
                                if (Tk.push(ik), !ek.global) return Tk;
                                Sk.lastIndex = wk(ik)
                              }
                              for (let Gk = Sk.exec(kk); Gk; Gk = Sk.exec(kk)) {
                                const Ck = uk(kk, ek, Gk.index) - Gk.index;
                                if (Gk[0] = Gk[0].slice(Ck), Gk.index += Ck, Tk.push(Gk), !ek.global) break;
                                Sk.lastIndex = wk(Gk)
                              }
                              return Tk
                            }(kk, ek, Ck.notAfter) : function(kk, ek, Ck) {
                              const Xk = new RegExp(ek.source, `${ek.flags.replace(/[gy]/g,"")}g`),
                                Sk = [];
                              for (let Tk = Xk.exec(kk); Tk; Tk = Xk.exec(kk))
                                if (!Ck || Ck(Tk)) {
                                  if (Sk.push(Tk), !ek.global) break;
                                  "" === Tk[0] && (Xk.lastIndex = uk(kk, ek, Xk.lastIndex))
                                } else Xk.lastIndex = uk(kk, ek, Tk.index);
                              return Sk
                            }(kk, ek, Ck)
                          }

                          function Yk(kk, ek, Ck, Xk) {
                            let Sk = "",
                              Tk = 0;
                            for (const wk of Vk(kk, ek, Ck)) Sk += kk.slice(Tk, wk.index) + Xk(wk), Tk = wk.index + wk[0].length;
                            return Sk + kk.slice(Tk)
                          }

                          function dk(kk, ek, Ck) {
                            const Xk = [];
                            let Sk = 0;
                            for (const Tk of Vk(kk, ek, Ck)) Xk.push(kk.slice(Sk, Tk.index)), Sk = Tk.index + Tk[0].length;
                            return [...Xk, kk.slice(Sk)]
                          }

                          function uk(kk, ek, Ck) {
                            var Xk;
                            return Ck + (ek.unicode && (null !== (Xk = kk.codePointAt(Ck)) && void 0 !== Xk ? Xk : 0) > 65535 ? 2 : 1)
                          }
                        }, 8647: (kk, ek, Ck) => {
                          Ck.d(ek, {
                            e: () => Xk
                          });
                          const Xk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8544: kk => {
                          kk.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8562: kk => {
                          kk.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8553: kk => {
                          kk.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const kk in modules) Object.freeze(modules[kk]);