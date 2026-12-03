export const id = 104;
export const ids = [104, 120];
export const modules = {
    6468: (UU, uU, FU) => {
      FU.d(uU, {
        c: () => eU,
        d: () => bU
      });
      var tU = FU(1331),
        aU = FU.n(tU),
        gU = FU(55),
        pU = FU(1424),
        nU = FU(6471),
        NU = FU(2363),
        dU = FU(3888),
        AU = FU(6480),
        oU = FU(1548);
      const WU = new WeakMap;
      let KU = 0;

      function xU(UU) {
        let uU = WU.get(UU);
        return void 0 === uU && (uU = KU++, WU.set(UU, uU)), uU
      }

      function LU(UU) {
        let {
          piece: uU
        } = UU;
        return "space" === uU.kind ? (0, oU.jsx)(oU.Fragment, {
          children: uU.text
        }) : (0, oU.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${uU.delayMs}ms`
          },
          children: (0, oU.jsx)(nU.e, {
            text: "icon" === uU.kind ? `[[${uU.icon}]]` : uU.text
          })
        })
      }

      function eU(UU) {
        let {
          display: uU
        } = UU;
        const {
          selectedLanguage: FU
        } = (0, pU.C)(), tU = (0, gU.useMemo)((() => (0, AU.b)((0, AU.c)(uU).plan.pieces)), [uU, FU.code]);
        return (0, oU.jsxs)("div", {
          className: aU()("Dialogue", {
            DialogueAnimateIn: !1 !== uU.animateIn
          }),
          children: [uU.speakerName && (0, oU.jsx)(NU.c, {
            text: uU.speakerName,
            className: "DialogueSpeaker"
          }), (0, oU.jsx)("p", {
            className: "DialogueLine",
            children: tU.map(((UU, uU) => 1 === UU.length && "space" === UU[0].kind ? UU[0].text : (0, oU.jsx)("span", {
              className: "DialogueGlue",
              children: UU.map(((UU, uU) => (0, oU.jsx)(LU, {
                piece: UU
              }, uU)))
            }, uU)))
          })]
        })
      }
      const bU = (0, gU.memo)((function() {
        const UU = (0, dU.i)("dialogue");
        return (0, oU.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: UU && (0, oU.jsx)(eU, {
            display: UU
          }, xU(UU))
        })
      }))
    },
    6347: (UU, uU, FU) => {
        FU.r(uU), FU.d(uU, {
          default: () => Up
        });
        var tU = FU(55),
          aU = FU(1331),
          gU = FU.n(aU),
          pU = FU(1870),
          nU = FU(1872),
          NU = FU(22),
          dU = FU(76),
          AU = FU(6356),
          oU = FU(6362),
          WU = FU(6369),
          KU = FU(5830),
          xU = FU(1548);
        const LU = "/textures/docs/icons";

        function eU(UU) {
          let {
            name: uU,
            isTinted: FU,
            className: tU,
            style: aU
          } = UU;
          const pU = `${LU}/${uU}.png`;
          return FU ? (0, xU.jsxs)("span", {
            className: gU()("DocsPixelIcon", "Tinted", tU),
            "aria-hidden": "true",
            style: aU,
            children: [(0, xU.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${pU}")`,
                WebkitMaskImage: `url("${pU}")`
              }
            }), (0, xU.jsx)("img", {
              src: pU,
              alt: ""
            })]
          }) : (0, xU.jsx)("img", {
            className: gU()("DocsPixelIcon", tU),
            src: pU,
            alt: "",
            "aria-hidden": "true",
            style: aU
          })
        }
        const bU = 1500;

        function qU() {
          const [UU, uU] = (0, tU.useState)(null);
          (0, tU.useEffect)((() => {
            if (null === UU) return;
            const FU = setTimeout((() => {
              uU(null)
            }), bU);
            return () => {
              clearTimeout(FU)
            }
          }), [UU]);
          return [UU, UU => {
            (0, KU.e)(UU).then((() => {
              uU({
                text: UU,
                failed: !1
              })
            }), (FU => {
              console.error("Could not copy to the clipboard", FU), uU({
                text: UU,
                failed: !0
              })
            }))
          }]
        }

        function CU(UU) {
          let {
            text: uU,
            label: FU,
            className: tU
          } = UU;
          const [aU, pU] = qU(), nU = !1 === (null === aU || void 0 === aU ? void 0 : aU.failed);
          return (0, xU.jsxs)("button", {
            type: "button",
            className: gU()("DocsCopyButton", tU, {
              Copied: nU
            }),
            title: "Copy to clipboard",
            "aria-label": FU ? void 0 : `Copy ${uU}`,
            onClick: UU => {
              UU.stopPropagation(), pU(uU)
            },
            children: [(0, xU.jsx)(eU, {
              name: nU ? "check" : "copy"
            }), FU && (0, xU.jsx)("span", {
              children: nU ? "Copied" : null !== aU && void 0 !== aU && aU.failed ? "Copy failed" : FU
            })]
          })
        }
        AU.e.registerLanguage("javascript", oU.c), AU.e.registerLanguage("typescript", WU.d);
        const vU = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          iU = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          sU = 24;

        function GU(UU) {
          let {
            code: uU,
            lang: FU,
            compact: aU = !1
          } = UU;
          const pU = (0, tU.useMemo)((() => function(UU, uU) {
              const FU = vU[uU];
              return FU ? AU.e.highlight(UU, {
                language: FU
              }).value : UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(uU, FU)), [uU, FU]),
            nU = uU.split("\n").length,
            NU = !aU && nU > sU + 6,
            [dU, oU] = (0, tU.useState)(!1),
            WU = vU[FU];
          return (0, xU.jsxs)("div", {
            className: gU()("DocsCodeBlock", {
              Compact: aU,
              Collapsed: NU && !dU
            }),
            children: [!aU && (0, xU.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, xU.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: WU ? iU[WU] : "Text"
              }), (0, xU.jsx)(CU, {
                text: uU,
                label: "Copy"
              })]
            }), (0, xU.jsx)("pre", {
              children: (0, xU.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: pU
                }
              })
            }), NU && (0, xU.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": dU,
              onClick: () => {
                oU(!dU)
              },
              children: [(0, xU.jsx)(eU, {
                name: dU ? "chevron-up" : "chevron-down"
              }), dU ? "Show less" : `Show all ${nU} lines`]
            })]
          })
        }
        var PU = FU(6396);
        var hU = FU(6373);
        const EU = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function yU(UU) {
          const uU = new Map;
          let FU, tU = [],
            aU = !1;
          const gU = () => {
            FU && uU.set(FU.name, FU.lines.join("\n").trimEnd())
          };
          for (const pU of UU.split("\n")) {
            const UU = pU.match(EU);
            aU || pU.startsWith("/*") ? (aU || (gU(), FU = void 0), tU.push(pU), aU = !pU.includes("*/")) : UU ? (gU(), FU = {
              name: UU[1],
              lines: [...tU, pU]
            }, tU = []) : FU && (pU.startsWith(" ") || pU.startsWith("\t") || /^[}\])|]/.test(pU)) ? FU.lines.push(pU) : FU && "" !== pU.trim() && (gU(), FU = void 0)
          }
          return gU(), uU
        }

        function cU(UU) {
          return "methods" === UU || "callbacks" === UU || "settings" === UU
        }
        const zU = {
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
              setterSnippet: (UU, uU) => `api.setClientOption(playerId, "${UU}", ${uU})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (UU, uU) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${UU}", ${uU})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (UU, uU) => `api.setMobSetting(mobId, "${UU}", ${uU})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (UU, uU) => `api.setVehicleSetting(vehicleId, "${UU}", ${uU})`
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
          JU = {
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

        function SU(UU) {
          return UU.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function ZU(UU) {
          let uU = !1;
          return UU.split("\n").map((UU => (UU.startsWith("```") && (uU = !uU), !uU && /^#{3,} /.test(UU) ? UU.slice(1) : UU))).join("\n")
        }

        function jU(UU) {
          return "readme" === UU ? "getting-started" : SU(UU)
        }
        const QU = "## Glossary of Referenced Types";
        const rU = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...hU.e.flatMap((UU => {
            const uU = {
              id: UU.id,
              slug: jU(UU.id),
              title: UU.title,
              markdown: UU.content,
              ...zU[UU.id]
            };
            if ("readme" === UU.id) return function(UU) {
              const uU = UU.markdown.indexOf(QU),
                FU = UU.markdown.indexOf("\n```", uU),
                tU = UU.markdown.indexOf("\n```", FU + 1);
              if (-1 === uU || -1 === FU || -1 === tU) throw new Error(`Getting started has no "${QU}" section with a code block`);
              const aU = UU.markdown.slice(uU + 31, FU).trim(),
                gU = [...yU(UU.markdown.slice(UU.markdown.indexOf("\n", FU + 1) + 1, tU))].map((UU => {
                  let [uU, FU] = UU;
                  return `## ${uU}\n\n\`\`\`ts\n${FU}\n\`\`\`\n`
                })),
                pU = UU.markdown.slice(UU.markdown.indexOf("\n", tU + 1) + 1);
              return [{
                ...UU,
                markdown: `${UU.markdown.slice(0,uU)}${pU}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${aU}\n\n${gU.join("\n")}`
              }]
            }(uU);
            if ("howTo" === UU.id) {
              const {
                parent: UU,
                guides: FU
              } = function(UU) {
                const [uU, ...FU] = UU.markdown.split(/^(?=## )/m), tU = [uU], aU = [];
                for (const pU of FU) {
                  var gU;
                  const uU = pU.indexOf("\n"),
                    FU = pU.slice(3, uU).trim(),
                    nU = pU.slice(uU + 1);
                  if (!nU.includes("```")) {
                    tU.push(pU);
                    continue
                  }
                  const NU = null !== (gU = JU[FU]) && void 0 !== gU ? gU : {
                    icon: "lightbulb",
                    summary: `How to use ${FU.toLowerCase()} in World Code.`
                  };
                  aU.push({
                    id: `${UU.id}${FU.split(/[^A-Za-z0-9]+/).map((UU=>UU.charAt(0).toUpperCase()+UU.slice(1))).join("")}`,
                    slug: `${UU.slug}-${SU(FU)}`,
                    title: FU,
                    layout: "article",
                    sourceAnchor: (0, PU.t)(FU),
                    markdown: `# ${FU}\n\n${ZU(nU)}`,
                    ...NU
                  })
                }
                return {
                  parent: {
                    ...UU,
                    markdown: tU.join(""),
                    childPageIds: aU.map((UU => UU.id))
                  },
                  guides: aU
                }
              }(uU);
              return [UU, ...FU]
            }
            return [uU]
          }))],
          IU = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...rU.filter((UU => void 0 !== UU.sourceAnchor)).map((UU => UU.id))]
          }, {
            title: "Reference",
            pageIds: ["apiReference", "callbacks", "clientOptions", "types"]
          }, {
            title: "Settings",
            pageIds: ["entitySettings", "mobSettings", "vehicleSettings"]
          }, {
            title: "Systems",
            pageIds: ["meshEntities", "qte", "dialogueVoices"]
          }, {
            title: "Assets",
            pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
          }];

        function kU(UU) {
          return rU.find((uU => uU.id === UU))
        }
        const BU = new Map;

        function MU(UU) {
          let uU = BU.get(UU.id);
          return uU || (uU = (0, PU.B)(UU.markdown, "changelog" === UU.layout ? 3 : 2), BU.set(UU.id, uU)), uU
        }

        function XU(UU, uU) {
          return MU(UU).sections.some((UU => UU.heading.anchor === uU || UU.blocks.some((UU => "heading" === UU.kind && UU.anchor === uU))))
        }

        function RU(UU) {
          const [uU, ...FU] = UU.replace(/^#/, "").split("-"), tU = rU.find((UU => UU.id === uU));
          if (!tU) return null;
          const aU = FU.length > 0 ? (0, PU.t)(FU.join("-")) : "";
          for (const pU of null !== (gU = tU.childPageIds) && void 0 !== gU ? gU : []) {
            var gU;
            const UU = kU(pU);
            if (UU.sourceAnchor === aU) return {
              page: UU,
              anchor: ""
            };
            if (XU(UU, aU)) return {
              page: UU,
              anchor: aU
            }
          }
          return {
            page: tU,
            anchor: aU
          }
        }
        const fU = {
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

        function lU(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const tU = uU.slug ? `${UU}/${uU.slug}` : UU;
          return FU ? `${tU}#${FU}` : tU
        }
        var OU = FU(6402);
        const TU = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          HU = new Set(["GameApi", "Console", "_TypeOf"]),
          mU = 4;

        function wU(UU) {
          let uU = UU.length;
          for (; uU > 0 && "" === UU[uU - 1].trim();) uU--;
          return UU.slice(0, uU)
        }

        function YU(UU) {
          var uU;
          const FU = wU(UU);
          if (null === (uU = FU.at(-1)) || void 0 === uU || !uU.trimEnd().endsWith("*/")) return {
            lines: FU,
            doc: ""
          };
          const tU = FU.findLastIndex((UU => UU.startsWith("/**")));
          return -1 === tU ? {
            lines: FU,
            doc: ""
          } : {
            lines: wU(FU.slice(0, tU)),
            doc: FU.slice(tU).join("\n")
          }
        }

        function VU(UU) {
          var uU;
          const FU = UU.split("\n"),
            tU = FU.flatMap(((UU, uU) => TU.test(UU) ? [uU] : []));
          let aU = YU(FU.slice(0, null !== (uU = tU[0]) && void 0 !== uU ? uU : FU.length)).doc;
          return tU.map(((UU, uU) => {
            var gU;
            const pU = YU(FU.slice(UU, null !== (gU = tU[uU + 1]) && void 0 !== gU ? gU : FU.length)),
              nU = {
                name: FU[UU].match(TU)[1],
                doc: aU,
                lines: pU.lines
              };
            return aU = pU.doc, nU
          }))
        }

        function DU(UU) {
          var uU;
          const FU = UU.match(/^readonly \[([\s\S]*)\]$/);
          return FU ? null !== (uU = FU[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== uU ? uU : [] : null
        }

        function Uu(UU) {
          if (!UU.startsWith("{") || !UU.endsWith("}")) return null;
          const uU = {
              keys: [],
              values: []
            },
            FU = UU => {
              const FU = UU.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              FU && (uU.keys.push(FU[1].startsWith('"') ? FU[1] : `"${FU[1]}"`), uU.values.push(FU[2].trim()))
            };
          let tU = 0,
            aU = "";
          for (const gU of UU.slice(1, -1)) "{[(".includes(gU) ? tU++ : "}])".includes(gU) && tU--, ";" === gU && 0 === tU ? (FU(aU), aU = "") : aU += gU;
          return FU(aU), uU
        }

        function uu(UU) {
          return UU.length > mU ? `\n\t| ${UU.join("\n\t| ")}` : UU.join(" | ")
        }

        function Fu(UU, uU) {
          const FU = function(UU, uU) {
            return UU.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((UU, FU) => {
              var tU;
              const aU = null === (tU = uU.get(FU)) || void 0 === tU ? void 0 : tU.object;
              return aU ? uu(aU.values) : UU
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((UU, FU) => {
              var tU, aU;
              const gU = null === (tU = uU.get(FU)) || void 0 === tU || null === (aU = tU.object) || void 0 === aU ? void 0 : aU.values.map(DU);
              return null !== gU && void 0 !== gU && gU.every((UU => null !== UU)) ? uu([...new Set(gU.flat())]) : UU
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((UU, FU) => {
              var tU;
              const aU = null === (tU = uU.get(FU)) || void 0 === tU ? void 0 : tU.members;
              return aU ? uu(aU) : UU
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((UU, FU) => {
              var tU;
              const aU = null === (tU = uU.get(FU)) || void 0 === tU ? void 0 : tU.object;
              return aU ? uu(aU.keys) : UU
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((UU, FU) => {
              var tU, aU;
              return null !== (tU = null === (aU = uU.get(FU)) || void 0 === aU ? void 0 : aU.text) && void 0 !== tU ? tU : UU
            }))
          }(UU.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), uU);
          return [UU.doc, FU].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function tu(UU) {
          const uU = VU(UU),
            FU = function(UU) {
              const uU = new Map,
                FU = UU.find((UU => "_TypeOf" === UU.name));
              let tU = null;
              const aU = () => {
                if (tU) {
                  const UU = tU.lines.join("\n");
                  uU.set(tU.name, {
                    text: UU,
                    members: DU(UU),
                    object: Uu(UU)
                  })
                }
              };
              for (const gU of FU.lines.slice(1, -1)) {
                const UU = gU.match(/^\t([\w$]+): (.+)$/);
                UU ? (aU(), tU = {
                  name: UU[1],
                  lines: [UU[2]]
                }) : tU && tU.lines.push(gU.replace(/^\t/, ""))
              }
              return aU(), uU
            }(uU),
            tU = new Map;
          for (const aU of uU) HU.has(aU.name) || tU.has(aU.name) || tU.set(aU.name, Fu(aU, FU));
          return tU
        }
        let au, gu, pu;

        function nu() {
          return gu ??= function(UU) {
            const uU = VU(UU).find((UU => "GameApi" === UU.name)),
              FU = new Map,
              tU = uU.lines;
            for (let gU = 0; gU < tU.length; gU++) {
              var aU;
              if (!tU[gU].trimStart().startsWith("/**")) continue;
              const UU = gU;
              for (; gU < tU.length && !tU[gU].includes("*/");) gU++;
              const uU = null === (aU = tU[gU + 1]) || void 0 === aU ? void 0 : aU.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!uU) continue;
              let pU = null;
              const nU = [];
              let NU = "description",
                dU = !1;
              for (const FU of tU.slice(UU, gU + 1).join("\n").split("\n").map((UU => UU.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const UU = FU.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                UU ? (pU = UU[1].trim(), NU = "deprecation") : FU.startsWith("@") ? (NU = "otherTag", dU = !0) : "" === FU.trim() ? dU || (NU = "description", nU.push(FU)) : "deprecation" !== NU || /^[A-Z]/.test(FU.trim()) ? "otherTag" !== NU && (NU = "description", nU.push(FU)) : pU = `${pU} ${FU.trim()}`.trim()
              }
              FU.set(uU[1], {
                deprecation: pU,
                description: nU.join("\n").trim()
              })
            }
            return FU
          }(OU.default), gu
        }

        function Nu() {
          if (!pu) {
            pu = new Map;
            for (const UU of rU) {
              const uU = (0, PU.x)(MU(UU)).flatMap((UU => UU.blocks));
              for (const UU of (0, PU.k)(uU))
                if ("ts" === UU.lang || "typescript" === UU.lang)
                  for (const [uU, FU] of yU(UU.code)) pu.set(uU, FU)
            }
            for (const [UU, uU] of(au ??= tu(OU.default), au)) pu.has(UU) || pu.set(UU, uU)
          }
          return pu
        }
        const du = {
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
        };
        let Au;

        function ou() {
          if (!Au) {
            Au = new Map;
            for (const UU of rU)
              if (cU(UU.layout))
                for (const uU of MU(UU).sections) Au.has(uU.heading.text) || Au.set(uU.heading.text, {
                  pageId: UU.id,
                  anchor: uU.heading.anchor
                })
          }
          return Au
        }

        function Wu(UU) {
          const uU = UU.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return uU ? ou().get(uU[1]) : void 0
        }
        var Ku = FU(1542);
        const xu = (0, tU.createContext)("/docs"),
          Lu = (0, tU.createContext)(null),
          eu = (0, tU.createContext)(!1),
          bu = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function qu(UU) {
          const uU = UU.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return uU ? uU[1] : null
        }

        function Cu(UU) {
          let {
            colour: uU
          } = UU;
          return (0, xU.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: uU
            },
            "aria-hidden": "true"
          })
        }

        function vu(UU) {
          const uU = [];
          let FU = 0;
          for (const tU of UU.matchAll(bu)) uU.push(UU.slice(FU, tU.index), (0, xU.jsx)(Cu, {
            colour: tU[0]
          }), tU[0]), FU = tU.index + tU[0].length;
          return uU.push(UU.slice(FU)), uU
        }

        function iu(UU) {
          let {
            href: uU,
            children: FU
          } = UU;
          const aU = (0, tU.useContext)(xu);
          if (uU.startsWith("#")) {
            const UU = RU(uU);
            if (UU) return (0, xU.jsx)(pU.c, {
              to: lU(aU, UU.page, UU.anchor),
              children: (0, xU.jsx)(eu.Provider, {
                value: !0,
                children: FU
              })
            })
          }
          return (0, xU.jsx)("a", {
            href: uU,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, xU.jsx)(eu.Provider, {
              value: !0,
              children: FU
            })
          })
        }

        function su(UU) {
          let {
            code: uU
          } = UU;
          const FU = (0, tU.useContext)(xu);
          if ((0, tU.useContext)(eu)) return (0, xU.jsx)("code", {
            className: "DocsInlineCode",
            children: uU
          });
          if (Nu().has(uU)) return (0, xU.jsx)(Eu, {
            type: uU
          });
          const aU = Wu(uU);
          if (aU) return (0, xU.jsx)(pU.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: lU(FU, kU(aU.pageId), aU.anchor),
            children: uU
          });
          const gU = qu(uU);
          return (0, xU.jsxs)("code", {
            className: "DocsInlineCode",
            children: [gU && (0, xU.jsx)(Cu, {
              colour: gU
            }), uU]
          })
        }

        function Gu(UU) {
          let {
            text: uU
          } = UU;
          const FU = [];
          let aU = 0;
          for (const tU of uU.matchAll(PU.e)) {
            tU.index > aU && FU.push(...vu(uU.slice(aU, tU.index)));
            const [, UU, gU, pU, nU, NU] = tU;
            UU ? FU.push((0, xU.jsx)(su, {
              code: (0, PU.o)(UU, gU)
            })) : pU ? FU.push((0, xU.jsx)("strong", {
              children: (0, xU.jsx)(Gu, {
                text: pU
              })
            })) : FU.push((0, xU.jsx)(iu, {
              href: NU,
              children: (0, xU.jsx)(Gu, {
                text: nU
              })
            })), aU = tU.index + tU[0].length
          }
          return aU < uU.length && FU.push(...vu(uU.slice(aU))), (0, xU.jsx)(xU.Fragment, {
            children: FU.map(((UU, uU) => (0, xU.jsx)(tU.Fragment, {
              children: UU
            }, uU)))
          })
        }
        const Pu = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          hu = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Eu(UU) {
          let {
            type: uU
          } = UU;
          const FU = Nu(),
            aU = [];
          for (const tU of uU.trim().matchAll(Pu)) {
            const [UU, uU, gU, pU, nU] = tU;
            uU ? aU.push((0, xU.jsx)("span", {
              className: "DocsTypeString",
              children: UU
            })) : gU && FU.has(gU) ? aU.push((0, xU.jsx)(Ju, {
              name: gU,
              definition: FU.get(gU)
            })) : gU ? aU.push((0, xU.jsx)("span", {
              className: hu.has(gU) ? "DocsTypeKeyword" : "DocsTypeName",
              children: UU
            })) : pU ? aU.push((0, xU.jsx)("span", {
              className: "DocsTypeNumber",
              children: UU
            })) : nU ? aU.push(" ") : aU.push((0, xU.jsx)("span", {
              className: "DocsTypePunctuation",
              children: UU
            }))
          }
          return (0, xU.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: aU.map(((UU, uU) => (0, xU.jsx)(tU.Fragment, {
              children: UU
            }, uU)))
          })
        }
        const yu = 480,
          cu = 6;
        let zu = 0;

        function Ju(UU) {
          let {
            name: uU,
            definition: FU
          } = UU;
          const aU = (0, tU.useContext)(xu),
            gU = du[uU],
            nU = (0, tU.useRef)(null),
            NU = (0, tU.useRef)(null),
            AU = (0, tU.useRef)(null),
            [oU, WU] = (0, tU.useState)(!1),
            [KU, LU] = (0, tU.useState)(null),
            bU = (0, tU.useRef)(),
            qU = (0, tU.useContext)(Lu),
            [CU] = (0, tU.useState)((() => "DocsTypePopover-" + zu++)),
            vU = () => {
              clearTimeout(bU.current), WU(!0)
            },
            iU = () => {
              clearTimeout(bU.current), bU.current = setTimeout((() => {
                WU(!1)
              }), 120)
            };
          return (0, tU.useEffect)((() => {
            if (!oU) return;
            const UU = UU => {
              if ("Escape" === UU.key) {
                var uU, FU;
                if (null !== (uU = NU.current) && void 0 !== uU && uU.contains(document.activeElement)) null === (FU = nU.current) || void 0 === FU || FU.focus();
                WU(!1)
              }
            };
            return document.addEventListener("keydown", UU), () => {
              document.removeEventListener("keydown", UU)
            }
          }), [oU]), (0, tU.useEffect)((() => () => {
            clearTimeout(bU.current)
          }), []), (0, tU.useLayoutEffect)((() => {
            if (!oU || !nU.current || !NU.current) return void LU(null);
            const UU = nU.current.getBoundingClientRect(),
              uU = NU.current.offsetHeight,
              FU = Math.min(yu, window.innerWidth - 32),
              tU = Math.min(Math.max(16, UU.left), window.innerWidth - FU - 16),
              aU = UU.bottom + cu + uU < window.innerHeight;
            LU({
              left: tU,
              top: aU ? UU.bottom + cu : Math.max(16, UU.top - cu - uU)
            })
          }), [oU]), (0, xU.jsxs)(xU.Fragment, {
            children: [(0, xU.jsx)("button", {
              type: "button",
              ref: nU,
              className: "DocsTypeLink",
              "aria-expanded": oU,
              "aria-describedby": oU ? CU : void 0,
              onMouseEnter: vU,
              onMouseLeave: iU,
              onFocus: vU,
              onBlur: iU,
              onKeyDown: UU => {
                "Tab" === UU.key && !UU.shiftKey && AU.current && (UU.preventDefault(), AU.current.focus())
              },
              onClick: vU,
              children: uU
            }), oU && (0, dU.createPortal)((0, xU.jsxs)("span", {
              ref: NU,
              id: CU,
              className: "DocsTypePopover",
              role: "tooltip",
              style: KU ? {
                left: KU.left,
                top: KU.top,
                maxWidth: yu
              } : {
                visibility: "hidden"
              },
              onMouseEnter: vU,
              onMouseLeave: iU,
              onFocus: vU,
              onBlur: iU,
              children: [(0, xU.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, xU.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: uU
                }), gU && (0, xU.jsxs)(pU.c, {
                  ref: AU,
                  className: "DocsTypePopoverLink",
                  to: lU(aU, kU(gU)),
                  onClick: () => {
                    WU(!1)
                  },
                  onKeyDown: UU => {
                    if ("Tab" === UU.key) {
                      var uU;
                      if (UU.preventDefault(), UU.shiftKey || !nU.current || ! function(UU, uU) {
                          const FU = [...document.querySelectorAll(Ku.d)],
                            tU = FU.slice(FU.indexOf(UU) + 1).find((UU => UU.getClientRects().length > 0 && !(null !== uU && void 0 !== uU && uU.contains(UU))));
                          return null === tU || void 0 === tU || tU.focus(), void 0 !== tU
                        }(nU.current, NU.current)) null === (uU = nU.current) || void 0 === uU || uU.focus();
                      UU.shiftKey || WU(!1)
                    }
                  },
                  children: [kU(gU).title, (0, xU.jsx)(eU, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, xU.jsx)(GU, {
                lang: "ts",
                code: FU,
                compact: !0
              })]
            }), null !== qU && void 0 !== qU ? qU : document.body)]
          })
        }
        var Su = FU(221),
          Zu = FU(6407),
          ju = FU(6413),
          Qu = FU(6415);
        const ru = {
          progressBar: {
            Yt: 30,
            Vt: .075,
            Dt: 5,
            Ua: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            ta: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            ga: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            pa: !0,
            scale: 3,
            rotation: 15,
            na: !1
          },
          gravityBar: {
            Yt: 30,
            da: .25,
            Aa: 3,
            oa: .8,
            gravity: 1,
            Wa: 1.5,
            Ka: 8,
            xa: 4,
            Ua: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            ea: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            qa: 5,
            Ca: 1200,
            va: .15,
            ia: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Iu = FU(371),
          ku = FU(2383);

        function Bu(UU) {
          return UU.startsWith("fa-")
        }
        const Mu = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Xu = {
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

        function Ru(UU) {
          return "string" === typeof UU ? "text" : "entityName" in UU || "translationKey" in UU ? "other" : (0, Iu.Jb)(UU) ? "progressBar" : (0, Iu.Hb)(UU) ? "keyBinding" : "icon" in UU ? "icon" : "str" in UU && "string" === typeof UU.str ? "text" : "other"
        }
        const fu = [{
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
          lu = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...fu],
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
                options: ku.l
              },
              isRequired: !0
            }, ...fu],
            other: []
          };

        function Ou(UU) {
          return "string" === typeof UU ? {
            str: UU
          } : UU
        }

        function Tu(UU, uU) {
          let FU = Ou(UU);
          for (const tU of uU) FU = FU && "object" === typeof FU ? FU[tU] : void 0;
          return FU
        }

        function Hu(UU, uU, FU) {
          const tU = (UU, aU) => {
            var gU;
            const pU = uU[aU],
              nU = {
                ...UU
              };
            if (aU === uU.length - 1) return void 0 === FU ? delete nU[pU] : nU[pU] = FU, nU;
            const NU = tU(null !== (gU = UU[pU]) && void 0 !== gU ? gU : {}, aU + 1);
            return 0 === Object.keys(NU).length ? delete nU[pU] : nU[pU] = NU, nU
          };
          return function(UU) {
            const uU = Object.keys(UU);
            return "string" === typeof UU.str && 1 === uU.length ? UU.str : UU
          }(tU(Ou(UU), 0))
        }

        function mu(UU, uU) {
          const FU = Ru(UU),
            tU = lu[FU].find((UU => UU.path.join(".") === uU.join("."))),
            aU = null !== tU && void 0 !== tU && tU.isRequired && "other" !== FU ? Tu(Xu[FU], uU) : void 0;
          return Hu(UU, uU, aU)
        }

        function wu(UU) {
          switch (Ru(UU)) {
            case "text":
              return String(Tu(UU, ["str"]));
            case "icon":
              return String(Tu(UU, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Tu(UU,["progress"])))}%`;
            case "keyBinding":
              return String(Tu(UU, ["action"]));
            case "other":
              return JSON.stringify(UU)
          }
        }
        const Yu = /^[A-Za-z_$][\w$]*$/;

        function Vu(UU) {
          if (Array.isArray(UU)) return `[${UU.map(Vu).join(", ")}]`;
          if (UU && "object" === typeof UU) {
            const uU = Object.entries(UU).map((UU => {
              let [uU, FU] = UU;
              return `${Yu.test(uU)?uU:JSON.stringify(uU)}: ${Vu(FU)}`
            }));
            return 0 === uU.length ? "{}" : `{ ${uU.join(", ")} }`
          }
          return JSON.stringify(UU)
        }

        function Du(UU) {
          const uU = UU.map(Vu),
            FU = `[${uU.join(", ")}]`;
          return FU.length <= 60 ? FU : `[\n${uU.map((UU=>`    ${UU},`)).join("\n")}\n]`
        }
        const UF = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function uF(UU) {
          let uU = "";
          for (let aU = 0; aU < UU.length; aU++) {
            const gU = UU[aU];
            if ("\\" === gU) {
              var FU;
              const tU = null !== (FU = UU[aU + 1]) && void 0 !== FU ? FU : "";
              uU += "'" === tU ? "'" : gU + tU, aU++
            } else if ('"' === gU) uU += '\\"';
            else {
              var tU;
              uU += null !== (tU = UF[gU]) && void 0 !== tU ? tU : gU
            }
          }
          return `"${uU}"`
        }

        function FF(UU) {
          if ("string" === typeof UU) return !0;
          if (!UU || "object" !== typeof UU || Array.isArray(UU)) return !1;
          const uU = UU;
          return "ProgressBar" === uU.type ? "number" === typeof uU.progress : "StyledKeyBinding" === uU.type ? ku.l.includes(uU.action) : "string" === typeof uU.icon || "string" === typeof uU.str || "string" === typeof uU.entityName || "string" === typeof uU.translationKey
        }

        function tF(UU) {
          let uU;
          try {
            uU = function(UU) {
              let uU = "",
                FU = "",
                tU = 0;
              const aU = () => {
                uU += FU.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), FU = ""
              };
              for (; tU < UU.length;) {
                const gU = UU.slice(tU).search(/["'`]|\/\//);
                if (-1 === gU) {
                  FU += UU.slice(tU);
                  break
                }
                FU += UU.slice(tU, tU + gU);
                const pU = tU + gU,
                  nU = UU[pU];
                if ("/" === nU) {
                  const uU = UU.indexOf("\n", pU);
                  tU = -1 === uU ? UU.length : uU;
                  continue
                }
                if (aU(), "`" === nU) throw new Error("Use quotes rather than template strings.");
                let NU = pU + 1;
                for (; NU < UU.length && UU[NU] !== nU;) NU += "\\" === UU[NU] ? 2 : 1;
                if (NU >= UU.length) throw new Error("A string is missing its closing quote.");
                const dU = UU.slice(pU + 1, NU);
                uU += uF(dU), tU = NU + 1
              }
              return aU(), JSON.parse(uU)
            }(UU.trim())
          } catch (tU) {
            return {
              parts: null,
              error: tU instanceof SyntaxError ? "This isn't a valid array yet." : tU.message
            }
          }
          if (!Array.isArray(uU)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const FU = uU.findIndex((UU => !FF(UU)));
          return -1 !== FU ? {
            parts: null,
            error: `Part ${FU+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: uU,
            error: null
          }
        }
        const aF = 1 / Su.e.clientTicksPerSecond,
          gF = 700,
          pF = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          nF = {
            progressBar: ru.progressBar.ta,
            timedClick: ru.timedClick.icon,
            gravityBar: ru.gravityBar.icon,
            precisionBar: ru.precisionBar.icon,
            rhythmClick: ru.rhythmClick.icon
          };

        function NF(UU) {
          let {
            type: uU
          } = UU;
          const [FU, aU] = (0, tU.useState)("ready"), [pU, nU] = (0, tU.useState)(1), [NU, dU] = (0, tU.useState)(!0), AU = (0, tU.useRef)(null), oU = (0, tU.useRef)(null), WU = (0, tU.useRef)(null), KU = (0, tU.useRef)(new Set), LU = (0, tU.useRef)(!1), bU = nF[uU], qU = (0, tU.useMemo)((() => ({
            getState: () => {
              var UU, uU;
              return null !== (UU = null === (uU = WU.current) || void 0 === uU ? void 0 : uU.getState()) && void 0 !== UU ? UU : pF
            },
            onFrame: UU => (KU.current.add(UU), () => {
              KU.current.delete(UU)
            })
          })), []);
          (0, tU.useEffect)((() => {
            const UU = AU.current,
              uU = oU.current;
            if (!UU || !uU) return;
            const FU = new ResizeObserver((() => {
              nU(UU.clientWidth / Math.max(1, uU.offsetWidth))
            }));
            return FU.observe(UU), () => {
              FU.disconnect()
            }
          }), []), (0, tU.useEffect)((() => {
            var UU;
            if ("playing" !== FU) return;
            let tU = !1;
            const gU = new Qu.d[uU](ru[uU], (UU => {
              tU = !0, dU(!1), aU(UU ? "succeeded" : "failed")
            }), (() => {}));
            WU.current = gU;
            let pU = 0,
              nU = performance.now(),
              NU = requestAnimationFrame((function UU(uU) {
                for (pU += Math.min(.25, (uU - nU) / 1e3), nU = uU; pU >= aF && !tU;) pU -= aF, gU.handleTick(aF);
                for (const FU of KU.current) FU();
                tU || (NU = requestAnimationFrame(UU))
              }));
            return null === (UU = AU.current) || void 0 === UU || UU.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(NU), gU.tearDown(), WU.current = null, LU.current = !1
            }
          }), [FU, uU]), (0, tU.useEffect)((() => {
            if (NU) return;
            const UU = setTimeout((() => {
              dU(!0)
            }), gF);
            return () => {
              clearTimeout(UU)
            }
          }), [NU]);
          const CU = UU => {
            var uU;
            "playing" === FU && LU.current !== UU && (LU.current = UU, null === (uU = WU.current) || void 0 === uU || uU.handleMouseInput(UU))
          };
          return (0, xU.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, xU.jsxs)("div", {
              ref: AU,
              className: gU()("DocsQteStage", {
                Playing: "playing" === FU
              }),
              tabIndex: "playing" === FU ? 0 : -1,
              role: "playing" === FU ? "button" : void 0,
              "aria-label": "playing" === FU ? `${uU} quick time event: click or press Space` : void 0,
              onPointerDown: UU => {
                0 === UU.button && CU(!0)
              },
              onPointerUp: () => {
                CU(!1)
              },
              onPointerLeave: () => {
                CU(!1)
              },
              onPointerCancel: () => {
                CU(!1)
              },
              onKeyDown: UU => {
                "playing" !== FU || " " !== UU.key && "Enter" !== UU.key || (UU.preventDefault(), CU(!0))
              },
              onKeyUp: UU => {
                "playing" !== FU || " " !== UU.key && "Enter" !== UU.key || CU(!1)
              },
              children: [(0, xU.jsx)("div", {
                ref: oU,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${pU})`
                },
                children: "playing" === FU && (0, xU.jsx)(ju.c.Provider, {
                  value: qU,
                  children: (0, xU.jsx)(Zu.b, {
                    qte: {
                      type: uU,
                      parameters: ru[uU]
                    }
                  })
                })
              }), "playing" !== FU && (0, xU.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== FU && (0, xU.jsxs)("div", {
                  className: gU()("DocsQteResult", "succeeded" === FU ? "Succeeded" : "Failed"),
                  children: [(0, xU.jsx)(eU, {
                    name: "succeeded" === FU ? "check" : "cross",
                    isTinted: !0
                  }), (0, xU.jsx)("span", {
                    children: "succeeded" === FU ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, xU.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !NU,
                  onClick: () => {
                    aU("playing")
                  },
                  children: [(0, xU.jsx)(eU, {
                    name: "ready" === FU ? "play" : "replay"
                  }), (0, xU.jsx)("span", {
                    children: "ready" === FU ? `Try ${uU}` : "Play again"
                  })]
                })]
              })]
            }), bU && !Bu(bU) && (0, xU.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, xU.jsx)("code", {
                children: bU
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function dF(UU) {
          let {
            level: uU,
            text: FU,
            anchor: tU,
            className: aU
          } = UU;
          const pU = `h${Math.min(uU,6)}`;
          return (0, xU.jsxs)(pU, {
                id: tU,
                className: gU()("DocsHeading", aU),
                children: [(0, xU.jsx)(Gu, {
                      text: FU
                    }), (0, xU.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${tU}`,
                        "aria-label": `Link to ${FU.replace(/`/g,"")}`,children:"#"})]})}function AF(UU){let{items:uU,ordered:FU}=UU;const tU=FU?"ol":"ul";return(0,xU.jsx)(tU,{className:"DocsList",children:uU.map(((UU,uU)=>(0,xU.jsxs)("li",{children:[(0,xU.jsx)(Gu,{text:UU.text}),UU.children.length>0&&(0,xU.jsx)(AF,{items:UU.children,ordered:FU})]},uU)))})}function oF(UU){const uU=UU[0],FU="paragraph"===(null===uU||void 0===uU?void 0:uU.kind)?uU.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(FU)?"warning":/^\*\*(tip|prefer)/.test(FU)?"tip":"note"}function WF(UU){let{block:uU}=UU;switch(uU.kind){case"heading":return(0,xU.jsx)(dF,{level:uU.level,text:uU.text,anchor:uU.anchor});case"paragraph":return(0,xU.jsx)("p",{children:(0,xU.jsx)(Gu,{text:uU.text})});case"code":{const UU="ts"===uU.lang?function(UU){const uU=UU.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return uU&&Object.hasOwn(ru,uU[1])?uU[1]:null}(uU.code):null;return(0,xU.jsxs)(xU.Fragment,{children:[(0,xU.jsx)(GU,{code:uU.code,lang:uU.lang}),UU&&(0,xU.jsx)(NF,{type:UU})]})}case"table":return(0,xU.jsx)("div",{className:"DocsTableScroll",children:(0,xU.jsxs)("table",{className:"DocsTable",children:[(0,xU.jsx)("thead",{children:(0,xU.jsx)("tr",{children:uU.header.map(((UU,uU)=>(0,xU.jsx)("th",{children:(0,xU.jsx)(Gu,{text:UU})},uU)))})}),(0,xU.jsx)("tbody",{children:uU.rows.map(((UU,uU)=>(0,xU.jsx)("tr",{children:UU.map(((UU,uU)=>(0,xU.jsx)("td",{children:(0,xU.jsx)(Gu,{text:UU})},uU)))},uU)))})]})});case"list":return(0,xU.jsx)(AF,{items:uU.items,ordered:uU.ordered});case"quote":return(0,xU.jsx)("aside",{className:gU()("DocsCallout",oF(uU.blocks)),children:(0,xU.jsx)(KF,{blocks:uU.blocks})});case"rule":return(0,xU.jsx)("hr",{className:"DocsRule"})}}function KF(UU){let{blocks:uU}=UU;return(0,xU.jsx)(xU.Fragment,{children:uU.map(((UU,uU)=>(0,xU.jsx)(WF,{block:UU},uU)))})}var xF=FU(6381),LF=FU(6390);function eF(UU){return"blocks"===UU||"items"===UU}const bF=new Map;function qF(UU){let uU=bF.get(UU);return uU||(uU=function(UU){const uU={entries:[],legend:[],notes:[],examples:[]};let FU=!1;for(const gU of UU.split(/\r?\n/).slice(1)){if(gU.startsWith("#")){const UU=gU.replace(/^# ?/,""),tU=UU.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);tU?uU.legend.push({code:tU[1],meaning:tU[2],usage:tU[3].trim()}):/^Examples:/.test(UU.trim())?FU=!0:FU&&UU.trim()?uU.examples.push(UU.trim()):UU.trim()&&!/^\s/.test(UU)&&uU.notes.push(UU.trim());continue}const UU=gU.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var tU,aU;UU&&uU.entries.push({name:UU[1],variants:null!==(tU=null===(aU=UU[2])||void 0===aU?void 0:aU.split(","))&&void 0!==tU?tU:[]})}return uU}("blocks"===UU?xF:LF),bF.set(UU,uU)),uU}function CF(UU){let{className:uU,value:FU,placeholder:tU,label:aU,onChange:gU,count:pU,children:nU}=UU;return(0,xU.jsxs)("div",{className:uU,children:[(0,xU.jsx)(eU,{name:"magnifying-glass"}),(0,xU.jsx)("input",{type:"search",value:FU,placeholder:tU,"aria-label":aU,onChange:UU=>{gU(UU.target.value)}}),nU,pU&&(0,xU.jsxs)("span",{className:"DocsFilterCount",children:[pU.visible," of ",pU.total]})]})}var vF=FU(1712);function iF(UU){const uU=UU.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return uU?uU[2]:null}function sF(UU){return"paragraph"===UU.kind&&""===UU.text.trim()}function GF(UU){const uU={name:UU.heading.text,description:[],params:[],returns:null};let FU="description";for(const aU of UU.blocks)if(!sF(aU))if("heading"===aU.kind&&/^Parameters:?$/.test(aU.text))FU="params";else if("heading"===aU.kind&&/^Returns:?$/.test(aU.text))FU="returns",uU.returns={type:"",description:[]};else if("params"!==FU||"table"!==aU.kind){if("returns"===FU&&"paragraph"===aU.kind&&""===uU.returns.type){const UU=iF(aU.text);if(null!==UU){uU.returns.type=UU.replaceAll("\\|","|");continue}}"returns"===FU?uU.returns.description.push(aU):uU.description.push(aU)}else for(const[UU,FU,gU]of aU.rows){var tU;uU.params.push({name:UU,type:null!==(tU=iF(FU))&&void 0!==tU?tU:FU,description:null!==gU&&void 0!==gU?gU:""})}return uU}const PF=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function hF(UU){return UU.filter((UU=>!sF(UU)))}const EF=/^[\w][\w .'&!:()-]*$/,yF=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function cF(UU){var uU;if("code"===UU.kind&&"text"===UU.lang){const uU=UU.code.split("\n").map((UU=>UU.trim())).filter(Boolean);return uU.length>0&&uU.every((UU=>EF.test(UU)))?uU.map((UU=>({name:UU}))):null}return"paragraph"===UU.kind&&yF.test(UU.text.trim())?[...UU.text.matchAll(/`([ ^ `]+)` / g)].flatMap((UU => UU[1].split(/,\s*/).map((UU => ({
                              name: UU.trim()
                            }))))): "table" === UU.kind && null !== (uU = UU.header[0]) && void 0 !== uU && uU.startsWith("Song") ? UU.rows.map((UU => {
                              let [uU, FU] = UU;
                              return {
                                name: uU.replace(/`/g, ""),
                                caption: FU
                              }
                            })) : null
                          }

                          function zF(UU) {
                            const uU = [];
                            for (const FU of UU) {
                              const UU = cF(FU),
                                tU = uU.at(-1),
                                aU = "table" === FU.kind;
                              UU ? "names" === (null === tU || void 0 === tU ? void 0 : tU.kind) && tU.isSongs === aU ? tU.names.push(...UU) : uU.push({
                                kind: "names",
                                names: UU,
                                isSongs: aU
                              }) : uU.push({
                                kind: "block",
                                block: FU
                              })
                            }
                            return uU
                          }
                          const JF = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function SF(UU, uU) {
                            return `${JF[UU]}-${(0,PU.t)(uU)}`
                          }
                          const ZF = new WeakMap;

                          function jF(UU, uU, FU) {
                            let tU = ZF.get(uU);
                            if (!tU) {
                              tU = new Map;
                              const FU = new Set;
                              for (const aU of (0, PU.x)(uU)) {
                                const uU = zF(hF(aU.blocks)).map((uU => {
                                  if ("block" === uU.kind) return uU;
                                  return {
                                    kind: "names",
                                    names: uU.names.map((uU => {
                                      var tU, gU;
                                      const pU = SF(UU, uU.name);
                                      let nU = pU;
                                      for (let UU = 2; FU.has(nU); UU++) nU = `${pU}-${UU}`;
                                      return FU.add(nU), {
                                        ...uU,
                                        anchor: nU,
                                        heading: null !== (tU = null === (gU = aU.heading) || void 0 === gU ? void 0 : gU.text) && void 0 !== tU ? tU : ""
                                      }
                                    })),
                                    isSongs: uU.isSongs
                                  }
                                }));
                                tU.set(aU.blocks, uU)
                              }
                              ZF.set(uU, tU)
                            }
                            const aU = tU.get(FU);
                            if (!aU) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return aU
                          }
                          const QF = "/textures/docs/skinPreviews",
                            rF = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var IF = FU(3412),
                            kF = FU(3436);

                          function BF(UU) {
                            return Object.hasOwn(IF.i, UU) ? IF.i[UU] : null
                          }
                          const MF = {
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
                            blendMode: kF.g.Standard
                          };

                          function XF(UU, uU, FU) {
                            return uU + (FU - uU) * UU()
                          }

                          function RF(UU, uU, FU) {
                            return UU + (uU - UU) * FU
                          }

                          function fF(UU) {
                            return UU.length > 0 && "timeFraction" in UU[0]
                          }

                          function lF(UU, uU) {
                            if (0 === UU.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!fF(UU.colorGradients)) {
                              const FU = UU.colorGradients,
                                {
                                  color: tU
                                } = FU[Math.floor(uU() * FU.length) % FU.length];
                              return [{
                                at: 0,
                                colour: [tU[0] / 255, tU[1] / 255, tU[2] / 255, 1]
                              }]
                            }
                            return [...UU.colorGradients].sort(((UU, uU) => UU.timeFraction - uU.timeFraction)).map((UU => {
                              var FU, tU, aU;
                              const gU = UU.minColor,
                                pU = null !== (FU = UU.maxColor) && void 0 !== FU ? FU : gU,
                                nU = uU(),
                                NU = [RF(gU[0], pU[0], nU) / 255, RF(gU[1], pU[1], nU) / 255, RF(gU[2], pU[2], nU) / 255, RF(null !== (tU = gU[3]) && void 0 !== tU ? tU : 1, null !== (aU = pU[3]) && void 0 !== aU ? aU : 1, nU)];
                              return {
                                at: UU.timeFraction,
                                colour: NU
                              }
                            }))
                          }

                          function OF(UU, uU, FU, tU) {
                            const aU = XF(tU, UU.minEmitPower, UU.maxEmitPower),
                              gU = uU => XF(tU, Math.min(UU.dir1[uU], UU.dir2[uU]), Math.max(UU.dir1[uU], UU.dir2[uU])) * aU,
                              pU = [...UU.velocityGradients].sort(((UU, uU) => UU.timeFraction - uU.timeFraction)).map((UU => ({
                                at: UU.timeFraction,
                                factor: XF(tU, UU.factor, UU.factor2)
                              })));
                            return {
                              pos: [XF(tU, uU[0], FU[0]), XF(tU, uU[1], FU[1]), XF(tU, uU[2], FU[2])],
                              dir: [gU(0), gU(1), gU(2)],
                              age: 0,
                              life: XF(tU, UU.minLifeTime, UU.maxLifeTime),
                              size: XF(tU, UU.minSize, UU.maxSize),
                              colours: lF(UU, tU),
                              velocityFactors: pU
                            }
                          }

                          function TF(UU, uU, FU, tU) {
                            if (uU < UU[0].at) return FU(Math.min(1, UU.length - 1));
                            for (let aU = 0; aU < UU.length - 1; aU++)
                              if (uU <= UU[aU + 1].at) {
                                const gU = UU[aU + 1].at - UU[aU].at;
                                return tU(FU(aU), FU(aU + 1), gU > 0 ? (uU - UU[aU].at) / gU : 1)
                              } return FU(UU.length - 1)
                          }

                          function HF(UU) {
                            return TF(UU.colours, UU.age / UU.life, (uU => UU.colours[uU].colour), ((UU, uU, FU) => [RF(UU[0], uU[0], FU), RF(UU[1], uU[1], FU), RF(UU[2], uU[2], FU), RF(UU[3], uU[3], FU)]))
                          }

                          function mF(UU, uU, FU) {
                            if (UU.age += FU, UU.age >= UU.life) return !1;
                            const tU = function(UU) {
                              return 0 === UU.velocityFactors.length ? 1 : TF(UU.velocityFactors, UU.age / UU.life, (uU => UU.velocityFactors[uU].factor), RF)
                            }(UU) * FU;
                            for (let gU = 0; gU < 3; gU++) {
                              var aU;
                              UU.pos[gU] += UU.dir[gU] * tU, UU.dir[gU] += (null !== (aU = uU[gU]) && void 0 !== aU ? aU : 0) * FU
                            }
                            return !0
                          }

                          function wF(UU) {
                            return String(Math.round(1e6 * UU) / 1e6)
                          }

                          function YF(UU) {
                            return `[${UU.map(wF).join(", ")}]`
                          }

                          function VF(UU, uU) {
                            const FU = `${uU}    `;
                            return `[\n${(fF(UU)?UU.map((UU=>{const uU=[`${FU}    timeFraction: ${wF(UU.timeFraction)},`,`${FU}    minColor: ${YF(UU.minColor)},`];return UU.maxColor&&uU.push(`${FU}    maxColor: ${YF(UU.maxColor)},`),`${FU}{\n${uU.join("\n")}\n${FU}},`})):UU.map((UU=>`
                            $ {
                              FU
                            } {
                              color: $ {
                                YF(UU.color)
                              }
                            }, `))).join("\n")}\n${uU}]`
                          }
                          const DF = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Ut = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const ut = .6;

                          function Ft(UU, uU) {
                            return `${uU?"song":"sound"}:${UU}`
                          }
                          let tt = {
                              track: null,
                              volume: ut
                            },
                            gt = null,
                            pt = 0,
                            nt = 0;
                          const Nt = new Set;

                          function dt(UU) {
                            tt = {
                              ...tt,
                              ...UU
                            }, Nt.forEach((UU => {
                              UU()
                            }))
                          }

                          function At(UU) {
                            tt.track && dt({
                              track: {
                                ...tt.track,
                                ...UU
                              }
                            })
                          }

                          function ot(UU) {
                            const [uU, FU] = (0, tU.useState)((() => UU(tt))), aU = (0, tU.useRef)(UU);
                            return aU.current = UU, (0, tU.useEffect)((() => {
                              const UU = () => {
                                FU((() => aU.current(tt)))
                              };
                              return Nt.add(UU), UU(), () => {
                                Nt.delete(UU)
                              }
                            }), []), uU
                          }

                          function Wt() {
                            pt++;
                            const UU = gt;
                            gt = null, null === UU || void 0 === UU || UU.stop()
                          }

                          function Kt(UU, uU) {
                            let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Wt();
                            const aU = pt,
                              {
                                track: gU
                              } = tt,
                              pU = gU && gU.name === UU && gU.isSong === uU ? gU.duration : 0;
                            nt = tU, dt({
                              track: {
                                name: UU,
                                isSong: uU,
                                status: "loading",
                                duration: pU
                              }
                            }), Promise.all([FU.e(281), FU.e(311)]).then((() => FU(43592))).then((FU => {
                              let {
                                playDocsSound: gU
                              } = FU;
                              aU === pt && (gt = gU(UU, uU, tt.volume, tU, {
                                onPlay: UU => {
                                  aU === pt && At({
                                    status: "playing",
                                    duration: UU
                                  })
                                },
                                onEnd: UU => {
                                  var uU, FU;
                                  aU === pt && (gt = null, UU ? dt({
                                    track: null
                                  }) : (nt = null !== (uU = null === (FU = tt.track) || void 0 === FU ? void 0 : FU.duration) && void 0 !== uU ? uU : 0, At({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((uU => {
                              console.error(`Could not play docs sound ${UU}`, uU), aU === pt && dt({
                                track: null
                              })
                            }))
                          }

                          function xt() {
                            const {
                              track: UU
                            } = tt;
                            if (!UU) return;
                            if ("playing" === UU.status && gt) return nt = gt.mC(), gt.pause(), void At({
                              status: "paused"
                            });
                            if ("loading" === UU.status) return Wt(), void At({
                              status: "paused"
                            });
                            if (gt) return void gt.resume();
                            const uU = UU.duration > 0 && nt >= UU.duration - .05;
                            Kt(UU.name, UU.isSong, uU ? 0 : nt)
                          }

                          function Lt() {
                            var UU;
                            return gt && "playing" === (null === (UU = tt.track) || void 0 === UU ? void 0 : UU.status) ? gt.mC() : nt
                          }

                          function et(UU) {
                            var uU;
                            null === (uU = gt) || void 0 === uU || uU.setVolume(UU), dt({
                              volume: UU
                            })
                          }

                          function bt() {
                            Wt(), nt = 0, dt({
                              track: null
                            })
                          }
                          const qt = (0, tU.createContext)(null);
                          let Ct = null;

                          function vt() {
                            const [UU, uU] = (0, tU.useState)(null);
                            return (0, tU.useEffect)((() => {
                              let UU = !1;
                              return Ct ??= Promise.all([FU.e(92), FU.e(96), FU.e(93), FU.e(97), FU.e(94), FU.e(95), FU.e(224), FU.e(39), FU.e(286)]).then((() => FU(43584))), Ct.then((FU => {
                                UU || uU(FU)
                              }), (UU => {
                                console.error("Could not load the docs gallery's textures", UU), Ct = null
                              })), () => {
                                UU = !0
                              }
                            }), []), UU
                          }
                          const it = 24,
                            st = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Gt(UU, uU) {
                            const FU = "skins" === UU ? function(UU, uU) {
                              const FU = rF.find((uU => UU.startsWith(uU.heading)));
                              return FU ? function(UU, uU) {
                                return `${UU}-${uU}`
                              }(FU.prefix, uU) : null
                            }(uU.heading, uU.name) : null;
                            return null === FU ? null : `${QF}/${FU}.webp`
                          }

                          function Pt(UU) {
                            let {
                              kind: uU,
                              entry: FU,
                              assets: aU,
                              renderedUrl: pU
                            } = UU;
                            const {
                              name: nU
                            } = FU, [NU, dU] = (0, tU.useState)(!1);
                            if ("icons" === uU && Bu(nU)) return (0, xU.jsx)(vF.c, {
                              className: "DocsTileIcon",
                              name: nU
                            });
                            let AU = null;
                            var oU;
                            if ("icons" === uU) AU = null !== (oU = null === aU || void 0 === aU ? void 0 : aU.getIngameIconUrl(nU)) && void 0 !== oU ? oU : null;
                            else if ("particles" === uU) {
                              var WU, KU, LU;
                              AU = null !== (WU = null === aU || void 0 === aU ? void 0 : aU.getParticleTextureUrl(null !== (KU = null === (LU = BF(nU)) || void 0 === LU ? void 0 : LU.texture) && void 0 !== KU ? KU : nU)) && void 0 !== WU ? WU : null
                            } else "skins" === uU && (AU = null !== pU && void 0 !== pU ? pU : st.test(nU) ? `/textures/charSkins/previews/${nU}_preview.png` : null);
                            return !AU || NU ? (0, xU.jsx)(eU, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === uU ? "person" : "image"
                            }) : (0, xU.jsx)("img", {
                              className: gU()("DocsTileImage", {
                                Pixelated: "skins" !== uU
                              }),
                              src: AU,
                              srcSet: AU === pU ? `${AU} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${AU}`), dU(!0)
                              }
                            })
                          }

                          function ht(UU) {
                            let {
                              entry: uU,
                              isSong: FU
                            } = UU;
                            const tU = ot((UU => {
                                let {
                                  track: tU
                                } = UU;
                                return (null === tU || void 0 === tU ? void 0 : tU.name) === uU.name && tU.isSong === FU ? tU.status : null
                              })),
                              aU = null !== tU && "paused" !== tU;
                            return (0, xU.jsxs)("button", {
                              type: "button",
                              id: uU.anchor,
                              className: gU()("DocsSoundTile", {
                                Playing: aU
                              }),
                              "data-docs-track": Ft(uU.name, FU),
                              "aria-label": aU ? `Pause ${uU.name}` : `Play ${uU.name}`,
                              onClick: () => {
                                null !== tU ? xt() : Kt(uU.name, FU)
                              },
                              children: [(0, xU.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, xU.jsx)(eU, {
                                  name: aU ? "pause" : "play"
                                })
                              }), (0, xU.jsx)("code", {
                                className: "DocsSoundName",
                                children: uU.name
                              }), uU.caption && (0, xU.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: uU.caption
                              })]
                            })
                          }

                          function Et(UU) {
                            let {
                              kind: uU,
                              names: FU,
                              isSongs: aU
                            } = UU;
                            const pU = vt(),
                              [nU, NU] = qU(),
                              dU = !1 === (null === nU || void 0 === nU ? void 0 : nU.failed) ? nU.text : null,
                              AU = (0, tU.useContext)(qt),
                              [oU, WU] = (0, tU.useState)(""),
                              KU = oU.trim().toLowerCase(),
                              LU = KU ? FU.filter((UU => UU.name.toLowerCase().includes(KU))) : FU;
                            return (0, xU.jsxs)("div", {
                              className: "DocsGallery",
                              children: [FU.length > it && (0, xU.jsx)(CF, {
                                className: "DocsGalleryFilter",
                                value: oU,
                                placeholder: `Filter ${FU.length} names\u2026`,
                                label: "Filter names",
                                onChange: WU,
                                count: KU ? {
                                  visible: LU.length,
                                  total: FU.length
                                } : null
                              }), (0, xU.jsx)("div", {
                                className: gU()("DocsGalleryGrid", `Kind-${uU}`, {
                                  Songs: aU
                                }),
                                children: LU.map((UU => {
                                  if ("sounds" === uU) return (0, xU.jsx)(ht, {
                                    entry: UU,
                                    isSong: aU
                                  }, UU.anchor);
                                  if (AU && "particles" === uU && BF(UU.name)) return (0, xU.jsxs)("button", {
                                    type: "button",
                                    id: UU.anchor,
                                    className: gU()("DocsTile Previewable", {
                                      Copied: dU === UU.name
                                    }),
                                    title: `Play "${UU.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      AU(UU.name), NU(UU.name)
                                    },
                                    children: [(0, xU.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, xU.jsx)(Pt, {
                                        kind: uU,
                                        entry: UU,
                                        assets: pU,
                                        renderedUrl: null
                                      }), (0, xU.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, xU.jsx)(eU, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, xU.jsx)("span", {
                                      className: "DocsTileName",
                                      children: dU === UU.name ? "Copied!" : UU.name
                                    })]
                                  }, UU.anchor);
                                  const FU = Gt(uU, UU);
                                  return (0, xU.jsxs)("button", {
                                    type: "button",
                                    id: UU.anchor,
                                    className: gU()("DocsTile", {
                                      Copied: dU === UU.name
                                    }),
                                    title: `Copy "${UU.name}"`,
                                    onClick: () => {
                                      NU(UU.name)
                                    },
                                    children: [(0, xU.jsx)("span", {
                                      className: gU()("DocsTilePreview", {
                                        Rendered: null !== FU
                                      }),
                                      children: (0, xU.jsx)(Pt, {
                                        kind: uU,
                                        entry: UU,
                                        assets: pU,
                                        renderedUrl: FU
                                      })
                                    }), (0, xU.jsx)("span", {
                                      className: "DocsTileName",
                                      children: dU === UU.name ? "Copied!" : UU.name
                                    })]
                                  }, UU.anchor)
                                }))
                              })]
                            })
                          }

                          function yt(UU) {
                            let {
                              kind: uU,
                              content: FU,
                              blocks: tU
                            } = UU;
                            return (0, xU.jsx)(xU.Fragment, {
                              children: jF(uU, FU, tU).map(((UU, FU) => "block" === UU.kind ? (0, xU.jsx)(WF, {
                                block: UU.block
                              }, FU) : (0, xU.jsx)(Et, {
                                kind: uU,
                                names: UU.names,
                                isSongs: UU.isSongs
                              }, FU)))
                            })
                          }
                          const ct = [{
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

                          function zt(UU) {
                            let {
                              cards: uU = ct,
                              label: FU = "Start here"
                            } = UU;
                            const aU = (0, tU.useContext)(xu);
                            return (0, xU.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": FU,
                              children: uU.map((UU => {
                                let {
                                  pageId: uU,
                                  countNoun: FU
                                } = UU;
                                const tU = kU(uU);
                                return (0, xU.jsxs)(pU.c, {
                                  to: lU(aU, tU),
                                  className: "DocsLandingCard",
                                  children: [(0, xU.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, xU.jsx)(eU, {
                                      name: tU.icon
                                    })
                                  }), (0, xU.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: tU.title
                                  }), (0, xU.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: tU.summary
                                  }), FU && (0, xU.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [MU(tU).sections.length, " ", FU]
                                  })]
                                }, uU)
                              }))
                            })
                          }
                          const Jt = 240;

                          function St(UU) {
                            let {
                              faces: uU
                            } = UU;
                            return (0, xU.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, xU.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${uU.top}")`
                                }
                              }), (0, xU.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${uU.left}")`
                                }
                              }), (0, xU.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${uU.right}")`
                                }
                              })]
                            })
                          }

                          function Zt(UU) {
                            let {
                              src: uU
                            } = UU;
                            const [FU, aU] = (0, tU.useState)(!1);
                            return FU ? null : (0, xU.jsx)("img", {
                              src: uU,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${uU}`), aU(!0)
                              }
                            })
                          }

                          function jt(UU) {
                            let {
                              kind: uU
                            } = UU;
                            const FU = qF(uU),
                              aU = vt(),
                              pU = (0, nU.u)(),
                              [NU, dU] = (0, tU.useState)(""),
                              [AU, oU] = (0, tU.useState)(null),
                              [WU, KU] = (0, tU.useState)(Jt),
                              [LU, bU] = (0, tU.useState)(null),
                              qU = (0, tU.useRef)(null),
                              vU = NU.trim().toLowerCase();
                            (0, tU.useEffect)((() => {
                              const UU = (0, PU.q)(pU.hash),
                                tU = FU.entries.find((FU => SF(uU, FU.name) === UU));
                              if (tU) qU.current = tU.name, dU(tU.name), oU(null), bU(tU.name);
                              else if (null !== qU.current) {
                                const UU = qU.current;
                                qU.current = null, dU((uU => uU === UU ? "" : uU)), bU(null)
                              }
                            }), [FU, uU, pU.hash, pU.key]), (0, tU.useEffect)((() => {
                              var UU;
                              null !== LU && (null === (UU = document.getElementById(SF(uU, LU))) || void 0 === UU || UU.scrollIntoView({
                                block: "center"
                              }))
                            }), [uU, LU]);
                            const iU = FU.entries.filter((UU => (!vU || UU.name.toLowerCase().includes(vU)) && (!AU || UU.variants.includes(AU))));
                            return (0, xU.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [FU.notes.length > 0 && (0, xU.jsx)("div", {
                                className: "DocsProse",
                                children: FU.notes.map((UU => (0, xU.jsx)("p", {
                                  children: UU
                                }, UU)))
                              }), FU.legend.length > 0 && (0, xU.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, xU.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, xU.jsx)("thead", {
                                    children: (0, xU.jsxs)("tr", {
                                      children: [(0, xU.jsx)("th", {
                                        children: "Code"
                                      }), (0, xU.jsx)("th", {
                                        children: "Variant"
                                      }), (0, xU.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, xU.jsx)("tbody", {
                                    children: FU.legend.map((UU => (0, xU.jsxs)("tr", {
                                      children: [(0, xU.jsx)("td", {
                                        children: (0, xU.jsx)("button", {
                                          type: "button",
                                          className: gU()("DocsVariantChip", {
                                            Active: AU === UU.code
                                          }),
                                          "aria-pressed": AU === UU.code,
                                          title: `Show only ${uU} with ${UU.meaning} variants`,
                                          onClick: () => {
                                            oU(AU === UU.code ? null : UU.code)
                                          },
                                          children: UU.code
                                        })
                                      }), (0, xU.jsx)("td", {
                                        children: UU.meaning
                                      }), (0, xU.jsx)("td", {
                                        children: (0, xU.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: UU.usage
                                        })
                                      })]
                                    }, UU.code)))
                                  })]
                                })
                              }), FU.examples.length > 0 && (0, xU.jsx)(GU, {
                                lang: "text",
                                code: FU.examples.join("\n")
                              }), (0, xU.jsx)(CF, {
                                className: "DocsFilterBar",
                                value: NU,
                                placeholder: `Search ${FU.entries.length} ${uU}\u2026`,
                                label: `Search ${uU}`,
                                onChange: UU => {
                                  dU(UU), KU(Jt)
                                },
                                count: vU || AU ? {
                                  visible: iU.length,
                                  total: FU.entries.length
                                } : null,
                                children: AU && (0, xU.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    oU(null)
                                  },
                                  children: [AU, " ", (0, xU.jsx)(eU, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, xU.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: iU.slice(0, WU).map((UU => {
                                  const FU = "blocks" === uU ? null === aU || void 0 === aU ? void 0 : aU.getBlockFaces(UU.name) : null,
                                    tU = aU && !FU ? aU.getItemTextureUrl(UU.name) : null;
                                  return (0, xU.jsxs)("div", {
                                    id: SF(uU, UU.name),
                                    className: gU()("DocsCatalogueTile", {
                                      Linked: UU.name === LU
                                    }),
                                    children: [(0, xU.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [FU && (0, xU.jsx)(St, {
                                        faces: FU
                                      }), tU && (0, xU.jsx)(Zt, {
                                        src: tU
                                      })]
                                    }), (0, xU.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: UU.name
                                    }), UU.variants.length > 0 && (0, xU.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: UU.variants.map((UU => (0, xU.jsx)("span", {
                                        children: UU
                                      }, UU)))
                                    }), (0, xU.jsx)(CU, {
                                      text: UU.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, UU.name)
                                }))
                              }), iU.length > WU && (0, xU.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  KU(iU.length)
                                },
                                children: ["Show all ", iU.length]
                              }), 0 === iU.length && (0, xU.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", uU, " match."]
                              })]
                            })
                          }
                          var Qt = FU(6457),
                            rt = FU(1944);
                          const It = .95 * Qt.d;

                          function kt(UU) {
                            return /^\s*```/.test(UU)
                          }

                          function Bt(UU, uU) {
                            const FU = [
                              []
                            ];
                            let tU = !1;
                            for (const aU of UU.split("\n")) !tU && uU(aU) && FU.at(-1).length > 0 && FU.push([]), kt(aU) && (tU = !tU), FU.at(-1).push(aU);
                            return FU.map((UU => UU.join("\n").trim())).filter(Boolean)
                          }

                          function Mt(UU, uU) {
                            const FU = `${"#".repeat(uU)} `,
                              tU = [];
                            let aU = !1;
                            for (const gU of UU.split("\n")) kt(gU) ? aU = !aU : !aU && gU.startsWith(FU) && tU.push(gU.slice(FU.length).trim());
                            return tU
                          }

                          function Xt(UU) {
                            return UU.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Rt {
                            constructor(UU, uU) {
                              this.origin = uU, this.pages = void 0, this.partPaths = new Map;
                              const FU = UU.map((UU => {
                                const uU = uU => this.resolveLinks(UU, uU).length,
                                  FU = function(UU, uU) {
                                    const FU = UU.map((UU => uU(UU.markdown) + 2)),
                                      tU = FU.reduce(((UU, uU) => UU + uU), 0),
                                      aU = tU / Math.ceil(tU / It),
                                      gU = [];
                                    let pU = 0;
                                    return UU.forEach(((UU, uU) => {
                                      const tU = FU[uU];
                                      (0 === gU.length || pU + tU > It || pU + tU / 2 > aU) && (gU.push([]), pU = 0), gU.at(-1).push(UU), pU += tU
                                    })), gU
                                  }(function(UU, uU) {
                                    return Bt(UU, (UU => UU.startsWith("## "))).flatMap((UU => {
                                      var FU;
                                      const tU = null !== (FU = Mt(UU, 2)[0]) && void 0 !== FU ? FU : "";
                                      if (uU(UU) <= It) return [{
                                        markdown: UU,
                                        section: tU
                                      }];
                                      let aU = !1,
                                        gU = "";
                                      return Bt(UU, (UU => {
                                        const uU = aU && "" !== UU.trim();
                                        return aU = "" === UU.trim(), uU
                                      })).map((UU => {
                                        var uU;
                                        const FU = Mt(UU, 3),
                                          aU = UU.startsWith("### ") ? FU[0] : gU;
                                        return gU = null !== (uU = FU.at(-1)) && void 0 !== uU ? uU : gU, {
                                          markdown: UU,
                                          section: tU || aU
                                        }
                                      }))
                                    }))
                                  }(Xt(UU), uU), uU);
                                return {
                                  page: UU,
                                  groups: FU.length > 1 ? FU : []
                                }
                              }));
                              for (const {
                                  page: tU,
                                  groups: aU
                                }
                                of FU) aU.forEach(((UU, uU) => {
                                const FU = (0, Qt.v)(tU.slug, uU);
                                for (const aU of UU.flatMap((UU => [...Mt(UU.markdown, 2), ...Mt(UU.markdown, 3)]))) {
                                  const UU = `${tU.id}#${(0,PU.t)(aU)}`;
                                  this.partPaths.has(UU) || this.partPaths.set(UU, FU)
                                }
                              }));
                              this.pages = FU.map((UU => {
                                let {
                                  page: uU,
                                  groups: FU
                                } = UU;
                                return {
                                  page: uU,
                                  path: (0, Qt.t)(uU.slug),
                                  markdown: `# ${uU.title}\n\n${this.resolveLinks(uU,Xt(uU))}\n`,
                                  parts: FU.map(((UU, tU) => this.renderPart(uU, UU, tU, FU.length)))
                                }
                              }))
                            }
                            url(UU) {
                              return `${this.origin}${UU}`
                            }
                            getPage(UU) {
                              return this.pages.find((uU => uU.page.id === UU))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((UU => (UU.parts.length > 0 ? UU.parts : [{
                                path: UU.path,
                                label: "",
                                markdown: UU.markdown
                              }]).filter((UU => UU.markdown.length > Qt.d))))
                            }
                            markdownUrl(UU, uU) {
                              const FU = uU && this.partPaths.get(`${UU.id}#${uU}`) || (0, Qt.t)(UU.slug);
                              return this.url(uU ? `${FU}#${uU}` : FU)
                            }
                            resolveLinks(UU, uU) {
                              return uU.replace(/\]\((#[^)]+)\)/g, ((uU, FU) => {
                                var tU;
                                const aU = null !== (tU = RU(FU)) && void 0 !== tU ? tU : this.samePageTarget(UU, FU);
                                return aU ? `](${this.markdownUrl(aU.page,aU.anchor)})` : uU
                              }))
                            }
                            samePageTarget(UU, uU) {
                              const FU = (0, PU.t)(uU.slice(1));
                              return XU(UU, FU) ? {
                                page: UU,
                                anchor: FU
                              } : null
                            }
                            renderPart(UU, uU, FU, tU) {
                              const aU = function(UU) {
                                  const uU = UU.map((UU => UU.section)).filter(Boolean);
                                  if (0 === uU.length) return "";
                                  const FU = uU[0],
                                    tU = uU.at(-1);
                                  return FU === tU ? FU : `${FU} to ${tU}`
                                }(uU),
                                gU = uU.map((UU => UU.markdown)).join("\n\n"),
                                pU = aU ? `It covers ${aU}. ` : "",
                                nU = `Part ${FU+1} of ${tU} of [${UU.title}](${this.url((0,Qt.t)(UU.slug))}). ${pU}[llms.txt](${this.url(Qt.i)}) lists every part.`;
                              return {
                                path: (0, Qt.v)(UU.slug, FU),
                                label: aU,
                                markdown: `# ${UU.title}, part ${FU+1} of ${tU}\n\n${nU}\n\n${this.resolveLinks(UU,gU)}\n`
                              }
                            }
                            llmsTxt(UU) {
                              const uU = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${ft(Qt.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const FU of IU) {
                                uU.push("", `## ${FU.title}`, "");
                                for (const UU of FU.pageIds) {
                                  const FU = this.getPage(UU),
                                    {
                                      page: tU,
                                      parts: aU
                                    } = FU,
                                    gU = `About ${ft(FU.markdown.length)} tokens${aU.length>0?`, in ${aU.length} parts:`:"."}`;
                                  uU.push(`- [${tU.title}](${this.url(FU.path)}): ${tU.summary} ${gU}`), aU.forEach(((UU, FU) => {
                                    uU.push(`  - [Part ${FU+1}${UU.label?`: ${UU.label}`:""}](${this.url(UU.path)})`)
                                  }))
                                }
                              }
                              return uU.push("", "## Optional", "", `- [Every page in one file](${this.url(Qt.h)}): About ${ft(UU.length)} tokens, for a model with a large context window.`, ""), uU.join("\n")
                            }
                            llmsFullTxt() {
                              return IU.flatMap((UU => UU.pageIds.map((UU => this.getPage(UU).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const UU = this.llmsFullTxt(),
                                uU = this.llmsTxt(UU),
                                FU = new Map([
                                  [Qt.m, uU],
                                  [Qt.i, uU],
                                  [Qt.h, UU]
                                ]);
                              for (const tU of this.pages) {
                                FU.set(tU.path, tU.markdown);
                                for (const UU of tU.parts) FU.set(UU.path, UU.markdown)
                              }
                              return FU
                            }
                          }

                          function ft(UU) {
                            return `${Math.max(1,Math.round(UU/4e3))}K`
                          }
                          let lt = null;

                          function Ot() {
                            return lt ??= new Rt(rU, rt.d), lt
                          }
                          var Tt = FU(6466);
                          const Ht = [Tt.i, Tt.q];

                          function mt(UU) {
                            return Ot().getPage(UU.id).parts.length > 0 ? `Read ${Qt.k}, then the parts of the Bloxd Code API's ${UU.title} page it lists, so I can ask questions about it.` : `Read ${rt.d}${(0,Qt.t)(UU.slug)} so I can ask questions about it. ${Tt.m}`
                          }

                          function wt(UU) {
                            let {
                              page: uU
                            } = UU;
                            const [FU, tU] = qU();
                            return (0, xU.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, xU.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  tU(Ot().getPage(uU.id).markdown)
                                },
                                children: [(0, xU.jsx)(eU, {
                                  name: !1 === (null === FU || void 0 === FU ? void 0 : FU.failed) ? "check" : "copy"
                                }), (0, xU.jsx)("span", {
                                  children: FU ? FU.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Ht.map((UU => (0, xU.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Tt.e)(UU, mt(uU)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, xU.jsx)(eU, {
                                  name: "external-link"
                                }), (0, xU.jsxs)("span", {
                                  children: ["Open in ", UU.name]
                                })]
                              }, UU.name)))]
                            })
                          }

                          function Yt(UU) {
                            return `#${[0,1,2].map((uU=>Math.round(Math.min(255,Math.max(0,UU[uU]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Vt(UU) {
                            return [parseInt(UU.slice(1, 3), 16), parseInt(UU.slice(3, 5), 16), parseInt(UU.slice(5, 7), 16)]
                          }

                          function Dt(UU) {
                            let {
                              label: uU,
                              min: FU,
                              max: tU,
                              step: aU,
                              low: gU,
                              high: pU,
                              onChange: nU
                            } = UU;
                            return (0, xU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, xU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, xU.jsx)("span", {
                                  children: uU
                                }), (0, xU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: gU === pU ? gU : `${gU}\u2013${pU}`
                                })]
                              }), (0, xU.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, xU.jsx)("input", {
                                  type: "range",
                                  min: FU,
                                  max: tU,
                                  step: aU,
                                  value: Math.min(tU, gU),
                                  "aria-label": `Minimum ${uU.toLowerCase()}`,
                                  onChange: UU => {
                                    const uU = Number(UU.target.value);
                                    nU(uU, Math.max(uU, pU))
                                  }
                                }), (0, xU.jsx)("input", {
                                  type: "range",
                                  min: FU,
                                  max: tU,
                                  step: aU,
                                  value: Math.min(tU, pU),
                                  "aria-label": `Maximum ${uU.toLowerCase()}`,
                                  onChange: UU => {
                                    const uU = Number(UU.target.value);
                                    nU(Math.min(uU, gU), uU)
                                  }
                                })]
                              })]
                            })
                          }

                          function Ua(UU) {
                            let {
                              label: uU,
                              min: FU,
                              max: tU,
                              step: aU,
                              value: gU,
                              onChange: pU,
                              format: nU = String
                            } = UU;
                            return (0, xU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, xU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, xU.jsx)("span", {
                                  children: uU
                                }), (0, xU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: nU(gU)
                                })]
                              }), (0, xU.jsx)("input", {
                                type: "range",
                                min: FU,
                                max: tU,
                                step: aU,
                                value: Math.min(tU, Math.max(FU, gU)),
                                "aria-label": uU,
                                onChange: UU => {
                                  pU(Number(UU.target.value))
                                }
                              })]
                            })
                          }

                          function ua(UU) {
                            let {
                              opts: uU,
                              onChange: FU
                            } = UU;
                            const tU = uU.colorGradients;
                            if (!fF(tU)) return (0, xU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, xU.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, xU.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, xU.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: tU.map(((UU, uU) => (0, xU.jsx)("input", {
                                  type: "color",
                                  value: Yt(UU.color),
                                  "aria-label": `Colour ${uU+1}`,
                                  onChange: UU => {
                                    const aU = [...tU];
                                    aU[uU] = {
                                      color: Vt(UU.target.value)
                                    }, FU(aU)
                                  }
                                }, uU)))
                              })]
                            });
                            const aU = (UU, uU) => {
                              const aU = [...tU];
                              aU[UU] = uU, FU(aU)
                            };
                            return (0, xU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, xU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, xU.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, xU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), tU.map(((UU, uU) => {
                                var FU;
                                const tU = null !== (FU = UU.maxColor) && void 0 !== FU ? FU : UU.minColor;
                                return (0, xU.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, xU.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * UU.timeFraction), "%"]
                                  }), (0, xU.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${Yt(UU.minColor)}, ${Yt(tU)})`
                                    }
                                  }), (0, xU.jsx)("input", {
                                    type: "color",
                                    value: Yt(UU.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*UU.timeFraction)}%`,
                                    onChange: FU => {
                                      aU(uU, {
                                        ...UU,
                                        minColor: [...Vt(FU.target.value), UU.minColor[3]]
                                      })
                                    }
                                  }), (0, xU.jsx)("input", {
                                    type: "color",
                                    value: Yt(tU),
                                    "aria-label": `Maximum colour at ${Math.round(100*UU.timeFraction)}%`,
                                    onChange: FU => {
                                      aU(uU, {
                                        ...UU,
                                        maxColor: [...Vt(FU.target.value), tU[3]]
                                      })
                                    }
                                  })]
                                }, uU)
                              }))]
                            })
                          }
                          const Fa = [-.5, -.5, -.5],
                            ta = [.5, .5, .5],
                            aa = [0, 1, 2, 3, 4, 5, 6, 7].map((UU => [1 & UU ? ta[0] : Fa[0], 2 & UU ? ta[1] : Fa[1], 4 & UU ? ta[2] : Fa[2]]));class ga {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(UU, uU, FU, tU) {
                              const aU = Math.round(31 * uU),
                                gU = Math.round(31 * FU),
                                pU = Math.round(31 * tU),
                                nU = `${aU}|${gU}|${pU}`;
                              let NU = this.tints.get(UU);
                              (!NU || NU.size > 2e3) && (NU = new Map, this.tints.set(UU, NU));
                              let dU = NU.get(nU);
                              if (dU) return dU;
                              dU = document.createElement("canvas"), dU.width = UU.naturalWidth || 16, dU.height = UU.naturalHeight || 16;
                              const AU = dU.getContext("2d");
                              return AU ? (AU.imageSmoothingEnabled = !1, AU.drawImage(UU, 0, 0, dU.width, dU.height), AU.globalCompositeOperation = "multiply", AU.fillStyle = `rgb(${aU/31*255}, ${gU/31*255}, ${pU/31*255})`, AU.fillRect(0, 0, dU.width, dU.height), AU.globalCompositeOperation = "destination-in", AU.drawImage(UU, 0, 0, dU.width, dU.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), NU.set(nU, dU), dU
                            }
                          }

                          function pa(UU) {
                            let {
                              opts: uU,
                              textureUrl: FU,
                              burst: aU,
                              paused: gU
                            } = UU;
                            const pU = (0, tU.useRef)(null),
                              nU = (0, tU.useRef)(uU);
                            nU.current = uU;
                            const NU = (0, tU.useRef)(gU);
                            NU.current = gU;
                            const dU = (0, tU.useRef)(null),
                              AU = (0, tU.useRef)(null),
                              oU = (0, tU.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(UU) {
                                let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const FU = [-.5, -.5, -.5],
                                  tU = [.5, .5, .5];
                                let aU = .5;
                                for (let gU = 0; gU < 40; gU++) {
                                  const gU = OF(UU, FU, tU, uU),
                                    pU = Math.max(gU.life / 30, .001);
                                  for (; mF(gU, UU.gravity, pU);) aU = Math.max(aU, Math.hypot(gU.pos[0], gU.pos[1], gU.pos[2]) + gU.size / 2)
                                }
                                return aU
                              }(uU)))), [uU]),
                              WU = (0, tU.useRef)(oU);
                            return WU.current = oU, (0, tU.useEffect)((() => {
                              if (dU.current = null, !FU) return;
                              const UU = new Image;
                              let uU = !1;
                              return UU.onload = () => {
                                uU || (dU.current = UU)
                              }, UU.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${FU}`)
                              }, UU.src = FU, () => {
                                uU = !0
                              }
                            }), [FU]), (0, tU.useEffect)((() => {
                              var UU;
                              null === (UU = AU.current) || void 0 === UU || UU.call(AU)
                            }), [uU, aU]), (0, tU.useEffect)((() => {
                              const UU = pU.current,
                                uU = null === UU || void 0 === UU ? void 0 : UU.getContext("2d");
                              if (!UU || !uU) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const FU = new ga;
                              let tU = [],
                                aU = 0,
                                gU = -.7,
                                oU = WU.current,
                                KU = performance.now(),
                                xU = 0,
                                LU = !0,
                                eU = null;
                              const bU = () => {
                                const UU = nU.current,
                                  uU = Math.min(400, Math.max(0, Math.ceil(UU.manualEmitCount)));
                                tU = [];
                                for (let FU = 0; FU < uU; FU++) tU.push(OF(UU, Fa, ta, Math.random));
                                aU = 0
                              };
                              AU.current = bU, bU();
                              const qU = pU => {
                                xU = requestAnimationFrame(qU);
                                const AU = Math.min(.05, (pU - KU) / 1e3);
                                if (KU = pU, !LU) return;
                                const CU = window.devicePixelRatio || 1,
                                  vU = Math.round(UU.clientWidth * CU),
                                  iU = Math.round(UU.clientHeight * CU);
                                if (0 === vU || 0 === iU) return;
                                UU.width === vU && UU.height === iU || (UU.width = vU, UU.height = iU);
                                const sU = nU.current;
                                null === eU && (gU += .18 * AU), oU += (WU.current - oU) * Math.min(1, 4 * AU);
                                const GU = .6 * AU;
                                tU = tU.filter((UU => mF(UU, sU.gravity, GU))), 0 !== tU.length || NU.current || (aU += AU, aU > .6 && bU());
                                const PU = function(UU, uU, FU, tU) {
                                  const aU = 3.2 * tU,
                                    gU = .44 * Math.min(UU, uU) * aU / tU,
                                    pU = Math.cos(FU),
                                    nU = Math.sin(FU),
                                    NU = Math.cos(.42),
                                    dU = Math.sin(.42);
                                  return (FU, tU, AU) => {
                                    const oU = FU * nU + AU * pU,
                                      WU = aU - (tU * dU + oU * NU);
                                    if (WU < .05) return null;
                                    const KU = gU / WU;
                                    return {
                                      x: UU / 2 + (FU * pU - AU * nU) * KU,
                                      y: uU / 2 - (tU * NU - oU * dU) * KU,
                                      scale: KU,
                                      depth: WU
                                    }
                                  }
                                }(vU, iU, gU, oU);
                                ! function(UU, uU, FU, tU, aU) {
                                  const gU = UU.createLinearGradient(0, 0, 0, FU);
                                  gU.addColorStop(0, "#23262d"), gU.addColorStop(1, "#16181c"), UU.globalCompositeOperation = "source-over", UU.globalAlpha = 1, UU.fillStyle = gU, UU.fillRect(0, 0, uU, FU);
                                  const pU = (uU, FU) => {
                                      const aU = tU(uU[0], uU[1], uU[2]),
                                        gU = tU(FU[0], FU[1], FU[2]);
                                      aU && gU && (UU.beginPath(), UU.moveTo(aU.x, aU.y), UU.lineTo(gU.x, gU.y), UU.stroke())
                                    },
                                    nU = Math.ceil(aU) + 1,
                                    NU = Fa[1];
                                  UU.lineWidth = 1, UU.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let dU = -nU; dU <= nU; dU++) pU([dU + .5, NU, .5 - nU], [dU + .5, NU, nU + .5]), pU([.5 - nU, NU, dU + .5], [nU + .5, NU, dU + .5]);
                                  UU.strokeStyle = "rgba(255, 255, 255, 0.28)", UU.setLineDash([4, 4]);
                                  for (const dU of aa)
                                    for (const UU of aa) {
                                      const uU = [0, 1, 2].filter((uU => dU[uU] !== UU[uU]));
                                      1 === uU.length && dU[uU[0]] < UU[uU[0]] && pU(dU, UU)
                                    }
                                  UU.setLineDash([])
                                }(uU, vU, iU, PU, oU);
                                const hU = dU.current,
                                  EU = tU.map((UU => ({
                                    particle: UU,
                                    at: PU(UU.pos[0], UU.pos[1], UU.pos[2])
                                  }))).filter((UU => null !== UU.at)).sort(((UU, uU) => uU.at.depth - UU.at.depth));
                                uU.imageSmoothingEnabled = !1;
                                for (const UU of function(UU) {
                                    switch (UU) {
                                      case kF.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case kF.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case kF.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case kF.g.MultiplyAdd:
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
                                  }(sU.blendMode)) {
                                  uU.globalCompositeOperation = UU.operation;
                                  for (const {
                                      particle: tU,
                                      at: aU
                                    }
                                    of EU) {
                                    const [gU, pU, nU, NU] = HF(tU), dU = Math.max(1, tU.size * aU.scale);
                                    uU.globalAlpha = UU.usesAlpha ? Math.min(1, Math.max(0, NU)) : 1, hU ? uU.drawImage(FU.get(hU, gU, pU, nU), aU.x - dU / 2, aU.y - dU / 2, dU, dU) : (uU.fillStyle = `rgb(${255*gU}, ${255*pU}, ${255*nU})`, uU.fillRect(aU.x - dU / 2, aU.y - dU / 2, dU, dU))
                                  }
                                }
                                uU.globalCompositeOperation = "source-over", uU.globalAlpha = 1
                              };
                              xU = requestAnimationFrame(qU);
                              const CU = new IntersectionObserver((UU => {
                                let [uU] = UU;
                                LU = uU.isIntersecting
                              }));
                              CU.observe(UU);
                              const vU = uU => {
                                  eU = uU.clientX, UU.setPointerCapture(uU.pointerId)
                                },
                                iU = UU => {
                                  null !== eU && (gU += .01 * (UU.clientX - eU), eU = UU.clientX)
                                },
                                sU = () => {
                                  eU = null
                                };
                              return UU.addEventListener("pointerdown", vU), UU.addEventListener("pointermove", iU), UU.addEventListener("pointerup", sU), UU.addEventListener("pointercancel", sU), () => {
                                cancelAnimationFrame(xU), CU.disconnect(), AU.current = null, UU.removeEventListener("pointerdown", vU), UU.removeEventListener("pointermove", iU), UU.removeEventListener("pointerup", sU), UU.removeEventListener("pointercancel", sU)
                              }
                            }), []), (0, xU.jsx)("canvas", {
                              ref: pU,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${uU.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const na = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Na = [{
                              mode: kF.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: kF.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: kF.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: kF.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: kF.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            da = (0, tU.forwardRef)((function(UU, uU) {
                              var FU, aU;
                              let {
                                textures: pU
                              } = UU;
                              const nU = vt(),
                                NU = (0, tU.useRef)(null),
                                [dU, AU] = (0, tU.useState)(MF),
                                [oU, WU] = (0, tU.useState)("example"),
                                [KU, LU] = (0, tU.useState)(0),
                                [bU, qU] = (0, tU.useState)(!1),
                                vU = UU => {
                                  const uU = "example" === UU ? MF : BF(UU);
                                  uU && (AU(uU), WU(UU))
                                };
                              (0, tU.useImperativeHandle)(uU, (() => ({
                                preview: UU => {
                                  var uU;
                                  vU(UU), null === (uU = NU.current) || void 0 === uU || uU.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const iU = UU => {
                                  AU({
                                    ...dU,
                                    ...UU
                                  }), WU(null)
                                },
                                sU = function(UU, uU) {
                                  if (null !== uU) return `${DF}    presetId: "${uU}",\n${Ut}\n})`;
                                  const FU = UU.velocityGradients.map((UU => `        {\n            timeFraction: ${wF(UU.timeFraction)},\n            factor: ${wF(UU.factor)},\n            factor2: ${wF(UU.factor2)},\n        },`)),
                                    tU = [`    dir1: ${YF(UU.dir1)},`, `    dir2: ${YF(UU.dir2)},`, Ut, `    texture: "${UU.texture}",`, `    minLifeTime: ${wF(UU.minLifeTime)},`, `    maxLifeTime: ${wF(UU.maxLifeTime)},`, `    minEmitPower: ${wF(UU.minEmitPower)},`, `    maxEmitPower: ${wF(UU.maxEmitPower)},`, `    minSize: ${wF(UU.minSize)},`, `    maxSize: ${wF(UU.maxSize)},`, `    manualEmitCount: ${wF(UU.manualEmitCount)},`, `    gravity: ${YF(UU.gravity)},`, `    colorGradients: ${VF(UU.colorGradients,"    ")},`, `    velocityGradients: ${FU.length>0?`[\n${FU.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${wF(UU.blendMode)},`];
                                  return void 0 !== UU.hideDist && tU.push(`    hideDist: ${wF(UU.hideDist)},`), `${DF}${tU.join("\n")}\n})`
                                }(dU, null === oU || "example" === oU ? null : oU),
                                PU = pU.includes(dU.texture) ? pU : [...pU, dU.texture];
                              return (0, xU.jsxs)("section", {
                                ref: NU,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, xU.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, xU.jsxs)("div", {
                                    children: [(0, xU.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, xU.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, xU.jsx)(CU, {
                                    text: sU,
                                    label: "Copy code"
                                  })]
                                }), (0, xU.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, xU.jsx)("button", {
                                    type: "button",
                                    className: gU()("DocsVariantChip", {
                                      Active: "example" === oU
                                    }),
                                    onClick: () => {
                                      vU("example")
                                    },
                                    children: "Example"
                                  }), na.filter((UU => null !== BF(UU))).map((UU => (0, xU.jsx)("button", {
                                    type: "button",
                                    className: gU()("DocsVariantChip", {
                                      Active: oU === UU
                                    }),
                                    onClick: () => {
                                      vU(UU)
                                    },
                                    children: UU
                                  }, UU))), (0, xU.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== oU && void 0 !== oU ? oU : "custom",
                                    "aria-label": "Preset",
                                    onChange: UU => {
                                      vU(UU.target.value)
                                    },
                                    children: [(0, xU.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === oU && (0, xU.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), IF.e.map((UU => (0, xU.jsx)("option", {
                                      value: UU,
                                      children: UU
                                    }, UU)))]
                                  })]
                                }), (0, xU.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, xU.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, xU.jsx)(pa, {
                                      opts: dU,
                                      textureUrl: null !== (FU = null === nU || void 0 === nU ? void 0 : nU.getParticleTextureUrl(dU.texture)) && void 0 !== FU ? FU : null,
                                      burst: KU,
                                      paused: bU
                                    }), (0, xU.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, xU.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          LU(KU + 1)
                                        },
                                        children: [(0, xU.jsx)(eU, {
                                          name: "replay"
                                        }), (0, xU.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, xU.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": bU,
                                        onClick: () => {
                                          qU(!bU)
                                        },
                                        children: [(0, xU.jsx)(eU, {
                                          name: bU ? "play" : "pause"
                                        }), (0, xU.jsx)("span", {
                                          children: bU ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, xU.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, xU.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, xU.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, xU.jsx)("span", {
                                          children: "Texture"
                                        }), (0, xU.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: dU.texture
                                        })]
                                      }), (0, xU.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: PU.map((UU => {
                                          var uU;
                                          const FU = null !== (uU = null === nU || void 0 === nU ? void 0 : nU.getParticleTextureUrl(UU)) && void 0 !== uU ? uU : null;
                                          return (0, xU.jsx)("button", {
                                            type: "button",
                                            className: gU()("DocsParticleTexture", {
                                              Active: dU.texture === UU
                                            }),
                                            title: UU,
                                            "aria-label": UU,
                                            "aria-pressed": dU.texture === UU,
                                            onClick: () => {
                                              iU({
                                                texture: UU
                                              })
                                            },
                                            children: FU ? (0, xU.jsx)("img", {
                                              src: FU,
                                              alt: ""
                                            }) : (0, xU.jsx)(eU, {
                                              name: "image"
                                            })
                                          }, UU)
                                        }))
                                      })]
                                    }), (0, xU.jsx)(Ua, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: dU.manualEmitCount,
                                      onChange: UU => {
                                        iU({
                                          manualEmitCount: UU
                                        })
                                      }
                                    }), (0, xU.jsx)(Dt, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: dU.minLifeTime,
                                      high: dU.maxLifeTime,
                                      onChange: (UU, uU) => {
                                        iU({
                                          minLifeTime: UU,
                                          maxLifeTime: uU
                                        })
                                      }
                                    }), (0, xU.jsx)(Dt, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: dU.minEmitPower,
                                      high: dU.maxEmitPower,
                                      onChange: (UU, uU) => {
                                        iU({
                                          minEmitPower: UU,
                                          maxEmitPower: uU
                                        })
                                      }
                                    }), (0, xU.jsx)(Dt, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: dU.minSize,
                                      high: dU.maxSize,
                                      onChange: (UU, uU) => {
                                        iU({
                                          minSize: UU,
                                          maxSize: uU
                                        })
                                      }
                                    }), (0, xU.jsx)(Ua, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (aU = dU.gravity[1]) && void 0 !== aU ? aU : 0,
                                      onChange: UU => {
                                        var uU, FU;
                                        iU({
                                          gravity: [null !== (uU = dU.gravity[0]) && void 0 !== uU ? uU : 0, UU, null !== (FU = dU.gravity[2]) && void 0 !== FU ? FU : 0]
                                        })
                                      }
                                    }), (0, xU.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, xU.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, xU.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, xU.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: dU.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: UU => {
                                          iU({
                                            blendMode: Number(UU.target.value)
                                          })
                                        },
                                        children: Na.map((UU => {
                                          let {
                                            mode: uU,
                                            label: FU
                                          } = UU;
                                          return (0, xU.jsx)("option", {
                                            value: uU,
                                            children: FU
                                          }, uU)
                                        }))
                                      })]
                                    }), (0, xU.jsx)(ua, {
                                      opts: dU,
                                      onChange: UU => {
                                        iU({
                                          colorGradients: UU
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, xU.jsx)(GU, {
                                  code: sU,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Aa = FU(5989),
                            oa = FU(2363);

                          function Wa(UU, uU) {
                            return UU ? Aa.c.includes(uU) ? UU.getIngameIconUrl(uU) : UU.getItemIconUrl(uU) : null
                          }

                          function Ka(UU) {
                            var uU, FU, tU;
                            let {
                              part: aU,
                              assets: pU
                            } = UU;
                            const nU = Wa(pU, aU.icon),
                              NU = null !== (uU = null === (FU = aU.style) || void 0 === FU ? void 0 : FU.fontSize) && void 0 !== uU ? uU : "1.8em",
                              dU = (0, Iu.jc)(aU.style);
                            return (0, xU.jsxs)("span", {
                              className: gU()("DocsBloxdTextIcon", {
                                Missing: !nU
                              }),
                              style: {
                                width: NU,
                                height: NU,
                                opacity: null === (tU = aU.style) || void 0 === tU ? void 0 : tU.opacity
                              },
                              title: nU ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [nU && dU && (0, xU.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: dU,
                                  maskImage: `url("${nU}")`,
                                  WebkitMaskImage: `url("${nU}")`
                                }
                              }), nU ? (0, xU.jsx)("img", {
                                src: nU,
                                alt: "",
                                className: gU()({
                                  Tinted: dU
                                })
                              }) : (0, xU.jsx)(eU, {
                                name: "image"
                              })]
                            })
                          }

                          function xa(UU) {
                            let {
                              parts: uU,
                              className: FU
                            } = UU;
                            const tU = vt(),
                              aU = [];
                            let pU = [];
                            const nU = UU => {
                              pU.length > 0 && (aU.push((0, xU.jsx)(oa.c, {
                                text: pU
                              }, `run-${UU}`)), pU = [])
                            };
                            return uU.forEach(((UU, uU) => {
                              "icon" !== Ru(UU) || Bu(UU.icon) ? pU.push(UU) : (nU(uU), aU.push((0, xU.jsx)(Ka, {
                                part: UU,
                                assets: tU
                              }, `icon-${uU}`)))
                            })), nU(uU.length), (0, xU.jsx)("div", {
                              className: gU()("DocsStyledTextPreview", FU),
                              children: aU
                            })
                          }
                          const La = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let ea = null;

                          function ba(UU) {
                            if (ea ??= document.createElement("canvas").getContext("2d"), !ea) return "#000000";
                            ea.fillStyle = "#000000", ea.fillStyle = UU;
                            const uU = ea.fillStyle;
                            return uU.startsWith("#") ? uU : "#000000"
                          }

                          function qa(UU) {
                            let {
                              value: uU,
                              label: FU,
                              onChange: tU
                            } = UU;
                            return (0, xU.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, xU.jsx)("input", {
                                type: "color",
                                value: ba(uU),
                                "aria-label": `${FU} picker`,
                                onChange: UU => {
                                  tU(UU.target.value)
                                }
                              }), (0, xU.jsx)("input", {
                                type: "text",
                                value: uU,
                                placeholder: "#ffb914 or gold",
                                "aria-label": FU,
                                spellCheck: !1,
                                onChange: UU => {
                                  tU(UU.target.value)
                                }
                              })]
                            })
                          }

                          function Ca(UU) {
                            let {
                              value: uU,
                              fontAwesomeIcons: FU,
                              onChange: aU
                            } = UU;
                            const pU = vt(),
                              [nU, NU] = (0, tU.useState)(Bu(uU) ? "fontAwesome" : "bloxd"),
                              [dU, AU] = (0, tU.useState)(""),
                              oU = dU.trim().toLowerCase(),
                              WU = "bloxd" === nU ? Aa.c : FU,
                              KU = oU ? WU.filter((UU => UU.toLowerCase().includes(oU))) : WU;
                            return (0, xU.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, xU.jsx)("input", {
                                type: "text",
                                value: uU,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: UU => {
                                  aU(UU.target.value)
                                }
                              }), (0, xU.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, xU.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((UU => (0, xU.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": nU === UU,
                                    className: gU()("DocsVariantChip", {
                                      Active: nU === UU
                                    }),
                                    onClick: () => {
                                      NU(UU)
                                    },
                                    children: "bloxd" === UU ? `Bloxd icons (${Aa.c.length})` : `Font Awesome (${FU.length})`
                                  }, UU))), (0, xU.jsx)("input", {
                                    type: "search",
                                    value: dU,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: UU => {
                                      AU(UU.target.value)
                                    }
                                  })
                                ]
                              }), (0, xU.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [KU.map((UU => {
                                  const FU = "bloxd" === nU ? Wa(pU, UU) : null;
                                  return (0, xU.jsx)("button", {
                                    type: "button",
                                    title: UU,
                                    "aria-label": UU,
                                    "aria-pressed": UU === uU,
                                    className: gU()("DocsIconPickerOption", {
                                      Active: UU === uU
                                    }),
                                    onClick: () => {
                                      aU(UU)
                                    },
                                    children: "fontAwesome" === nU ? (0, xU.jsx)(vF.c, {
                                      name: UU
                                    }) : FU ? (0, xU.jsx)("img", {
                                      src: FU,
                                      alt: ""
                                    }) : (0, xU.jsx)(eU, {
                                      name: "image"
                                    })
                                  }, UU)
                                })), 0 === KU.length && (0, xU.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", dU, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function va(UU) {
                            let {
                              property: uU,
                              value: FU,
                              fontAwesomeIcons: tU,
                              onChange: aU
                            } = UU;
                            const {
                              field: gU,
                              label: pU
                            } = uU, nU = UU => "" !== UU || uU.isRequired ? UU : void 0;
                            switch (gU.kind) {
                              case "text":
                                return gU.multiline ? (0, xU.jsx)("textarea", {
                                  value: String(null !== FU && void 0 !== FU ? FU : ""),
                                  rows: 2,
                                  "aria-label": pU,
                                  onChange: UU => {
                                    aU(UU.target.value)
                                  }
                                }) : (0, xU.jsx)("input", {
                                  type: "text",
                                  value: String(null !== FU && void 0 !== FU ? FU : ""),
                                  "aria-label": pU,
                                  onChange: UU => {
                                    aU(nU(UU.target.value))
                                  }
                                });
                              case "size":
                                return (0, xU.jsx)("input", {
                                  type: "text",
                                  value: String(null !== FU && void 0 !== FU ? FU : ""),
                                  placeholder: uU.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": pU,
                                  spellCheck: !1,
                                  onChange: UU => {
                                    aU(nU(UU.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, xU.jsx)(qa, {
                                  value: String(null !== FU && void 0 !== FU ? FU : ""),
                                  label: pU,
                                  onChange: UU => {
                                    aU(nU(UU))
                                  }
                                });
                              case "colours": {
                                const UU = Array.isArray(FU) ? FU : [],
                                  uU = UU => {
                                    aU(UU.length > 0 ? UU : void 0)
                                  };
                                return (0, xU.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [UU.map(((FU, tU) => (0, xU.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, xU.jsx)(qa, {
                                      value: FU,
                                      label: `${pU} ${tU+1}`,
                                      onChange: FU => {
                                        uU(UU.map(((UU, uU) => uU === tU ? FU : UU)))
                                      }
                                    }), (0, xU.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${tU+1}`,
                                      onClick: () => {
                                        uU(UU.filter(((UU, uU) => uU !== tU)))
                                      },
                                      children: (0, xU.jsx)(eU, {
                                        name: "cross"
                                      })
                                    })]
                                  }, tU))), (0, xU.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var FU;
                                      uU([...UU, null !== (FU = UU.at(-1)) && void 0 !== FU ? FU : "#ffffff"])
                                    },
                                    children: [(0, xU.jsx)(eU, {
                                      name: "plus"
                                    }), 0 === UU.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var NU;
                                const UU = "number" === typeof FU ? FU : Number(null !== (NU = uU.defaultText) && void 0 !== NU ? NU : 0);
                                return (0, xU.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, xU.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: UU,
                                    "aria-label": pU,
                                    onChange: UU => {
                                      aU(Number(UU.target.value))
                                    }
                                  }), (0, xU.jsx)("output", {
                                    children: UU.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, xU.jsxs)("select", {
                                  value: String(null !== FU && void 0 !== FU ? FU : ""),
                                  "aria-label": pU,
                                  onChange: UU => {
                                    aU(nU(UU.target.value))
                                  },
                                  children: [!uU.isRequired && (0, xU.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", uU.defaultText, ")"]
                                  }), gU.options.map((UU => (0, xU.jsx)("option", {
                                    value: UU,
                                    children: UU
                                  }, UU)))]
                                });
                              case "icon":
                                return (0, xU.jsx)(Ca, {
                                  value: String(null !== FU && void 0 !== FU ? FU : ""),
                                  fontAwesomeIcons: tU,
                                  onChange: aU
                                })
                            }
                          }

                          function ia(UU) {
                            let uU;
                            try {
                              uU = JSON.parse(UU)
                            } catch (FU) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${FU.message}`
                              }
                            }
                            return FF(uU) ? {
                              part: uU,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function sa(UU) {
                            let {
                              parts: uU,
                              index: FU,
                              fontAwesomeIcons: aU,
                              onChange: gU,
                              qT: pU,
                              onClose: nU
                            } = UU;
                            const NU = (0, tU.useContext)(Lu),
                              AU = (0, tU.useRef)(null),
                              oU = uU[FU],
                              WU = Ru(oU),
                              [KU, LU] = (0, tU.useState)((() => JSON.stringify(oU, null, 2))),
                              bU = (0, tU.useMemo)((() => "other" === WU ? ia(KU).error : null), [WU, KU]);
                            (0, tU.useEffect)((() => {
                              var UU;
                              null === (UU = AU.current) || void 0 === UU || UU.focus()
                            }), []);
                            const qU = (0, xU.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: UU => {
                                UU.target === UU.currentTarget && nU()
                              },
                              children: (0, xU.jsxs)("div", {
                                ref: AU,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${FU+1}: ${Mu[WU]}`,
                                tabIndex: -1,
                                onKeyDown: UU => {
                                  "Escape" === UU.key ? (UU.stopPropagation(), nU()) : "Tab" === UU.key && AU.current && function(UU, uU) {
                                    const FU = Array.from(UU.querySelectorAll(Ku.d)),
                                      tU = FU[0],
                                      aU = FU.at(-1);
                                    if (!tU || !aU) return;
                                    const gU = document.activeElement;
                                    !uU.shiftKey || gU !== tU && gU !== UU ? uU.shiftKey || gU !== aU || (uU.preventDefault(), tU.focus()) : (uU.preventDefault(), aU.focus())
                                  }(AU.current, UU)
                                },
                                children: [(0, xU.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, xU.jsxs)("div", {
                                    children: [(0, xU.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", FU + 1]
                                    }), (0, xU.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Mu[WU]
                                    })]
                                  }), (0, xU.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: nU,
                                    children: (0, xU.jsx)(eU, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, xU.jsx)(xa, {
                                  parts: uU,
                                  className: "DocsTextDialogPreview"
                                }), (0, xU.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === WU ? (0, xU.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, xU.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, xU.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: KU,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: UU => {
                                        LU(UU.target.value);
                                        const uU = ia(UU.target.value);
                                        null !== uU.part && gU(uU.part)
                                      }
                                    }), bU && (0, xU.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: bU
                                    })]
                                  }) : lu[WU].map((UU => {
                                    const uU = Tu(oU, UU.path),
                                      FU = UU.isRequired ? JSON.stringify(mu(oU, UU.path)) === JSON.stringify(oU) : void 0 === uU;
                                    return (0, xU.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, xU.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, xU.jsx)("span", {
                                          children: UU.label
                                        }), (0, xU.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: FU,
                                          "aria-label": `Reset ${UU.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            gU(mu(oU, UU.path))
                                          },
                                          children: [(0, xU.jsx)(eU, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, xU.jsx)(va, {
                                        property: UU,
                                        value: uU,
                                        fontAwesomeIcons: aU,
                                        onChange: uU => {
                                          gU(Hu(oU, UU.path, uU))
                                        }
                                      }), !UU.isRequired && (0, xU.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", UU.defaultText]
                                      })]
                                    }, UU.path.join("."))
                                  }))
                                }), (0, xU.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, xU.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: pU,
                                    children: [(0, xU.jsx)(eU, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, xU.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: nU,
                                    children: "Done"
                                  })]
                                }), (0, xU.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: La.map((UU => (0, xU.jsx)("option", {
                                    value: UU
                                  }, UU)))
                                })]
                              })
                            });
                            return NU ? (0, dU.createPortal)(qU, NU) : qU
                          }
                          const Ga = [{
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
                            Pa = Object.keys(Xu);

                          function ha(UU) {
                            let {
                              fontAwesomeIcons: uU
                            } = UU;
                            const [FU, aU] = (0, tU.useState)(Ga[0].parts), [pU, nU] = (0, tU.useState)((() => Du(Ga[0].parts))), [NU, dU] = (0, tU.useState)(null), [AU, oU] = (0, tU.useState)(!1), [WU, KU] = (0, tU.useState)(null), [LU, bU] = (0, tU.useState)(!1), [qU, CU] = (0, tU.useState)(null), vU = (0, tU.useRef)(null), iU = Du(FU);
                            (0, tU.useLayoutEffect)((() => {
                              var UU;
                              if (!qU) return;
                              const uU = UU => {
                                  var uU;
                                  return null === (uU = vU.current) || void 0 === uU ? void 0 : uU.querySelector(`[data-focus-key="${UU}"]`)
                                },
                                FU = uU(qU.key);
                              null === (UU = FU && !FU.disabled ? FU : uU(qU.fallback)) || void 0 === UU || UU.focus(), CU(null)
                            }), [qU]);
                            const sU = UU => {
                                aU(UU), nU(Du(UU)), dU(null)
                              },
                              PU = UU => {
                                sU(FU.filter(((uU, FU) => FU !== UU))), CU({
                                  key: `edit-${Math.min(UU,FU.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              hU = (UU, uU) => {
                                const tU = [...FU],
                                  [aU] = tU.splice(UU, 1);
                                tU.splice(UU + uU, 0, aU), sU(tU);
                                CU({
                                  key: `${uU<0?"up":"down"}-${UU+uU}`,
                                  fallback: `edit-${UU+uU}`
                                })
                              };
                            return (0, xU.jsxs)("section", {
                              ref: vU,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, xU.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, xU.jsxs)("div", {
                                  children: [(0, xU.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, xU.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, xU.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Ga.map((UU => (0, xU.jsx)("button", {
                                  type: "button",
                                  className: gU()("DocsVariantChip", {
                                    Active: iU === Du(UU.parts)
                                  }),
                                  onClick: () => {
                                    sU(UU.parts)
                                  },
                                  children: UU.label
                                }, UU.label)))
                              }), (0, xU.jsx)(xa, {
                                parts: FU,
                                className: "DocsTextEditorPreview"
                              }), (0, xU.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, xU.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, xU.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, xU.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [FU.map(((UU, uU) => {
                                      const tU = Ru(UU);
                                      return (0, xU.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, xU.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${uU}`,
                                          "aria-label": `Edit part ${uU+1}, ${Mu[tU]}`,
                                          onClick: () => {
                                            KU(uU)
                                          },
                                          children: [(0, xU.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Mu[tU]
                                          }), (0, xU.jsx)(xa, {
                                            parts: [UU],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== tU && (0, xU.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: wu(UU)
                                          })]
                                        }), (0, xU.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, xU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${uU+1} up`,
                                            "data-focus-key": `up-${uU}`,
                                            disabled: 0 === uU,
                                            onClick: () => {
                                              hU(uU, -1)
                                            },
                                            children: (0, xU.jsx)(eU, {
                                              name: "chevron-up"
                                            })
                                          }), (0, xU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${uU+1} down`,
                                            "data-focus-key": `down-${uU}`,
                                            disabled: uU === FU.length - 1,
                                            onClick: () => {
                                              hU(uU, 1)
                                            },
                                            children: (0, xU.jsx)(eU, {
                                              name: "chevron-down"
                                            })
                                          }), (0, xU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${uU+1}`,
                                            onClick: () => {
                                              PU(uU)
                                            },
                                            children: (0, xU.jsx)(eU, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, uU)
                                    })), 0 === FU.length && (0, xU.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, xU.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: UU => {
                                      "Escape" === UU.key && LU && (UU.stopPropagation(), bU(!1), CU({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, xU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": LU,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        bU(!LU)
                                      },
                                      children: [(0, xU.jsx)(eU, {
                                        name: "plus"
                                      }), "Add a part", (0, xU.jsx)(eU, {
                                        name: LU ? "chevron-up" : "chevron-down"
                                      })]
                                    }), LU && (0, xU.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Pa.map((UU => (0, xU.jsx)("li", {
                                        children: (0, xU.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (UU => {
                                              sU([...FU, Xu[UU]]), bU(!1), KU(FU.length)
                                            })(UU)
                                          },
                                          children: Mu[UU]
                                        })
                                      }, UU)))
                                    })]
                                  })]
                                }), (0, xU.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, xU.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, xU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": AU,
                                      onClick: () => {
                                        oU(!AU)
                                      },
                                      children: [(0, xU.jsx)(eU, {
                                        name: AU ? "check" : "pencil"
                                      }), AU ? "Done" : "Edit"]
                                    })]
                                  }), AU ? (0, xU.jsxs)(xU.Fragment, {
                                    children: [(0, xU.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: pU,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: UU => {
                                        nU(UU.target.value);
                                        const uU = tF(UU.target.value);
                                        dU(uU.error), uU.parts && aU(uU.parts)
                                      }
                                    }), NU && (0, xU.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: NU
                                    })]
                                  }) : (0, xU.jsx)(GU, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${iU})`
                                  })]
                                })]
                              }), null !== WU && WU < FU.length && (0, xU.jsx)(sa, {
                                parts: FU,
                                index: WU,
                                fontAwesomeIcons: uU,
                                onChange: UU => {
                                  ((UU, uU) => {
                                    sU(FU.map(((FU, tU) => tU === UU ? uU : FU)))
                                  })(WU, UU)
                                },
                                qT: () => {
                                  PU(WU), KU(null)
                                },
                                onClose: () => {
                                  KU(null), CU({
                                    key: `edit-${WU}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Ea = FU(6484),
                            ya = FU(6468),
                            ca = FU(6480),
                            za = FU(6489);
                          const Ja = 40,
                            Sa = 800,
                            Za = 150,
                            ja = 8e3,
                            Qa = 2e3;

                          function ra(UU, uU) {
                            return 12 * Math.log2(uU / UU)
                          }

                          function Ia(UU, uU) {
                            return Math.round(UU * 2 ** (uU / 12) * 10) / 10
                          }

                          function ka(UU) {
                            return `${UU} ms`
                          }

                          function Ba(UU) {
                            return `${UU} st`
                          }
                          const Ma = [{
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

                          function Xa(UU) {
                            let {
                              synth: uU,
                              onChange: FU
                            } = UU;
                            const tU = (0, Ea.k)(uU);
                            return (0, xU.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, xU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, xU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, xU.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, xU.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, xU.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, xU.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Ea.g.map((UU => (0, xU.jsx)("button", {
                                      type: "button",
                                      className: gU()("DocsVariantChip", {
                                        Active: uU.waveform === UU
                                      }),
                                      "aria-pressed": uU.waveform === UU,
                                      onClick: () => {
                                        FU({
                                          waveform: UU
                                        })
                                      },
                                      children: UU
                                    }, UU)))
                                  })]
                                }), (0, xU.jsx)(Ua, {
                                  label: "Pitch",
                                  min: 0,
                                  max: ra(Ja, Sa),
                                  step: .1,
                                  value: ra(Ja, uU.pitchHz),
                                  format: () => `${uU.pitchHz} Hz`,
                                  onChange: UU => {
                                    FU({
                                      pitchHz: Ia(Ja, UU)
                                    })
                                  }
                                }), (0, xU.jsx)(Ua, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: uU.syllableMs,
                                  format: ka,
                                  onChange: UU => {
                                    FU({
                                      syllableMs: UU
                                    })
                                  }
                                }), (0, xU.jsx)(Ua, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: uU.volume,
                                  onChange: UU => {
                                    FU({
                                      volume: UU
                                    })
                                  }
                                })]
                              }), (0, xU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, xU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, xU.jsx)(Ua, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: uU.durationMs,
                                  format: ka,
                                  onChange: UU => {
                                    FU({
                                      durationMs: UU
                                    })
                                  }
                                }), (0, xU.jsx)(Ua, {
                                  label: "Fade in",
                                  min: 0,
                                  max: tU.durationMs,
                                  step: 1,
                                  value: tU.attackMs,
                                  format: ka,
                                  onChange: UU => {
                                    FU({
                                      attackMs: UU
                                    })
                                  }
                                }), (0, xU.jsx)(Ua, {
                                  label: "Fade out",
                                  min: 0,
                                  max: tU.durationMs - tU.attackMs,
                                  step: 1,
                                  value: tU.releaseMs,
                                  format: ka,
                                  onChange: UU => {
                                    FU({
                                      releaseMs: UU
                                    })
                                  }
                                }), (0, xU.jsx)(Ua, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: uU.glideSemitones,
                                  format: Ba,
                                  onChange: UU => {
                                    FU({
                                      glideSemitones: UU
                                    })
                                  }
                                }), (0, xU.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, xU.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== uU.lowpassHz,
                                    onChange: UU => {
                                      FU({
                                        lowpassHz: UU.target.checked ? Qa : null
                                      })
                                    }
                                  }), (0, xU.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== uU.lowpassHz && (0, xU.jsx)(Ua, {
                                  label: "Filter",
                                  min: 0,
                                  max: ra(Za, ja),
                                  step: .1,
                                  value: ra(Za, uU.lowpassHz),
                                  format: () => `${uU.lowpassHz} Hz`,
                                  onChange: UU => {
                                    FU({
                                      lowpassHz: Ia(Za, UU)
                                    })
                                  }
                                })]
                              }), (0, xU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, xU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Ma.map((UU => {
                                  let {
                                    key: tU,
                                    label: aU,
                                    max: gU
                                  } = UU;
                                  return (0, xU.jsx)(Ua, {
                                    label: aU,
                                    min: 0,
                                    max: gU,
                                    step: .1,
                                    value: uU.intonation[tU],
                                    format: Ba,
                                    onChange: UU => {
                                      FU({
                                        intonation: {
                                          ...uU.intonation,
                                          [tU]: UU
                                        }
                                      })
                                    }
                                  }, tU)
                                }))]
                              })]
                            })
                          }
                          const Ra = Object.keys(Ea.i),
                            fa = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function la(UU) {
                            var uU;
                            const FU = JSON.stringify((0, Ea.k)(UU));
                            return null !== (uU = Ra.find((UU => JSON.stringify((0, Ea.k)(Ea.i[UU])) === FU))) && void 0 !== uU ? uU : null
                          }

                          function Oa(UU) {
                            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof UU || null === UU) return JSON.stringify(UU);
                            return `{\n${Object.entries(UU).map((UU=>{let[FU,tU]=UU;return`${uU}    ${FU}: ${Oa(tU,`${uU}    `)},`})).join("\n")}\n${uU}}`
                          }

                          function Ta(UU, uU, FU) {
                            const tU = la(UU),
                              aU = [`    line: ${JSON.stringify(uU)},`];
                            return FU && aU.push(`    speakerName: ${JSON.stringify(FU)},`), aU.push("    voice,"), `const voice = ${tU?JSON.stringify(tU):Oa((0,Ea.k)(UU))}\n\napi.setClientOption(playerId, "dialogue", {\n${aU.join("\n")}\n})`
                          }
                          const Ha = 400,
                            ma = 90;
                          let wa = null;

                          function Ya(UU, uU, FU) {
                            return wa ??= new AudioContext, wa.resume(), (0, za.c)(wa, wa.destination, UU, uU, FU, (() => {}))
                          }

                          function Va() {
                            const [UU, uU] = (0, tU.useState)(Ea.i.regular), [FU, aU] = (0, tU.useState)(fa[0]), [pU, nU] = (0, tU.useState)("Innkeeper"), [NU, dU] = (0, tU.useState)(0), AU = ot((UU => UU.volume)), oU = (0, tU.useRef)(null), WU = (0, tU.useRef)(0), KU = (0, tU.useRef)(0), LU = () => {
                              var UU;
                              null === (UU = oU.current) || void 0 === UU || UU.call(oU), oU.current = null
                            };
                            (0, tU.useEffect)((() => () => {
                              var UU;
                              null === (UU = oU.current) || void 0 === UU || UU.call(oU), window.clearTimeout(WU.current)
                            }), []);
                            const bU = (0, tU.useMemo)((() => ({
                                line: FU,
                                speakerName: pU || void 0,
                                voice: UU
                              })), [FU, pU, UU]),
                              qU = (0, tU.useRef)(bU);
                            qU.current = bU;
                            const vU = la(UU),
                              iU = UU => {
                                window.clearTimeout(WU.current), LU();
                                const {
                                  plan: uU,
                                  synth: FU
                                } = (0, ca.c)(UU);
                                FU && (oU.current = Ya(FU, uU.blips, AU)), dU((UU => UU + 1))
                              },
                              sU = Ta(UU, FU, pU);
                            return (0, xU.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, xU.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, xU.jsxs)("div", {
                                  children: [(0, xU.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, xU.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, xU.jsx)(CU, {
                                  text: sU,
                                  label: "Copy code"
                                })]
                              }), (0, xU.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ra.map((UU => (0, xU.jsx)("button", {
                                  type: "button",
                                  className: gU()("DocsVariantChip", {
                                    Active: vU === UU
                                  }),
                                  "aria-pressed": vU === UU,
                                  onClick: () => {
                                    (UU => {
                                      const FU = Ea.i[UU];
                                      uU(FU), iU({
                                        ...bU,
                                        voice: FU
                                      })
                                    })(UU)
                                  },
                                  children: UU
                                }, UU))), !vU && (0, xU.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, xU.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, xU.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, xU.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, xU.jsx)(ya.c, {
                                      display: bU
                                    }, NU)
                                  }), (0, xU.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: UU => {
                                      UU.preventDefault(), iU(bU)
                                    },
                                    children: [(0, xU.jsx)("input", {
                                      value: FU,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: UU => {
                                        aU(UU.target.value)
                                      }
                                    }), (0, xU.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, xU.jsx)(eU, {
                                        name: "play"
                                      }), (0, xU.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, xU.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: fa.map((UU => (0, xU.jsx)("button", {
                                      type: "button",
                                      className: gU()("DocsVariantChip", {
                                        Active: FU === UU
                                      }),
                                      onClick: () => {
                                        var uU;
                                        aU(uU = UU), iU({
                                          ...bU,
                                          line: uU
                                        })
                                      },
                                      children: UU
                                    }, UU)))
                                  }), (0, xU.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, xU.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, xU.jsx)("input", {
                                      value: pU,
                                      placeholder: "No name",
                                      onChange: UU => {
                                        nU(UU.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, xU.jsx)(Xa, {
                                  synth: UU,
                                  onChange: FU => {
                                    const tU = {
                                      ...UU,
                                      ...FU
                                    };
                                    uU(tU);
                                    const aU = {
                                        ...bU,
                                        voice: tU
                                      },
                                      gU = performance.now();
                                    if (gU - KU.current >= ma) {
                                      KU.current = gU, LU();
                                      const UU = (0, ca.c)(aU).plan.blips[0];
                                      UU && (oU.current = Ya((0, Ea.k)(tU), [{
                                        ...UU,
                                        atMs: 0
                                      }], AU))
                                    }
                                    window.clearTimeout(WU.current), WU.current = window.setTimeout((() => {
                                      iU(qU.current)
                                    }), Ha)
                                  }
                                })]
                              }), (0, xU.jsx)(GU, {
                                code: sU,
                                lang: "ts"
                              })]
                            })
                          }
                          var Da = FU(6497);
                          const Ug = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            ug = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Fg = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${ug}`, "g"), Da.o],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Da.o]
                            ];

                          function tg(UU) {
                            return `${UU.pageId}#${UU.anchor}`
                          }
                          let ag, gg, pg;

                          function ng(UU) {
                            const uU = (0, PU.g)(UU),
                              FU = new Set;
                            for (const [, , tU] of uU.matchAll(PU.d)) {
                              const UU = tU.startsWith("#") ? RU(tU) : null,
                                uU = UU ? tg({
                                  pageId: UU.page.id,
                                  anchor: UU.anchor
                                }) : null;
                              null !== uU && (ag || (ag = new Set(rU.flatMap((UU => cU(UU.layout) ? MU(UU).sections.map((uU => tg({
                                pageId: UU.id,
                                anchor: uU.heading.anchor
                              }))) : [])))), ag).has(uU) && FU.add(uU)
                            }
                            for (const [, , tU] of uU.matchAll(Ug)) {
                              const UU = Wu(tU);
                              UU && FU.add(tg(UU))
                            }
                            return FU
                          }

                          function Ng(UU, uU) {
                            const FU = new Set,
                              tU = function(UU) {
                                return UU.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(UU);
                            for (const [, aU] of tU.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) FU.add(aU);
                            for (const [aU, gU] of Fg)
                              for (const [, UU] of(0, Da.e)(tU, aU, gU)) uU.has(UU) && FU.add(UU);
                            return FU
                          }

                          function dg(UU, uU, FU, tU) {
                            const aU = UU.get(uU);
                            aU ? !tU && aU.some((UU => UU.pageId === FU.pageId)) || aU.push(FU) : UU.set(uU, [FU])
                          }
                          const Ag = /^[A-Za-z_$][\w$]*$/;

                          function og(UU) {
                            return Ag.test(UU.name) ? UU.name : "options"
                          }

                          function Wg(UU, uU) {
                            const FU = UU.params.map(og).join(", ");
                            return uU ? `${UU.name} = (${FU}) => {\n\t\n}` : `api.${UU.name}(${FU})`
                          }

                          function Kg(UU) {
                            let {
                              method: uU,
                              isCallback: FU
                            } = UU;
                            return (0, xU.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, xU.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [FU ? (0, xU.jsxs)(xU.Fragment, {
                                  children: [(0, xU.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: uU.name
                                  }), (0, xU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, xU.jsxs)(xU.Fragment, {
                                  children: [(0, xU.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, xU.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: uU.name
                                  }), (0, xU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), uU.params.map(((UU, FU) => (0, xU.jsxs)(tU.Fragment, {
                                  children: [FU > 0 && (0, xU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, xU.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${uU.name}-${og(UU)}`,
                                    children: UU.name
                                  })]
                                }, UU.name))), (0, xU.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: FU ? ") => " : ")"
                                }), FU && !uU.returns && (0, xU.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), uU.returns && uU.returns.type && (0, xU.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!FU && (0, xU.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, xU.jsx)(Eu, {
                                  type: uU.returns.type
                                })]
                              })]
                            })
                          }

                          function xg(UU) {
                            let {
                              title: uU,
                              references: FU
                            } = UU;
                            const aU = (0, tU.useContext)(xu);
                            return (0, xU.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, xU.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: uU
                              }), FU.map((UU => (0, xU.jsx)(pU.c, {
                                to: lU(aU, kU(UU.pageId), UU.anchor),
                                children: UU.label
                              }, `${UU.pageId}#${UU.anchor}`)))]
                            })
                          }

                          function Lg(UU) {
                            var uU, FU;
                            let {
                              pageId: tU,
                              anchor: aU
                            } = UU;
                            const gU = tg({
                                pageId: tU,
                                anchor: aU
                              }),
                              pU = null !== (uU = function() {
                                if (!pg) {
                                  pg = new Map;
                                  const tU = new Set(rU.filter((UU => "callbacks" === UU.layout)).flatMap((UU => MU(UU).sections.map((UU => UU.heading.text)))));
                                  for (const aU of rU)
                                    if ("article" === aU.layout || "snippets" === aU.layout)
                                      for (const gU of (0, PU.x)(MU(aU)))
                                        for (const {
                                            code: pU
                                          }
                                          of(0, PU.k)(gU.blocks))
                                          for (const nU of Ng(pU, tU)) {
                                            const tU = ou().get(nU);
                                            if (tU) {
                                              var UU, uU, FU;
                                              const pU = {
                                                pageId: aU.id,
                                                anchor: null !== (UU = null === (uU = gU.heading) || void 0 === uU ? void 0 : uU.anchor) && void 0 !== UU ? UU : "",
                                                label: null !== (FU = aU.navTitle) && void 0 !== FU ? FU : aU.title
                                              };
                                              dg(pg, tg(tU), pU, !1)
                                            }
                                          }
                                }
                                return pg
                              }().get(gU)) && void 0 !== uU ? uU : [],
                              nU = null !== (FU = function() {
                                if (!gg) {
                                  gg = new Map;
                                  const UU = kU("changelog");
                                  for (const uU of MU(UU).sections) {
                                    const FU = new Set(uU.blocks.flatMap((UU => [...ng(UU)])));
                                    for (const tU of FU) {
                                      const FU = {
                                        pageId: UU.id,
                                        anchor: uU.heading.anchor,
                                        label: uU.heading.text
                                      };
                                      dg(gg, tU, FU, !0)
                                    }
                                  }
                                }
                                return gg
                              }().get(gU)) && void 0 !== FU ? FU : [];
                            return 0 === pU.length && 0 === nU.length ? null : (0, xU.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [pU.length > 0 && (0, xU.jsx)(xg, {
                                title: "Used in",
                                references: pU
                              }), nU.length > 0 && (0, xU.jsx)(xg, {
                                title: "Changelog",
                                references: nU
                              })]
                            })
                          }

                          function eg(UU) {
                            let {
                              method: uU,
                              pageId: FU,
                              anchor: tU,
                              isCallback: aU
                            } = UU;
                            const gU = aU ? void 0 : nu().get(uU.name),
                              pU = uU.description.length > 0 || null === gU || void 0 === gU || !gU.description ? uU.description : (0, PU.F)(gU.description);
                            return (0, xU.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, xU.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, xU.jsx)(dF, {
                                  level: 2,
                                  text: uU.name,
                                  anchor: tU,
                                  className: "DocsCardTitle"
                                }), (0, xU.jsx)(CU, {
                                  text: Wg(uU, aU),
                                  label: aU ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, xU.jsx)(Kg, {
                                method: uU,
                                isCallback: aU
                              }), gU && null !== gU.deprecation && (0, xU.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, xU.jsx)("strong", {
                                  children: "Deprecated"
                                }), gU.deprecation && (0, xU.jsxs)(xU.Fragment, {
                                  children: [": ", (0, xU.jsx)(Gu, {
                                    text: (nU = gU.deprecation, (0, Da.w)(nU, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Da.l)("`\\w"), (UU => {
                                      let [uU] = UU;
                                      return ou().has(uU) ? `\`${uU}\`` : uU
                                    })))
                                  })]
                                })]
                              }), pU.length > 0 && (0, xU.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, xU.jsx)(KF, {
                                  blocks: pU
                                })
                              }), uU.params.length > 0 && (0, xU.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, xU.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, xU.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: uU.params.map((UU => (0, xU.jsxs)("div", {
                                    id: `${uU.name}-${og(UU)}`,
                                    className: "DocsParam",
                                    children: [(0, xU.jsxs)("dt", {
                                      children: [(0, xU.jsx)("code", {
                                        className: "DocsParamName",
                                        children: UU.name
                                      }), (0, xU.jsx)(Eu, {
                                        type: UU.type
                                      })]
                                    }), UU.description && (0, xU.jsx)("dd", {
                                      children: (0, xU.jsx)(Gu, {
                                        text: UU.description
                                      })
                                    })]
                                  }, UU.name)))
                                })]
                              }), uU.returns && (uU.returns.type || uU.returns.description.length > 0) && (0, xU.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, xU.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, xU.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [uU.returns.type && (0, xU.jsx)(Eu, {
                                    type: uU.returns.type
                                  }), uU.returns.description.length > 0 && (0, xU.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, xU.jsx)(KF, {
                                      blocks: uU.returns.description
                                    })
                                  })]
                                })]
                              }), (0, xU.jsx)(Lg, {
                                pageId: FU,
                                anchor: tU
                              })]
                            });
                            var nU
                          }

                          function bg(UU) {
                            var uU;
                            return null !== UU.defaultValue && "undefined" !== UU.defaultValue ? UU.defaultValue : null !== (uU = UU.example) && void 0 !== uU ? uU : "value"
                          }

                          function qg(UU) {
                            let {
                              setting: uU,
                              pageId: FU,
                              anchor: tU,
                              setterSnippet: aU
                            } = UU;
                            const gU = null === uU.defaultValue ? null : qu(uU.defaultValue);
                            return (0, xU.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, xU.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, xU.jsx)(dF, {
                                  level: 2,
                                  text: uU.name,
                                  anchor: tU,
                                  className: "DocsCardTitle"
                                }), (0, xU.jsx)(CU, {
                                  text: aU(uU.name, bg(uU)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, xU.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, xU.jsxs)("div", {
                                  children: [(0, xU.jsx)("dt", {
                                    children: "Type"
                                  }), (0, xU.jsx)("dd", {
                                    children: (0, xU.jsx)(Eu, {
                                      type: uU.type
                                    })
                                  })]
                                }), null !== uU.defaultValue && (0, xU.jsxs)("div", {
                                  children: [(0, xU.jsx)("dt", {
                                    children: "Default"
                                  }), (0, xU.jsx)("dd", {
                                    children: (0, xU.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [gU && (0, xU.jsx)(Cu, {
                                        colour: gU
                                      }), uU.defaultValue]
                                    })
                                  })]
                                }), null !== uU.example && (0, xU.jsxs)("div", {
                                  children: [(0, xU.jsx)("dt", {
                                    children: "Example"
                                  }), (0, xU.jsx)("dd", {
                                    children: (0, xU.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: uU.example
                                    })
                                  })]
                                })]
                              }), uU.description.length > 0 && (0, xU.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, xU.jsx)(KF, {
                                  blocks: uU.description
                                })
                              }), (0, xU.jsx)(Lg, {
                                pageId: FU,
                                anchor: tU
                              })]
                            })
                          }

                          function Cg(UU) {
                            let {
                              section: uU
                            } = UU;
                            return (0, xU.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, xU.jsx)(dF, {
                                level: 2,
                                text: uU.heading.text,
                                anchor: uU.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, xU.jsx)("div", {
                                className: "DocsProse",
                                children: (0, xU.jsx)(KF, {
                                  blocks: uU.blocks
                                })
                              })]
                            })
                          }

                          function vg(UU) {
                            let {
                              section: uU
                            } = UU;
                            return (0, xU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, xU.jsx)(dF, {
                                level: uU.heading.level,
                                text: uU.heading.text,
                                anchor: uU.heading.anchor
                              }), (0, xU.jsx)(KF, {
                                blocks: uU.blocks
                              })]
                            })
                          }
                          const ig = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function sg(UU) {
                            let {
                              page: uU,
                              section: FU
                            } = UU;
                            if ("methods" === uU.layout || "callbacks" === uU.layout) return (0, xU.jsx)(eg, {
                              method: GF(FU),
                              pageId: uU.id,
                              anchor: FU.heading.anchor,
                              isCallback: "callbacks" === uU.layout
                            });
                            if ("settings" === uU.layout) {
                              const UU = function(UU) {
                                const uU = {
                                  name: UU.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const tU of UU.blocks) {
                                  var FU;
                                  if (sF(tU)) continue;
                                  const UU = "paragraph" === tU.kind ? tU.text.match(PF) : null;
                                  if (!UU) {
                                    uU.description.push(tU);
                                    continue
                                  }
                                  const aU = null !== (FU = iF(UU[2])) && void 0 !== FU ? FU : UU[2];
                                  "Type" === UU[1] ? uU.type = aU : "Default" === UU[1] ? uU.defaultValue = aU : "" !== aU && (uU.example = aU)
                                }
                                return uU.type ? uU : null
                              }(FU);
                              if (UU) return (0, xU.jsx)(qg, {
                                setting: UU,
                                pageId: uU.id,
                                anchor: FU.heading.anchor,
                                setterSnippet: uU.setterSnippet
                              })
                            }
                            return "snippets" === uU.layout ? (0, xU.jsx)(Cg, {
                              section: FU
                            }) : "changelog" === uU.layout ? (0, xU.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, xU.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, xU.jsx)(dF, {
                                  level: 2,
                                  text: FU.heading.text,
                                  anchor: FU.heading.anchor
                                })
                              }), (0, xU.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, xU.jsx)(KF, {
                                  blocks: hF(FU.blocks)
                                })
                              })]
                            }) : uU.gallery ? (0, xU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, xU.jsx)(dF, {
                                level: FU.heading.level,
                                text: FU.heading.text,
                                anchor: FU.heading.anchor
                              }), (0, xU.jsx)(yt, {
                                kind: uU.gallery,
                                content: MU(uU),
                                blocks: FU.blocks
                              })]
                            }) : (0, xU.jsx)(vg, {
                              section: FU
                            })
                          }

                          function Gg(UU) {
                            let {
                              page: uU,
                              onTocChange: FU
                            } = UU;
                            const aU = MU(uU),
                              [gU, pU] = (0, tU.useState)(""),
                              nU = "article" !== uU.layout,
                              NU = eF(uU.gallery) ? uU.gallery : null,
                              dU = null !== NU,
                              AU = gU.trim().toLowerCase(),
                              oU = (0, tU.useRef)(null),
                              WU = (0, tU.useCallback)((UU => {
                                var uU;
                                null === (uU = oU.current) || void 0 === uU || uU.preview(UU)
                              }), []),
                              KU = (0, tU.useMemo)((() => {
                                if (!uU.hasParticlePlayground) return [];
                                const UU = zF(aU.intro).find((UU => "names" === UU.kind && !UU.names.some((UU => null !== BF(UU.name)))));
                                return "names" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.names.map((UU => UU.name)) : []
                              }), [uU, aU]),
                              LU = (0, tU.useMemo)((() => {
                                if (!uU.hasTextPlayground) return [];
                                const UU = aU.sections.flatMap((UU => UU.blocks.flatMap((UU => {
                                  var uU;
                                  return (null !== (uU = cF(UU)) && void 0 !== uU ? uU : []).flatMap((UU => Bu(UU.name) ? [UU.name] : []))
                                }))));
                                return [...new Set(UU)]
                              }), [uU, aU]),
                              eU = (0, tU.useMemo)((() => AU ? aU.sections.filter((UU => function(UU, uU) {
                                return !!UU.heading.text.toLowerCase().includes(uU) || UU.blocks.some((UU => (0, PU.g)(UU).toLowerCase().includes(uU)))
                              }(UU, AU))) : aU.sections), [aU, AU]),
                              bU = (0, tU.useMemo)((() => function(UU, uU) {
                                return "article" !== UU.layout ? uU.map((UU => ({
                                  anchor: UU.heading.anchor,
                                  text: UU.heading.text,
                                  level: 2
                                }))) : uU.flatMap((UU => {
                                  const uU = UU.blocks.flatMap((UU => "heading" === UU.kind && 3 === UU.level ? [{
                                    anchor: UU.anchor,
                                    text: UU.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: UU.heading.anchor,
                                    text: UU.heading.text,
                                    level: 2
                                  }, ...uU]
                                }))
                              }(uU, eU)), [uU, eU]);
                            return (0, tU.useEffect)((() => {
                              FU(bU)
                            }), [bU, FU]), (0, xU.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, xU.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, xU.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: aU.title || uU.title
                                }), (0, xU.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: uU.summary
                                }), (0, xU.jsx)(wt, {
                                  page: uU
                                }), nU && (0, xU.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, xU.jsxs)("span", {
                                    children: [(0, xU.jsx)("strong", {
                                      children: aU.sections.length
                                    }), " ", ig[uU.layout]]
                                  })
                                })]
                              }), "" === uU.slug && (0, xU.jsx)(zt, {}), NU && (0, xU.jsx)(jt, {
                                kind: NU
                              }, NU), uU.hasParticlePlayground && (0, xU.jsx)(da, {
                                ref: oU,
                                textures: KU
                              }), !dU && aU.intro.length > 0 && (0, xU.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: uU.gallery ? (0, xU.jsx)(qt.Provider, {
                                  value: uU.hasParticlePlayground ? WU : null,
                                  children: (0, xU.jsx)(yt, {
                                    kind: uU.gallery,
                                    content: aU,
                                    blocks: aU.intro
                                  })
                                }) : (0, xU.jsx)(KF, {
                                  blocks: hF(aU.intro)
                                })
                              }), uU.hasTextPlayground && (0, xU.jsx)(ha, {
                                fontAwesomeIcons: LU
                              }), uU.hasVoicePlayground && (0, xU.jsx)(Va, {}), uU.childPageIds && (0, xU.jsx)(zt, {
                                cards: uU.childPageIds.map((UU => ({
                                  pageId: UU
                                }))),
                                label: uU.title
                              }), nU && (0, xU.jsx)(CF, {
                                className: "DocsFilterBar",
                                value: gU,
                                placeholder: `Filter ${aU.sections.length} ${ig[uU.layout]}\u2026`,
                                label: `Filter ${ig[uU.layout]}`,
                                onChange: pU,
                                count: AU ? {
                                  visible: eU.length,
                                  total: aU.sections.length
                                } : null
                              }), !dU && (0, xU.jsxs)("div", {
                                className: `DocsSections Layout-${uU.layout}`,
                                children: [eU.map((UU => (0, xU.jsx)(sg, {
                                  page: uU,
                                  section: UU
                                }, UU.heading.anchor))), 0 === eU.length && (0, xU.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", ig[uU.layout], " match \u201c", gU, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Pg = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function hg(UU) {
                            let {
                              entry: uU,
                              isActive: FU,
                              onNavigate: tU,
                              label: aU,
                              children: pU
                            } = UU;
                            return (0, xU.jsx)("a", {
                              href: `#${uU.anchor}`,
                              "aria-label": aU,
                              className: gU()(`Level${uU.level}`, {
                                Active: FU
                              }),
                              "aria-current": FU ? "location" : void 0,
                              onClick: UU => {
                                UU.preventDefault(), tU(uU.anchor)
                              },
                              children: pU
                            })
                          }

                          function Eg(UU) {
                            let {
                              toc: uU,
                              activeAnchor: FU,
                              onNavigate: aU
                            } = UU;
                            const pU = Math.max(0, uU.findIndex((UU => UU.anchor === FU))),
                              nU = (0, tU.useRef)(null),
                              NU = (0, tU.useRef)(!1);
                            (0, tU.useEffect)((() => {
                              var UU, FU;
                              const tU = null === (UU = nU.current) || void 0 === UU ? void 0 : UU.closest(".DocsToc"),
                                aU = null === (FU = nU.current) || void 0 === FU ? void 0 : FU.querySelector(".DocsTimelineNotch.Active");
                              if (!tU || !aU) return;
                              let gU = 0;
                              if (pU === uU.length - 1) gU = tU.scrollHeight;
                              else if (pU > 0) {
                                const UU = tU.getBoundingClientRect(),
                                  uU = aU.getBoundingClientRect();
                                gU = tU.scrollTop + uU.top + uU.height / 2 - (UU.top + tU.clientHeight / 2)
                              }
                              tU.scrollTo({
                                top: gU,
                                behavior: NU.current ? "smooth" : "auto"
                              }), NU.current = !0
                            }), [pU, uU.length]);
                            const dU = [];
                            return uU.forEach(((UU, uU) => {
                              var FU, tU, aU;
                              const gU = function(UU) {
                                  const uU = UU.trim().match(Pg);
                                  return uU ? {
                                    day: uU[1],
                                    month: `${uU[2]} ${uU[3]}`
                                  } : null
                                }(UU.text),
                                pU = null !== (FU = null === gU || void 0 === gU ? void 0 : gU.month) && void 0 !== FU ? FU : null;
                              null !== pU && (null === (tU = dU.at(-1)) || void 0 === tU ? void 0 : tU.month) === pU || dU.push({
                                month: pU,
                                entries: []
                              }), dU.at(-1).entries.push({
                                entry: UU,
                                day: null !== (aU = null === gU || void 0 === gU ? void 0 : gU.day) && void 0 !== aU ? aU : null,
                                index: uU
                              })
                            })), (0, xU.jsx)("ol", {
                              ref: nU,
                              className: "DocsTimeline",
                              children: dU.map((UU => {
                                let {
                                  month: uU,
                                  entries: FU
                                } = UU;
                                return (0, xU.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [uU && (0, xU.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: uU
                                  }), (0, xU.jsx)("ol", {
                                    children: FU.map((UU => {
                                      let {
                                        entry: uU,
                                        day: FU,
                                        index: tU
                                      } = UU;
                                      return (0, xU.jsx)("li", {
                                        className: gU()("DocsTimelineNotch", {
                                          Passed: tU < pU,
                                          Active: tU === pU
                                        }),
                                        children: (0, xU.jsx)(hg, {
                                          entry: uU,
                                          isActive: tU === pU,
                                          onNavigate: aU,
                                          label: uU.text,
                                          children: (0, xU.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== FU && void 0 !== FU ? FU : uU.text
                                          })
                                        })
                                      }, uU.anchor)
                                    }))
                                  })]
                                }, FU[0].entry.anchor)
                              }))
                            })
                          }

                          function yg(UU) {
                            let {
                              isChangelog: uU,
                              toc: FU,
                              activeAnchor: tU,
                              onNavigate: aU
                            } = UU;
                            return 0 === FU.length ? null : (0, xU.jsxs)(xU.Fragment, {
                              children: [(0, xU.jsx)("div", {
                                className: "DocsTocTitle",
                                children: uU ? "Updates" : "On this page"
                              }), uU ? (0, xU.jsx)(Eg, {
                                toc: FU,
                                activeAnchor: tU,
                                onNavigate: aU
                              }) : (0, xU.jsx)("ul", {
                                children: FU.map((UU => (0, xU.jsx)("li", {
                                  children: (0, xU.jsx)(hg, {
                                    entry: UU,
                                    isActive: UU.anchor === tU,
                                    onNavigate: aU,
                                    children: UU.text.replace(/`/g, "")
                                  })
                                }, UU.anchor)))
                              })]
                            })
                          }
                          const cg = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            zg = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Jg = 20,
                            Sg = 10,
                            Zg = 40,
                            jg = 120;
                          let Qg;

                          function rg(UU) {
                            const uU = UU.gallery;
                            if (!uU) return [];
                            if (eF(uU)) return function(UU) {
                              return qF(UU).entries.map((UU => UU.name))
                            }(uU).map((FU => ({
                              page: UU,
                              anchor: SF(uU, FU),
                              title: FU,
                              kind: zg[uU],
                              text: "",
                              listedUnder: UU.title
                            })));
                            const FU = MU(UU);
                            return (0, PU.x)(FU).flatMap((tU => {
                              const aU = tU.heading ? `${UU.title} \u203a ${tU.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : UU.title;
                              return jF(uU, FU, tU.blocks).flatMap((FU => "names" !== FU.kind ? [] : FU.names.map((tU => {
                                const gU = FU.isSongs ? "Song" : zg[uU];
                                return {
                                  page: UU,
                                  anchor: tU.anchor,
                                  title: tU.name,
                                  kind: gU,
                                  text: "",
                                  listedUnder: aU
                                }
                              }))))
                            }))
                          }

                          function Ig(UU, uU, FU) {
                            const tU = UU.title.toLowerCase();
                            let aU = 0;
                            if (tU === uU) aU = 100;
                            else if (tU.startsWith(uU)) aU = 80;
                            else if (tU.includes(uU)) aU = 60;
                            else if (FU.every((UU => tU.includes(UU)))) aU = 45;
                            else {
                              if (!UU.text.toLowerCase().includes(uU)) return 0;
                              aU = 20
                            }
                            return aU - Math.min(tU.length / 10, 9) + ("Page" === UU.kind ? 8 : "Method" === UU.kind ? 3 : 0) - (UU.listedUnder ? Jg : 0)
                          }

                          function kg(UU, uU) {
                            const FU = UU.toLowerCase().indexOf(uU),
                              tU = Math.max(0, FU - jg / 3);
                            return `${tU>0?"\u2026":""}${UU.slice(tU,tU+jg)}${tU+jg<UU.length?"\u2026":""}`
                          }

                          function Bg(UU) {
                            let {
                              text: uU,
                              query: FU
                            } = UU;
                            const tU = FU ? uU.toLowerCase().indexOf(FU) : -1;
                            return -1 === tU ? (0, xU.jsx)(xU.Fragment, {
                              children: uU
                            }) : (0, xU.jsxs)(xU.Fragment, {
                              children: [uU.slice(0, tU), (0, xU.jsx)("mark", {
                                children: uU.slice(tU, tU + FU.length)
                              }), uU.slice(tU + FU.length)]
                            })
                          }

                          function Mg(UU) {
                            let {
                              basePath: uU,
                              onClose: FU
                            } = UU;
                            const aU = (0, nU.x)(),
                              [pU, NU] = (0, tU.useState)(""),
                              [dU, AU] = (0, tU.useState)(0),
                              oU = (0, tU.useRef)(null),
                              WU = (0, tU.useRef)(null),
                              KU = pU.trim().toLowerCase(),
                              LU = (0, tU.useMemo)((() => {
                                const UU = (Qg || (Qg = rU.flatMap((UU => {
                                  const uU = MU(UU);
                                  return [{
                                    page: UU,
                                    anchor: "",
                                    title: UU.title,
                                    kind: "Page",
                                    text: UU.summary
                                  }, ...uU.sections.flatMap((uU => {
                                    const FU = uU.blocks.filter((UU => "paragraph" === UU.kind)).map(PU.g).join(" ").replace(/[`*]/g, ""),
                                      tU = {
                                        page: UU,
                                        anchor: uU.heading.anchor,
                                        title: uU.heading.text.replace(/`/g, ""),
                                        kind: cg[UU.layout],
                                        text: FU
                                      },
                                      aU = uU.blocks.flatMap((uU => "article" === UU.layout && "heading" === uU.kind && 3 === uU.level ? [{
                                        page: UU,
                                        anchor: uU.anchor,
                                        title: uU.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: tU.title
                                      }] : []));
                                    return [tU, ...aU]
                                  })), ...rg(UU)]
                                }))), Qg);
                                if (!KU) return UU.filter((UU => "Page" === UU.kind));
                                const uU = KU.split(/\s+/);
                                let FU = 0;
                                return UU.map((UU => ({
                                  entry: UU,
                                  score: Ig(UU, KU, uU)
                                }))).filter((UU => UU.score > 0)).sort(((UU, uU) => uU.score - UU.score)).filter((UU => !UU.entry.listedUnder || (FU++, FU <= Sg))).slice(0, Zg).map((UU => UU.entry))
                              }), [KU]);
                            (0, tU.useEffect)((() => {
                              AU(0)
                            }), [KU]), (0, tU.useEffect)((() => {
                              const UU = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === UU || void 0 === UU || UU.focus()
                              }
                            }), []), (0, tU.useEffect)((() => {
                              var UU, uU;
                              null === (UU = oU.current) || void 0 === UU || null === (uU = UU.querySelector(".Active")) || void 0 === uU || uU.scrollIntoView({
                                block: "nearest"
                              })
                            }), [dU]);
                            const bU = UU => {
                              aU(lU(uU, UU.page, UU.anchor)), FU()
                            };
                            return (0, xU.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: UU => {
                                UU.target === UU.currentTarget && FU()
                              },
                              children: (0, xU.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: UU => {
                                  UU.target !== WU.current && UU.preventDefault()
                                },
                                onKeyDown: UU => {
                                  if ("Escape" === UU.key) FU();
                                  else if ("Tab" === UU.key) {
                                    var uU;
                                    UU.preventDefault(), null === (uU = WU.current) || void 0 === uU || uU.focus()
                                  }
                                },
                                children: [(0, xU.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, xU.jsx)(eU, {
                                    name: "magnifying-glass"
                                  }), (0, xU.jsx)("input", {
                                    ref: WU,
                                    autoFocus: !0,
                                    value: pU,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": LU.length > 0 ? `DocsSearchResult-${dU}` : void 0,
                                    onChange: UU => {
                                      NU(UU.target.value)
                                    },
                                    onKeyDown: UU => {
                                      if ("ArrowDown" === UU.key || "ArrowUp" === UU.key) {
                                        UU.preventDefault();
                                        const uU = "ArrowDown" === UU.key ? 1 : -1;
                                        AU((dU + uU + LU.length) % Math.max(LU.length, 1))
                                      } else "Enter" === UU.key && LU[dU] && bU(LU[dU])
                                    }
                                  }), (0, xU.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, xU.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: oU,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!KU && (0, xU.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), LU.map(((UU, uU) => {
                                    var FU;
                                    return (0, xU.jsxs)("li", {
                                      id: `DocsSearchResult-${uU}`,
                                      role: "option",
                                      "aria-selected": uU === dU,
                                      className: gU()("DocsSearchResult", {
                                        Active: uU === dU
                                      }),
                                      onMouseMove: () => {
                                        AU(uU)
                                      },
                                      onClick: () => {
                                        bU(UU)
                                      },
                                      children: [(0, xU.jsx)(eU, {
                                        name: UU.page.icon
                                      }), (0, xU.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, xU.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, xU.jsx)(Bg, {
                                            text: UU.title,
                                            query: KU
                                          })
                                        }), UU.text && (0, xU.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, xU.jsx)(Bg, {
                                            text: kg(UU.text, KU),
                                            query: KU
                                          })
                                        })]
                                      }), (0, xU.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === UU.kind ? "Page" : null !== (FU = UU.listedUnder) && void 0 !== FU ? FU : `${UU.kind} \xb7 ${UU.page.title}`
                                      })]
                                    }, `${UU.page.id}#${UU.anchor}`)
                                  })), KU && 0 === LU.length && (0, xU.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", pU, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Xg(UU, uU) {
                            if (uU < 10) return `${UU.toFixed(1)}s`;
                            const FU = Math.floor(UU);
                            return `${Math.floor(FU/60)}:${String(FU%60).padStart(2,"0")}`
                          }

                          function Rg() {
                            const UU = ot((UU => UU.track)),
                              uU = ot((UU => UU.volume)),
                              [FU, aU] = (0, tU.useState)(0),
                              pU = (0, tU.useRef)(ut);
                            if ((0, tU.useEffect)((() => {
                                if (!UU) return;
                                if (aU(Lt()), "playing" !== UU.status) return;
                                let uU = 0;
                                const FU = () => {
                                  aU(Lt()), uU = requestAnimationFrame(FU)
                                };
                                return uU = requestAnimationFrame(FU), () => {
                                  cancelAnimationFrame(uU)
                                }
                              }), [UU]), !UU) return null;
                            const nU = "paused" !== UU.status,
                              NU = Math.min(FU, UU.duration);
                            return (0, xU.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, xU.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, xU.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": nU ? `Pause ${UU.name}` : `Play ${UU.name}`,
                                  onClick: xt,
                                  children: (0, xU.jsx)(eU, {
                                    name: nU ? "pause" : "play"
                                  })
                                }), (0, xU.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, xU.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, xU.jsx)("code", {
                                      children: UU.name
                                    }), (0, xU.jsx)("span", {
                                      children: UU.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, xU.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, xU.jsx)("span", {
                                      children: Xg(NU, UU.duration)
                                    }), (0, xU.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: UU.duration || 1,
                                      step: .01,
                                      value: NU,
                                      disabled: 0 === UU.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Xg(NU,UU.duration)} of ${Xg(UU.duration,UU.duration)}`,
                                      onChange: UU => {
                                        const uU = Number(UU.target.value);
                                        ! function(UU) {
                                          var uU;
                                          nt = UU, null === (uU = gt) || void 0 === uU || uU.seek(UU)
                                        }(uU), aU(uU)
                                      }
                                    }), (0, xU.jsx)("span", {
                                      children: UU.duration > 0 ? Xg(UU.duration, UU.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, xU.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, xU.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === uU ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === uU ? et(pU.current) : (pU.current = uU, et(0))
                                    },
                                    children: (0, xU.jsx)(eU, {
                                      name: "volume",
                                      className: gU()({
                                        Muted: 0 === uU
                                      })
                                    })
                                  }), (0, xU.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: uU,
                                    "aria-label": "Volume",
                                    onChange: UU => {
                                      et(Number(UU.target.value))
                                    }
                                  })]
                                }), (0, xU.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var uU;
                                    null === (uU = document.querySelector(`[data-docs-track="${CSS.escape(Ft(UU.name,UU.isSong))}"]`)) || void 0 === uU || uU.focus(), bt()
                                  },
                                  children: (0, xU.jsx)(eU, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var fg = FU(34);
                          const lg = "docsTheme",
                            Og = window.matchMedia("(prefers-color-scheme: light)");

                          function Tg(UU) {
                            let {
                              theme: uU,
                              onChange: FU
                            } = UU;
                            const tU = "dark" === uU ? "light" : "dark";
                            return (0, xU.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${tU} theme`,
                              title: `Switch to ${tU} theme`,
                              onClick: () => {
                                FU(tU)
                              },
                              children: (0, xU.jsx)(eU, {
                                name: "dark" === uU ? "moon" : "sun"
                              })
                            })
                          }
                          const Hg = "https://github.com/Bloxdy/code-api",
                            mg = "https://discord.gg/playbloxd",
                            wg = 180,
                            Yg = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Vg(UU) {
                            let {
                              basePath: uU,
                              activePageId: FU,
                              onNavigate: tU
                            } = UU;
                            return (0, xU.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: IU.map((UU => (0, xU.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, xU.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: UU.title
                                }), UU.pageIds.map((UU => {
                                  var aU;
                                  const nU = kU(UU);
                                  return (0, xU.jsxs)(pU.c, {
                                    to: lU(uU, nU),
                                    className: gU()("DocsNavLink", {
                                      Active: nU.id === FU
                                    }),
                                    "aria-current": nU.id === FU ? "page" : void 0,
                                    onClick: tU,
                                    children: [(0, xU.jsx)(eU, {
                                      name: nU.icon
                                    }), (0, xU.jsx)("span", {
                                      children: null !== (aU = nU.navTitle) && void 0 !== aU ? aU : nU.title
                                    })]
                                  }, nU.id)
                                }))]
                              }, UU.title)))
                            })
                          }

                          function Dg(UU) {
                            let {
                              basePath: uU,
                              pageId: FU
                            } = UU;
                            const tU = IU.flatMap((UU => UU.pageIds)),
                              aU = tU.indexOf(FU),
                              gU = aU > 0 ? kU(tU[aU - 1]) : null,
                              nU = aU < tU.length - 1 ? kU(tU[aU + 1]) : null;
                            return (0, xU.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [gU ? (0, xU.jsxs)(pU.c, {
                                className: "DocsPagerLink Previous",
                                to: lU(uU, gU),
                                children: [(0, xU.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, xU.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: gU.title
                                })]
                              }) : (0, xU.jsx)("span", {}), nU && (0, xU.jsxs)(pU.c, {
                                className: "DocsPagerLink Next",
                                to: lU(uU, nU),
                                children: [(0, xU.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, xU.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: nU.title
                                })]
                              })]
                            })
                          }

                          function Up(UU) {
                            let {
                              basePath: uU,
                              embedded: FU = !1
                            } = UU;
                            const {
                              pageSlug: aU = ""
                            } = (0, nU.D)(), dU = (0, nU.u)(), AU = (0, nU.x)(), oU = (WU = aU, rU.find((UU => UU.slug === WU)));
                            var WU;
                            const [KU, LU] = function() {
                              const [UU, uU] = (0, tU.useState)((() => {
                                const UU = fg.g.getItem(lg);
                                return "dark" === UU || "light" === UU ? UU : null
                              })), [FU, aU] = (0, tU.useState)(Og.matches ? "light" : "dark");
                              return (0, tU.useEffect)((() => {
                                const UU = () => {
                                  aU(Og.matches ? "light" : "dark")
                                };
                                return Og.addEventListener("change", UU), () => {
                                  Og.removeEventListener("change", UU)
                                }
                              }), []), [null !== UU && void 0 !== UU ? UU : FU, UU => {
                                fg.g.setItem(lg, UU), uU(UU)
                              }]
                            }(), [bU, qU] = (0, tU.useState)(null), [CU, vU] = (0, tU.useState)(!1), [iU, sU] = (0, tU.useState)(!1), [GU, hU] = (0, tU.useState)([]), EU = function(UU, uU) {
                              const [FU, aU] = (0, tU.useState)("");
                              return (0, tU.useEffect)((() => {
                                if (!uU) return;
                                let FU = 0;
                                const tU = () => {
                                    var tU, gU;
                                    FU = 0;
                                    const pU = uU.getBoundingClientRect().top + wg;
                                    let nU = null !== (tU = null === (gU = UU[0]) || void 0 === gU ? void 0 : gU.anchor) && void 0 !== tU ? tU : "";
                                    for (const uU of UU) {
                                      const UU = document.getElementById(uU.anchor);
                                      UU && UU.getBoundingClientRect().top <= pU && (nU = uU.anchor)
                                    }
                                    uU.scrollTop + uU.clientHeight >= uU.scrollHeight - 2 && uU.scrollTop > 0 && UU.length > 0 && (nU = UU[UU.length - 1].anchor), aU(nU)
                                  },
                                  gU = () => {
                                    FU || (FU = requestAnimationFrame(tU))
                                  };
                                return tU(), uU.addEventListener("scroll", gU, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(FU), uU.removeEventListener("scroll", gU)
                                }
                              }), [UU, uU]), FU
                            }(GU, bU), yU = "" === aU && dU.hash ? function(UU) {
                              const uU = (0, PU.q)(UU);
                              if (XU(kU("welcome"), uU)) return null;
                              const FU = Object.hasOwn(fU, uU) ? fU[uU] : null;
                              if (FU) return {
                                page: kU(FU.pageId),
                                anchor: FU.anchor
                              };
                              const tU = kU("readme");
                              return XU(tU, uU) ? {
                                page: tU,
                                anchor: uU
                              } : RU(`#${uU}`)
                            }(dU.hash) : null;
                            (0, tU.useEffect)((() => (NU.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              NU.d.set({
                                musicOnFromPage: !0
                              }), bt()
                            })), []), (0, tU.useEffect)((() => {
                              const UU = UU => {
                                const uU = UU.target;
                                if (uU.closest(".DocsTextDialog")) return;
                                const FU = uU.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(uU.tagName);
                                "k" === UU.key && (UU.metaKey || UU.ctrlKey) || "/" === UU.key && !FU ? (UU.preventDefault(), sU(!0)) : "Escape" === UU.key && vU(!1)
                              };
                              return window.addEventListener("keydown", UU), () => {
                                window.removeEventListener("keydown", UU)
                              }
                            }), []);
                            const cU = (0, tU.useRef)(null);
                            (0, tU.useLayoutEffect)((() => {
                              var UU, uU;
                              if (!bU) return;
                              const FU = cU.current === dU.pathname;
                              cU.current = dU.pathname;
                              const tU = (0, PU.q)(dU.hash),
                                aU = tU ? document.getElementById(tU) : null;
                              if (null === (UU = bU.querySelector(".DocsTargeted")) || void 0 === UU || UU.classList.remove("DocsTargeted"), null === aU || void 0 === aU || null === (uU = aU.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === uU || uU.classList.add("DocsTargeted"), aU) {
                                var gU;
                                const UU = aU.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (gU = aU.closest(".DocsChangelogEntry")) && void 0 !== gU ? gU : aU).scrollIntoView({
                                  block: UU ? "center" : "start",
                                  behavior: FU ? "smooth" : "auto"
                                })
                              } else FU || bU.scrollTo({
                                top: 0
                              })
                            }), [bU, dU.pathname, dU.hash, dU.key]);
                            const zU = (0, tU.useCallback)((() => {
                                vU(!1)
                              }), []),
                              JU = (0, tU.useCallback)((UU => {
                                AU({
                                  hash: UU
                                })
                              }), [AU]);
                            if (yU) return (0, xU.jsx)(nU.d, {
                              replace: !0,
                              to: lU(uU, yU.page, yU.anchor)
                            });
                            if (!oU) return (0, xU.jsx)(nU.d, {
                              replace: !0,
                              to: uU
                            });
                            const SU = FU ? "div" : "main";
                            return (0, xU.jsx)(xu.Provider, {
                              value: uU,
                              children: (0, xU.jsx)(Lu.Provider, {
                                value: bU,
                                children: (0, xU.jsxs)("div", {
                                  ref: qU,
                                  className: gU()("DocsSite", {
                                    Embedded: FU,
                                    NavOpen: CU
                                  }),
                                  "data-theme": KU,
                                  children: [(0, xU.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, xU.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": CU ? "Close menu" : "Open menu",
                                      "aria-expanded": CU,
                                      onClick: () => {
                                        vU(!CU)
                                      },
                                      children: (0, xU.jsx)(eU, {
                                        name: CU ? "cross" : "menu"
                                      })
                                    }), (0, xU.jsxs)(pU.c, {
                                      to: uU,
                                      className: "DocsBrand",
                                      children: [(0, xU.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, xU.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, xU.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, xU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        sU(!0)
                                      },
                                      children: [(0, xU.jsx)(eU, {
                                        name: "magnifying-glass"
                                      }), (0, xU.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, xU.jsxs)("kbd", {
                                        children: [Yg ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, xU.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, xU.jsxs)("a", {
                                        href: mg,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, xU.jsx)(eU, {
                                          name: "discord"
                                        }), (0, xU.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, xU.jsxs)("a", {
                                        href: Hg,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, xU.jsx)(eU, {
                                          name: "external-link"
                                        }), (0, xU.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !FU && (0, xU.jsxs)(pU.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, xU.jsx)(eU, {
                                          name: "play"
                                        }), (0, xU.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, xU.jsx)(Tg, {
                                        theme: KU,
                                        onChange: LU
                                      })]
                                    })]
                                  }), (0, xU.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, xU.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, xU.jsx)(Vg, {
                                        basePath: uU,
                                        activePageId: oU.id,
                                        onNavigate: zU
                                      })
                                    }), (0, xU.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: zU
                                    }), (0, xU.jsxs)(SU, {
                                      className: "DocsMain",
                                      children: [(0, xU.jsx)(Gg, {
                                        page: oU,
                                        onTocChange: hU
                                      }, oU.id), (0, xU.jsx)(Dg, {
                                        basePath: uU,
                                        pageId: oU.id
                                      })]
                                    }), (0, xU.jsx)("aside", {
                                      className: gU()("DocsToc", {
                                        Timeline: "changelog" === oU.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, xU.jsx)(yg, {
                                        isChangelog: "changelog" === oU.layout,
                                        toc: GU,
                                        activeAnchor: EU,
                                        onNavigate: JU
                                      })
                                    })]
                                  }), (0, xU.jsx)(Rg, {}), iU && (0, xU.jsx)(Mg, {
                                    basePath: uU,
                                    onClose: () => {
                                      sU(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6471: (UU, uU, FU) => {
                          FU.d(uU, {
                            e: () => nU
                          });
                          var tU = FU(55),
                            aU = FU(371),
                            gU = FU(2539),
                            pU = FU(1548);

                          function nU(UU) {
                            let {
                              text: uU
                            } = UU;
                            const FU = [];
                            let nU = "";
                            return (0, aU.qc)(uU).forEach(((UU, uU) => {
                              if ("string" === typeof UU || !(0, gU.f)(UU.icon)) return void(nU += "string" === typeof UU ? UU : UU.icon);
                              const aU = Math.max(0, nU.trimEnd().search(/\S{1,12}$/));
                              FU.push((0, pU.jsxs)(tU.Fragment, {
                                children: [nU.slice(0, aU), (0, pU.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [nU.slice(aU), (0, pU.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": UU.icon,
                                    children: (0, pU.jsx)(gU.e, {
                                      itemName: UU.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, uU)), nU = ""
                            })), FU.push(nU), (0, pU.jsx)(pU.Fragment, {
                              children: FU
                            })
                          }
                        }, 6407: (UU, uU, FU) => {
                          FU.d(uU, {
                            f: () => qU,
                            b: () => bU
                          });
                          var tU = FU(55),
                            aU = FU(1789),
                            gU = FU(2363),
                            pU = FU(6413),
                            nU = FU(1548);
                          const NU = (0, tU.memo)((function(UU) {
                            let {
                              initialParameters: uU
                            } = UU;
                            const FU = (0, tU.useRef)(null),
                              aU = (0, tU.useRef)(null),
                              NU = (0, tU.useRef)(0),
                              dU = (0, tU.useRef)(null),
                              AU = uU.description,
                              oU = uU.ta,
                              {
                                scale: WU,
                                rotation: KU
                              } = null !== uU && void 0 !== uU ? uU : {},
                              xU = (0, pU.g)();
                            return (0, tU.useEffect)((() => {
                              const UU = xU.onFrame((() => {
                                const UU = xU.getState();
                                if (!UU.isActive || !FU.current || !aU.current) return;
                                const uU = UU.state;
                                if (FU.current.value = uU.progress, uU.clickCount > NU.current) {
                                  NU.current = uU.clickCount;
                                  const UU = aU.current;
                                  UU.classList.add("pulse"), dU.current = setTimeout((() => {
                                    UU.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(dU.current), UU()
                              }
                            }), [xU]), (0, nU.jsx)(nU.Fragment, {
                              children: (0, nU.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== WU && {
                                    "--scale": WU
                                  },
                                  ...null !== KU && {
                                    "--rotation": `${KU}deg`
                                  }
                                },
                                children: [(0, nU.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: FU
                                }), (0, nU.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: aU,
                                  children: (0, nU.jsx)(gU.c, {
                                    text: [{
                                      icon: oU
                                    }]
                                  })
                                }), (0, nU.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, nU.jsx)(gU.c, {
                                    text: AU
                                  })
                                })]
                              })
                            })
                          }));
                          var dU = FU(1331),
                            AU = FU.n(dU);
                          const oU = 2 * Math.PI * 90,
                            WU = (0, tU.memo)((function(UU) {
                              let {
                                initialParameters: uU
                              } = UU;
                              const FU = (0, tU.useRef)(null),
                                aU = (0, tU.useRef)(null),
                                NU = (0, tU.useRef)(null),
                                dU = uU.label,
                                WU = uU.icon,
                                KU = uU.pa,
                                {
                                  scale: xU,
                                  rotation: LU,
                                  na: eU
                                } = null !== uU && void 0 !== uU ? uU : {},
                                bU = (0, pU.g)();
                              return (0, tU.useEffect)((() => {
                                const UU = bU.onFrame((() => {
                                  var UU, uU;
                                  const tU = bU.getState();
                                  if (!tU.isActive || !aU.current) return;
                                  const gU = tU.state,
                                    pU = null !== (UU = gU.timeRemaining) && void 0 !== UU ? UU : 0,
                                    nU = null !== (uU = gU.ga) && void 0 !== uU ? uU : 1,
                                    dU = oU * (1 - pU / nU);
                                  aU.current.style.strokeDashoffset = `${dU}`, FU.current && (FU.current.style.opacity = pU > 0 ? "1" : "0"), NU.current && KU && (NU.current.textContent = `${(pU/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  UU()
                                }
                              }), [bU, KU]), (0, nU.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: FU,
                                style: {
                                  ...null !== xU && {
                                    "--scale": xU
                                  },
                                  ...null !== LU && {
                                    "--rotation": `${LU}deg`
                                  }
                                },
                                children: [(0, nU.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, nU.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, nU.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, nU.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: oU,
                                      ref: aU
                                    })]
                                  }), (0, nU.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, nU.jsx)(gU.c, {
                                      text: [{
                                        icon: WU
                                      }],
                                      className: AU()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: eU
                                      })
                                    })
                                  })]
                                }), (0, nU.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, nU.jsx)(gU.c, {
                                    text: dU,
                                    className: "QTETimedClickLabelText"
                                  }), KU && (0, nU.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: NU
                                  })]
                                })]
                              })
                            })),
                            KU = (0, tU.memo)((function(UU) {
                              let {
                                initialParameters: uU
                              } = UU;
                              const FU = (0, tU.useRef)(null),
                                aU = (0, tU.useRef)(null),
                                NU = (0, tU.useRef)(null),
                                dU = (0, tU.useRef)(!1),
                                AU = uU.description,
                                oU = null === uU || void 0 === uU ? void 0 : uU.icon,
                                WU = (0, pU.g)();
                              return (0, tU.useEffect)((() => {
                                const UU = WU.onFrame((() => {
                                  const UU = WU.getState();
                                  if (!UU.isActive) return;
                                  const uU = UU.state;
                                  if (FU.current) {
                                    const UU = 100 * (uU.catchZonePosition - uU.da / 2);
                                    FU.current.style.left = `${UU}%`, FU.current.style.width = 100 * uU.da + "%", uU.isCatching !== dU.current && (dU.current = uU.isCatching, uU.isCatching ? FU.current.classList.add("catching") : FU.current.classList.remove("catching"))
                                  }
                                  aU.current && (aU.current.style.left = 100 * uU.moverPosition + "%"), NU.current && (NU.current.value = uU.progress)
                                }));
                                return () => {
                                  UU()
                                }
                              }), [WU]), (0, nU.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, nU.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, nU.jsx)(gU.c, {
                                    text: AU
                                  })
                                }), (0, nU.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: NU
                                }), (0, nU.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, nU.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: FU
                                  }), (0, nU.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: aU,
                                    children: (0, nU.jsx)("span", {
                                      children: oU && (0, nU.jsx)(gU.c, {
                                        text: [{
                                          icon: oU,
                                          style: {
                                            fontSize: "4rem"
                                          }
                                        }]
                                      })
                                    })
                                  })]
                                })]
                              })
                            }));
                          var xU = FU(721);
                          const LU = (0, tU.memo)((function(UU) {
                              let {
                                initialParameters: uU
                              } = UU;
                              const FU = (0, tU.useRef)(null),
                                aU = uU.label,
                                NU = uU.ea,
                                {
                                  icon: dU,
                                  scale: AU,
                                  rotation: oU
                                } = null !== uU && void 0 !== uU ? uU : {},
                                WU = 100 * (.5 - NU / 2),
                                KU = 100 * NU,
                                LU = (0, pU.g)();
                              return (0, tU.useEffect)((() => {
                                const UU = LU.onFrame((() => {
                                  const UU = LU.getState();
                                  if (!UU.isActive || !FU.current) return;
                                  const uU = UU.state;
                                  FU.current.style.left = 100 * uU.markerPosition + "%"
                                }));
                                return () => {
                                  UU()
                                }
                              }), [LU]), (0, nU.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, xU.Q)(AU) && {
                                    "--scale": AU
                                  },
                                  ...!(0, xU.Q)(oU) && {
                                    "--rotation": `${oU}deg`
                                  }
                                },
                                children: [dU && (0, nU.jsx)(gU.c, {
                                  text: [{
                                    icon: dU
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, nU.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, nU.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${WU}%`,
                                      width: `${KU}%`
                                    }
                                  }), (0, nU.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: FU
                                  })]
                                }), (0, nU.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, nU.jsx)(gU.c, {
                                    text: aU
                                  })
                                })]
                              })
                            })),
                            eU = (0, tU.memo)((function(UU) {
                              let {
                                initialParameters: uU
                              } = UU;
                              const FU = (0, tU.useRef)(null),
                                [aU, NU] = (0, tU.useState)((() => new Array(uU.qa).fill("pending"))),
                                [dU, AU] = (0, tU.useState)((() => {
                                  const UU = uU.ia;
                                  return (0, xU.Q)(UU) || UU <= 0 ? [] : new Array(UU).fill("pending")
                                })),
                                oU = uU.label,
                                {
                                  icon: WU
                                } = uU,
                                KU = (0, tU.useRef)(0),
                                LU = (0, tU.useRef)(0),
                                eU = (0, tU.useRef)([]),
                                bU = (0, pU.g)();
                              return (0, tU.useEffect)((() => {
                                const UU = bU.onFrame((() => {
                                  const UU = bU.getState();
                                  if (!UU.isActive || !FU.current) return;
                                  const uU = UU.state,
                                    tU = 30 + 60 * uU.outerCircleProgress;
                                  if (FU.current.setAttribute("r", String(tU)), !0 === uU.lastClickResult && uU.successes > KU.current) {
                                    FU.current.classList.remove("QTERhythmClickOuterCircle--miss"), FU.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const UU = setTimeout((() => {
                                      var UU;
                                      null === (UU = FU.current) || void 0 === UU || UU.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    eU.current.push(UU)
                                  } else if (!1 === uU.lastClickResult && uU.misses > LU.current) {
                                    FU.current.classList.remove("QTERhythmClickOuterCircle--hit"), FU.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const UU = setTimeout((() => {
                                      var UU;
                                      null === (UU = FU.current) || void 0 === UU || UU.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    eU.current.push(UU)
                                  }
                                  uU.successes === KU.current && uU.misses === LU.current || (KU.current = uU.successes, LU.current = uU.misses, NU((UU => {
                                    const FU = [...UU];
                                    for (let tU = 0; tU < uU.qa; tU++) FU[tU] = tU < uU.successes ? "success" : "pending";
                                    return FU
                                  })), AU((UU => {
                                    if (0 === UU.length) return UU;
                                    const FU = [...UU];
                                    for (let tU = 0; tU < FU.length; tU++) FU[tU] = tU < uU.misses ? "miss" : "pending";
                                    return FU
                                  })))
                                }));
                                return () => {
                                  UU();
                                  for (const UU of eU.current) clearTimeout(UU);
                                  eU.current = []
                                }
                              }), [bU]), (0, nU.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, nU.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: aU.map(((UU, uU) => (0, nU.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === UU ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, uU)))
                                }), (0, nU.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, nU.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, nU.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, nU.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: FU
                                    })]
                                  }), WU && (0, nU.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, nU.jsx)(gU.c, {
                                      text: [{
                                        icon: WU
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), dU.length > 0 && (0, nU.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: dU.map(((UU, uU) => (0, nU.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === UU ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, uU)))
                                }), (0, nU.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, nU.jsx)(gU.c, {
                                    text: oU
                                  })
                                })]
                              })
                            }));

                          function bU(UU) {
                            let {
                              qte: uU
                            } = UU;
                            switch (uU.type) {
                              case "progressBar":
                                return (0, nU.jsx)(NU, {
                                  initialParameters: uU.parameters
                                });
                              case "timedClick":
                                return (0, nU.jsx)(WU, {
                                  initialParameters: uU.parameters
                                });
                              case "gravityBar":
                                return (0, nU.jsx)(KU, {
                                  initialParameters: uU.parameters
                                });
                              case "precisionBar":
                                return (0, nU.jsx)(LU, {
                                  initialParameters: uU.parameters
                                });
                              case "rhythmClick":
                                return (0, nU.jsx)(eU, {
                                  initialParameters: uU.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const qU = (0, tU.memo)((function() {
                            const [UU, uU] = (0, tU.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, aU.d)("qteStateUpdated", (UU => {
                              uU(UU)
                            })), UU.isActive && UU.type ? (0, nU.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, nU.jsx)(bU, {
                                qte: UU
                              })
                            }) : null
                          }))
                        }, 6413: (UU, uU, FU) => {
                          FU.d(uU, {
                            c: () => nU,
                            g: () => NU
                          });
                          var tU = FU(55),
                            aU = FU(1576),
                            gU = FU(6415);
                          const pU = {
                              getState: () => gU.b.getCurrentState(),
                              onFrame: aU.B
                            },
                            nU = (0, tU.createContext)(pU);

                          function NU() {
                            return (0, tU.useContext)(nU)
                          }
                        }, 6480: (UU, uU, FU) => {
                          FU.d(uU, {
                            b: () => jU,
                            c: () => ZU
                          });
                          var tU = FU(6484),
                            aU = FU(371);
                          const gU = 120,
                            pU = 260,
                            nU = 1.15,
                            NU = 1.2,
                            dU = 2,
                            AU = 1.08,
                            oU = .8,
                            WU = .95,
                            KU = 8,
                            xU = "[\"')\\]\u300d\u300f\uff09]*",
                            LU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${xU}$`),
                            eU = new RegExp(`[?\uff1f]${xU}$`),
                            bU = new RegExp(`[!\uff01]${xU}$`),
                            qU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            CU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            vU = new RegExp(`[${CU}]`),
                            iU = new RegExp(`[${CU}]|[^${CU}]+`, "g"),
                            sU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function GU(UU) {
                            let uU = 2166136261;
                            for (let FU = 0; FU < UU.length; FU++) uU ^= UU.charCodeAt(FU), uU = Math.imul(uU, 16777619);
                            return (uU >>> 0) / 4294967295 * 2 - 1
                          }

                          function PU(UU) {
                            var uU;
                            if (vU.test(UU)) return 1;
                            const FU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              tU = FU.replace(/[^0-9]/g, "");
                            if (tU.length > 0 && !/\p{L}/u.test(FU)) return Math.min(tU.length, 4);
                            const aU = null !== (uU = FU.match(sU)) && void 0 !== uU ? uU : [];
                            if (0 === aU.length) {
                              var gU, pU;
                              const UU = null !== (gU = null === (pU = FU.match(/\p{L}/gu)) || void 0 === pU ? void 0 : pU.length) && void 0 !== gU ? gU : 0;
                              return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), KU)
                            }
                            const nU = FU.replace(/[^\p{L}]/gu, ""),
                              NU = aU.length > 1 && "e" === aU.at(-1) && nU.endsWith("e") && !nU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
                            return Math.min(aU.length - (NU ? 1 : 0), KU)
                          }

                          function hU(UU) {
                            return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function EU(UU) {
                            const uU = UU.replace(/[^\p{L}]/gu, "");
                            return uU.length >= 2 && uU === uU.toUpperCase() && uU !== uU.toLowerCase()
                          }

                          function yU(UU, uU) {
                            var FU;
                            const KU = uU && (0, tU.k)(uU),
                              xU = null !== (FU = null === KU || void 0 === KU ? void 0 : KU.syllableMs) && void 0 !== FU ? FU : tU.c,
                              CU = function(UU) {
                                const uU = [];
                                for (const tU of (0, aU.qc)(UU))
                                  if ("string" === typeof tU)
                                    for (const UU of tU.split(/(\s+)/)) {
                                      if ("" === UU) continue;
                                      if (/^\s+$/.test(UU)) {
                                        uU.push({
                                          kind: "space",
                                          text: UU
                                        });
                                        continue
                                      }
                                      if (!vU.test(UU)) {
                                        uU.push({
                                          kind: "word",
                                          text: UU,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let tU = !0;
                                      for (const aU of null !== (FU = UU.match(iU)) && void 0 !== FU ? FU : []) {
                                        var FU;
                                        const UU = uU.at(-1);
                                        tU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || vU.test(aU) || /[\p{L}\p{N}]/u.test(aU) ? (tU || uU.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), uU.push({
                                          kind: "word",
                                          text: aU,
                                          delayMs: 0
                                        }), tU = !1) : UU.text += aU
                                      }
                                    } else uU.push({
                                      kind: "icon",
                                      text: tU.icon,
                                      delayMs: 0
                                    });
                                return uU
                              }(UU),
                              sU = [];
                            let yU = [];
                            for (const tU of CU) "space" !== tU.kind && (yU.push(tU), LU.test(tU.text) && (sU.push(yU), yU = []));
                            sU.push(yU);
                            const cU = [];
                            let zU = 0;
                            for (const tU of sU) {
                              var JU, SU;
                              const UU = null !== (JU = null === (SU = tU.at(-1)) || void 0 === SU ? void 0 : SU.text) && void 0 !== JU ? JU : "",
                                uU = eU.test(UU),
                                FU = bU.test(UU),
                                aU = tU.map((UU => "word" === UU.kind ? PU(UU.text) : 1)),
                                CU = aU.findLastIndex((UU => UU > 0));
                              for (const [eU, bU] of tU.entries()) {
                                const UU = "word" === bU.kind,
                                  tU = aU[eU];
                                bU.delayMs = zU;
                                for (let aU = 0; KU && aU < tU; aU++) {
                                  const {
                                    intonation: gU
                                  } = KU;
                                  let pU = CU > 0 ? -gU.declineSemitones * (eU / CU) : 0;
                                  pU += GU(`${hU(bU.text)}|${aU}`) * gU.variationSemitones;
                                  const LU = Math.min(1, gU.variationSemitones);
                                  let qU = KU.glideSemitones,
                                    vU = 1;
                                  FU && (pU += gU.exclaimLiftSemitones, vU *= nU), uU && eU === CU && (pU += gU.questionRiseSemitones * (tU > 1 ? .5 + .5 * aU / (tU - 1) : 1), aU === tU - 1 && (qU = Math.abs(qU) + gU.questionRiseSemitones / 2)), UU && EU(bU.text) && (pU += dU * LU, vU *= NU), tU > 1 && 0 === aU && (pU += oU * LU, vU *= AU), cU.push({
                                    atMs: zU + aU * xU,
                                    semitones: pU,
                                    glideSemitones: qU,
                                    durationMs: aU < tU - 1 ? Math.min(KU.durationMs, xU * WU) : KU.durationMs,
                                    level: vU
                                  })
                                }
                                zU += tU * xU + (LU.test(bU.text) ? pU : qU.test(bU.text) ? gU : 0)
                              }
                            }
                            return {
                              pieces: CU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
                                kind: "icon",
                                icon: UU.text,
                                delayMs: UU.delayMs
                              } : {
                                kind: "word",
                                text: UU.text,
                                delayMs: UU.delayMs
                              })),
                              blips: cU
                            }
                          }
                          var cU = FU(1424),
                            zU = FU(1498),
                            JU = FU(2406);

                          function SU(UU) {
                            if ("string" === typeof UU) return UU;
                            const uU = zU.h.get().getCurrentLanguageCode();
                            return (0, cU.t)(uU, UU.translationKey, (0, cU.r)(UU.params, JU.b.shown))
                          }

                          function ZU(UU) {
                            const uU = void 0 === UU.voice ? null : (0, tU.m)(UU.voice),
                              FU = uU && (0, tU.k)(uU);
                            return {
                              plan: yU(SU(UU.line), FU),
                              synth: FU
                            }
                          }

                          function jU(UU) {
                            const uU = [];
                            let FU = [];
                            for (const [aU, gU] of UU.entries()) {
                              var tU;
                              "space" === gU.kind && (" " !== gU.text || "icon" !== (null === (tU = UU[aU + 1]) || void 0 === tU ? void 0 : tU.kind)) ? (FU.length > 0 && uU.push(FU), uU.push([gU]), FU = []) : FU.push(gU)
                            }
                            return FU.length > 0 && uU.push(FU), uU
                          }
                        }, 6489: (UU, uU, FU) => {
                          FU.d(uU, {
                            c: () => AU,
                            d: () => oU
                          });
                          var tU = FU(6491),
                            aU = FU(22);
                          const gU = .25,
                            pU = .85,
                            nU = .02,
                            NU = .01;

                          function dU(UU, uU, FU, tU, aU, gU, nU) {
                            const {
                              waveform: NU,
                              pitchHz: dU,
                              attackMs: AU,
                              releaseMs: oU,
                              lowpassHz: WU
                            } = FU, KU = aU + tU.durationMs / 1e3, xU = dU * 2 ** (tU.semitones / 12), LU = UU.createOscillator();
                            LU.type = NU, LU.frequency.setValueAtTime(xU, aU), LU.frequency.exponentialRampToValueAtTime(xU * 2 ** (tU.glideSemitones / 12), KU);
                            const eU = aU + Math.min(AU, tU.durationMs) / 1e3,
                              bU = UU.createGain();
                            bU.gain.setValueAtTime(0, aU), bU.gain.linearRampToValueAtTime(gU, eU), bU.gain.linearRampToValueAtTime(gU * pU, Math.max(eU, KU - oU / 1e3)), bU.gain.linearRampToValueAtTime(0, KU);
                            const qU = [LU];
                            if (null !== WU) {
                              const uU = UU.createBiquadFilter();
                              uU.type = "lowpass", uU.frequency.value = WU, qU.push(uU)
                            }
                            qU.push(bU, uU);
                            for (let pU = 1; pU < qU.length; pU++) qU[pU - 1].connect(qU[pU]);
                            return LU.onended = () => {
                              for (const UU of qU.slice(0, -1)) UU.disconnect();
                              nU()
                            }, LU.start(aU), LU.stop(KU), LU
                          }

                          function AU(UU, uU, FU, tU, aU, pU) {
                            if (0 === tU.length) return pU(), () => {};
                            const AU = gU * FU.volume * aU,
                              oU = UU.createGain();
                            oU.connect(uU);
                            const WU = UU.currentTime + nU,
                              KU = new Set;
                            for (const gU of tU) {
                              const uU = dU(UU, oU, FU, gU, WU + gU.atMs / 1e3, AU * gU.level, (() => {
                                KU.delete(uU), 0 === KU.size && (oU.disconnect(), pU())
                              }));
                              KU.add(uU)
                            }
                            return () => {
                              const uU = UU.currentTime;
                              oU.gain.setTargetAtTime(0, uU, NU);
                              for (const UU of KU) try {
                                UU.stop(uU + 5 * NU)
                              } catch {}
                            }
                          }

                          function oU(UU, uU) {
                            var FU;
                            const gU = tU.Howler.ctx,
                              pU = tU.Howler.masterGain;
                            if (!gU || !pU || !aU.d.get("soundOnFromAd")) return () => {};
                            const nU = tU.Howler;
                            return null === (FU = nU._autoResume) || void 0 === FU || FU.call(nU), AU(gU, pU, UU, uU, aU.d.get("soundVolume"), (() => {
                              var UU;
                              null === (UU = nU._autoSuspend) || void 0 === UU || UU.call(nU)
                            }))
                          }
                        }, 6466: (UU, uU, FU) => {
                          FU.d(uU, {
                            e: () => nU,
                            i: () => aU,
                            j: () => NU,
                            m: () => pU,
                            q: () => gU
                          });
                          var tU = FU(6457);
                          const aU = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            gU = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            pU = `${tU.k} lists every page of the Bloxd Code API docs.`;

                          function nU(UU, uU) {
                            return `${UU.url}${encodeURIComponent(uU.toWellFormed())}`
                          }

                          function NU(UU) {
                            const uU = nU(aU, UU);
                            return uU.length <= 3e4 ? {
                              url: uU,
                              sendsPrompt: !0
                            } : {
                              url: new URL(aU.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6491: (UU, uU, FU) => {
                          FU.r(uU), FU.d(uU, {
                            Howl: () => aU.Howl,
                            Howler: () => aU.Howler,
                            musicOutput: () => CU,
                            readyAudioContext: () => vU,
                            whenAudioOutput: () => LU
                          });
                          var tU, aU = FU(6493),
                            gU = FU(5441),
                            pU = FU(6183);
                          const nU = aU.Howler;

                          function NU() {
                            var UU, uU;
                            if (nU.ctx || !nU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.f)()) return;
                            const FU = navigator.audioSession;
                            let tU;
                            "auto" === (null === FU || void 0 === FU ? void 0 : FU.type) && (FU.type = "ambient");
                            try {
                              tU = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const aU = tU.createGain();
                            aU.gain.setValueAtTime(nU._muted ? 0 : null !== (UU = nU._volume) && void 0 !== UU ? UU : 1, tU.currentTime), aU.connect(tU.destination), nU.ctx = tU, nU.masterGain = aU, null === (uU = nU._setup) || void 0 === uU || uU.call(nU)
                          }
                          nU._mobileUnloaded = !0;
                          const dU = nU.volume.bind(aU.Howler);
                          nU.volume = function() {
                            return NU(), dU(...arguments)
                          };
                          const AU = nU.mute.bind(aU.Howler);
                          nU.mute = UU => (NU(), AU(UU));
                          const oU = aU.Howl.prototype,
                            WU = oU.init;
                          oU.init = function(UU) {
                            return NU(), WU.call(this, UU)
                          };
                          let KU = [];
                          const xU = nU._setup;

                          function LU(UU) {
                            nU.ctx && nU.masterGain ? UU() : KU.push(UU)
                          }

                          function eU() {
                            for (; nU._html5AudioPool.length < nU.html5PoolSize;) {
                              const UU = new Audio;
                              UU._unlocked = !0, nU._releaseHtml5Audio(UU)
                            }
                            for (const uU of nU._howls)
                              if (!uU._webAudio)
                                for (const FU of uU._getSoundIds()) {
                                  var UU;
                                  const tU = null === (UU = uU._soundById(FU)) || void 0 === UU ? void 0 : UU._node;
                                  tU && !tU._unlocked && (tU._unlocked = !0, tU.load())
                                }
                          }
                          nU._setup = function() {
                            if (null === xU || void 0 === xU || xU.call(this), nU.ctx && nU.masterGain && KU.length > 0) {
                              const uU = KU;
                              KU = [];
                              for (const FU of uU) try {
                                FU()
                              } catch (UU) {
                                console.error("Audio output waiter failed", UU)
                              }
                            }
                          }, (0, pU.f)() && (nU._unlockAudio = () => {
                            const UU = nU.ctx;
                            if (nU._audioUnlocked || !UU) return;
                            nU.autoUnlock = !1;
                            const uU = UU.createBuffer(1, 1, 22050);
                            nU._scratchBuffer = uU;
                            const FU = new AbortController;
                            let tU = "afterPaint";
                            const aU = () => {
                                var tU;
                                if (nU._audioUnlocked) return;
                                null === (tU = nU._autoResume) || void 0 === tU || tU.call(nU);
                                const aU = UU.createBufferSource();
                                aU.buffer = uU, aU.connect(UU.destination), aU.start(0), UU.resume().catch((() => {})), aU.onended = () => {
                                  aU.disconnect(0), nU._audioUnlocked = !0, FU.abort();
                                  for (const UU of nU._howls) UU._emit("unlock")
                                }
                              },
                              NU = () => {
                                eU(), aU()
                              },
                              dU = uU => {
                                if (eU(), "inTap" === tU) {
                                  if ("running" === UU.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aU()
                                } else "afterPaint" === tU && (tU = "queued", (0, gU.c)(uU.timeStamp, (() => {
                                  tU = "inTap", aU()
                                })))
                              };
                            for (const gU of ["touchstart", "touchend"]) document.addEventListener(gU, NU, {
                              capture: !0,
                              signal: FU.signal
                            });
                            for (const gU of pU.b) document.addEventListener(gU, dU, {
                              capture: !0,
                              signal: FU.signal
                            })
                          });
                          let bU = 0;
                          const qU = null === (tU = nU._autoSuspend) || void 0 === tU ? void 0 : tU.bind(aU.Howler);

                          function CU() {
                            vU();
                            const {
                              ctx: UU,
                              masterGain: uU
                            } = nU;
                            return UU && uU ? {
                              ctx: UU,
                              destination: uU,
                              holdAwake: UU => {
                                var uU, FU;
                                (bU += UU ? 1 : -1, UU) ? null === (uU = nU._autoResume) || void 0 === uU || uU.call(nU): null === (FU = nU._autoSuspend) || void 0 === FU || FU.call(nU)
                              },
                              wake: () => {
                                var uU;
                                "running" !== UU.state && (null === (uU = nU._autoResume) || void 0 === uU || uU.call(nU), UU.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function vU() {
                            var UU;
                            (nU.volume(), nU.ctx && nU.autoUnlock) && (null === (UU = nU._unlockAudio) || void 0 === UU || UU.call(nU))
                          }
                          qU && (nU._autoSuspend = () => bU > 0 ? aU.Howler : qU())
                        }, 6396: (UU, uU, FU) => {
                          FU.d(uU, {
                            B: () => KU,
                            F: () => WU,
                            d: () => tU,
                            e: () => pU,
                            g: () => eU,
                            k: () => LU,
                            o: () => nU,
                            q: () => aU,
                            t: () => gU,
                            x: () => xU
                          });
                          const tU = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function aU(UU) {
                            try {
                              return decodeURIComponent(UU.slice(1))
                            } catch {
                              return UU.slice(1)
                            }
                          }

                          function gU(UU) {
                            return UU.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const pU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${tU.source}`, "g");

                          function nU(UU, uU) {
                            return 2 === UU.length ? uU.replace(/^ (.*) $/, "$1") : uU
                          }

                          function NU(UU) {
                            return "" === UU.trim()
                          }

                          function dU(UU) {
                            const uU = [];
                            for (const FU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) uU.length > 0 && uU[uU.length - 1].endsWith("\\") ? uU[uU.length - 1] += `|${FU}` : uU.push(FU);
                            return uU.map((UU => UU.trim().replaceAll("\\|", "|")))
                          }
                          const AU = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function oU(UU) {
                            const uU = [],
                              FU = [{
                                indent: -1,
                                items: uU
                              }];
                            let tU = null;
                            for (const aU of UU) {
                              const UU = aU.match(AU);
                              if (!UU) {
                                tU && (tU.text += ` ${aU.trim()}`);
                                continue
                              }
                              const uU = UU[1].replace(/\t/g, "  ").length;
                              for (; uU <= FU[FU.length - 1].indent;) FU.pop();
                              tU = {
                                text: UU[3].trim(),
                                children: []
                              }, FU[FU.length - 1].items.push(tU), FU.push({
                                indent: uU,
                                items: tU.children
                              })
                            }
                            return uU
                          }

                          function WU(UU) {
                            const uU = UU.replace(/\r\n/g, "\n").split("\n"),
                              FU = [];
                            let tU = 0;
                            for (; tU < uU.length;) {
                              const UU = uU[tU];
                              if (NU(UU)) {
                                tU++;
                                continue
                              }
                              const aU = UU.match(/^\s*```\s*(\w*)\s*$/);
                              if (aU) {
                                const UU = [];
                                for (tU++; tU < uU.length && !/^\s*```\s*$/.test(uU[tU]);) UU.push(uU[tU]), tU++;
                                tU++, FU.push({
                                  kind: "code",
                                  lang: aU[1] || "text",
                                  code: UU.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const pU = UU.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (pU) {
                                const UU = pU[2].trim();
                                FU.push({
                                  kind: "heading",
                                  level: pU[1].length,
                                  text: UU,
                                  anchor: gU(UU)
                                }), tU++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(UU)) {
                                FU.push({
                                  kind: "rule"
                                }), tU++;
                                continue
                              }
                              if (UU.trim().startsWith("|") && tU + 1 < uU.length && /^\s*\|[\s:|-]+\|\s*$/.test(uU[tU + 1])) {
                                const aU = dU(UU),
                                  gU = [];
                                for (tU += 2; tU < uU.length && uU[tU].trim().startsWith("|");) gU.push(dU(uU[tU])), tU++;
                                FU.push({
                                  kind: "table",
                                  header: aU,
                                  rows: gU
                                });
                                continue
                              }
                              if (UU.startsWith(">")) {
                                const UU = [];
                                for (; tU < uU.length && uU[tU].startsWith(">");) UU.push(uU[tU].replace(/^>\s?/, "")), tU++;
                                FU.push({
                                  kind: "quote",
                                  blocks: WU(UU.join("\n"))
                                });
                                continue
                              }
                              if (AU.test(UU)) {
                                const aU = [],
                                  gU = /^\s*\d+\./.test(UU);
                                for (; tU < uU.length && !NU(uU[tU]) && (AU.test(uU[tU]) || /^\s+\S/.test(uU[tU]));) aU.push(uU[tU]), tU++;
                                FU.push({
                                  kind: "list",
                                  ordered: gU,
                                  items: oU(aU)
                                });
                                continue
                              }
                              const nU = [];
                              for (; tU < uU.length && !NU(uU[tU]) && !/^\s*```/.test(uU[tU]) && !/^#{1,6}\s/.test(uU[tU]) && !uU[tU].startsWith(">") && !AU.test(uU[tU]) && (!uU[tU].trim().startsWith("|") || 0 !== nU.length);) nU.push(uU[tU].trim()), tU++;
                              0 === nU.length && (nU.push(uU[tU].trim()), tU++), FU.push({
                                kind: "paragraph",
                                text: nU.join(" ")
                              })
                            }
                            return FU
                          }

                          function KU(UU) {
                            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const FU = WU(UU);
                            let tU = "";
                            const aU = [],
                              gU = [],
                              pU = new Map;
                            for (const dU of FU) {
                              if ("heading" === dU.kind) {
                                var nU;
                                const UU = (null !== (nU = pU.get(dU.anchor)) && void 0 !== nU ? nU : 0) + 1;
                                pU.set(dU.anchor, UU), UU > 1 && (dU.anchor = `${dU.anchor}-${UU}`)
                              }
                              if ("heading" === dU.kind && 1 === dU.level && !tU) {
                                tU = dU.text;
                                continue
                              }
                              if ("heading" === dU.kind && dU.level <= uU) {
                                gU.push({
                                  heading: dU,
                                  blocks: []
                                });
                                continue
                              }
                              const UU = gU.at(-1);
                              UU ? UU.blocks.push(dU) : aU.push(dU)
                            }
                            const NU = UU => {
                              for (;
                                "rule" === (null === (uU = UU.at(-1)) || void 0 === uU ? void 0 : uU.kind);) {
                                var uU;
                                UU.pop()
                              }
                            };
                            NU(aU);
                            for (const dU of gU) NU(dU.blocks);
                            return {
                              title: tU,
                              intro: aU,
                              sections: gU
                            }
                          }

                          function xU(UU) {
                            return [{
                              heading: null,
                              blocks: UU.intro
                            }, ...UU.sections.map((UU => ({
                              heading: UU.heading,
                              blocks: UU.blocks
                            })))]
                          }

                          function LU(UU) {
                            return UU.flatMap((UU => "code" === UU.kind ? [UU] : "quote" === UU.kind ? LU(UU.blocks) : []))
                          }

                          function eU(UU) {
                            switch (UU.kind) {
                              case "heading":
                              case "paragraph":
                                return UU.text;
                              case "code":
                                return UU.code;
                              case "table":
                                return [UU.header, ...UU.rows].map((UU => UU.join(" "))).join(" ");
                              case "list": {
                                const uU = UU => UU.map((UU => `${UU.text} ${uU(UU.children)}`)).join(" ");
                                return uU(UU.items)
                              }
                              case "quote":
                                return UU.blocks.map(eU).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6457: (UU, uU, FU) => {
                          FU.d(uU, {
                            A: () => KU,
                            d: () => aU,
                            h: () => NU,
                            i: () => gU,
                            k: () => pU,
                            m: () => nU,
                            p: () => eU,
                            t: () => AU,
                            v: () => oU,
                            x: () => LU
                          });
                          var tU = FU(1944);
                          const aU = 24e3,
                            gU = "/docs/llms.txt",
                            pU = `${tU.d}${gU}`,
                            nU = "/llms.txt",
                            NU = "/docs/llms-full.txt";

                          function dU(UU) {
                            return UU || "index"
                          }

                          function AU(UU) {
                            return `/docs/${dU(UU)}.md`
                          }

                          function oU(UU, uU) {
                            return `/docs/${dU(UU)}/${uU+1}.md`
                          }
                          const WU = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function KU(UU) {
                            const uU = WU.exec(UU);
                            return null === uU ? null : {
                              name: uU[1],
                              part: void 0 === uU[2] ? null : Number(uU[2])
                            }
                          }
                          const xU = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function LU(UU) {
                            const uU = xU.exec(UU);
                            if (null === uU) return null;
                            const [, FU = "", tU] = uU;
                            return void 0 === tU ? AU(FU) : oU(FU, Number(tU) - 1)
                          }

                          function eU(UU) {
                            return `/docsHtml/${dU(UU)}.html`
                          }
                        }, 6497: (UU, uU, FU) => {
                          function tU(UU) {
                            return {
                              notAfter: UU
                            }
                          }
                          FU.d(uU, {
                            A: () => oU,
                            c: () => NU,
                            e: () => dU,
                            i: () => nU,
                            l: () => tU,
                            o: () => aU,
                            s: () => gU,
                            t: () => pU,
                            w: () => AU
                          });
                          const aU = tU("\\w$."),
                            gU = tU("\\w.,");

                          function pU(UU) {
                            return uU => NU(uU, UU)
                          }

                          function nU(UU) {
                            return uU => !UU.test(uU.input.slice(0, uU.index))
                          }

                          function NU(UU, uU) {
                            return UU.index > 0 && new RegExp(`[${uU}]`).test(UU.input[UU.index - 1])
                          }

                          function dU(UU, uU, FU) {
                            return function(UU) {
                              return void 0 !== UU && "function" !== typeof UU
                            }(FU) ? function(UU, uU, FU) {
                              const tU = uU.flags.replace(/[gy]/g, ""),
                                aU = new RegExp(`[^${FU}](?:${uU.source})`, `${tU}g`),
                                gU = [],
                                pU = FU => {
                                  const tU = FU.index + FU[0].length;
                                  return ("" === FU[0] ? WU(UU, uU, tU) : tU) - 1
                                },
                                nU = new RegExp(`(?:${uU.source})`, `${tU}y`).exec(UU);
                              if (nU) {
                                if (gU.push(nU), !uU.global) return gU;
                                aU.lastIndex = pU(nU)
                              }
                              for (let NU = aU.exec(UU); NU; NU = aU.exec(UU)) {
                                const FU = WU(UU, uU, NU.index) - NU.index;
                                if (NU[0] = NU[0].slice(FU), NU.index += FU, gU.push(NU), !uU.global) break;
                                aU.lastIndex = pU(NU)
                              }
                              return gU
                            }(UU, uU, FU.notAfter) : function(UU, uU, FU) {
                              const tU = new RegExp(uU.source, `${uU.flags.replace(/[gy]/g,"")}g`),
                                aU = [];
                              for (let gU = tU.exec(UU); gU; gU = tU.exec(UU))
                                if (!FU || FU(gU)) {
                                  if (aU.push(gU), !uU.global) break;
                                  "" === gU[0] && (tU.lastIndex = WU(UU, uU, tU.lastIndex))
                                } else tU.lastIndex = WU(UU, uU, gU.index);
                              return aU
                            }(UU, uU, FU)
                          }

                          function AU(UU, uU, FU, tU) {
                            let aU = "",
                              gU = 0;
                            for (const pU of dU(UU, uU, FU)) aU += UU.slice(gU, pU.index) + tU(pU), gU = pU.index + pU[0].length;
                            return aU + UU.slice(gU)
                          }

                          function oU(UU, uU, FU) {
                            const tU = [];
                            let aU = 0;
                            for (const gU of dU(UU, uU, FU)) tU.push(UU.slice(aU, gU.index)), aU = gU.index + gU[0].length;
                            return [...tU, UU.slice(aU)]
                          }

                          function WU(UU, uU, FU) {
                            var tU;
                            return FU + (uU.unicode && (null !== (tU = UU.codePointAt(FU)) && void 0 !== tU ? tU : 0) > 65535 ? 2 : 1)
                          }
                        }, 6484: (UU, uU, FU) => {
                          FU.d(uU, {
                            c: () => aU,
                            g: () => tU,
                            i: () => gU,
                            k: () => NU,
                            m: () => pU
                          });
                          const tU = ["sine", "triangle", "square", "sawtooth"],
                            aU = 55,
                            gU = {
                              soft: {
                                waveform: "sine",
                                pitchHz: 300,
                                glideSemitones: -.5,
                                durationMs: 80,
                                attackMs: 6,
                                releaseMs: 18,
                                lowpassHz: null,
                                volume: .6,
                                intonation: {
                                  variationSemitones: 1.2,
                                  declineSemitones: 1.5,
                                  questionRiseSemitones: 3.5,
                                  exclaimLiftSemitones: 1.5
                                },
                                syllableMs: 60
                              },
                              regular: {
                                waveform: "triangle",
                                pitchHz: 195,
                                glideSemitones: -.6,
                                durationMs: 70,
                                attackMs: 2,
                                releaseMs: 12,
                                lowpassHz: null,
                                volume: 1,
                                intonation: {
                                  variationSemitones: 1.5,
                                  declineSemitones: 2,
                                  questionRiseSemitones: 4,
                                  exclaimLiftSemitones: 2
                                },
                                syllableMs: 52
                              },
                              dark: {
                                waveform: "sawtooth",
                                pitchHz: 80,
                                glideSemitones: -.6,
                                durationMs: 85,
                                attackMs: 6,
                                releaseMs: 16,
                                lowpassHz: 420,
                                volume: 1.05,
                                intonation: {
                                  variationSemitones: 1,
                                  declineSemitones: 3.5,
                                  questionRiseSemitones: 2.5,
                                  exclaimLiftSemitones: 1
                                },
                                syllableMs: 64
                              },
                              "high-pitched": {
                                waveform: "triangle",
                                pitchHz: 300,
                                glideSemitones: -.8,
                                durationMs: 55,
                                attackMs: 2,
                                releaseMs: 10,
                                lowpassHz: null,
                                volume: .8,
                                intonation: {
                                  variationSemitones: 2.2,
                                  declineSemitones: 2,
                                  questionRiseSemitones: 5,
                                  exclaimLiftSemitones: 3
                                },
                                syllableMs: 44
                              },
                              gruff: {
                                waveform: "sawtooth",
                                pitchHz: 105,
                                glideSemitones: -.8,
                                durationMs: 75,
                                attackMs: 4,
                                releaseMs: 14,
                                lowpassHz: 900,
                                volume: .85,
                                intonation: {
                                  variationSemitones: 1.2,
                                  declineSemitones: 3,
                                  questionRiseSemitones: 3,
                                  exclaimLiftSemitones: 2
                                },
                                syllableMs: 58
                              },
                              lively: {
                                waveform: "square",
                                pitchHz: 230,
                                glideSemitones: .6,
                                durationMs: 55,
                                attackMs: 2,
                                releaseMs: 10,
                                lowpassHz: 2400,
                                volume: .5,
                                intonation: {
                                  variationSemitones: 2.6,
                                  declineSemitones: 1.5,
                                  questionRiseSemitones: 5,
                                  exclaimLiftSemitones: 3.5
                                },
                                syllableMs: 44
                              },
                              posh: {
                                waveform: "triangle",
                                pitchHz: 175,
                                glideSemitones: 1.2,
                                durationMs: 90,
                                attackMs: 6,
                                releaseMs: 20,
                                lowpassHz: 2e3,
                                volume: 1,
                                intonation: {
                                  variationSemitones: 2,
                                  declineSemitones: 4,
                                  questionRiseSemitones: 5,
                                  exclaimLiftSemitones: 2.5
                                },
                                syllableMs: 60
                              },
                              mechanical: {
                                waveform: "square",
                                pitchHz: 140,
                                glideSemitones: 0,
                                durationMs: 60,
                                attackMs: 0,
                                releaseMs: 4,
                                lowpassHz: 1400,
                                volume: .55,
                                intonation: {
                                  variationSemitones: 0,
                                  declineSemitones: 0,
                                  questionRiseSemitones: 0,
                                  exclaimLiftSemitones: 0
                                },
                                syllableMs: 62
                              }
                            };

                          function pU(UU) {
                            return "string" !== typeof UU ? UU : Object.hasOwn(gU, UU) ? gU[UU] : null
                          }

                          function nU(UU, uU, FU) {
                            return Math.min(FU, Math.max(uU, UU))
                          }

                          function NU(UU) {
                            const uU = nU(UU.durationMs, 10, 500),
                              FU = nU(UU.attackMs, 0, uU),
                              {
                                intonation: aU
                              } = UU;
                            return {
                              waveform: tU.includes(UU.waveform) ? UU.waveform : "sine",
                              pitchHz: nU(UU.pitchHz, 20, 4e3),
                              glideSemitones: nU(UU.glideSemitones, -24, 24),
                              durationMs: uU,
                              attackMs: FU,
                              releaseMs: nU(UU.releaseMs, 0, uU - FU),
                              lowpassHz: null === UU.lowpassHz ? null : nU(UU.lowpassHz, 20, 2e4),
                              volume: nU(UU.volume, 0, 2),
                              intonation: {
                                variationSemitones: nU(aU.variationSemitones, 0, 6),
                                declineSemitones: nU(aU.declineSemitones, 0, 12),
                                questionRiseSemitones: nU(aU.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: nU(aU.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: nU(UU.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const UU in modules) Object.freeze(modules[UU]);