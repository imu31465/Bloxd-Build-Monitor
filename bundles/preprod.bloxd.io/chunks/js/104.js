export const id = 104;
export const ids = [104, 120];
export const modules = {
    6482: (II, RI, sI) => {
      sI.d(RI, {
        e: () => XI,
        h: () => wI
      });
      var WI = sI(1368),
        QI = sI.n(WI),
        TI = sI(73),
        eI = sI(1468),
        gI = sI(6491),
        MI = sI(2405),
        OI = sI(3850),
        lI = sI(6493),
        AI = sI(1575);
      const cI = new WeakMap;
      let zI = 0;

      function JI(II) {
        let RI = cI.get(II);
        return void 0 === RI && (RI = zI++, cI.set(II, RI)), RI
      }

      function qI(II) {
        let {
          piece: RI
        } = II;
        return "space" === RI.kind ? (0, AI.jsx)(AI.Fragment, {
          children: RI.text
        }) : (0, AI.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${RI.delayMs}ms`
          },
          children: (0, AI.jsx)(gI.e, {
            text: "icon" === RI.kind ? `[[${RI.icon}]]` : RI.text
          })
        })
      }

      function XI(II) {
        let {
          display: RI
        } = II;
        const {
          selectedLanguage: sI
        } = (0, eI.H)(), WI = (0, TI.useMemo)((() => (0, lI.b)((0, lI.f)(RI).plan.pieces)), [RI, sI.code]);
        return (0, AI.jsxs)("div", {
          className: QI()("Dialogue", {
            DialogueAnimateIn: !1 !== RI.animateIn
          }),
          children: [RI.speakerName && (0, AI.jsx)(MI.c, {
            text: RI.speakerName,
            className: "DialogueSpeaker"
          }), (0, AI.jsx)("p", {
            className: "DialogueLine",
            children: WI.map(((II, RI) => 1 === II.length && "space" === II[0].kind ? II[0].text : (0, AI.jsx)("span", {
              className: "DialogueGlue",
              children: II.map(((II, RI) => (0, AI.jsx)(qI, {
                piece: II
              }, RI)))
            }, RI)))
          })]
        })
      }
      const wI = (0, TI.memo)((function() {
        const II = (0, OI.f)("dialogue");
        return (0, AI.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: II && (0, AI.jsx)(XI, {
            display: II
          }, JI(II))
        })
      }))
    },
    6344: (II, RI, sI) => {
        sI.r(RI), sI.d(RI, {
          default: () => Re
        });
        var WI = sI(73),
          QI = sI(1368),
          TI = sI.n(QI),
          eI = sI(1925),
          gI = sI(1934),
          MI = sI(30),
          OI = sI(95),
          lI = sI(6350),
          AI = sI(6362),
          cI = sI(6370),
          zI = sI(5776),
          JI = sI(1575);
        const qI = "/textures/docs/icons";

        function XI(II) {
          let {
            name: RI,
            isTinted: sI,
            className: WI,
            style: QI
          } = II;
          const eI = `${qI}/${RI}.png`;
          return sI ? (0, JI.jsxs)("span", {
            className: TI()("DocsPixelIcon", "Tinted", WI),
            "aria-hidden": "true",
            style: QI,
            children: [(0, JI.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${eI}")`,
                WebkitMaskImage: `url("${eI}")`
              }
            }), (0, JI.jsx)("img", {
              src: eI,
              alt: ""
            })]
          }) : (0, JI.jsx)("img", {
            className: TI()("DocsPixelIcon", WI),
            src: eI,
            alt: "",
            "aria-hidden": "true",
            style: QI
          })
        }
        const wI = 1500;

        function EI() {
          const [II, RI] = (0, WI.useState)(null);
          (0, WI.useEffect)((() => {
            if (null === II) return;
            const sI = setTimeout((() => {
              RI(null)
            }), wI);
            return () => {
              clearTimeout(sI)
            }
          }), [II]);
          return [II, II => {
            (0, zI.e)(II).then((() => {
              RI({
                text: II,
                failed: !1
              })
            }), (sI => {
              console.error("Could not copy to the clipboard", sI), RI({
                text: II,
                failed: !0
              })
            }))
          }]
        }

        function kI(II) {
          let {
            text: RI,
            label: sI,
            className: WI
          } = II;
          const [QI, eI] = EI(), gI = !1 === (null === QI || void 0 === QI ? void 0 : QI.failed);
          return (0, JI.jsxs)("button", {
            type: "button",
            className: TI()("DocsCopyButton", WI, {
              Copied: gI
            }),
            title: "Copy to clipboard",
            "aria-label": sI ? void 0 : `Copy ${RI}`,
            onClick: II => {
              II.stopPropagation(), eI(RI)
            },
            children: [(0, JI.jsx)(XI, {
              name: gI ? "check" : "copy"
            }), sI && (0, JI.jsx)("span", {
              children: gI ? "Copied" : null !== QI && void 0 !== QI && QI.failed ? "Copy failed" : sI
            })]
          })
        }
        lI.e.registerLanguage("javascript", AI.d), lI.e.registerLanguage("typescript", cI.d);
        const bI = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          xI = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          SI = 24;

        function HI(II) {
          let {
            code: RI,
            lang: sI,
            compact: QI = !1
          } = II;
          const eI = (0, WI.useMemo)((() => function(II, RI) {
              const sI = bI[RI];
              return sI ? lI.e.highlight(II, {
                language: sI
              }).value : II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(RI, sI)), [RI, sI]),
            gI = RI.split("\n").length,
            MI = !QI && gI > SI + 6,
            [OI, AI] = (0, WI.useState)(!1),
            cI = bI[sI];
          return (0, JI.jsxs)("div", {
            className: TI()("DocsCodeBlock", {
              Compact: QI,
              Collapsed: MI && !OI
            }),
            children: [!QI && (0, JI.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, JI.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: cI ? xI[cI] : "Text"
              }), (0, JI.jsx)(kI, {
                text: RI,
                label: "Copy"
              })]
            }), (0, JI.jsx)("pre", {
              children: (0, JI.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: eI
                }
              })
            }), MI && (0, JI.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": OI,
              onClick: () => {
                AI(!OI)
              },
              children: [(0, JI.jsx)(XI, {
                name: OI ? "chevron-up" : "chevron-down"
              }), OI ? "Show less" : `Show all ${gI} lines`]
            })]
          })
        }
        var pI = sI(6395);
        var vI = sI(6375);
        const KI = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function rI(II) {
          const RI = new Map;
          let sI, WI = [],
            QI = !1;
          const TI = () => {
            sI && RI.set(sI.name, sI.lines.join("\n").trimEnd())
          };
          for (const eI of II.split("\n")) {
            const II = eI.match(KI);
            QI || eI.startsWith("/*") ? (QI || (TI(), sI = void 0), WI.push(eI), QI = !eI.includes("*/")) : II ? (TI(), sI = {
              name: II[1],
              lines: [...WI, eI]
            }, WI = []) : sI && (eI.startsWith(" ") || eI.startsWith("\t") || /^[}\])|]/.test(eI)) ? sI.lines.push(eI) : sI && "" !== eI.trim() && (TI(), sI = void 0)
          }
          return TI(), RI
        }

        function dI(II) {
          return "methods" === II || "callbacks" === II || "settings" === II
        }
        const jI = {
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
              setterSnippet: (II, RI) => `api.setClientOption(playerId, "${II}", ${RI})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (II, RI) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${II}", ${RI})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (II, RI) => `api.setMobSetting(mobId, "${II}", ${RI})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (II, RI) => `api.setVehicleSetting(vehicleId, "${II}", ${RI})`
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
          nI = {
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

        function ZI(II) {
          return II.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function LI(II) {
          let RI = !1;
          return II.split("\n").map((II => (II.startsWith("```") && (RI = !RI), !RI && /^#{3,} /.test(II) ? II.slice(1) : II))).join("\n")
        }

        function CI(II) {
          return "readme" === II ? "getting-started" : ZI(II)
        }
        const FI = "## Glossary of Referenced Types";
        const iI = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...vI.e.flatMap((II => {
            const RI = {
              id: II.id,
              slug: CI(II.id),
              title: II.title,
              markdown: II.content,
              ...jI[II.id]
            };
            if ("readme" === II.id) return function(II) {
              const RI = II.markdown.indexOf(FI),
                sI = II.markdown.indexOf("\n```", RI),
                WI = II.markdown.indexOf("\n```", sI + 1);
              if (-1 === RI || -1 === sI || -1 === WI) throw new Error(`Getting started has no "${FI}" section with a code block`);
              const QI = II.markdown.slice(RI + 31, sI).trim(),
                TI = [...rI(II.markdown.slice(II.markdown.indexOf("\n", sI + 1) + 1, WI))].map((II => {
                  let [RI, sI] = II;
                  return `## ${RI}\n\n\`\`\`ts\n${sI}\n\`\`\`\n`
                })),
                eI = II.markdown.slice(II.markdown.indexOf("\n", WI + 1) + 1);
              return [{
                ...II,
                markdown: `${II.markdown.slice(0,RI)}${eI}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${QI}\n\n${TI.join("\n")}`
              }]
            }(RI);
            if ("howTo" === II.id) {
              const {
                parent: II,
                guides: sI
              } = function(II) {
                const [RI, ...sI] = II.markdown.split(/^(?=## )/m), WI = [RI], QI = [];
                for (const eI of sI) {
                  var TI;
                  const RI = eI.indexOf("\n"),
                    sI = eI.slice(3, RI).trim(),
                    gI = eI.slice(RI + 1);
                  if (!gI.includes("```")) {
                    WI.push(eI);
                    continue
                  }
                  const MI = null !== (TI = nI[sI]) && void 0 !== TI ? TI : {
                    icon: "lightbulb",
                    summary: `How to use ${sI.toLowerCase()} in World Code.`
                  };
                  QI.push({
                    id: `${II.id}${sI.split(/[^A-Za-z0-9]+/).map((II=>II.charAt(0).toUpperCase()+II.slice(1))).join("")}`,
                    slug: `${II.slug}-${ZI(sI)}`,
                    title: sI,
                    layout: "article",
                    sourceAnchor: (0, pI.r)(sI),
                    markdown: `# ${sI}\n\n${LI(gI)}`,
                    ...MI
                  })
                }
                return {
                  parent: {
                    ...II,
                    markdown: WI.join(""),
                    childPageIds: QI.map((II => II.id))
                  },
                  guides: QI
                }
              }(RI);
              return [II, ...sI]
            }
            return [RI]
          }))],
          mI = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...iI.filter((II => void 0 !== II.sourceAnchor)).map((II => II.id))]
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

        function VI(II) {
          return iI.find((RI => RI.id === II))
        }
        const DI = new Map;

        function BI(II) {
          let RI = DI.get(II.id);
          return RI || (RI = (0, pI.w)(II.markdown, "changelog" === II.layout ? 3 : 2), DI.set(II.id, RI)), RI
        }

        function tI(II, RI) {
          return BI(II).sections.some((II => II.heading.anchor === RI || II.blocks.some((II => "heading" === II.kind && II.anchor === RI))))
        }

        function fI(II) {
          const [RI, ...sI] = II.replace(/^#/, "").split("-"), WI = iI.find((II => II.id === RI));
          if (!WI) return null;
          const QI = sI.length > 0 ? (0, pI.r)(sI.join("-")) : "";
          for (const eI of null !== (TI = WI.childPageIds) && void 0 !== TI ? TI : []) {
            var TI;
            const II = VI(eI);
            if (II.sourceAnchor === QI) return {
              page: II,
              anchor: ""
            };
            if (tI(II, QI)) return {
              page: II,
              anchor: QI
            }
          }
          return {
            page: WI,
            anchor: QI
          }
        }
        const YI = {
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

        function UI(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const WI = RI.slug ? `${II}/${RI.slug}` : II;
          return sI ? `${WI}#${sI}` : WI
        }
        var GI = sI(6401);
        const uI = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          NI = new Set(["GameApi", "Console", "_TypeOf"]),
          aI = 4;

        function oI(II) {
          let RI = II.length;
          for (; RI > 0 && "" === II[RI - 1].trim();) RI--;
          return II.slice(0, RI)
        }

        function PI(II) {
          var RI;
          const sI = oI(II);
          if (null === (RI = sI.at(-1)) || void 0 === RI || !RI.trimEnd().endsWith("*/")) return {
            lines: sI,
            doc: ""
          };
          const WI = sI.findLastIndex((II => II.startsWith("/**")));
          return -1 === WI ? {
            lines: sI,
            doc: ""
          } : {
            lines: oI(sI.slice(0, WI)),
            doc: sI.slice(WI).join("\n")
          }
        }

        function yI(II) {
          var RI;
          const sI = II.split("\n"),
            WI = sI.flatMap(((II, RI) => uI.test(II) ? [RI] : []));
          let QI = PI(sI.slice(0, null !== (RI = WI[0]) && void 0 !== RI ? RI : sI.length)).doc;
          return WI.map(((II, RI) => {
            var TI;
            const eI = PI(sI.slice(II, null !== (TI = WI[RI + 1]) && void 0 !== TI ? TI : sI.length)),
              gI = {
                name: sI[II].match(uI)[1],
                doc: QI,
                lines: eI.lines
              };
            return QI = eI.doc, gI
          }))
        }

        function hI(II) {
          var RI;
          const sI = II.match(/^readonly \[([\s\S]*)\]$/);
          return sI ? null !== (RI = sI[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== RI ? RI : [] : null
        }

        function IR(II) {
          if (!II.startsWith("{") || !II.endsWith("}")) return null;
          const RI = {
              keys: [],
              values: []
            },
            sI = II => {
              const sI = II.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              sI && (RI.keys.push(sI[1].startsWith('"') ? sI[1] : `"${sI[1]}"`), RI.values.push(sI[2].trim()))
            };
          let WI = 0,
            QI = "";
          for (const TI of II.slice(1, -1)) "{[(".includes(TI) ? WI++ : "}])".includes(TI) && WI--, ";" === TI && 0 === WI ? (sI(QI), QI = "") : QI += TI;
          return sI(QI), RI
        }

        function RR(II) {
          return II.length > aI ? `\n\t| ${II.join("\n\t| ")}` : II.join(" | ")
        }

        function sR(II, RI) {
          const sI = function(II, RI) {
            return II.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((II, sI) => {
              var WI;
              const QI = null === (WI = RI.get(sI)) || void 0 === WI ? void 0 : WI.object;
              return QI ? RR(QI.values) : II
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((II, sI) => {
              var WI, QI;
              const TI = null === (WI = RI.get(sI)) || void 0 === WI || null === (QI = WI.object) || void 0 === QI ? void 0 : QI.values.map(hI);
              return null !== TI && void 0 !== TI && TI.every((II => null !== II)) ? RR([...new Set(TI.flat())]) : II
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((II, sI) => {
              var WI;
              const QI = null === (WI = RI.get(sI)) || void 0 === WI ? void 0 : WI.members;
              return QI ? RR(QI) : II
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((II, sI) => {
              var WI;
              const QI = null === (WI = RI.get(sI)) || void 0 === WI ? void 0 : WI.object;
              return QI ? RR(QI.keys) : II
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((II, sI) => {
              var WI, QI;
              return null !== (WI = null === (QI = RI.get(sI)) || void 0 === QI ? void 0 : QI.text) && void 0 !== WI ? WI : II
            }))
          }(II.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), RI);
          return [II.doc, sI].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function WR(II) {
          const RI = yI(II),
            sI = function(II) {
              const RI = new Map,
                sI = II.find((II => "_TypeOf" === II.name));
              let WI = null;
              const QI = () => {
                if (WI) {
                  const II = WI.lines.join("\n");
                  RI.set(WI.name, {
                    text: II,
                    members: hI(II),
                    object: IR(II)
                  })
                }
              };
              for (const TI of sI.lines.slice(1, -1)) {
                const II = TI.match(/^\t([\w$]+): (.+)$/);
                II ? (QI(), WI = {
                  name: II[1],
                  lines: [II[2]]
                }) : WI && WI.lines.push(TI.replace(/^\t/, ""))
              }
              return QI(), RI
            }(RI),
            WI = new Map;
          for (const QI of RI) NI.has(QI.name) || WI.has(QI.name) || WI.set(QI.name, sR(QI, sI));
          return WI
        }
        let QR, TR, eR;

        function gR() {
          return TR ??= function(II) {
            const RI = yI(II).find((II => "GameApi" === II.name)),
              sI = new Map,
              WI = RI.lines;
            for (let TI = 0; TI < WI.length; TI++) {
              var QI;
              if (!WI[TI].trimStart().startsWith("/**")) continue;
              const II = TI;
              for (; TI < WI.length && !WI[TI].includes("*/");) TI++;
              const RI = null === (QI = WI[TI + 1]) || void 0 === QI ? void 0 : QI.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!RI) continue;
              let eI = null;
              const gI = [];
              let MI = "description",
                OI = !1;
              for (const sI of WI.slice(II, TI + 1).join("\n").split("\n").map((II => II.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const II = sI.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                II ? (eI = II[1].trim(), MI = "deprecation") : sI.startsWith("@") ? (MI = "otherTag", OI = !0) : "" === sI.trim() ? OI || (MI = "description", gI.push(sI)) : "deprecation" !== MI || /^[A-Z]/.test(sI.trim()) ? "otherTag" !== MI && (MI = "description", gI.push(sI)) : eI = `${eI} ${sI.trim()}`.trim()
              }
              sI.set(RI[1], {
                deprecation: eI,
                description: gI.join("\n").trim()
              })
            }
            return sI
          }(GI.default), TR
        }

        function MR() {
          if (!eR) {
            eR = new Map;
            for (const II of iI) {
              const RI = (0, pI.u)(BI(II)).flatMap((II => II.blocks));
              for (const II of (0, pI.l)(RI))
                if ("ts" === II.lang || "typescript" === II.lang)
                  for (const [RI, sI] of rI(II.code)) eR.set(RI, sI)
            }
            for (const [II, RI] of(QR ??= WR(GI.default), QR)) eR.has(II) || eR.set(II, RI)
          }
          return eR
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
        };
        let lR;

        function AR() {
          if (!lR) {
            lR = new Map;
            for (const II of iI)
              if (dI(II.layout))
                for (const RI of BI(II).sections) lR.has(RI.heading.text) || lR.set(RI.heading.text, {
                  pageId: II.id,
                  anchor: RI.heading.anchor
                })
          }
          return lR
        }

        function cR(II) {
          const RI = II.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return RI ? AR().get(RI[1]) : void 0
        }
        var zR = sI(1566);
        const JR = (0, WI.createContext)("/docs"),
          qR = (0, WI.createContext)(null),
          XR = (0, WI.createContext)(!1),
          wR = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function ER(II) {
          const RI = II.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return RI ? RI[1] : null
        }

        function kR(II) {
          let {
            colour: RI
          } = II;
          return (0, JI.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: RI
            },
            "aria-hidden": "true"
          })
        }

        function bR(II) {
          const RI = [];
          let sI = 0;
          for (const WI of II.matchAll(wR)) RI.push(II.slice(sI, WI.index), (0, JI.jsx)(kR, {
            colour: WI[0]
          }), WI[0]), sI = WI.index + WI[0].length;
          return RI.push(II.slice(sI)), RI
        }

        function xR(II) {
          let {
            href: RI,
            children: sI
          } = II;
          const QI = (0, WI.useContext)(JR);
          if (RI.startsWith("#")) {
            const II = fI(RI);
            if (II) return (0, JI.jsx)(eI.e, {
              to: UI(QI, II.page, II.anchor),
              children: (0, JI.jsx)(XR.Provider, {
                value: !0,
                children: sI
              })
            })
          }
          return (0, JI.jsx)("a", {
            href: RI,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, JI.jsx)(XR.Provider, {
              value: !0,
              children: sI
            })
          })
        }

        function SR(II) {
          let {
            code: RI
          } = II;
          const sI = (0, WI.useContext)(JR);
          if ((0, WI.useContext)(XR)) return (0, JI.jsx)("code", {
            className: "DocsInlineCode",
            children: RI
          });
          if (MR().has(RI)) return (0, JI.jsx)(KR, {
            type: RI
          });
          const QI = cR(RI);
          if (QI) return (0, JI.jsx)(eI.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: UI(sI, VI(QI.pageId), QI.anchor),
            children: RI
          });
          const TI = ER(RI);
          return (0, JI.jsxs)("code", {
            className: "DocsInlineCode",
            children: [TI && (0, JI.jsx)(kR, {
              colour: TI
            }), RI]
          })
        }

        function HR(II) {
          let {
            text: RI
          } = II;
          const sI = [];
          let QI = 0;
          for (const WI of RI.matchAll(pI.f)) {
            WI.index > QI && sI.push(...bR(RI.slice(QI, WI.index)));
            const [, II, TI, eI, gI, MI] = WI;
            II ? sI.push((0, JI.jsx)(SR, {
              code: (0, pI.p)(II, TI)
            })) : eI ? sI.push((0, JI.jsx)("strong", {
              children: (0, JI.jsx)(HR, {
                text: eI
              })
            })) : sI.push((0, JI.jsx)(xR, {
              href: MI,
              children: (0, JI.jsx)(HR, {
                text: gI
              })
            })), QI = WI.index + WI[0].length
          }
          return QI < RI.length && sI.push(...bR(RI.slice(QI))), (0, JI.jsx)(JI.Fragment, {
            children: sI.map(((II, RI) => (0, JI.jsx)(WI.Fragment, {
              children: II
            }, RI)))
          })
        }
        const pR = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          vR = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function KR(II) {
          let {
            type: RI
          } = II;
          const sI = MR(),
            QI = [];
          for (const WI of RI.trim().matchAll(pR)) {
            const [II, RI, TI, eI, gI] = WI;
            RI ? QI.push((0, JI.jsx)("span", {
              className: "DocsTypeString",
              children: II
            })) : TI && sI.has(TI) ? QI.push((0, JI.jsx)(nR, {
              name: TI,
              definition: sI.get(TI)
            })) : TI ? QI.push((0, JI.jsx)("span", {
              className: vR.has(TI) ? "DocsTypeKeyword" : "DocsTypeName",
              children: II
            })) : eI ? QI.push((0, JI.jsx)("span", {
              className: "DocsTypeNumber",
              children: II
            })) : gI ? QI.push(" ") : QI.push((0, JI.jsx)("span", {
              className: "DocsTypePunctuation",
              children: II
            }))
          }
          return (0, JI.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: QI.map(((II, RI) => (0, JI.jsx)(WI.Fragment, {
              children: II
            }, RI)))
          })
        }
        const rR = 480,
          dR = 6;
        let jR = 0;

        function nR(II) {
          let {
            name: RI,
            definition: sI
          } = II;
          const QI = (0, WI.useContext)(JR),
            TI = OR[RI],
            gI = (0, WI.useRef)(null),
            MI = (0, WI.useRef)(null),
            lI = (0, WI.useRef)(null),
            [AI, cI] = (0, WI.useState)(!1),
            [zI, qI] = (0, WI.useState)(null),
            wI = (0, WI.useRef)(),
            EI = (0, WI.useContext)(qR),
            [kI] = (0, WI.useState)((() => "DocsTypePopover-" + jR++)),
            bI = () => {
              clearTimeout(wI.current), cI(!0)
            },
            xI = () => {
              clearTimeout(wI.current), wI.current = setTimeout((() => {
                cI(!1)
              }), 120)
            };
          return (0, WI.useEffect)((() => {
            if (!AI) return;
            const II = II => {
              if ("Escape" === II.key) {
                var RI, sI;
                if (null !== (RI = MI.current) && void 0 !== RI && RI.contains(document.activeElement)) null === (sI = gI.current) || void 0 === sI || sI.focus();
                cI(!1)
              }
            };
            return document.addEventListener("keydown", II), () => {
              document.removeEventListener("keydown", II)
            }
          }), [AI]), (0, WI.useEffect)((() => () => {
            clearTimeout(wI.current)
          }), []), (0, WI.useLayoutEffect)((() => {
            if (!AI || !gI.current || !MI.current) return void qI(null);
            const II = gI.current.getBoundingClientRect(),
              RI = MI.current.offsetHeight,
              sI = Math.min(rR, window.innerWidth - 32),
              WI = Math.min(Math.max(16, II.left), window.innerWidth - sI - 16),
              QI = II.bottom + dR + RI < window.innerHeight;
            qI({
              left: WI,
              top: QI ? II.bottom + dR : Math.max(16, II.top - dR - RI)
            })
          }), [AI]), (0, JI.jsxs)(JI.Fragment, {
            children: [(0, JI.jsx)("button", {
              type: "button",
              ref: gI,
              className: "DocsTypeLink",
              "aria-expanded": AI,
              "aria-describedby": AI ? kI : void 0,
              onMouseEnter: bI,
              onMouseLeave: xI,
              onFocus: bI,
              onBlur: xI,
              onKeyDown: II => {
                "Tab" === II.key && !II.shiftKey && lI.current && (II.preventDefault(), lI.current.focus())
              },
              onClick: bI,
              children: RI
            }), AI && (0, OI.createPortal)((0, JI.jsxs)("span", {
              ref: MI,
              id: kI,
              className: "DocsTypePopover",
              role: "tooltip",
              style: zI ? {
                left: zI.left,
                top: zI.top,
                maxWidth: rR
              } : {
                visibility: "hidden"
              },
              onMouseEnter: bI,
              onMouseLeave: xI,
              onFocus: bI,
              onBlur: xI,
              children: [(0, JI.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, JI.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: RI
                }), TI && (0, JI.jsxs)(eI.e, {
                  ref: lI,
                  className: "DocsTypePopoverLink",
                  to: UI(QI, VI(TI)),
                  onClick: () => {
                    cI(!1)
                  },
                  onKeyDown: II => {
                    if ("Tab" === II.key) {
                      var RI;
                      if (II.preventDefault(), II.shiftKey || !gI.current || ! function(II, RI) {
                          const sI = [...document.querySelectorAll(zR.b)],
                            WI = sI.slice(sI.indexOf(II) + 1).find((II => II.getClientRects().length > 0 && !(null !== RI && void 0 !== RI && RI.contains(II))));
                          return null === WI || void 0 === WI || WI.focus(), void 0 !== WI
                        }(gI.current, MI.current)) null === (RI = gI.current) || void 0 === RI || RI.focus();
                      II.shiftKey || cI(!1)
                    }
                  },
                  children: [VI(TI).title, (0, JI.jsx)(XI, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, JI.jsx)(HI, {
                lang: "ts",
                code: sI,
                compact: !0
              })]
            }), null !== EI && void 0 !== EI ? EI : document.body)]
          })
        }
        var ZR = sI(237),
          LR = sI(6410),
          CR = sI(6414),
          FR = sI(6423);
        const iR = {
          progressBar: {
            WQ: 30,
            QQ: .075,
            TQ: 5,
            eQ: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            OQ: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            AQ: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            cQ: !0,
            scale: 3,
            rotation: 15,
            zQ: !1
          },
          gravityBar: {
            WQ: 30,
            qQ: .25,
            wQ: 3,
            EQ: .8,
            gravity: 1,
            kQ: 1.5,
            bQ: 8,
            xQ: 4,
            eQ: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            pQ: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            KQ: 5,
            rQ: 1200,
            dQ: .15,
            jQ: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var mR = sI(406),
          VR = sI(2432);

        function DR(II) {
          return II.startsWith("fa-")
        }
        const BR = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          tR = {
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

        function fR(II) {
          return "string" === typeof II ? "text" : "entityName" in II || "translationKey" in II ? "other" : (0, mR.Mb)(II) ? "progressBar" : (0, mR.Jb)(II) ? "keyBinding" : "icon" in II ? "icon" : "str" in II && "string" === typeof II.str ? "text" : "other"
        }
        const YR = [{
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
          UR = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...YR],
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
                options: VR.m
              },
              isRequired: !0
            }, ...YR],
            other: []
          };

        function GR(II) {
          return "string" === typeof II ? {
            str: II
          } : II
        }

        function uR(II, RI) {
          let sI = GR(II);
          for (const WI of RI) sI = sI && "object" === typeof sI ? sI[WI] : void 0;
          return sI
        }

        function NR(II, RI, sI) {
          const WI = (II, QI) => {
            var TI;
            const eI = RI[QI],
              gI = {
                ...II
              };
            if (QI === RI.length - 1) return void 0 === sI ? delete gI[eI] : gI[eI] = sI, gI;
            const MI = WI(null !== (TI = II[eI]) && void 0 !== TI ? TI : {}, QI + 1);
            return 0 === Object.keys(MI).length ? delete gI[eI] : gI[eI] = MI, gI
          };
          return function(II) {
            const RI = Object.keys(II);
            return "string" === typeof II.str && 1 === RI.length ? II.str : II
          }(WI(GR(II), 0))
        }

        function aR(II, RI) {
          const sI = fR(II),
            WI = UR[sI].find((II => II.path.join(".") === RI.join("."))),
            QI = null !== WI && void 0 !== WI && WI.isRequired && "other" !== sI ? uR(tR[sI], RI) : void 0;
          return NR(II, RI, QI)
        }

        function oR(II) {
          switch (fR(II)) {
            case "text":
              return String(uR(II, ["str"]));
            case "icon":
              return String(uR(II, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(uR(II,["progress"])))}%`;
            case "keyBinding":
              return String(uR(II, ["action"]));
            case "other":
              return JSON.stringify(II)
          }
        }
        const PR = /^[A-Za-z_$][\w$]*$/;

        function yR(II) {
          if (Array.isArray(II)) return `[${II.map(yR).join(", ")}]`;
          if (II && "object" === typeof II) {
            const RI = Object.entries(II).map((II => {
              let [RI, sI] = II;
              return `${PR.test(RI)?RI:JSON.stringify(RI)}: ${yR(sI)}`
            }));
            return 0 === RI.length ? "{}" : `{ ${RI.join(", ")} }`
          }
          return JSON.stringify(II)
        }

        function hR(II) {
          const RI = II.map(yR),
            sI = `[${RI.join(", ")}]`;
          return sI.length <= 60 ? sI : `[\n${RI.map((II=>`    ${II},`)).join("\n")}\n]`
        }
        const Is = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Rs(II) {
          let RI = "";
          for (let QI = 0; QI < II.length; QI++) {
            const TI = II[QI];
            if ("\\" === TI) {
              var sI;
              const WI = null !== (sI = II[QI + 1]) && void 0 !== sI ? sI : "";
              RI += "'" === WI ? "'" : TI + WI, QI++
            } else if ('"' === TI) RI += '\\"';
            else {
              var WI;
              RI += null !== (WI = Is[TI]) && void 0 !== WI ? WI : TI
            }
          }
          return `"${RI}"`
        }

        function ss(II) {
          if ("string" === typeof II) return !0;
          if (!II || "object" !== typeof II || Array.isArray(II)) return !1;
          const RI = II;
          return "ProgressBar" === RI.type ? "number" === typeof RI.progress : "StyledKeyBinding" === RI.type ? VR.m.includes(RI.action) : "string" === typeof RI.icon || "string" === typeof RI.str || "string" === typeof RI.entityName || "string" === typeof RI.translationKey
        }

        function Ws(II) {
          let RI;
          try {
            RI = function(II) {
              let RI = "",
                sI = "",
                WI = 0;
              const QI = () => {
                RI += sI.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), sI = ""
              };
              for (; WI < II.length;) {
                const TI = II.slice(WI).search(/["'`]|\/\//);
                if (-1 === TI) {
                  sI += II.slice(WI);
                  break
                }
                sI += II.slice(WI, WI + TI);
                const eI = WI + TI,
                  gI = II[eI];
                if ("/" === gI) {
                  const RI = II.indexOf("\n", eI);
                  WI = -1 === RI ? II.length : RI;
                  continue
                }
                if (QI(), "`" === gI) throw new Error("Use quotes rather than template strings.");
                let MI = eI + 1;
                for (; MI < II.length && II[MI] !== gI;) MI += "\\" === II[MI] ? 2 : 1;
                if (MI >= II.length) throw new Error("A string is missing its closing quote.");
                const OI = II.slice(eI + 1, MI);
                RI += Rs(OI), WI = MI + 1
              }
              return QI(), JSON.parse(RI)
            }(II.trim())
          } catch (WI) {
            return {
              parts: null,
              error: WI instanceof SyntaxError ? "This isn't a valid array yet." : WI.message
            }
          }
          if (!Array.isArray(RI)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const sI = RI.findIndex((II => !ss(II)));
          return -1 !== sI ? {
            parts: null,
            error: `Part ${sI+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: RI,
            error: null
          }
        }
        const Qs = 1 / ZR.i.clientTicksPerSecond,
          Ts = 700,
          es = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          gs = {
            progressBar: iR.progressBar.OQ,
            timedClick: iR.timedClick.icon,
            gravityBar: iR.gravityBar.icon,
            precisionBar: iR.precisionBar.icon,
            rhythmClick: iR.rhythmClick.icon
          };

        function Ms(II) {
          let {
            type: RI
          } = II;
          const [sI, QI] = (0, WI.useState)("ready"), [eI, gI] = (0, WI.useState)(1), [MI, OI] = (0, WI.useState)(!0), lI = (0, WI.useRef)(null), AI = (0, WI.useRef)(null), cI = (0, WI.useRef)(null), zI = (0, WI.useRef)(new Set), qI = (0, WI.useRef)(!1), wI = gs[RI], EI = (0, WI.useMemo)((() => ({
            getState: () => {
              var II, RI;
              return null !== (II = null === (RI = cI.current) || void 0 === RI ? void 0 : RI.getState()) && void 0 !== II ? II : es
            },
            onFrame: II => (zI.current.add(II), () => {
              zI.current.delete(II)
            })
          })), []);
          (0, WI.useEffect)((() => {
            const II = lI.current,
              RI = AI.current;
            if (!II || !RI) return;
            const sI = new ResizeObserver((() => {
              gI(II.clientWidth / Math.max(1, RI.offsetWidth))
            }));
            return sI.observe(II), () => {
              sI.disconnect()
            }
          }), []), (0, WI.useEffect)((() => {
            var II;
            if ("playing" !== sI) return;
            let WI = !1;
            const TI = new FR.g[RI](iR[RI], (II => {
              WI = !0, OI(!1), QI(II ? "succeeded" : "failed")
            }), (() => {}));
            cI.current = TI;
            let eI = 0,
              gI = performance.now(),
              MI = requestAnimationFrame((function II(RI) {
                for (eI += Math.min(.25, (RI - gI) / 1e3), gI = RI; eI >= Qs && !WI;) eI -= Qs, TI.handleTick(Qs);
                for (const sI of zI.current) sI();
                WI || (MI = requestAnimationFrame(II))
              }));
            return null === (II = lI.current) || void 0 === II || II.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(MI), TI.tearDown(), cI.current = null, qI.current = !1
            }
          }), [sI, RI]), (0, WI.useEffect)((() => {
            if (MI) return;
            const II = setTimeout((() => {
              OI(!0)
            }), Ts);
            return () => {
              clearTimeout(II)
            }
          }), [MI]);
          const kI = II => {
            var RI;
            "playing" === sI && qI.current !== II && (qI.current = II, null === (RI = cI.current) || void 0 === RI || RI.handleMouseInput(II))
          };
          return (0, JI.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, JI.jsxs)("div", {
              ref: lI,
              className: TI()("DocsQteStage", {
                Playing: "playing" === sI
              }),
              tabIndex: "playing" === sI ? 0 : -1,
              role: "playing" === sI ? "button" : void 0,
              "aria-label": "playing" === sI ? `${RI} quick time event: click or press Space` : void 0,
              onPointerDown: II => {
                0 === II.button && kI(!0)
              },
              onPointerUp: () => {
                kI(!1)
              },
              onPointerLeave: () => {
                kI(!1)
              },
              onPointerCancel: () => {
                kI(!1)
              },
              onKeyDown: II => {
                "playing" !== sI || " " !== II.key && "Enter" !== II.key || (II.preventDefault(), kI(!0))
              },
              onKeyUp: II => {
                "playing" !== sI || " " !== II.key && "Enter" !== II.key || kI(!1)
              },
              children: [(0, JI.jsx)("div", {
                ref: AI,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${eI})`
                },
                children: "playing" === sI && (0, JI.jsx)(CR.e.Provider, {
                  value: EI,
                  children: (0, JI.jsx)(LR.e, {
                    qte: {
                      type: RI,
                      parameters: iR[RI]
                    }
                  })
                })
              }), "playing" !== sI && (0, JI.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== sI && (0, JI.jsxs)("div", {
                  className: TI()("DocsQteResult", "succeeded" === sI ? "Succeeded" : "Failed"),
                  children: [(0, JI.jsx)(XI, {
                    name: "succeeded" === sI ? "check" : "cross",
                    isTinted: !0
                  }), (0, JI.jsx)("span", {
                    children: "succeeded" === sI ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, JI.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !MI,
                  onClick: () => {
                    QI("playing")
                  },
                  children: [(0, JI.jsx)(XI, {
                    name: "ready" === sI ? "play" : "replay"
                  }), (0, JI.jsx)("span", {
                    children: "ready" === sI ? `Try ${RI}` : "Play again"
                  })]
                })]
              })]
            }), wI && !DR(wI) && (0, JI.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, JI.jsx)("code", {
                children: wI
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Os(II) {
          let {
            level: RI,
            text: sI,
            anchor: WI,
            className: QI
          } = II;
          const eI = `h${Math.min(RI,6)}`;
          return (0, JI.jsxs)(eI, {
                id: WI,
                className: TI()("DocsHeading", QI),
                children: [(0, JI.jsx)(HR, {
                      text: sI
                    }), (0, JI.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${WI}`,
                        "aria-label": `Link to ${sI.replace(/`/g,"")}`,children:"#"})]})}function ls(II){let{items:RI,ordered:sI}=II;const WI=sI?"ol":"ul";return(0,JI.jsx)(WI,{className:"DocsList",children:RI.map(((II,RI)=>(0,JI.jsxs)("li",{children:[(0,JI.jsx)(HR,{text:II.text}),II.children.length>0&&(0,JI.jsx)(ls,{items:II.children,ordered:sI})]},RI)))})}function As(II){const RI=II[0],sI="paragraph"===(null===RI||void 0===RI?void 0:RI.kind)?RI.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(sI)?"warning":/^\*\*(tip|prefer)/.test(sI)?"tip":"note"}function cs(II){let{block:RI}=II;switch(RI.kind){case"heading":return(0,JI.jsx)(Os,{level:RI.level,text:RI.text,anchor:RI.anchor});case"paragraph":return(0,JI.jsx)("p",{children:(0,JI.jsx)(HR,{text:RI.text})});case"code":{const II="ts"===RI.lang?function(II){const RI=II.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return RI&&Object.hasOwn(iR,RI[1])?RI[1]:null}(RI.code):null;return(0,JI.jsxs)(JI.Fragment,{children:[(0,JI.jsx)(HI,{code:RI.code,lang:RI.lang}),II&&(0,JI.jsx)(Ms,{type:II})]})}case"table":return(0,JI.jsx)("div",{className:"DocsTableScroll",children:(0,JI.jsxs)("table",{className:"DocsTable",children:[(0,JI.jsx)("thead",{children:(0,JI.jsx)("tr",{children:RI.header.map(((II,RI)=>(0,JI.jsx)("th",{children:(0,JI.jsx)(HR,{text:II})},RI)))})}),(0,JI.jsx)("tbody",{children:RI.rows.map(((II,RI)=>(0,JI.jsx)("tr",{children:II.map(((II,RI)=>(0,JI.jsx)("td",{children:(0,JI.jsx)(HR,{text:II})},RI)))},RI)))})]})});case"list":return(0,JI.jsx)(ls,{items:RI.items,ordered:RI.ordered});case"quote":return(0,JI.jsx)("aside",{className:TI()("DocsCallout",As(RI.blocks)),children:(0,JI.jsx)(zs,{blocks:RI.blocks})});case"rule":return(0,JI.jsx)("hr",{className:"DocsRule"})}}function zs(II){let{blocks:RI}=II;return(0,JI.jsx)(JI.Fragment,{children:RI.map(((II,RI)=>(0,JI.jsx)(cs,{block:II},RI)))})}var qs=sI(6382),Xs=sI(6389);function ws(II){return"blocks"===II||"items"===II}const Es=new Map;function ks(II){let RI=Es.get(II);return RI||(RI=function(II){const RI={entries:[],legend:[],notes:[],examples:[]};let sI=!1;for(const TI of II.split(/\r?\n/).slice(1)){if(TI.startsWith("#")){const II=TI.replace(/^# ?/,""),WI=II.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);WI?RI.legend.push({code:WI[1],meaning:WI[2],usage:WI[3].trim()}):/^Examples:/.test(II.trim())?sI=!0:sI&&II.trim()?RI.examples.push(II.trim()):II.trim()&&!/^\s/.test(II)&&RI.notes.push(II.trim());continue}const II=TI.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var WI,QI;II&&RI.entries.push({name:II[1],variants:null!==(WI=null===(QI=II[2])||void 0===QI?void 0:QI.split(","))&&void 0!==WI?WI:[]})}return RI}("blocks"===II?qs:Xs),Es.set(II,RI)),RI}function bs(II){let{className:RI,value:sI,placeholder:WI,label:QI,onChange:TI,count:eI,children:gI}=II;return(0,JI.jsxs)("div",{className:RI,children:[(0,JI.jsx)(XI,{name:"magnifying-glass"}),(0,JI.jsx)("input",{type:"search",value:sI,placeholder:WI,"aria-label":QI,onChange:II=>{TI(II.target.value)}}),gI,eI&&(0,JI.jsxs)("span",{className:"DocsFilterCount",children:[eI.visible," of ",eI.total]})]})}var xs=sI(1747);function Ss(II){const RI=II.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return RI?RI[2]:null}function Hs(II){return"paragraph"===II.kind&&""===II.text.trim()}function ps(II){const RI={name:II.heading.text,description:[],params:[],returns:null};let sI="description";for(const QI of II.blocks)if(!Hs(QI))if("heading"===QI.kind&&/^Parameters:?$/.test(QI.text))sI="params";else if("heading"===QI.kind&&/^Returns:?$/.test(QI.text))sI="returns",RI.returns={type:"",description:[]};else if("params"!==sI||"table"!==QI.kind){if("returns"===sI&&"paragraph"===QI.kind&&""===RI.returns.type){const II=Ss(QI.text);if(null!==II){RI.returns.type=II.replaceAll("\\|","|");continue}}"returns"===sI?RI.returns.description.push(QI):RI.description.push(QI)}else for(const[II,sI,TI]of QI.rows){var WI;RI.params.push({name:II,type:null!==(WI=Ss(sI))&&void 0!==WI?WI:sI,description:null!==TI&&void 0!==TI?TI:""})}return RI}const vs=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Ks(II){return II.filter((II=>!Hs(II)))}const rs=/^[\w][\w .'&!:()-]*$/,ds=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function ns(II){var RI;if("code"===II.kind&&"text"===II.lang){const RI=II.code.split("\n").map((II=>II.trim())).filter(Boolean);return RI.length>0&&RI.every((II=>rs.test(II)))?RI.map((II=>({name:II}))):null}return"paragraph"===II.kind&&ds.test(II.text.trim())?[...II.text.matchAll(/`([ ^ `]+)` / g)].flatMap((II => II[1].split(/,\s*/).map((II => ({
                              name: II.trim()
                            }))))): "table" === II.kind && null !== (RI = II.header[0]) && void 0 !== RI && RI.startsWith("Song") ? II.rows.map((II => {
                              let [RI, sI] = II;
                              return {
                                name: RI.replace(/`/g, ""),
                                caption: sI
                              }
                            })) : null
                          }

                          function Zs(II) {
                            const RI = [];
                            for (const sI of II) {
                              const II = ns(sI),
                                WI = RI.at(-1),
                                QI = "table" === sI.kind;
                              II ? "names" === (null === WI || void 0 === WI ? void 0 : WI.kind) && WI.isSongs === QI ? WI.names.push(...II) : RI.push({
                                kind: "names",
                                names: II,
                                isSongs: QI
                              }) : RI.push({
                                kind: "block",
                                block: sI
                              })
                            }
                            return RI
                          }
                          const Ls = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Cs(II, RI) {
                            return `${Ls[II]}-${(0,pI.r)(RI)}`
                          }
                          const Fs = new WeakMap;

                          function is(II, RI, sI) {
                            let WI = Fs.get(RI);
                            if (!WI) {
                              WI = new Map;
                              const sI = new Set;
                              for (const QI of (0, pI.u)(RI)) {
                                const RI = Zs(Ks(QI.blocks)).map((RI => {
                                  if ("block" === RI.kind) return RI;
                                  return {
                                    kind: "names",
                                    names: RI.names.map((RI => {
                                      var WI, TI;
                                      const eI = Cs(II, RI.name);
                                      let gI = eI;
                                      for (let II = 2; sI.has(gI); II++) gI = `${eI}-${II}`;
                                      return sI.add(gI), {
                                        ...RI,
                                        anchor: gI,
                                        heading: null !== (WI = null === (TI = QI.heading) || void 0 === TI ? void 0 : TI.text) && void 0 !== WI ? WI : ""
                                      }
                                    })),
                                    isSongs: RI.isSongs
                                  }
                                }));
                                WI.set(QI.blocks, RI)
                              }
                              Fs.set(RI, WI)
                            }
                            const QI = WI.get(sI);
                            if (!QI) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return QI
                          }
                          const ms = "/textures/docs/skinPreviews",
                            Vs = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Ds = sI(3416),
                            Bs = sI(3432);

                          function ts(II) {
                            return Object.hasOwn(Ds.g, II) ? Ds.g[II] : null
                          }
                          const fs = {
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
                            blendMode: Bs.i.Standard
                          };

                          function Ys(II, RI, sI) {
                            return RI + (sI - RI) * II()
                          }

                          function Us(II, RI, sI) {
                            return II + (RI - II) * sI
                          }

                          function Gs(II) {
                            return II.length > 0 && "timeFraction" in II[0]
                          }

                          function us(II, RI) {
                            if (0 === II.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Gs(II.colorGradients)) {
                              const sI = II.colorGradients,
                                {
                                  color: WI
                                } = sI[Math.floor(RI() * sI.length) % sI.length];
                              return [{
                                at: 0,
                                colour: [WI[0] / 255, WI[1] / 255, WI[2] / 255, 1]
                              }]
                            }
                            return [...II.colorGradients].sort(((II, RI) => II.timeFraction - RI.timeFraction)).map((II => {
                              var sI, WI, QI;
                              const TI = II.minColor,
                                eI = null !== (sI = II.maxColor) && void 0 !== sI ? sI : TI,
                                gI = RI(),
                                MI = [Us(TI[0], eI[0], gI) / 255, Us(TI[1], eI[1], gI) / 255, Us(TI[2], eI[2], gI) / 255, Us(null !== (WI = TI[3]) && void 0 !== WI ? WI : 1, null !== (QI = eI[3]) && void 0 !== QI ? QI : 1, gI)];
                              return {
                                at: II.timeFraction,
                                colour: MI
                              }
                            }))
                          }

                          function Ns(II, RI, sI, WI) {
                            const QI = Ys(WI, II.minEmitPower, II.maxEmitPower),
                              TI = RI => Ys(WI, Math.min(II.dir1[RI], II.dir2[RI]), Math.max(II.dir1[RI], II.dir2[RI])) * QI,
                              eI = [...II.velocityGradients].sort(((II, RI) => II.timeFraction - RI.timeFraction)).map((II => ({
                                at: II.timeFraction,
                                factor: Ys(WI, II.factor, II.factor2)
                              })));
                            return {
                              pos: [Ys(WI, RI[0], sI[0]), Ys(WI, RI[1], sI[1]), Ys(WI, RI[2], sI[2])],
                              dir: [TI(0), TI(1), TI(2)],
                              age: 0,
                              life: Ys(WI, II.minLifeTime, II.maxLifeTime),
                              size: Ys(WI, II.minSize, II.maxSize),
                              colours: us(II, WI),
                              velocityFactors: eI
                            }
                          }

                          function as(II, RI, sI, WI) {
                            if (RI < II[0].at) return sI(Math.min(1, II.length - 1));
                            for (let QI = 0; QI < II.length - 1; QI++)
                              if (RI <= II[QI + 1].at) {
                                const TI = II[QI + 1].at - II[QI].at;
                                return WI(sI(QI), sI(QI + 1), TI > 0 ? (RI - II[QI].at) / TI : 1)
                              } return sI(II.length - 1)
                          }

                          function os(II) {
                            return as(II.colours, II.age / II.life, (RI => II.colours[RI].colour), ((II, RI, sI) => [Us(II[0], RI[0], sI), Us(II[1], RI[1], sI), Us(II[2], RI[2], sI), Us(II[3], RI[3], sI)]))
                          }

                          function Ps(II, RI, sI) {
                            if (II.age += sI, II.age >= II.life) return !1;
                            const WI = function(II) {
                              return 0 === II.velocityFactors.length ? 1 : as(II.velocityFactors, II.age / II.life, (RI => II.velocityFactors[RI].factor), Us)
                            }(II) * sI;
                            for (let TI = 0; TI < 3; TI++) {
                              var QI;
                              II.pos[TI] += II.dir[TI] * WI, II.dir[TI] += (null !== (QI = RI[TI]) && void 0 !== QI ? QI : 0) * sI
                            }
                            return !0
                          }

                          function ys(II) {
                            return String(Math.round(1e6 * II) / 1e6)
                          }

                          function hs(II) {
                            return `[${II.map(ys).join(", ")}]`
                          }

                          function IW(II, RI) {
                            const sI = `${RI}    `;
                            return `[\n${(Gs(II)?II.map((II=>{const RI=[`${sI}    timeFraction: ${ys(II.timeFraction)},`,`${sI}    minColor: ${hs(II.minColor)},`];return II.maxColor&&RI.push(`${sI}    maxColor: ${hs(II.maxColor)},`),`${sI}{\n${RI.join("\n")}\n${sI}},`})):II.map((II=>`
                            $ {
                              sI
                            } {
                              color: $ {
                                hs(II.color)
                              }
                            }, `))).join("\n")}\n${RI}]`
                          }
                          const RW = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            sW = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const WW = .6;

                          function QW(II, RI) {
                            return `${RI?"song":"sound"}:${II}`
                          }
                          let TW = {
                              track: null,
                              volume: WW
                            },
                            eW = null,
                            gW = 0,
                            MW = 0;
                          const OW = new Set;

                          function lW(II) {
                            TW = {
                              ...TW,
                              ...II
                            }, OW.forEach((II => {
                              II()
                            }))
                          }

                          function AW(II) {
                            TW.track && lW({
                              track: {
                                ...TW.track,
                                ...II
                              }
                            })
                          }

                          function cW(II) {
                            const [RI, sI] = (0, WI.useState)((() => II(TW))), QI = (0, WI.useRef)(II);
                            return QI.current = II, (0, WI.useEffect)((() => {
                              const II = () => {
                                sI((() => QI.current(TW)))
                              };
                              return OW.add(II), II(), () => {
                                OW.delete(II)
                              }
                            }), []), RI
                          }

                          function zW() {
                            gW++;
                            const II = eW;
                            eW = null, null === II || void 0 === II || II.stop()
                          }

                          function JW(II, RI) {
                            let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            zW();
                            const QI = gW,
                              {
                                track: TI
                              } = TW,
                              eI = TI && TI.name === II && TI.isSong === RI ? TI.duration : 0;
                            MW = WI, lW({
                              track: {
                                name: II,
                                isSong: RI,
                                status: "loading",
                                duration: eI
                              }
                            }), Promise.all([sI.e(281), sI.e(311)]).then((() => sI(43429))).then((sI => {
                              let {
                                playDocsSound: TI
                              } = sI;
                              QI === gW && (eW = TI(II, RI, TW.volume, WI, {
                                onPlay: II => {
                                  QI === gW && AW({
                                    status: "playing",
                                    duration: II
                                  })
                                },
                                onEnd: II => {
                                  var RI, sI;
                                  QI === gW && (eW = null, II ? lW({
                                    track: null
                                  }) : (MW = null !== (RI = null === (sI = TW.track) || void 0 === sI ? void 0 : sI.duration) && void 0 !== RI ? RI : 0, AW({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((RI => {
                              console.error(`Could not play docs sound ${II}`, RI), QI === gW && lW({
                                track: null
                              })
                            }))
                          }

                          function qW() {
                            const {
                              track: II
                            } = TW;
                            if (!II) return;
                            if ("playing" === II.status && eW) return MW = eW.Fk(), eW.pause(), void AW({
                              status: "paused"
                            });
                            if ("loading" === II.status) return zW(), void AW({
                              status: "paused"
                            });
                            if (eW) return void eW.resume();
                            const RI = II.duration > 0 && MW >= II.duration - .05;
                            JW(II.name, II.isSong, RI ? 0 : MW)
                          }

                          function XW() {
                            var II;
                            return eW && "playing" === (null === (II = TW.track) || void 0 === II ? void 0 : II.status) ? eW.Fk() : MW
                          }

                          function wW(II) {
                            var RI;
                            null === (RI = eW) || void 0 === RI || RI.setVolume(II), lW({
                              volume: II
                            })
                          }

                          function EW() {
                            zW(), MW = 0, lW({
                              track: null
                            })
                          }
                          const kW = (0, WI.createContext)(null);
                          let bW = null;

                          function xW() {
                            const [II, RI] = (0, WI.useState)(null);
                            return (0, WI.useEffect)((() => {
                              let II = !1;
                              return bW ??= Promise.all([sI.e(92), sI.e(96), sI.e(93), sI.e(97), sI.e(94), sI.e(95), sI.e(224), sI.e(39), sI.e(286)]).then((() => sI(43426))), bW.then((sI => {
                                II || RI(sI)
                              }), (II => {
                                console.error("Could not load the docs gallery's textures", II), bW = null
                              })), () => {
                                II = !0
                              }
                            }), []), II
                          }
                          const SW = 24,
                            HW = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function pW(II, RI) {
                            const sI = "skins" === II ? function(II, RI) {
                              const sI = Vs.find((RI => II.startsWith(RI.heading)));
                              return sI ? function(II, RI) {
                                return `${II}-${RI}`
                              }(sI.prefix, RI) : null
                            }(RI.heading, RI.name) : null;
                            return null === sI ? null : `${ms}/${sI}.webp`
                          }

                          function vW(II) {
                            let {
                              kind: RI,
                              entry: sI,
                              assets: QI,
                              renderedUrl: eI
                            } = II;
                            const {
                              name: gI
                            } = sI, [MI, OI] = (0, WI.useState)(!1);
                            if ("icons" === RI && DR(gI)) return (0, JI.jsx)(xs.b, {
                              className: "DocsTileIcon",
                              name: gI
                            });
                            let lI = null;
                            var AI;
                            if ("icons" === RI) lI = null !== (AI = null === QI || void 0 === QI ? void 0 : QI.getIngameIconUrl(gI)) && void 0 !== AI ? AI : null;
                            else if ("particles" === RI) {
                              var cI, zI, qI;
                              lI = null !== (cI = null === QI || void 0 === QI ? void 0 : QI.getParticleTextureUrl(null !== (zI = null === (qI = ts(gI)) || void 0 === qI ? void 0 : qI.texture) && void 0 !== zI ? zI : gI)) && void 0 !== cI ? cI : null
                            } else "skins" === RI && (lI = null !== eI && void 0 !== eI ? eI : HW.test(gI) ? `/textures/charSkins/previews/${gI}_preview.png` : null);
                            return !lI || MI ? (0, JI.jsx)(XI, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === RI ? "person" : "image"
                            }) : (0, JI.jsx)("img", {
                              className: TI()("DocsTileImage", {
                                Pixelated: "skins" !== RI
                              }),
                              src: lI,
                              srcSet: lI === eI ? `${lI} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${lI}`), OI(!0)
                              }
                            })
                          }

                          function KW(II) {
                            let {
                              entry: RI,
                              isSong: sI
                            } = II;
                            const WI = cW((II => {
                                let {
                                  track: WI
                                } = II;
                                return (null === WI || void 0 === WI ? void 0 : WI.name) === RI.name && WI.isSong === sI ? WI.status : null
                              })),
                              QI = null !== WI && "paused" !== WI;
                            return (0, JI.jsxs)("button", {
                              type: "button",
                              id: RI.anchor,
                              className: TI()("DocsSoundTile", {
                                Playing: QI
                              }),
                              "data-docs-track": QW(RI.name, sI),
                              "aria-label": QI ? `Pause ${RI.name}` : `Play ${RI.name}`,
                              onClick: () => {
                                null !== WI ? qW() : JW(RI.name, sI)
                              },
                              children: [(0, JI.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, JI.jsx)(XI, {
                                  name: QI ? "pause" : "play"
                                })
                              }), (0, JI.jsx)("code", {
                                className: "DocsSoundName",
                                children: RI.name
                              }), RI.caption && (0, JI.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: RI.caption
                              })]
                            })
                          }

                          function rW(II) {
                            let {
                              kind: RI,
                              names: sI,
                              isSongs: QI
                            } = II;
                            const eI = xW(),
                              [gI, MI] = EI(),
                              OI = !1 === (null === gI || void 0 === gI ? void 0 : gI.failed) ? gI.text : null,
                              lI = (0, WI.useContext)(kW),
                              [AI, cI] = (0, WI.useState)(""),
                              zI = AI.trim().toLowerCase(),
                              qI = zI ? sI.filter((II => II.name.toLowerCase().includes(zI))) : sI;
                            return (0, JI.jsxs)("div", {
                              className: "DocsGallery",
                              children: [sI.length > SW && (0, JI.jsx)(bs, {
                                className: "DocsGalleryFilter",
                                value: AI,
                                placeholder: `Filter ${sI.length} names\u2026`,
                                label: "Filter names",
                                onChange: cI,
                                count: zI ? {
                                  visible: qI.length,
                                  total: sI.length
                                } : null
                              }), (0, JI.jsx)("div", {
                                className: TI()("DocsGalleryGrid", `Kind-${RI}`, {
                                  Songs: QI
                                }),
                                children: qI.map((II => {
                                  if ("sounds" === RI) return (0, JI.jsx)(KW, {
                                    entry: II,
                                    isSong: QI
                                  }, II.anchor);
                                  if (lI && "particles" === RI && ts(II.name)) return (0, JI.jsxs)("button", {
                                    type: "button",
                                    id: II.anchor,
                                    className: TI()("DocsTile Previewable", {
                                      Copied: OI === II.name
                                    }),
                                    title: `Play "${II.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      lI(II.name), MI(II.name)
                                    },
                                    children: [(0, JI.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, JI.jsx)(vW, {
                                        kind: RI,
                                        entry: II,
                                        assets: eI,
                                        renderedUrl: null
                                      }), (0, JI.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, JI.jsx)(XI, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, JI.jsx)("span", {
                                      className: "DocsTileName",
                                      children: OI === II.name ? "Copied!" : II.name
                                    })]
                                  }, II.anchor);
                                  const sI = pW(RI, II);
                                  return (0, JI.jsxs)("button", {
                                    type: "button",
                                    id: II.anchor,
                                    className: TI()("DocsTile", {
                                      Copied: OI === II.name
                                    }),
                                    title: `Copy "${II.name}"`,
                                    onClick: () => {
                                      MI(II.name)
                                    },
                                    children: [(0, JI.jsx)("span", {
                                      className: TI()("DocsTilePreview", {
                                        Rendered: null !== sI
                                      }),
                                      children: (0, JI.jsx)(vW, {
                                        kind: RI,
                                        entry: II,
                                        assets: eI,
                                        renderedUrl: sI
                                      })
                                    }), (0, JI.jsx)("span", {
                                      className: "DocsTileName",
                                      children: OI === II.name ? "Copied!" : II.name
                                    })]
                                  }, II.anchor)
                                }))
                              })]
                            })
                          }

                          function dW(II) {
                            let {
                              kind: RI,
                              content: sI,
                              blocks: WI
                            } = II;
                            return (0, JI.jsx)(JI.Fragment, {
                              children: is(RI, sI, WI).map(((II, sI) => "block" === II.kind ? (0, JI.jsx)(cs, {
                                block: II.block
                              }, sI) : (0, JI.jsx)(rW, {
                                kind: RI,
                                names: II.names,
                                isSongs: II.isSongs
                              }, sI)))
                            })
                          }
                          const jW = [{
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

                          function nW(II) {
                            let {
                              cards: RI = jW,
                              label: sI = "Start here"
                            } = II;
                            const QI = (0, WI.useContext)(JR);
                            return (0, JI.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": sI,
                              children: RI.map((II => {
                                let {
                                  pageId: RI,
                                  countNoun: sI
                                } = II;
                                const WI = VI(RI);
                                return (0, JI.jsxs)(eI.e, {
                                  to: UI(QI, WI),
                                  className: "DocsLandingCard",
                                  children: [(0, JI.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, JI.jsx)(XI, {
                                      name: WI.icon
                                    })
                                  }), (0, JI.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: WI.title
                                  }), (0, JI.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: WI.summary
                                  }), sI && (0, JI.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [BI(WI).sections.length, " ", sI]
                                  })]
                                }, RI)
                              }))
                            })
                          }
                          const ZW = 240;

                          function LW(II) {
                            let {
                              faces: RI
                            } = II;
                            return (0, JI.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, JI.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${RI.top}")`
                                }
                              }), (0, JI.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${RI.left}")`
                                }
                              }), (0, JI.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${RI.right}")`
                                }
                              })]
                            })
                          }

                          function CW(II) {
                            let {
                              src: RI
                            } = II;
                            const [sI, QI] = (0, WI.useState)(!1);
                            return sI ? null : (0, JI.jsx)("img", {
                              src: RI,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${RI}`), QI(!0)
                              }
                            })
                          }

                          function FW(II) {
                            let {
                              kind: RI
                            } = II;
                            const sI = ks(RI),
                              QI = xW(),
                              eI = (0, gI.w)(),
                              [MI, OI] = (0, WI.useState)(""),
                              [lI, AI] = (0, WI.useState)(null),
                              [cI, zI] = (0, WI.useState)(ZW),
                              [qI, wI] = (0, WI.useState)(null),
                              EI = (0, WI.useRef)(null),
                              bI = MI.trim().toLowerCase();
                            (0, WI.useEffect)((() => {
                              const II = (0, pI.q)(eI.hash),
                                WI = sI.entries.find((sI => Cs(RI, sI.name) === II));
                              if (WI) EI.current = WI.name, OI(WI.name), AI(null), wI(WI.name);
                              else if (null !== EI.current) {
                                const II = EI.current;
                                EI.current = null, OI((RI => RI === II ? "" : RI)), wI(null)
                              }
                            }), [sI, RI, eI.hash, eI.key]), (0, WI.useEffect)((() => {
                              var II;
                              null !== qI && (null === (II = document.getElementById(Cs(RI, qI))) || void 0 === II || II.scrollIntoView({
                                block: "center"
                              }))
                            }), [RI, qI]);
                            const xI = sI.entries.filter((II => (!bI || II.name.toLowerCase().includes(bI)) && (!lI || II.variants.includes(lI))));
                            return (0, JI.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [sI.notes.length > 0 && (0, JI.jsx)("div", {
                                className: "DocsProse",
                                children: sI.notes.map((II => (0, JI.jsx)("p", {
                                  children: II
                                }, II)))
                              }), sI.legend.length > 0 && (0, JI.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, JI.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, JI.jsx)("thead", {
                                    children: (0, JI.jsxs)("tr", {
                                      children: [(0, JI.jsx)("th", {
                                        children: "Code"
                                      }), (0, JI.jsx)("th", {
                                        children: "Variant"
                                      }), (0, JI.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, JI.jsx)("tbody", {
                                    children: sI.legend.map((II => (0, JI.jsxs)("tr", {
                                      children: [(0, JI.jsx)("td", {
                                        children: (0, JI.jsx)("button", {
                                          type: "button",
                                          className: TI()("DocsVariantChip", {
                                            Active: lI === II.code
                                          }),
                                          "aria-pressed": lI === II.code,
                                          title: `Show only ${RI} with ${II.meaning} variants`,
                                          onClick: () => {
                                            AI(lI === II.code ? null : II.code)
                                          },
                                          children: II.code
                                        })
                                      }), (0, JI.jsx)("td", {
                                        children: II.meaning
                                      }), (0, JI.jsx)("td", {
                                        children: (0, JI.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: II.usage
                                        })
                                      })]
                                    }, II.code)))
                                  })]
                                })
                              }), sI.examples.length > 0 && (0, JI.jsx)(HI, {
                                lang: "text",
                                code: sI.examples.join("\n")
                              }), (0, JI.jsx)(bs, {
                                className: "DocsFilterBar",
                                value: MI,
                                placeholder: `Search ${sI.entries.length} ${RI}\u2026`,
                                label: `Search ${RI}`,
                                onChange: II => {
                                  OI(II), zI(ZW)
                                },
                                count: bI || lI ? {
                                  visible: xI.length,
                                  total: sI.entries.length
                                } : null,
                                children: lI && (0, JI.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    AI(null)
                                  },
                                  children: [lI, " ", (0, JI.jsx)(XI, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, JI.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: xI.slice(0, cI).map((II => {
                                  const sI = "blocks" === RI ? null === QI || void 0 === QI ? void 0 : QI.getBlockFaces(II.name) : null,
                                    WI = QI && !sI ? QI.getItemTextureUrl(II.name) : null;
                                  return (0, JI.jsxs)("div", {
                                    id: Cs(RI, II.name),
                                    className: TI()("DocsCatalogueTile", {
                                      Linked: II.name === qI
                                    }),
                                    children: [(0, JI.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [sI && (0, JI.jsx)(LW, {
                                        faces: sI
                                      }), WI && (0, JI.jsx)(CW, {
                                        src: WI
                                      })]
                                    }), (0, JI.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: II.name
                                    }), II.variants.length > 0 && (0, JI.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: II.variants.map((II => (0, JI.jsx)("span", {
                                        children: II
                                      }, II)))
                                    }), (0, JI.jsx)(kI, {
                                      text: II.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, II.name)
                                }))
                              }), xI.length > cI && (0, JI.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  zI(xI.length)
                                },
                                children: ["Show all ", xI.length]
                              }), 0 === xI.length && (0, JI.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", RI, " match."]
                              })]
                            })
                          }
                          var iW = sI(6468),
                            mW = sI(2018);
                          const VW = .95 * iW.b;

                          function DW(II) {
                            return /^\s*```/.test(II)
                          }

                          function BW(II, RI) {
                            const sI = [
                              []
                            ];
                            let WI = !1;
                            for (const QI of II.split("\n")) !WI && RI(QI) && sI.at(-1).length > 0 && sI.push([]), DW(QI) && (WI = !WI), sI.at(-1).push(QI);
                            return sI.map((II => II.join("\n").trim())).filter(Boolean)
                          }

                          function tW(II, RI) {
                            const sI = `${"#".repeat(RI)} `,
                              WI = [];
                            let QI = !1;
                            for (const TI of II.split("\n")) DW(TI) ? QI = !QI : !QI && TI.startsWith(sI) && WI.push(TI.slice(sI.length).trim());
                            return WI
                          }

                          function fW(II) {
                            return II.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class YW {
                            constructor(II, RI) {
                              this.origin = RI, this.pages = void 0, this.partPaths = new Map;
                              const sI = II.map((II => {
                                const RI = RI => this.resolveLinks(II, RI).length,
                                  sI = function(II, RI) {
                                    const sI = II.map((II => RI(II.markdown) + 2)),
                                      WI = sI.reduce(((II, RI) => II + RI), 0),
                                      QI = WI / Math.ceil(WI / VW),
                                      TI = [];
                                    let eI = 0;
                                    return II.forEach(((II, RI) => {
                                      const WI = sI[RI];
                                      (0 === TI.length || eI + WI > VW || eI + WI / 2 > QI) && (TI.push([]), eI = 0), TI.at(-1).push(II), eI += WI
                                    })), TI
                                  }(function(II, RI) {
                                    return BW(II, (II => II.startsWith("## "))).flatMap((II => {
                                      var sI;
                                      const WI = null !== (sI = tW(II, 2)[0]) && void 0 !== sI ? sI : "";
                                      if (RI(II) <= VW) return [{
                                        markdown: II,
                                        section: WI
                                      }];
                                      let QI = !1,
                                        TI = "";
                                      return BW(II, (II => {
                                        const RI = QI && "" !== II.trim();
                                        return QI = "" === II.trim(), RI
                                      })).map((II => {
                                        var RI;
                                        const sI = tW(II, 3),
                                          QI = II.startsWith("### ") ? sI[0] : TI;
                                        return TI = null !== (RI = sI.at(-1)) && void 0 !== RI ? RI : TI, {
                                          markdown: II,
                                          section: WI || QI
                                        }
                                      }))
                                    }))
                                  }(fW(II), RI), RI);
                                return {
                                  page: II,
                                  groups: sI.length > 1 ? sI : []
                                }
                              }));
                              for (const {
                                  page: WI,
                                  groups: QI
                                }
                                of sI) QI.forEach(((II, RI) => {
                                const sI = (0, iW.p)(WI.slug, RI);
                                for (const QI of II.flatMap((II => [...tW(II.markdown, 2), ...tW(II.markdown, 3)]))) {
                                  const II = `${WI.id}#${(0,pI.r)(QI)}`;
                                  this.partPaths.has(II) || this.partPaths.set(II, sI)
                                }
                              }));
                              this.pages = sI.map((II => {
                                let {
                                  page: RI,
                                  groups: sI
                                } = II;
                                return {
                                  page: RI,
                                  path: (0, iW.l)(RI.slug),
                                  markdown: `# ${RI.title}\n\n${this.resolveLinks(RI,fW(RI))}\n`,
                                  parts: sI.map(((II, WI) => this.renderPart(RI, II, WI, sI.length)))
                                }
                              }))
                            }
                            url(II) {
                              return `${this.origin}${II}`
                            }
                            getPage(II) {
                              return this.pages.find((RI => RI.page.id === II))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((II => (II.parts.length > 0 ? II.parts : [{
                                path: II.path,
                                label: "",
                                markdown: II.markdown
                              }]).filter((II => II.markdown.length > iW.b))))
                            }
                            markdownUrl(II, RI) {
                              const sI = RI && this.partPaths.get(`${II.id}#${RI}`) || (0, iW.l)(II.slug);
                              return this.url(RI ? `${sI}#${RI}` : sI)
                            }
                            resolveLinks(II, RI) {
                              return RI.replace(/\]\((#[^)]+)\)/g, ((RI, sI) => {
                                var WI;
                                const QI = null !== (WI = fI(sI)) && void 0 !== WI ? WI : this.samePageTarget(II, sI);
                                return QI ? `](${this.markdownUrl(QI.page,QI.anchor)})` : RI
                              }))
                            }
                            samePageTarget(II, RI) {
                              const sI = (0, pI.r)(RI.slice(1));
                              return tI(II, sI) ? {
                                page: II,
                                anchor: sI
                              } : null
                            }
                            renderPart(II, RI, sI, WI) {
                              const QI = function(II) {
                                  const RI = II.map((II => II.section)).filter(Boolean);
                                  if (0 === RI.length) return "";
                                  const sI = RI[0],
                                    WI = RI.at(-1);
                                  return sI === WI ? sI : `${sI} to ${WI}`
                                }(RI),
                                TI = RI.map((II => II.markdown)).join("\n\n"),
                                eI = QI ? `It covers ${QI}. ` : "",
                                gI = `Part ${sI+1} of ${WI} of [${II.title}](${this.url((0,iW.l)(II.slug))}). ${eI}[llms.txt](${this.url(iW.e)}) lists every part.`;
                              return {
                                path: (0, iW.p)(II.slug, sI),
                                label: QI,
                                markdown: `# ${II.title}, part ${sI+1} of ${WI}\n\n${gI}\n\n${this.resolveLinks(II,TI)}\n`
                              }
                            }
                            llmsTxt(II) {
                              const RI = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${UW(iW.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const sI of mI) {
                                RI.push("", `## ${sI.title}`, "");
                                for (const II of sI.pageIds) {
                                  const sI = this.getPage(II),
                                    {
                                      page: WI,
                                      parts: QI
                                    } = sI,
                                    TI = `About ${UW(sI.markdown.length)} tokens${QI.length>0?`, in ${QI.length} parts:`:"."}`;
                                  RI.push(`- [${WI.title}](${this.url(sI.path)}): ${WI.summary} ${TI}`), QI.forEach(((II, sI) => {
                                    RI.push(`  - [Part ${sI+1}${II.label?`: ${II.label}`:""}](${this.url(II.path)})`)
                                  }))
                                }
                              }
                              return RI.push("", "## Optional", "", `- [Every page in one file](${this.url(iW.c)}): About ${UW(II.length)} tokens, for a model with a large context window.`, ""), RI.join("\n")
                            }
                            llmsFullTxt() {
                              return mI.flatMap((II => II.pageIds.map((II => this.getPage(II).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const II = this.llmsFullTxt(),
                                RI = this.llmsTxt(II),
                                sI = new Map([
                                  [iW.h, RI],
                                  [iW.e, RI],
                                  [iW.c, II]
                                ]);
                              for (const WI of this.pages) {
                                sI.set(WI.path, WI.markdown);
                                for (const II of WI.parts) sI.set(II.path, II.markdown)
                              }
                              return sI
                            }
                          }

                          function UW(II) {
                            return `${Math.max(1,Math.round(II/4e3))}K`
                          }
                          let GW = null;

                          function uW() {
                            return GW ??= new YW(iI, mW.e), GW
                          }
                          var NW = sI(6475);
                          const aW = [NW.d, NW.i];

                          function oW(II) {
                            return uW().getPage(II.id).parts.length > 0 ? `Read ${iW.g}, then the parts of the Bloxd Code API's ${II.title} page it lists, so I can ask questions about it.` : `Read ${mW.e}${(0,iW.l)(II.slug)} so I can ask questions about it. ${NW.h}`
                          }

                          function PW(II) {
                            let {
                              page: RI
                            } = II;
                            const [sI, WI] = EI();
                            return (0, JI.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, JI.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  WI(uW().getPage(RI.id).markdown)
                                },
                                children: [(0, JI.jsx)(XI, {
                                  name: !1 === (null === sI || void 0 === sI ? void 0 : sI.failed) ? "check" : "copy"
                                }), (0, JI.jsx)("span", {
                                  children: sI ? sI.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), aW.map((II => (0, JI.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, NW.c)(II, oW(RI)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, JI.jsx)(XI, {
                                  name: "external-link"
                                }), (0, JI.jsxs)("span", {
                                  children: ["Open in ", II.name]
                                })]
                              }, II.name)))]
                            })
                          }

                          function yW(II) {
                            return `#${[0,1,2].map((RI=>Math.round(Math.min(255,Math.max(0,II[RI]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function hW(II) {
                            return [parseInt(II.slice(1, 3), 16), parseInt(II.slice(3, 5), 16), parseInt(II.slice(5, 7), 16)]
                          }

                          function IQ(II) {
                            let {
                              label: RI,
                              min: sI,
                              max: WI,
                              step: QI,
                              low: TI,
                              high: eI,
                              onChange: gI
                            } = II;
                            return (0, JI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JI.jsx)("span", {
                                  children: RI
                                }), (0, JI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: TI === eI ? TI : `${TI}\u2013${eI}`
                                })]
                              }), (0, JI.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, JI.jsx)("input", {
                                  type: "range",
                                  min: sI,
                                  max: WI,
                                  step: QI,
                                  value: Math.min(WI, TI),
                                  "aria-label": `Minimum ${RI.toLowerCase()}`,
                                  onChange: II => {
                                    const RI = Number(II.target.value);
                                    gI(RI, Math.max(RI, eI))
                                  }
                                }), (0, JI.jsx)("input", {
                                  type: "range",
                                  min: sI,
                                  max: WI,
                                  step: QI,
                                  value: Math.min(WI, eI),
                                  "aria-label": `Maximum ${RI.toLowerCase()}`,
                                  onChange: II => {
                                    const RI = Number(II.target.value);
                                    gI(Math.min(RI, TI), RI)
                                  }
                                })]
                              })]
                            })
                          }

                          function RQ(II) {
                            let {
                              label: RI,
                              min: sI,
                              max: WI,
                              step: QI,
                              value: TI,
                              onChange: eI,
                              format: gI = String
                            } = II;
                            return (0, JI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JI.jsx)("span", {
                                  children: RI
                                }), (0, JI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: gI(TI)
                                })]
                              }), (0, JI.jsx)("input", {
                                type: "range",
                                min: sI,
                                max: WI,
                                step: QI,
                                value: Math.min(WI, Math.max(sI, TI)),
                                "aria-label": RI,
                                onChange: II => {
                                  eI(Number(II.target.value))
                                }
                              })]
                            })
                          }

                          function sQ(II) {
                            let {
                              opts: RI,
                              onChange: sI
                            } = II;
                            const WI = RI.colorGradients;
                            if (!Gs(WI)) return (0, JI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JI.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, JI.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, JI.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: WI.map(((II, RI) => (0, JI.jsx)("input", {
                                  type: "color",
                                  value: yW(II.color),
                                  "aria-label": `Colour ${RI+1}`,
                                  onChange: II => {
                                    const QI = [...WI];
                                    QI[RI] = {
                                      color: hW(II.target.value)
                                    }, sI(QI)
                                  }
                                }, RI)))
                              })]
                            });
                            const QI = (II, RI) => {
                              const QI = [...WI];
                              QI[II] = RI, sI(QI)
                            };
                            return (0, JI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JI.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, JI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), WI.map(((II, RI) => {
                                var sI;
                                const WI = null !== (sI = II.maxColor) && void 0 !== sI ? sI : II.minColor;
                                return (0, JI.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, JI.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * II.timeFraction), "%"]
                                  }), (0, JI.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${yW(II.minColor)}, ${yW(WI)})`
                                    }
                                  }), (0, JI.jsx)("input", {
                                    type: "color",
                                    value: yW(II.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*II.timeFraction)}%`,
                                    onChange: sI => {
                                      QI(RI, {
                                        ...II,
                                        minColor: [...hW(sI.target.value), II.minColor[3]]
                                      })
                                    }
                                  }), (0, JI.jsx)("input", {
                                    type: "color",
                                    value: yW(WI),
                                    "aria-label": `Maximum colour at ${Math.round(100*II.timeFraction)}%`,
                                    onChange: sI => {
                                      QI(RI, {
                                        ...II,
                                        maxColor: [...hW(sI.target.value), WI[3]]
                                      })
                                    }
                                  })]
                                }, RI)
                              }))]
                            })
                          }
                          const WQ = [-.5, -.5, -.5],
                            QQ = [.5, .5, .5],
                            TQ = [0, 1, 2, 3, 4, 5, 6, 7].map((II => [1 & II ? QQ[0] : WQ[0], 2 & II ? QQ[1] : WQ[1], 4 & II ? QQ[2] : WQ[2]]));class eQ {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(II, RI, sI, WI) {
                              const QI = Math.round(31 * RI),
                                TI = Math.round(31 * sI),
                                eI = Math.round(31 * WI),
                                gI = `${QI}|${TI}|${eI}`;
                              let MI = this.tints.get(II);
                              (!MI || MI.size > 2e3) && (MI = new Map, this.tints.set(II, MI));
                              let OI = MI.get(gI);
                              if (OI) return OI;
                              OI = document.createElement("canvas"), OI.width = II.naturalWidth || 16, OI.height = II.naturalHeight || 16;
                              const lI = OI.getContext("2d");
                              return lI ? (lI.imageSmoothingEnabled = !1, lI.drawImage(II, 0, 0, OI.width, OI.height), lI.globalCompositeOperation = "multiply", lI.fillStyle = `rgb(${QI/31*255}, ${TI/31*255}, ${eI/31*255})`, lI.fillRect(0, 0, OI.width, OI.height), lI.globalCompositeOperation = "destination-in", lI.drawImage(II, 0, 0, OI.width, OI.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), MI.set(gI, OI), OI
                            }
                          }

                          function gQ(II) {
                            let {
                              opts: RI,
                              textureUrl: sI,
                              burst: QI,
                              paused: TI
                            } = II;
                            const eI = (0, WI.useRef)(null),
                              gI = (0, WI.useRef)(RI);
                            gI.current = RI;
                            const MI = (0, WI.useRef)(TI);
                            MI.current = TI;
                            const OI = (0, WI.useRef)(null),
                              lI = (0, WI.useRef)(null),
                              AI = (0, WI.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(II) {
                                let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const sI = [-.5, -.5, -.5],
                                  WI = [.5, .5, .5];
                                let QI = .5;
                                for (let TI = 0; TI < 40; TI++) {
                                  const TI = Ns(II, sI, WI, RI),
                                    eI = Math.max(TI.life / 30, .001);
                                  for (; Ps(TI, II.gravity, eI);) QI = Math.max(QI, Math.hypot(TI.pos[0], TI.pos[1], TI.pos[2]) + TI.size / 2)
                                }
                                return QI
                              }(RI)))), [RI]),
                              cI = (0, WI.useRef)(AI);
                            return cI.current = AI, (0, WI.useEffect)((() => {
                              if (OI.current = null, !sI) return;
                              const II = new Image;
                              let RI = !1;
                              return II.onload = () => {
                                RI || (OI.current = II)
                              }, II.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${sI}`)
                              }, II.src = sI, () => {
                                RI = !0
                              }
                            }), [sI]), (0, WI.useEffect)((() => {
                              var II;
                              null === (II = lI.current) || void 0 === II || II.call(lI)
                            }), [RI, QI]), (0, WI.useEffect)((() => {
                              const II = eI.current,
                                RI = null === II || void 0 === II ? void 0 : II.getContext("2d");
                              if (!II || !RI) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const sI = new eQ;
                              let WI = [],
                                QI = 0,
                                TI = -.7,
                                AI = cI.current,
                                zI = performance.now(),
                                JI = 0,
                                qI = !0,
                                XI = null;
                              const wI = () => {
                                const II = gI.current,
                                  RI = Math.min(400, Math.max(0, Math.ceil(II.manualEmitCount)));
                                WI = [];
                                for (let sI = 0; sI < RI; sI++) WI.push(Ns(II, WQ, QQ, Math.random));
                                QI = 0
                              };
                              lI.current = wI, wI();
                              const EI = eI => {
                                JI = requestAnimationFrame(EI);
                                const lI = Math.min(.05, (eI - zI) / 1e3);
                                if (zI = eI, !qI) return;
                                const kI = window.devicePixelRatio || 1,
                                  bI = Math.round(II.clientWidth * kI),
                                  xI = Math.round(II.clientHeight * kI);
                                if (0 === bI || 0 === xI) return;
                                II.width === bI && II.height === xI || (II.width = bI, II.height = xI);
                                const SI = gI.current;
                                null === XI && (TI += .18 * lI), AI += (cI.current - AI) * Math.min(1, 4 * lI);
                                const HI = .6 * lI;
                                WI = WI.filter((II => Ps(II, SI.gravity, HI))), 0 !== WI.length || MI.current || (QI += lI, QI > .6 && wI());
                                const pI = function(II, RI, sI, WI) {
                                  const QI = 3.2 * WI,
                                    TI = .44 * Math.min(II, RI) * QI / WI,
                                    eI = Math.cos(sI),
                                    gI = Math.sin(sI),
                                    MI = Math.cos(.42),
                                    OI = Math.sin(.42);
                                  return (sI, WI, lI) => {
                                    const AI = sI * gI + lI * eI,
                                      cI = QI - (WI * OI + AI * MI);
                                    if (cI < .05) return null;
                                    const zI = TI / cI;
                                    return {
                                      x: II / 2 + (sI * eI - lI * gI) * zI,
                                      y: RI / 2 - (WI * MI - AI * OI) * zI,
                                      scale: zI,
                                      depth: cI
                                    }
                                  }
                                }(bI, xI, TI, AI);
                                ! function(II, RI, sI, WI, QI) {
                                  const TI = II.createLinearGradient(0, 0, 0, sI);
                                  TI.addColorStop(0, "#23262d"), TI.addColorStop(1, "#16181c"), II.globalCompositeOperation = "source-over", II.globalAlpha = 1, II.fillStyle = TI, II.fillRect(0, 0, RI, sI);
                                  const eI = (RI, sI) => {
                                      const QI = WI(RI[0], RI[1], RI[2]),
                                        TI = WI(sI[0], sI[1], sI[2]);
                                      QI && TI && (II.beginPath(), II.moveTo(QI.x, QI.y), II.lineTo(TI.x, TI.y), II.stroke())
                                    },
                                    gI = Math.ceil(QI) + 1,
                                    MI = WQ[1];
                                  II.lineWidth = 1, II.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let OI = -gI; OI <= gI; OI++) eI([OI + .5, MI, .5 - gI], [OI + .5, MI, gI + .5]), eI([.5 - gI, MI, OI + .5], [gI + .5, MI, OI + .5]);
                                  II.strokeStyle = "rgba(255, 255, 255, 0.28)", II.setLineDash([4, 4]);
                                  for (const OI of TQ)
                                    for (const II of TQ) {
                                      const RI = [0, 1, 2].filter((RI => OI[RI] !== II[RI]));
                                      1 === RI.length && OI[RI[0]] < II[RI[0]] && eI(OI, II)
                                    }
                                  II.setLineDash([])
                                }(RI, bI, xI, pI, AI);
                                const vI = OI.current,
                                  KI = WI.map((II => ({
                                    particle: II,
                                    at: pI(II.pos[0], II.pos[1], II.pos[2])
                                  }))).filter((II => null !== II.at)).sort(((II, RI) => RI.at.depth - II.at.depth));
                                RI.imageSmoothingEnabled = !1;
                                for (const II of function(II) {
                                    switch (II) {
                                      case Bs.i.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Bs.i.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Bs.i.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Bs.i.MultiplyAdd:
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
                                  }(SI.blendMode)) {
                                  RI.globalCompositeOperation = II.operation;
                                  for (const {
                                      particle: WI,
                                      at: QI
                                    }
                                    of KI) {
                                    const [TI, eI, gI, MI] = os(WI), OI = Math.max(1, WI.size * QI.scale);
                                    RI.globalAlpha = II.usesAlpha ? Math.min(1, Math.max(0, MI)) : 1, vI ? RI.drawImage(sI.get(vI, TI, eI, gI), QI.x - OI / 2, QI.y - OI / 2, OI, OI) : (RI.fillStyle = `rgb(${255*TI}, ${255*eI}, ${255*gI})`, RI.fillRect(QI.x - OI / 2, QI.y - OI / 2, OI, OI))
                                  }
                                }
                                RI.globalCompositeOperation = "source-over", RI.globalAlpha = 1
                              };
                              JI = requestAnimationFrame(EI);
                              const kI = new IntersectionObserver((II => {
                                let [RI] = II;
                                qI = RI.isIntersecting
                              }));
                              kI.observe(II);
                              const bI = RI => {
                                  XI = RI.clientX, II.setPointerCapture(RI.pointerId)
                                },
                                xI = II => {
                                  null !== XI && (TI += .01 * (II.clientX - XI), XI = II.clientX)
                                },
                                SI = () => {
                                  XI = null
                                };
                              return II.addEventListener("pointerdown", bI), II.addEventListener("pointermove", xI), II.addEventListener("pointerup", SI), II.addEventListener("pointercancel", SI), () => {
                                cancelAnimationFrame(JI), kI.disconnect(), lI.current = null, II.removeEventListener("pointerdown", bI), II.removeEventListener("pointermove", xI), II.removeEventListener("pointerup", SI), II.removeEventListener("pointercancel", SI)
                              }
                            }), []), (0, JI.jsx)("canvas", {
                              ref: eI,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${RI.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const MQ = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            OQ = [{
                              mode: Bs.i.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Bs.i.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Bs.i.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Bs.i.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Bs.i.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            lQ = (0, WI.forwardRef)((function(II, RI) {
                              var sI, QI;
                              let {
                                textures: eI
                              } = II;
                              const gI = xW(),
                                MI = (0, WI.useRef)(null),
                                [OI, lI] = (0, WI.useState)(fs),
                                [AI, cI] = (0, WI.useState)("example"),
                                [zI, qI] = (0, WI.useState)(0),
                                [wI, EI] = (0, WI.useState)(!1),
                                bI = II => {
                                  const RI = "example" === II ? fs : ts(II);
                                  RI && (lI(RI), cI(II))
                                };
                              (0, WI.useImperativeHandle)(RI, (() => ({
                                preview: II => {
                                  var RI;
                                  bI(II), null === (RI = MI.current) || void 0 === RI || RI.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const xI = II => {
                                  lI({
                                    ...OI,
                                    ...II
                                  }), cI(null)
                                },
                                SI = function(II, RI) {
                                  if (null !== RI) return `${RW}    presetId: "${RI}",\n${sW}\n})`;
                                  const sI = II.velocityGradients.map((II => `        {\n            timeFraction: ${ys(II.timeFraction)},\n            factor: ${ys(II.factor)},\n            factor2: ${ys(II.factor2)},\n        },`)),
                                    WI = [`    dir1: ${hs(II.dir1)},`, `    dir2: ${hs(II.dir2)},`, sW, `    texture: "${II.texture}",`, `    minLifeTime: ${ys(II.minLifeTime)},`, `    maxLifeTime: ${ys(II.maxLifeTime)},`, `    minEmitPower: ${ys(II.minEmitPower)},`, `    maxEmitPower: ${ys(II.maxEmitPower)},`, `    minSize: ${ys(II.minSize)},`, `    maxSize: ${ys(II.maxSize)},`, `    manualEmitCount: ${ys(II.manualEmitCount)},`, `    gravity: ${hs(II.gravity)},`, `    colorGradients: ${IW(II.colorGradients,"    ")},`, `    velocityGradients: ${sI.length>0?`[\n${sI.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${ys(II.blendMode)},`];
                                  return void 0 !== II.hideDist && WI.push(`    hideDist: ${ys(II.hideDist)},`), `${RW}${WI.join("\n")}\n})`
                                }(OI, null === AI || "example" === AI ? null : AI),
                                pI = eI.includes(OI.texture) ? eI : [...eI, OI.texture];
                              return (0, JI.jsxs)("section", {
                                ref: MI,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, JI.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, JI.jsxs)("div", {
                                    children: [(0, JI.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, JI.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, JI.jsx)(kI, {
                                    text: SI,
                                    label: "Copy code"
                                  })]
                                }), (0, JI.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, JI.jsx)("button", {
                                    type: "button",
                                    className: TI()("DocsVariantChip", {
                                      Active: "example" === AI
                                    }),
                                    onClick: () => {
                                      bI("example")
                                    },
                                    children: "Example"
                                  }), MQ.filter((II => null !== ts(II))).map((II => (0, JI.jsx)("button", {
                                    type: "button",
                                    className: TI()("DocsVariantChip", {
                                      Active: AI === II
                                    }),
                                    onClick: () => {
                                      bI(II)
                                    },
                                    children: II
                                  }, II))), (0, JI.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== AI && void 0 !== AI ? AI : "custom",
                                    "aria-label": "Preset",
                                    onChange: II => {
                                      bI(II.target.value)
                                    },
                                    children: [(0, JI.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === AI && (0, JI.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Ds.c.map((II => (0, JI.jsx)("option", {
                                      value: II,
                                      children: II
                                    }, II)))]
                                  })]
                                }), (0, JI.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, JI.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, JI.jsx)(gQ, {
                                      opts: OI,
                                      textureUrl: null !== (sI = null === gI || void 0 === gI ? void 0 : gI.getParticleTextureUrl(OI.texture)) && void 0 !== sI ? sI : null,
                                      burst: zI,
                                      paused: wI
                                    }), (0, JI.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, JI.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          qI(zI + 1)
                                        },
                                        children: [(0, JI.jsx)(XI, {
                                          name: "replay"
                                        }), (0, JI.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, JI.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": wI,
                                        onClick: () => {
                                          EI(!wI)
                                        },
                                        children: [(0, JI.jsx)(XI, {
                                          name: wI ? "play" : "pause"
                                        }), (0, JI.jsx)("span", {
                                          children: wI ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, JI.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, JI.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, JI.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, JI.jsx)("span", {
                                          children: "Texture"
                                        }), (0, JI.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: OI.texture
                                        })]
                                      }), (0, JI.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: pI.map((II => {
                                          var RI;
                                          const sI = null !== (RI = null === gI || void 0 === gI ? void 0 : gI.getParticleTextureUrl(II)) && void 0 !== RI ? RI : null;
                                          return (0, JI.jsx)("button", {
                                            type: "button",
                                            className: TI()("DocsParticleTexture", {
                                              Active: OI.texture === II
                                            }),
                                            title: II,
                                            "aria-label": II,
                                            "aria-pressed": OI.texture === II,
                                            onClick: () => {
                                              xI({
                                                texture: II
                                              })
                                            },
                                            children: sI ? (0, JI.jsx)("img", {
                                              src: sI,
                                              alt: ""
                                            }) : (0, JI.jsx)(XI, {
                                              name: "image"
                                            })
                                          }, II)
                                        }))
                                      })]
                                    }), (0, JI.jsx)(RQ, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: OI.manualEmitCount,
                                      onChange: II => {
                                        xI({
                                          manualEmitCount: II
                                        })
                                      }
                                    }), (0, JI.jsx)(IQ, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: OI.minLifeTime,
                                      high: OI.maxLifeTime,
                                      onChange: (II, RI) => {
                                        xI({
                                          minLifeTime: II,
                                          maxLifeTime: RI
                                        })
                                      }
                                    }), (0, JI.jsx)(IQ, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: OI.minEmitPower,
                                      high: OI.maxEmitPower,
                                      onChange: (II, RI) => {
                                        xI({
                                          minEmitPower: II,
                                          maxEmitPower: RI
                                        })
                                      }
                                    }), (0, JI.jsx)(IQ, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: OI.minSize,
                                      high: OI.maxSize,
                                      onChange: (II, RI) => {
                                        xI({
                                          minSize: II,
                                          maxSize: RI
                                        })
                                      }
                                    }), (0, JI.jsx)(RQ, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (QI = OI.gravity[1]) && void 0 !== QI ? QI : 0,
                                      onChange: II => {
                                        var RI, sI;
                                        xI({
                                          gravity: [null !== (RI = OI.gravity[0]) && void 0 !== RI ? RI : 0, II, null !== (sI = OI.gravity[2]) && void 0 !== sI ? sI : 0]
                                        })
                                      }
                                    }), (0, JI.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, JI.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, JI.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, JI.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: OI.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: II => {
                                          xI({
                                            blendMode: Number(II.target.value)
                                          })
                                        },
                                        children: OQ.map((II => {
                                          let {
                                            mode: RI,
                                            label: sI
                                          } = II;
                                          return (0, JI.jsx)("option", {
                                            value: RI,
                                            children: sI
                                          }, RI)
                                        }))
                                      })]
                                    }), (0, JI.jsx)(sQ, {
                                      opts: OI,
                                      onChange: II => {
                                        xI({
                                          colorGradients: II
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, JI.jsx)(HI, {
                                  code: SI,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var AQ = sI(5978),
                            cQ = sI(2405);

                          function zQ(II, RI) {
                            return II ? AQ.d.includes(RI) ? II.getIngameIconUrl(RI) : II.getItemIconUrl(RI) : null
                          }

                          function JQ(II) {
                            var RI, sI, WI;
                            let {
                              part: QI,
                              assets: eI
                            } = II;
                            const gI = zQ(eI, QI.icon),
                              MI = null !== (RI = null === (sI = QI.style) || void 0 === sI ? void 0 : sI.fontSize) && void 0 !== RI ? RI : "1.8em",
                              OI = (0, mR.qc)(QI.style);
                            return (0, JI.jsxs)("span", {
                              className: TI()("DocsBloxdTextIcon", {
                                Missing: !gI
                              }),
                              style: {
                                width: MI,
                                height: MI,
                                opacity: null === (WI = QI.style) || void 0 === WI ? void 0 : WI.opacity
                              },
                              title: gI ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [gI && OI && (0, JI.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: OI,
                                  maskImage: `url("${gI}")`,
                                  WebkitMaskImage: `url("${gI}")`
                                }
                              }), gI ? (0, JI.jsx)("img", {
                                src: gI,
                                alt: "",
                                className: TI()({
                                  Tinted: OI
                                })
                              }) : (0, JI.jsx)(XI, {
                                name: "image"
                              })]
                            })
                          }

                          function qQ(II) {
                            let {
                              parts: RI,
                              className: sI
                            } = II;
                            const WI = xW(),
                              QI = [];
                            let eI = [];
                            const gI = II => {
                              eI.length > 0 && (QI.push((0, JI.jsx)(cQ.c, {
                                text: eI
                              }, `run-${II}`)), eI = [])
                            };
                            return RI.forEach(((II, RI) => {
                              "icon" !== fR(II) || DR(II.icon) ? eI.push(II) : (gI(RI), QI.push((0, JI.jsx)(JQ, {
                                part: II,
                                assets: WI
                              }, `icon-${RI}`)))
                            })), gI(RI.length), (0, JI.jsx)("div", {
                              className: TI()("DocsStyledTextPreview", sI),
                              children: QI
                            })
                          }
                          const XQ = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let wQ = null;

                          function EQ(II) {
                            if (wQ ??= document.createElement("canvas").getContext("2d"), !wQ) return "#000000";
                            wQ.fillStyle = "#000000", wQ.fillStyle = II;
                            const RI = wQ.fillStyle;
                            return RI.startsWith("#") ? RI : "#000000"
                          }

                          function kQ(II) {
                            let {
                              value: RI,
                              label: sI,
                              onChange: WI
                            } = II;
                            return (0, JI.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, JI.jsx)("input", {
                                type: "color",
                                value: EQ(RI),
                                "aria-label": `${sI} picker`,
                                onChange: II => {
                                  WI(II.target.value)
                                }
                              }), (0, JI.jsx)("input", {
                                type: "text",
                                value: RI,
                                placeholder: "#ffb914 or gold",
                                "aria-label": sI,
                                spellCheck: !1,
                                onChange: II => {
                                  WI(II.target.value)
                                }
                              })]
                            })
                          }

                          function bQ(II) {
                            let {
                              value: RI,
                              fontAwesomeIcons: sI,
                              onChange: QI
                            } = II;
                            const eI = xW(),
                              [gI, MI] = (0, WI.useState)(DR(RI) ? "fontAwesome" : "bloxd"),
                              [OI, lI] = (0, WI.useState)(""),
                              AI = OI.trim().toLowerCase(),
                              cI = "bloxd" === gI ? AQ.d : sI,
                              zI = AI ? cI.filter((II => II.toLowerCase().includes(AI))) : cI;
                            return (0, JI.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, JI.jsx)("input", {
                                type: "text",
                                value: RI,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: II => {
                                  QI(II.target.value)
                                }
                              }), (0, JI.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, JI.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((II => (0, JI.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": gI === II,
                                    className: TI()("DocsVariantChip", {
                                      Active: gI === II
                                    }),
                                    onClick: () => {
                                      MI(II)
                                    },
                                    children: "bloxd" === II ? `Bloxd icons (${AQ.d.length})` : `Font Awesome (${sI.length})`
                                  }, II))), (0, JI.jsx)("input", {
                                    type: "search",
                                    value: OI,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: II => {
                                      lI(II.target.value)
                                    }
                                  })
                                ]
                              }), (0, JI.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [zI.map((II => {
                                  const sI = "bloxd" === gI ? zQ(eI, II) : null;
                                  return (0, JI.jsx)("button", {
                                    type: "button",
                                    title: II,
                                    "aria-label": II,
                                    "aria-pressed": II === RI,
                                    className: TI()("DocsIconPickerOption", {
                                      Active: II === RI
                                    }),
                                    onClick: () => {
                                      QI(II)
                                    },
                                    children: "fontAwesome" === gI ? (0, JI.jsx)(xs.b, {
                                      name: II
                                    }) : sI ? (0, JI.jsx)("img", {
                                      src: sI,
                                      alt: ""
                                    }) : (0, JI.jsx)(XI, {
                                      name: "image"
                                    })
                                  }, II)
                                })), 0 === zI.length && (0, JI.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", OI, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function xQ(II) {
                            let {
                              property: RI,
                              value: sI,
                              fontAwesomeIcons: WI,
                              onChange: QI
                            } = II;
                            const {
                              field: TI,
                              label: eI
                            } = RI, gI = II => "" !== II || RI.isRequired ? II : void 0;
                            switch (TI.kind) {
                              case "text":
                                return TI.multiline ? (0, JI.jsx)("textarea", {
                                  value: String(null !== sI && void 0 !== sI ? sI : ""),
                                  rows: 2,
                                  "aria-label": eI,
                                  onChange: II => {
                                    QI(II.target.value)
                                  }
                                }) : (0, JI.jsx)("input", {
                                  type: "text",
                                  value: String(null !== sI && void 0 !== sI ? sI : ""),
                                  "aria-label": eI,
                                  onChange: II => {
                                    QI(gI(II.target.value))
                                  }
                                });
                              case "size":
                                return (0, JI.jsx)("input", {
                                  type: "text",
                                  value: String(null !== sI && void 0 !== sI ? sI : ""),
                                  placeholder: RI.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": eI,
                                  spellCheck: !1,
                                  onChange: II => {
                                    QI(gI(II.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, JI.jsx)(kQ, {
                                  value: String(null !== sI && void 0 !== sI ? sI : ""),
                                  label: eI,
                                  onChange: II => {
                                    QI(gI(II))
                                  }
                                });
                              case "colours": {
                                const II = Array.isArray(sI) ? sI : [],
                                  RI = II => {
                                    QI(II.length > 0 ? II : void 0)
                                  };
                                return (0, JI.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [II.map(((sI, WI) => (0, JI.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, JI.jsx)(kQ, {
                                      value: sI,
                                      label: `${eI} ${WI+1}`,
                                      onChange: sI => {
                                        RI(II.map(((II, RI) => RI === WI ? sI : II)))
                                      }
                                    }), (0, JI.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${WI+1}`,
                                      onClick: () => {
                                        RI(II.filter(((II, RI) => RI !== WI)))
                                      },
                                      children: (0, JI.jsx)(XI, {
                                        name: "cross"
                                      })
                                    })]
                                  }, WI))), (0, JI.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var sI;
                                      RI([...II, null !== (sI = II.at(-1)) && void 0 !== sI ? sI : "#ffffff"])
                                    },
                                    children: [(0, JI.jsx)(XI, {
                                      name: "plus"
                                    }), 0 === II.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var MI;
                                const II = "number" === typeof sI ? sI : Number(null !== (MI = RI.defaultText) && void 0 !== MI ? MI : 0);
                                return (0, JI.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, JI.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: II,
                                    "aria-label": eI,
                                    onChange: II => {
                                      QI(Number(II.target.value))
                                    }
                                  }), (0, JI.jsx)("output", {
                                    children: II.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, JI.jsxs)("select", {
                                  value: String(null !== sI && void 0 !== sI ? sI : ""),
                                  "aria-label": eI,
                                  onChange: II => {
                                    QI(gI(II.target.value))
                                  },
                                  children: [!RI.isRequired && (0, JI.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", RI.defaultText, ")"]
                                  }), TI.options.map((II => (0, JI.jsx)("option", {
                                    value: II,
                                    children: II
                                  }, II)))]
                                });
                              case "icon":
                                return (0, JI.jsx)(bQ, {
                                  value: String(null !== sI && void 0 !== sI ? sI : ""),
                                  fontAwesomeIcons: WI,
                                  onChange: QI
                                })
                            }
                          }

                          function SQ(II) {
                            let RI;
                            try {
                              RI = JSON.parse(II)
                            } catch (sI) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${sI.message}`
                              }
                            }
                            return ss(RI) ? {
                              part: RI,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function HQ(II) {
                            let {
                              parts: RI,
                              index: sI,
                              fontAwesomeIcons: QI,
                              onChange: TI,
                              lB: eI,
                              onClose: gI
                            } = II;
                            const MI = (0, WI.useContext)(qR),
                              lI = (0, WI.useRef)(null),
                              AI = RI[sI],
                              cI = fR(AI),
                              [zI, qI] = (0, WI.useState)((() => JSON.stringify(AI, null, 2))),
                              wI = (0, WI.useMemo)((() => "other" === cI ? SQ(zI).error : null), [cI, zI]);
                            (0, WI.useEffect)((() => {
                              var II;
                              null === (II = lI.current) || void 0 === II || II.focus()
                            }), []);
                            const EI = (0, JI.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: II => {
                                II.target === II.currentTarget && gI()
                              },
                              children: (0, JI.jsxs)("div", {
                                ref: lI,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${sI+1}: ${BR[cI]}`,
                                tabIndex: -1,
                                onKeyDown: II => {
                                  "Escape" === II.key ? (II.stopPropagation(), gI()) : "Tab" === II.key && lI.current && function(II, RI) {
                                    const sI = Array.from(II.querySelectorAll(zR.b)),
                                      WI = sI[0],
                                      QI = sI.at(-1);
                                    if (!WI || !QI) return;
                                    const TI = document.activeElement;
                                    !RI.shiftKey || TI !== WI && TI !== II ? RI.shiftKey || TI !== QI || (RI.preventDefault(), WI.focus()) : (RI.preventDefault(), QI.focus())
                                  }(lI.current, II)
                                },
                                children: [(0, JI.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, JI.jsxs)("div", {
                                    children: [(0, JI.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", sI + 1]
                                    }), (0, JI.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: BR[cI]
                                    })]
                                  }), (0, JI.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: gI,
                                    children: (0, JI.jsx)(XI, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, JI.jsx)(qQ, {
                                  parts: RI,
                                  className: "DocsTextDialogPreview"
                                }), (0, JI.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === cI ? (0, JI.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, JI.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, JI.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: zI,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: II => {
                                        qI(II.target.value);
                                        const RI = SQ(II.target.value);
                                        null !== RI.part && TI(RI.part)
                                      }
                                    }), wI && (0, JI.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: wI
                                    })]
                                  }) : UR[cI].map((II => {
                                    const RI = uR(AI, II.path),
                                      sI = II.isRequired ? JSON.stringify(aR(AI, II.path)) === JSON.stringify(AI) : void 0 === RI;
                                    return (0, JI.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, JI.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, JI.jsx)("span", {
                                          children: II.label
                                        }), (0, JI.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: sI,
                                          "aria-label": `Reset ${II.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            TI(aR(AI, II.path))
                                          },
                                          children: [(0, JI.jsx)(XI, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, JI.jsx)(xQ, {
                                        property: II,
                                        value: RI,
                                        fontAwesomeIcons: QI,
                                        onChange: RI => {
                                          TI(NR(AI, II.path, RI))
                                        }
                                      }), !II.isRequired && (0, JI.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", II.defaultText]
                                      })]
                                    }, II.path.join("."))
                                  }))
                                }), (0, JI.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, JI.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: eI,
                                    children: [(0, JI.jsx)(XI, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, JI.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: gI,
                                    children: "Done"
                                  })]
                                }), (0, JI.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: XQ.map((II => (0, JI.jsx)("option", {
                                    value: II
                                  }, II)))
                                })]
                              })
                            });
                            return MI ? (0, OI.createPortal)(EI, MI) : EI
                          }
                          const pQ = [{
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
                            vQ = Object.keys(tR);

                          function KQ(II) {
                            let {
                              fontAwesomeIcons: RI
                            } = II;
                            const [sI, QI] = (0, WI.useState)(pQ[0].parts), [eI, gI] = (0, WI.useState)((() => hR(pQ[0].parts))), [MI, OI] = (0, WI.useState)(null), [lI, AI] = (0, WI.useState)(!1), [cI, zI] = (0, WI.useState)(null), [qI, wI] = (0, WI.useState)(!1), [EI, kI] = (0, WI.useState)(null), bI = (0, WI.useRef)(null), xI = hR(sI);
                            (0, WI.useLayoutEffect)((() => {
                              var II;
                              if (!EI) return;
                              const RI = II => {
                                  var RI;
                                  return null === (RI = bI.current) || void 0 === RI ? void 0 : RI.querySelector(`[data-focus-key="${II}"]`)
                                },
                                sI = RI(EI.key);
                              null === (II = sI && !sI.disabled ? sI : RI(EI.fallback)) || void 0 === II || II.focus(), kI(null)
                            }), [EI]);
                            const SI = II => {
                                QI(II), gI(hR(II)), OI(null)
                              },
                              pI = II => {
                                SI(sI.filter(((RI, sI) => sI !== II))), kI({
                                  key: `edit-${Math.min(II,sI.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              vI = (II, RI) => {
                                const WI = [...sI],
                                  [QI] = WI.splice(II, 1);
                                WI.splice(II + RI, 0, QI), SI(WI);
                                kI({
                                  key: `${RI<0?"up":"down"}-${II+RI}`,
                                  fallback: `edit-${II+RI}`
                                })
                              };
                            return (0, JI.jsxs)("section", {
                              ref: bI,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, JI.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, JI.jsxs)("div", {
                                  children: [(0, JI.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, JI.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, JI.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: pQ.map((II => (0, JI.jsx)("button", {
                                  type: "button",
                                  className: TI()("DocsVariantChip", {
                                    Active: xI === hR(II.parts)
                                  }),
                                  onClick: () => {
                                    SI(II.parts)
                                  },
                                  children: II.label
                                }, II.label)))
                              }), (0, JI.jsx)(qQ, {
                                parts: sI,
                                className: "DocsTextEditorPreview"
                              }), (0, JI.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, JI.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, JI.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, JI.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [sI.map(((II, RI) => {
                                      const WI = fR(II);
                                      return (0, JI.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, JI.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${RI}`,
                                          "aria-label": `Edit part ${RI+1}, ${BR[WI]}`,
                                          onClick: () => {
                                            zI(RI)
                                          },
                                          children: [(0, JI.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: BR[WI]
                                          }), (0, JI.jsx)(qQ, {
                                            parts: [II],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== WI && (0, JI.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: oR(II)
                                          })]
                                        }), (0, JI.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, JI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${RI+1} up`,
                                            "data-focus-key": `up-${RI}`,
                                            disabled: 0 === RI,
                                            onClick: () => {
                                              vI(RI, -1)
                                            },
                                            children: (0, JI.jsx)(XI, {
                                              name: "chevron-up"
                                            })
                                          }), (0, JI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${RI+1} down`,
                                            "data-focus-key": `down-${RI}`,
                                            disabled: RI === sI.length - 1,
                                            onClick: () => {
                                              vI(RI, 1)
                                            },
                                            children: (0, JI.jsx)(XI, {
                                              name: "chevron-down"
                                            })
                                          }), (0, JI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${RI+1}`,
                                            onClick: () => {
                                              pI(RI)
                                            },
                                            children: (0, JI.jsx)(XI, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, RI)
                                    })), 0 === sI.length && (0, JI.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, JI.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: II => {
                                      "Escape" === II.key && qI && (II.stopPropagation(), wI(!1), kI({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, JI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": qI,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        wI(!qI)
                                      },
                                      children: [(0, JI.jsx)(XI, {
                                        name: "plus"
                                      }), "Add a part", (0, JI.jsx)(XI, {
                                        name: qI ? "chevron-up" : "chevron-down"
                                      })]
                                    }), qI && (0, JI.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: vQ.map((II => (0, JI.jsx)("li", {
                                        children: (0, JI.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (II => {
                                              SI([...sI, tR[II]]), wI(!1), zI(sI.length)
                                            })(II)
                                          },
                                          children: BR[II]
                                        })
                                      }, II)))
                                    })]
                                  })]
                                }), (0, JI.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, JI.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, JI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": lI,
                                      onClick: () => {
                                        AI(!lI)
                                      },
                                      children: [(0, JI.jsx)(XI, {
                                        name: lI ? "check" : "pencil"
                                      }), lI ? "Done" : "Edit"]
                                    })]
                                  }), lI ? (0, JI.jsxs)(JI.Fragment, {
                                    children: [(0, JI.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: eI,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: II => {
                                        gI(II.target.value);
                                        const RI = Ws(II.target.value);
                                        OI(RI.error), RI.parts && QI(RI.parts)
                                      }
                                    }), MI && (0, JI.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: MI
                                    })]
                                  }) : (0, JI.jsx)(HI, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${xI})`
                                  })]
                                })]
                              }), null !== cI && cI < sI.length && (0, JI.jsx)(HQ, {
                                parts: sI,
                                index: cI,
                                fontAwesomeIcons: RI,
                                onChange: II => {
                                  ((II, RI) => {
                                    SI(sI.map(((sI, WI) => WI === II ? RI : sI)))
                                  })(cI, II)
                                },
                                lB: () => {
                                  pI(cI), zI(null)
                                },
                                onClose: () => {
                                  zI(null), kI({
                                    key: `edit-${cI}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var rQ = sI(6500),
                            dQ = sI(6482),
                            jQ = sI(6493),
                            nQ = sI(6506);
                          const ZQ = 40,
                            LQ = 800,
                            CQ = 150,
                            FQ = 8e3,
                            iQ = 2e3;

                          function mQ(II, RI) {
                            return 12 * Math.log2(RI / II)
                          }

                          function VQ(II, RI) {
                            return Math.round(II * 2 ** (RI / 12) * 10) / 10
                          }

                          function DQ(II) {
                            return `${II} ms`
                          }

                          function BQ(II) {
                            return `${II} st`
                          }
                          const tQ = [{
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

                          function fQ(II) {
                            let {
                              synth: RI,
                              onChange: sI
                            } = II;
                            const WI = (0, rQ.o)(RI);
                            return (0, JI.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, JI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, JI.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, JI.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, JI.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, JI.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: rQ.g.map((II => (0, JI.jsx)("button", {
                                      type: "button",
                                      className: TI()("DocsVariantChip", {
                                        Active: RI.waveform === II
                                      }),
                                      "aria-pressed": RI.waveform === II,
                                      onClick: () => {
                                        sI({
                                          waveform: II
                                        })
                                      },
                                      children: II
                                    }, II)))
                                  })]
                                }), (0, JI.jsx)(RQ, {
                                  label: "Pitch",
                                  min: 0,
                                  max: mQ(ZQ, LQ),
                                  step: .1,
                                  value: mQ(ZQ, RI.pitchHz),
                                  format: () => `${RI.pitchHz} Hz`,
                                  onChange: II => {
                                    sI({
                                      pitchHz: VQ(ZQ, II)
                                    })
                                  }
                                }), (0, JI.jsx)(RQ, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: RI.syllableMs,
                                  format: DQ,
                                  onChange: II => {
                                    sI({
                                      syllableMs: II
                                    })
                                  }
                                }), (0, JI.jsx)(RQ, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: RI.volume,
                                  onChange: II => {
                                    sI({
                                      volume: II
                                    })
                                  }
                                })]
                              }), (0, JI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, JI.jsx)(RQ, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: RI.durationMs,
                                  format: DQ,
                                  onChange: II => {
                                    sI({
                                      durationMs: II
                                    })
                                  }
                                }), (0, JI.jsx)(RQ, {
                                  label: "Fade in",
                                  min: 0,
                                  max: WI.durationMs,
                                  step: 1,
                                  value: WI.attackMs,
                                  format: DQ,
                                  onChange: II => {
                                    sI({
                                      attackMs: II
                                    })
                                  }
                                }), (0, JI.jsx)(RQ, {
                                  label: "Fade out",
                                  min: 0,
                                  max: WI.durationMs - WI.attackMs,
                                  step: 1,
                                  value: WI.releaseMs,
                                  format: DQ,
                                  onChange: II => {
                                    sI({
                                      releaseMs: II
                                    })
                                  }
                                }), (0, JI.jsx)(RQ, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: RI.glideSemitones,
                                  format: BQ,
                                  onChange: II => {
                                    sI({
                                      glideSemitones: II
                                    })
                                  }
                                }), (0, JI.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, JI.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== RI.lowpassHz,
                                    onChange: II => {
                                      sI({
                                        lowpassHz: II.target.checked ? iQ : null
                                      })
                                    }
                                  }), (0, JI.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== RI.lowpassHz && (0, JI.jsx)(RQ, {
                                  label: "Filter",
                                  min: 0,
                                  max: mQ(CQ, FQ),
                                  step: .1,
                                  value: mQ(CQ, RI.lowpassHz),
                                  format: () => `${RI.lowpassHz} Hz`,
                                  onChange: II => {
                                    sI({
                                      lowpassHz: VQ(CQ, II)
                                    })
                                  }
                                })]
                              }), (0, JI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), tQ.map((II => {
                                  let {
                                    key: WI,
                                    label: QI,
                                    max: TI
                                  } = II;
                                  return (0, JI.jsx)(RQ, {
                                    label: QI,
                                    min: 0,
                                    max: TI,
                                    step: .1,
                                    value: RI.intonation[WI],
                                    format: BQ,
                                    onChange: II => {
                                      sI({
                                        intonation: {
                                          ...RI.intonation,
                                          [WI]: II
                                        }
                                      })
                                    }
                                  }, WI)
                                }))]
                              })]
                            })
                          }
                          const YQ = Object.keys(rQ.k),
                            UQ = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function GQ(II) {
                            var RI;
                            const sI = JSON.stringify((0, rQ.o)(II));
                            return null !== (RI = YQ.find((II => JSON.stringify((0, rQ.o)(rQ.k[II])) === sI))) && void 0 !== RI ? RI : null
                          }

                          function uQ(II) {
                            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof II || null === II) return JSON.stringify(II);
                            return `{\n${Object.entries(II).map((II=>{let[sI,WI]=II;return`${RI}    ${sI}: ${uQ(WI,`${RI}    `)},`})).join("\n")}\n${RI}}`
                          }

                          function NQ(II, RI, sI) {
                            const WI = GQ(II),
                              QI = [`    line: ${JSON.stringify(RI)},`];
                            return sI && QI.push(`    speakerName: ${JSON.stringify(sI)},`), QI.push("    voice,"), `const voice = ${WI?JSON.stringify(WI):uQ((0,rQ.o)(II))}\n\napi.setClientOption(playerId, "dialogue", {\n${QI.join("\n")}\n})`
                          }
                          const aQ = 400,
                            oQ = 90;
                          let PQ = null;

                          function yQ(II, RI, sI) {
                            return PQ ??= new AudioContext, PQ.resume(), (0, nQ.d)(PQ, PQ.destination, II, RI, sI, (() => {}))
                          }

                          function hQ() {
                            const [II, RI] = (0, WI.useState)(rQ.k.regular), [sI, QI] = (0, WI.useState)(UQ[0]), [eI, gI] = (0, WI.useState)("Innkeeper"), [MI, OI] = (0, WI.useState)(0), lI = cW((II => II.volume)), AI = (0, WI.useRef)(null), cI = (0, WI.useRef)(0), zI = (0, WI.useRef)(0), qI = () => {
                              var II;
                              null === (II = AI.current) || void 0 === II || II.call(AI), AI.current = null
                            };
                            (0, WI.useEffect)((() => () => {
                              var II;
                              null === (II = AI.current) || void 0 === II || II.call(AI), window.clearTimeout(cI.current)
                            }), []);
                            const wI = (0, WI.useMemo)((() => ({
                                line: sI,
                                speakerName: eI || void 0,
                                voice: II
                              })), [sI, eI, II]),
                              EI = (0, WI.useRef)(wI);
                            EI.current = wI;
                            const bI = GQ(II),
                              xI = II => {
                                window.clearTimeout(cI.current), qI();
                                const {
                                  plan: RI,
                                  synth: sI
                                } = (0, jQ.f)(II);
                                sI && (AI.current = yQ(sI, RI.blips, lI)), OI((II => II + 1))
                              },
                              SI = NQ(II, sI, eI);
                            return (0, JI.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, JI.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, JI.jsxs)("div", {
                                  children: [(0, JI.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, JI.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, JI.jsx)(kI, {
                                  text: SI,
                                  label: "Copy code"
                                })]
                              }), (0, JI.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [YQ.map((II => (0, JI.jsx)("button", {
                                  type: "button",
                                  className: TI()("DocsVariantChip", {
                                    Active: bI === II
                                  }),
                                  "aria-pressed": bI === II,
                                  onClick: () => {
                                    (II => {
                                      const sI = rQ.k[II];
                                      RI(sI), xI({
                                        ...wI,
                                        voice: sI
                                      })
                                    })(II)
                                  },
                                  children: II
                                }, II))), !bI && (0, JI.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, JI.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, JI.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, JI.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, JI.jsx)(dQ.e, {
                                      display: wI
                                    }, MI)
                                  }), (0, JI.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: II => {
                                      II.preventDefault(), xI(wI)
                                    },
                                    children: [(0, JI.jsx)("input", {
                                      value: sI,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: II => {
                                        QI(II.target.value)
                                      }
                                    }), (0, JI.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, JI.jsx)(XI, {
                                        name: "play"
                                      }), (0, JI.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, JI.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: UQ.map((II => (0, JI.jsx)("button", {
                                      type: "button",
                                      className: TI()("DocsVariantChip", {
                                        Active: sI === II
                                      }),
                                      onClick: () => {
                                        var RI;
                                        QI(RI = II), xI({
                                          ...wI,
                                          line: RI
                                        })
                                      },
                                      children: II
                                    }, II)))
                                  }), (0, JI.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, JI.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, JI.jsx)("input", {
                                      value: eI,
                                      placeholder: "No name",
                                      onChange: II => {
                                        gI(II.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, JI.jsx)(fQ, {
                                  synth: II,
                                  onChange: sI => {
                                    const WI = {
                                      ...II,
                                      ...sI
                                    };
                                    RI(WI);
                                    const QI = {
                                        ...wI,
                                        voice: WI
                                      },
                                      TI = performance.now();
                                    if (TI - zI.current >= oQ) {
                                      zI.current = TI, qI();
                                      const II = (0, jQ.f)(QI).plan.blips[0];
                                      II && (AI.current = yQ((0, rQ.o)(WI), [{
                                        ...II,
                                        atMs: 0
                                      }], lI))
                                    }
                                    window.clearTimeout(cI.current), cI.current = window.setTimeout((() => {
                                      xI(EI.current)
                                    }), aQ)
                                  }
                                })]
                              }), (0, JI.jsx)(HI, {
                                code: SI,
                                lang: "ts"
                              })]
                            })
                          }
                          var IT = sI(6521);
                          const RT = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            sT = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            WT = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${sT}`, "g"), IT.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, IT.m]
                            ];

                          function QT(II) {
                            return `${II.pageId}#${II.anchor}`
                          }
                          let TT, eT, gT;

                          function MT(II) {
                            const RI = (0, pI.h)(II),
                              sI = new Set;
                            for (const [, , WI] of RI.matchAll(pI.d)) {
                              const II = WI.startsWith("#") ? fI(WI) : null,
                                RI = II ? QT({
                                  pageId: II.page.id,
                                  anchor: II.anchor
                                }) : null;
                              null !== RI && (TT || (TT = new Set(iI.flatMap((II => dI(II.layout) ? BI(II).sections.map((RI => QT({
                                pageId: II.id,
                                anchor: RI.heading.anchor
                              }))) : [])))), TT).has(RI) && sI.add(RI)
                            }
                            for (const [, , WI] of RI.matchAll(RT)) {
                              const II = cR(WI);
                              II && sI.add(QT(II))
                            }
                            return sI
                          }

                          function OT(II, RI) {
                            const sI = new Set,
                              WI = function(II) {
                                return II.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(II);
                            for (const [, QI] of WI.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) sI.add(QI);
                            for (const [QI, TI] of WT)
                              for (const [, II] of(0, IT.e)(WI, QI, TI)) RI.has(II) && sI.add(II);
                            return sI
                          }

                          function lT(II, RI, sI, WI) {
                            const QI = II.get(RI);
                            QI ? !WI && QI.some((II => II.pageId === sI.pageId)) || QI.push(sI) : II.set(RI, [sI])
                          }
                          const AT = /^[A-Za-z_$][\w$]*$/;

                          function cT(II) {
                            return AT.test(II.name) ? II.name : "options"
                          }

                          function zT(II, RI) {
                            const sI = II.params.map(cT).join(", ");
                            return RI ? `${II.name} = (${sI}) => {\n\t\n}` : `api.${II.name}(${sI})`
                          }

                          function JT(II) {
                            let {
                              method: RI,
                              isCallback: sI
                            } = II;
                            return (0, JI.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, JI.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [sI ? (0, JI.jsxs)(JI.Fragment, {
                                  children: [(0, JI.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: RI.name
                                  }), (0, JI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, JI.jsxs)(JI.Fragment, {
                                  children: [(0, JI.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, JI.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: RI.name
                                  }), (0, JI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), RI.params.map(((II, sI) => (0, JI.jsxs)(WI.Fragment, {
                                  children: [sI > 0 && (0, JI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, JI.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${RI.name}-${cT(II)}`,
                                    children: II.name
                                  })]
                                }, II.name))), (0, JI.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: sI ? ") => " : ")"
                                }), sI && !RI.returns && (0, JI.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), RI.returns && RI.returns.type && (0, JI.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!sI && (0, JI.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, JI.jsx)(KR, {
                                  type: RI.returns.type
                                })]
                              })]
                            })
                          }

                          function qT(II) {
                            let {
                              title: RI,
                              references: sI
                            } = II;
                            const QI = (0, WI.useContext)(JR);
                            return (0, JI.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, JI.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: RI
                              }), sI.map((II => (0, JI.jsx)(eI.e, {
                                to: UI(QI, VI(II.pageId), II.anchor),
                                children: II.label
                              }, `${II.pageId}#${II.anchor}`)))]
                            })
                          }

                          function XT(II) {
                            var RI, sI;
                            let {
                              pageId: WI,
                              anchor: QI
                            } = II;
                            const TI = QT({
                                pageId: WI,
                                anchor: QI
                              }),
                              eI = null !== (RI = function() {
                                if (!gT) {
                                  gT = new Map;
                                  const WI = new Set(iI.filter((II => "callbacks" === II.layout)).flatMap((II => BI(II).sections.map((II => II.heading.text)))));
                                  for (const QI of iI)
                                    if ("article" === QI.layout || "snippets" === QI.layout)
                                      for (const TI of (0, pI.u)(BI(QI)))
                                        for (const {
                                            code: eI
                                          }
                                          of(0, pI.l)(TI.blocks))
                                          for (const gI of OT(eI, WI)) {
                                            const WI = AR().get(gI);
                                            if (WI) {
                                              var II, RI, sI;
                                              const eI = {
                                                pageId: QI.id,
                                                anchor: null !== (II = null === (RI = TI.heading) || void 0 === RI ? void 0 : RI.anchor) && void 0 !== II ? II : "",
                                                label: null !== (sI = QI.navTitle) && void 0 !== sI ? sI : QI.title
                                              };
                                              lT(gT, QT(WI), eI, !1)
                                            }
                                          }
                                }
                                return gT
                              }().get(TI)) && void 0 !== RI ? RI : [],
                              gI = null !== (sI = function() {
                                if (!eT) {
                                  eT = new Map;
                                  const II = VI("changelog");
                                  for (const RI of BI(II).sections) {
                                    const sI = new Set(RI.blocks.flatMap((II => [...MT(II)])));
                                    for (const WI of sI) {
                                      const sI = {
                                        pageId: II.id,
                                        anchor: RI.heading.anchor,
                                        label: RI.heading.text
                                      };
                                      lT(eT, WI, sI, !0)
                                    }
                                  }
                                }
                                return eT
                              }().get(TI)) && void 0 !== sI ? sI : [];
                            return 0 === eI.length && 0 === gI.length ? null : (0, JI.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [eI.length > 0 && (0, JI.jsx)(qT, {
                                title: "Used in",
                                references: eI
                              }), gI.length > 0 && (0, JI.jsx)(qT, {
                                title: "Changelog",
                                references: gI
                              })]
                            })
                          }

                          function wT(II) {
                            let {
                              method: RI,
                              pageId: sI,
                              anchor: WI,
                              isCallback: QI
                            } = II;
                            const TI = QI ? void 0 : gR().get(RI.name),
                              eI = RI.description.length > 0 || null === TI || void 0 === TI || !TI.description ? RI.description : (0, pI.y)(TI.description);
                            return (0, JI.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, JI.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, JI.jsx)(Os, {
                                  level: 2,
                                  text: RI.name,
                                  anchor: WI,
                                  className: "DocsCardTitle"
                                }), (0, JI.jsx)(kI, {
                                  text: zT(RI, QI),
                                  label: QI ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, JI.jsx)(JT, {
                                method: RI,
                                isCallback: QI
                              }), TI && null !== TI.deprecation && (0, JI.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, JI.jsx)("strong", {
                                  children: "Deprecated"
                                }), TI.deprecation && (0, JI.jsxs)(JI.Fragment, {
                                  children: [": ", (0, JI.jsx)(HR, {
                                    text: (gI = TI.deprecation, (0, IT.x)(gI, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, IT.k)("`\\w"), (II => {
                                      let [RI] = II;
                                      return AR().has(RI) ? `\`${RI}\`` : RI
                                    })))
                                  })]
                                })]
                              }), eI.length > 0 && (0, JI.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, JI.jsx)(zs, {
                                  blocks: eI
                                })
                              }), RI.params.length > 0 && (0, JI.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, JI.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, JI.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: RI.params.map((II => (0, JI.jsxs)("div", {
                                    id: `${RI.name}-${cT(II)}`,
                                    className: "DocsParam",
                                    children: [(0, JI.jsxs)("dt", {
                                      children: [(0, JI.jsx)("code", {
                                        className: "DocsParamName",
                                        children: II.name
                                      }), (0, JI.jsx)(KR, {
                                        type: II.type
                                      })]
                                    }), II.description && (0, JI.jsx)("dd", {
                                      children: (0, JI.jsx)(HR, {
                                        text: II.description
                                      })
                                    })]
                                  }, II.name)))
                                })]
                              }), RI.returns && (RI.returns.type || RI.returns.description.length > 0) && (0, JI.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, JI.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, JI.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [RI.returns.type && (0, JI.jsx)(KR, {
                                    type: RI.returns.type
                                  }), RI.returns.description.length > 0 && (0, JI.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, JI.jsx)(zs, {
                                      blocks: RI.returns.description
                                    })
                                  })]
                                })]
                              }), (0, JI.jsx)(XT, {
                                pageId: sI,
                                anchor: WI
                              })]
                            });
                            var gI
                          }

                          function ET(II) {
                            var RI;
                            return null !== II.defaultValue && "undefined" !== II.defaultValue ? II.defaultValue : null !== (RI = II.example) && void 0 !== RI ? RI : "value"
                          }

                          function kT(II) {
                            let {
                              setting: RI,
                              pageId: sI,
                              anchor: WI,
                              setterSnippet: QI
                            } = II;
                            const TI = null === RI.defaultValue ? null : ER(RI.defaultValue);
                            return (0, JI.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, JI.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, JI.jsx)(Os, {
                                  level: 2,
                                  text: RI.name,
                                  anchor: WI,
                                  className: "DocsCardTitle"
                                }), (0, JI.jsx)(kI, {
                                  text: QI(RI.name, ET(RI)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, JI.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, JI.jsxs)("div", {
                                  children: [(0, JI.jsx)("dt", {
                                    children: "Type"
                                  }), (0, JI.jsx)("dd", {
                                    children: (0, JI.jsx)(KR, {
                                      type: RI.type
                                    })
                                  })]
                                }), null !== RI.defaultValue && (0, JI.jsxs)("div", {
                                  children: [(0, JI.jsx)("dt", {
                                    children: "Default"
                                  }), (0, JI.jsx)("dd", {
                                    children: (0, JI.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [TI && (0, JI.jsx)(kR, {
                                        colour: TI
                                      }), RI.defaultValue]
                                    })
                                  })]
                                }), null !== RI.example && (0, JI.jsxs)("div", {
                                  children: [(0, JI.jsx)("dt", {
                                    children: "Example"
                                  }), (0, JI.jsx)("dd", {
                                    children: (0, JI.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: RI.example
                                    })
                                  })]
                                })]
                              }), RI.description.length > 0 && (0, JI.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, JI.jsx)(zs, {
                                  blocks: RI.description
                                })
                              }), (0, JI.jsx)(XT, {
                                pageId: sI,
                                anchor: WI
                              })]
                            })
                          }

                          function bT(II) {
                            let {
                              section: RI
                            } = II;
                            return (0, JI.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, JI.jsx)(Os, {
                                level: 2,
                                text: RI.heading.text,
                                anchor: RI.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, JI.jsx)("div", {
                                className: "DocsProse",
                                children: (0, JI.jsx)(zs, {
                                  blocks: RI.blocks
                                })
                              })]
                            })
                          }

                          function xT(II) {
                            let {
                              section: RI
                            } = II;
                            return (0, JI.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, JI.jsx)(Os, {
                                level: RI.heading.level,
                                text: RI.heading.text,
                                anchor: RI.heading.anchor
                              }), (0, JI.jsx)(zs, {
                                blocks: RI.blocks
                              })]
                            })
                          }
                          const ST = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function HT(II) {
                            let {
                              page: RI,
                              section: sI
                            } = II;
                            if ("methods" === RI.layout || "callbacks" === RI.layout) return (0, JI.jsx)(wT, {
                              method: ps(sI),
                              pageId: RI.id,
                              anchor: sI.heading.anchor,
                              isCallback: "callbacks" === RI.layout
                            });
                            if ("settings" === RI.layout) {
                              const II = function(II) {
                                const RI = {
                                  name: II.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const WI of II.blocks) {
                                  var sI;
                                  if (Hs(WI)) continue;
                                  const II = "paragraph" === WI.kind ? WI.text.match(vs) : null;
                                  if (!II) {
                                    RI.description.push(WI);
                                    continue
                                  }
                                  const QI = null !== (sI = Ss(II[2])) && void 0 !== sI ? sI : II[2];
                                  "Type" === II[1] ? RI.type = QI : "Default" === II[1] ? RI.defaultValue = QI : "" !== QI && (RI.example = QI)
                                }
                                return RI.type ? RI : null
                              }(sI);
                              if (II) return (0, JI.jsx)(kT, {
                                setting: II,
                                pageId: RI.id,
                                anchor: sI.heading.anchor,
                                setterSnippet: RI.setterSnippet
                              })
                            }
                            return "snippets" === RI.layout ? (0, JI.jsx)(bT, {
                              section: sI
                            }) : "changelog" === RI.layout ? (0, JI.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, JI.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, JI.jsx)(Os, {
                                  level: 2,
                                  text: sI.heading.text,
                                  anchor: sI.heading.anchor
                                })
                              }), (0, JI.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, JI.jsx)(zs, {
                                  blocks: Ks(sI.blocks)
                                })
                              })]
                            }) : RI.gallery ? (0, JI.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, JI.jsx)(Os, {
                                level: sI.heading.level,
                                text: sI.heading.text,
                                anchor: sI.heading.anchor
                              }), (0, JI.jsx)(dW, {
                                kind: RI.gallery,
                                content: BI(RI),
                                blocks: sI.blocks
                              })]
                            }) : (0, JI.jsx)(xT, {
                              section: sI
                            })
                          }

                          function pT(II) {
                            let {
                              page: RI,
                              onTocChange: sI
                            } = II;
                            const QI = BI(RI),
                              [TI, eI] = (0, WI.useState)(""),
                              gI = "article" !== RI.layout,
                              MI = ws(RI.gallery) ? RI.gallery : null,
                              OI = null !== MI,
                              lI = TI.trim().toLowerCase(),
                              AI = (0, WI.useRef)(null),
                              cI = (0, WI.useCallback)((II => {
                                var RI;
                                null === (RI = AI.current) || void 0 === RI || RI.preview(II)
                              }), []),
                              zI = (0, WI.useMemo)((() => {
                                if (!RI.hasParticlePlayground) return [];
                                const II = Zs(QI.intro).find((II => "names" === II.kind && !II.names.some((II => null !== ts(II.name)))));
                                return "names" === (null === II || void 0 === II ? void 0 : II.kind) ? II.names.map((II => II.name)) : []
                              }), [RI, QI]),
                              qI = (0, WI.useMemo)((() => {
                                if (!RI.hasTextPlayground) return [];
                                const II = QI.sections.flatMap((II => II.blocks.flatMap((II => {
                                  var RI;
                                  return (null !== (RI = ns(II)) && void 0 !== RI ? RI : []).flatMap((II => DR(II.name) ? [II.name] : []))
                                }))));
                                return [...new Set(II)]
                              }), [RI, QI]),
                              XI = (0, WI.useMemo)((() => lI ? QI.sections.filter((II => function(II, RI) {
                                return !!II.heading.text.toLowerCase().includes(RI) || II.blocks.some((II => (0, pI.h)(II).toLowerCase().includes(RI)))
                              }(II, lI))) : QI.sections), [QI, lI]),
                              wI = (0, WI.useMemo)((() => function(II, RI) {
                                return "article" !== II.layout ? RI.map((II => ({
                                  anchor: II.heading.anchor,
                                  text: II.heading.text,
                                  level: 2
                                }))) : RI.flatMap((II => {
                                  const RI = II.blocks.flatMap((II => "heading" === II.kind && 3 === II.level ? [{
                                    anchor: II.anchor,
                                    text: II.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: II.heading.anchor,
                                    text: II.heading.text,
                                    level: 2
                                  }, ...RI]
                                }))
                              }(RI, XI)), [RI, XI]);
                            return (0, WI.useEffect)((() => {
                              sI(wI)
                            }), [wI, sI]), (0, JI.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, JI.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, JI.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: QI.title || RI.title
                                }), (0, JI.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: RI.summary
                                }), (0, JI.jsx)(PW, {
                                  page: RI
                                }), gI && (0, JI.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, JI.jsxs)("span", {
                                    children: [(0, JI.jsx)("strong", {
                                      children: QI.sections.length
                                    }), " ", ST[RI.layout]]
                                  })
                                })]
                              }), "" === RI.slug && (0, JI.jsx)(nW, {}), MI && (0, JI.jsx)(FW, {
                                kind: MI
                              }, MI), RI.hasParticlePlayground && (0, JI.jsx)(lQ, {
                                ref: AI,
                                textures: zI
                              }), !OI && QI.intro.length > 0 && (0, JI.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: RI.gallery ? (0, JI.jsx)(kW.Provider, {
                                  value: RI.hasParticlePlayground ? cI : null,
                                  children: (0, JI.jsx)(dW, {
                                    kind: RI.gallery,
                                    content: QI,
                                    blocks: QI.intro
                                  })
                                }) : (0, JI.jsx)(zs, {
                                  blocks: Ks(QI.intro)
                                })
                              }), RI.hasTextPlayground && (0, JI.jsx)(KQ, {
                                fontAwesomeIcons: qI
                              }), RI.hasVoicePlayground && (0, JI.jsx)(hQ, {}), RI.childPageIds && (0, JI.jsx)(nW, {
                                cards: RI.childPageIds.map((II => ({
                                  pageId: II
                                }))),
                                label: RI.title
                              }), gI && (0, JI.jsx)(bs, {
                                className: "DocsFilterBar",
                                value: TI,
                                placeholder: `Filter ${QI.sections.length} ${ST[RI.layout]}\u2026`,
                                label: `Filter ${ST[RI.layout]}`,
                                onChange: eI,
                                count: lI ? {
                                  visible: XI.length,
                                  total: QI.sections.length
                                } : null
                              }), !OI && (0, JI.jsxs)("div", {
                                className: `DocsSections Layout-${RI.layout}`,
                                children: [XI.map((II => (0, JI.jsx)(HT, {
                                  page: RI,
                                  section: II
                                }, II.heading.anchor))), 0 === XI.length && (0, JI.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", ST[RI.layout], " match \u201c", TI, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const vT = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function KT(II) {
                            let {
                              entry: RI,
                              isActive: sI,
                              onNavigate: WI,
                              label: QI,
                              children: eI
                            } = II;
                            return (0, JI.jsx)("a", {
                              href: `#${RI.anchor}`,
                              "aria-label": QI,
                              className: TI()(`Level${RI.level}`, {
                                Active: sI
                              }),
                              "aria-current": sI ? "location" : void 0,
                              onClick: II => {
                                II.preventDefault(), WI(RI.anchor)
                              },
                              children: eI
                            })
                          }

                          function rT(II) {
                            let {
                              toc: RI,
                              activeAnchor: sI,
                              onNavigate: QI
                            } = II;
                            const eI = Math.max(0, RI.findIndex((II => II.anchor === sI))),
                              gI = (0, WI.useRef)(null),
                              MI = (0, WI.useRef)(!1);
                            (0, WI.useEffect)((() => {
                              var II, sI;
                              const WI = null === (II = gI.current) || void 0 === II ? void 0 : II.closest(".DocsToc"),
                                QI = null === (sI = gI.current) || void 0 === sI ? void 0 : sI.querySelector(".DocsTimelineNotch.Active");
                              if (!WI || !QI) return;
                              let TI = 0;
                              if (eI === RI.length - 1) TI = WI.scrollHeight;
                              else if (eI > 0) {
                                const II = WI.getBoundingClientRect(),
                                  RI = QI.getBoundingClientRect();
                                TI = WI.scrollTop + RI.top + RI.height / 2 - (II.top + WI.clientHeight / 2)
                              }
                              WI.scrollTo({
                                top: TI,
                                behavior: MI.current ? "smooth" : "auto"
                              }), MI.current = !0
                            }), [eI, RI.length]);
                            const OI = [];
                            return RI.forEach(((II, RI) => {
                              var sI, WI, QI;
                              const TI = function(II) {
                                  const RI = II.trim().match(vT);
                                  return RI ? {
                                    day: RI[1],
                                    month: `${RI[2]} ${RI[3]}`
                                  } : null
                                }(II.text),
                                eI = null !== (sI = null === TI || void 0 === TI ? void 0 : TI.month) && void 0 !== sI ? sI : null;
                              null !== eI && (null === (WI = OI.at(-1)) || void 0 === WI ? void 0 : WI.month) === eI || OI.push({
                                month: eI,
                                entries: []
                              }), OI.at(-1).entries.push({
                                entry: II,
                                day: null !== (QI = null === TI || void 0 === TI ? void 0 : TI.day) && void 0 !== QI ? QI : null,
                                index: RI
                              })
                            })), (0, JI.jsx)("ol", {
                              ref: gI,
                              className: "DocsTimeline",
                              children: OI.map((II => {
                                let {
                                  month: RI,
                                  entries: sI
                                } = II;
                                return (0, JI.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [RI && (0, JI.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: RI
                                  }), (0, JI.jsx)("ol", {
                                    children: sI.map((II => {
                                      let {
                                        entry: RI,
                                        day: sI,
                                        index: WI
                                      } = II;
                                      return (0, JI.jsx)("li", {
                                        className: TI()("DocsTimelineNotch", {
                                          Passed: WI < eI,
                                          Active: WI === eI
                                        }),
                                        children: (0, JI.jsx)(KT, {
                                          entry: RI,
                                          isActive: WI === eI,
                                          onNavigate: QI,
                                          label: RI.text,
                                          children: (0, JI.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== sI && void 0 !== sI ? sI : RI.text
                                          })
                                        })
                                      }, RI.anchor)
                                    }))
                                  })]
                                }, sI[0].entry.anchor)
                              }))
                            })
                          }

                          function dT(II) {
                            let {
                              isChangelog: RI,
                              toc: sI,
                              activeAnchor: WI,
                              onNavigate: QI
                            } = II;
                            return 0 === sI.length ? null : (0, JI.jsxs)(JI.Fragment, {
                              children: [(0, JI.jsx)("div", {
                                className: "DocsTocTitle",
                                children: RI ? "Updates" : "On this page"
                              }), RI ? (0, JI.jsx)(rT, {
                                toc: sI,
                                activeAnchor: WI,
                                onNavigate: QI
                              }) : (0, JI.jsx)("ul", {
                                children: sI.map((II => (0, JI.jsx)("li", {
                                  children: (0, JI.jsx)(KT, {
                                    entry: II,
                                    isActive: II.anchor === WI,
                                    onNavigate: QI,
                                    children: II.text.replace(/`/g, "")
                                  })
                                }, II.anchor)))
                              })]
                            })
                          }
                          const jT = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            nT = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            ZT = 20,
                            LT = 10,
                            CT = 40,
                            FT = 120;
                          let iT;

                          function mT(II) {
                            const RI = II.gallery;
                            if (!RI) return [];
                            if (ws(RI)) return function(II) {
                              return ks(II).entries.map((II => II.name))
                            }(RI).map((sI => ({
                              page: II,
                              anchor: Cs(RI, sI),
                              title: sI,
                              kind: nT[RI],
                              text: "",
                              listedUnder: II.title
                            })));
                            const sI = BI(II);
                            return (0, pI.u)(sI).flatMap((WI => {
                              const QI = WI.heading ? `${II.title} \u203a ${WI.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : II.title;
                              return is(RI, sI, WI.blocks).flatMap((sI => "names" !== sI.kind ? [] : sI.names.map((WI => {
                                const TI = sI.isSongs ? "Song" : nT[RI];
                                return {
                                  page: II,
                                  anchor: WI.anchor,
                                  title: WI.name,
                                  kind: TI,
                                  text: "",
                                  listedUnder: QI
                                }
                              }))))
                            }))
                          }

                          function VT(II, RI, sI) {
                            const WI = II.title.toLowerCase();
                            let QI = 0;
                            if (WI === RI) QI = 100;
                            else if (WI.startsWith(RI)) QI = 80;
                            else if (WI.includes(RI)) QI = 60;
                            else if (sI.every((II => WI.includes(II)))) QI = 45;
                            else {
                              if (!II.text.toLowerCase().includes(RI)) return 0;
                              QI = 20
                            }
                            return QI - Math.min(WI.length / 10, 9) + ("Page" === II.kind ? 8 : "Method" === II.kind ? 3 : 0) - (II.listedUnder ? ZT : 0)
                          }

                          function DT(II, RI) {
                            const sI = II.toLowerCase().indexOf(RI),
                              WI = Math.max(0, sI - FT / 3);
                            return `${WI>0?"\u2026":""}${II.slice(WI,WI+FT)}${WI+FT<II.length?"\u2026":""}`
                          }

                          function BT(II) {
                            let {
                              text: RI,
                              query: sI
                            } = II;
                            const WI = sI ? RI.toLowerCase().indexOf(sI) : -1;
                            return -1 === WI ? (0, JI.jsx)(JI.Fragment, {
                              children: RI
                            }) : (0, JI.jsxs)(JI.Fragment, {
                              children: [RI.slice(0, WI), (0, JI.jsx)("mark", {
                                children: RI.slice(WI, WI + sI.length)
                              }), RI.slice(WI + sI.length)]
                            })
                          }

                          function tT(II) {
                            let {
                              basePath: RI,
                              onClose: sI
                            } = II;
                            const QI = (0, gI.y)(),
                              [eI, MI] = (0, WI.useState)(""),
                              [OI, lI] = (0, WI.useState)(0),
                              AI = (0, WI.useRef)(null),
                              cI = (0, WI.useRef)(null),
                              zI = eI.trim().toLowerCase(),
                              qI = (0, WI.useMemo)((() => {
                                const II = (iT || (iT = iI.flatMap((II => {
                                  const RI = BI(II);
                                  return [{
                                    page: II,
                                    anchor: "",
                                    title: II.title,
                                    kind: "Page",
                                    text: II.summary
                                  }, ...RI.sections.flatMap((RI => {
                                    const sI = RI.blocks.filter((II => "paragraph" === II.kind)).map(pI.h).join(" ").replace(/[`*]/g, ""),
                                      WI = {
                                        page: II,
                                        anchor: RI.heading.anchor,
                                        title: RI.heading.text.replace(/`/g, ""),
                                        kind: jT[II.layout],
                                        text: sI
                                      },
                                      QI = RI.blocks.flatMap((RI => "article" === II.layout && "heading" === RI.kind && 3 === RI.level ? [{
                                        page: II,
                                        anchor: RI.anchor,
                                        title: RI.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: WI.title
                                      }] : []));
                                    return [WI, ...QI]
                                  })), ...mT(II)]
                                }))), iT);
                                if (!zI) return II.filter((II => "Page" === II.kind));
                                const RI = zI.split(/\s+/);
                                let sI = 0;
                                return II.map((II => ({
                                  entry: II,
                                  score: VT(II, zI, RI)
                                }))).filter((II => II.score > 0)).sort(((II, RI) => RI.score - II.score)).filter((II => !II.entry.listedUnder || (sI++, sI <= LT))).slice(0, CT).map((II => II.entry))
                              }), [zI]);
                            (0, WI.useEffect)((() => {
                              lI(0)
                            }), [zI]), (0, WI.useEffect)((() => {
                              const II = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === II || void 0 === II || II.focus()
                              }
                            }), []), (0, WI.useEffect)((() => {
                              var II, RI;
                              null === (II = AI.current) || void 0 === II || null === (RI = II.querySelector(".Active")) || void 0 === RI || RI.scrollIntoView({
                                block: "nearest"
                              })
                            }), [OI]);
                            const wI = II => {
                              QI(UI(RI, II.page, II.anchor)), sI()
                            };
                            return (0, JI.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: II => {
                                II.target === II.currentTarget && sI()
                              },
                              children: (0, JI.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: II => {
                                  II.target !== cI.current && II.preventDefault()
                                },
                                onKeyDown: II => {
                                  if ("Escape" === II.key) sI();
                                  else if ("Tab" === II.key) {
                                    var RI;
                                    II.preventDefault(), null === (RI = cI.current) || void 0 === RI || RI.focus()
                                  }
                                },
                                children: [(0, JI.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, JI.jsx)(XI, {
                                    name: "magnifying-glass"
                                  }), (0, JI.jsx)("input", {
                                    ref: cI,
                                    autoFocus: !0,
                                    value: eI,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": qI.length > 0 ? `DocsSearchResult-${OI}` : void 0,
                                    onChange: II => {
                                      MI(II.target.value)
                                    },
                                    onKeyDown: II => {
                                      if ("ArrowDown" === II.key || "ArrowUp" === II.key) {
                                        II.preventDefault();
                                        const RI = "ArrowDown" === II.key ? 1 : -1;
                                        lI((OI + RI + qI.length) % Math.max(qI.length, 1))
                                      } else "Enter" === II.key && qI[OI] && wI(qI[OI])
                                    }
                                  }), (0, JI.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, JI.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: AI,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!zI && (0, JI.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), qI.map(((II, RI) => {
                                    var sI;
                                    return (0, JI.jsxs)("li", {
                                      id: `DocsSearchResult-${RI}`,
                                      role: "option",
                                      "aria-selected": RI === OI,
                                      className: TI()("DocsSearchResult", {
                                        Active: RI === OI
                                      }),
                                      onMouseMove: () => {
                                        lI(RI)
                                      },
                                      onClick: () => {
                                        wI(II)
                                      },
                                      children: [(0, JI.jsx)(XI, {
                                        name: II.page.icon
                                      }), (0, JI.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, JI.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, JI.jsx)(BT, {
                                            text: II.title,
                                            query: zI
                                          })
                                        }), II.text && (0, JI.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, JI.jsx)(BT, {
                                            text: DT(II.text, zI),
                                            query: zI
                                          })
                                        })]
                                      }), (0, JI.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === II.kind ? "Page" : null !== (sI = II.listedUnder) && void 0 !== sI ? sI : `${II.kind} \xb7 ${II.page.title}`
                                      })]
                                    }, `${II.page.id}#${II.anchor}`)
                                  })), zI && 0 === qI.length && (0, JI.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", eI, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function fT(II, RI) {
                            if (RI < 10) return `${II.toFixed(1)}s`;
                            const sI = Math.floor(II);
                            return `${Math.floor(sI/60)}:${String(sI%60).padStart(2,"0")}`
                          }

                          function YT() {
                            const II = cW((II => II.track)),
                              RI = cW((II => II.volume)),
                              [sI, QI] = (0, WI.useState)(0),
                              eI = (0, WI.useRef)(WW);
                            if ((0, WI.useEffect)((() => {
                                if (!II) return;
                                if (QI(XW()), "playing" !== II.status) return;
                                let RI = 0;
                                const sI = () => {
                                  QI(XW()), RI = requestAnimationFrame(sI)
                                };
                                return RI = requestAnimationFrame(sI), () => {
                                  cancelAnimationFrame(RI)
                                }
                              }), [II]), !II) return null;
                            const gI = "paused" !== II.status,
                              MI = Math.min(sI, II.duration);
                            return (0, JI.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, JI.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, JI.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": gI ? `Pause ${II.name}` : `Play ${II.name}`,
                                  onClick: qW,
                                  children: (0, JI.jsx)(XI, {
                                    name: gI ? "pause" : "play"
                                  })
                                }), (0, JI.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, JI.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, JI.jsx)("code", {
                                      children: II.name
                                    }), (0, JI.jsx)("span", {
                                      children: II.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, JI.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, JI.jsx)("span", {
                                      children: fT(MI, II.duration)
                                    }), (0, JI.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: II.duration || 1,
                                      step: .01,
                                      value: MI,
                                      disabled: 0 === II.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${fT(MI,II.duration)} of ${fT(II.duration,II.duration)}`,
                                      onChange: II => {
                                        const RI = Number(II.target.value);
                                        ! function(II) {
                                          var RI;
                                          MW = II, null === (RI = eW) || void 0 === RI || RI.seek(II)
                                        }(RI), QI(RI)
                                      }
                                    }), (0, JI.jsx)("span", {
                                      children: II.duration > 0 ? fT(II.duration, II.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, JI.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, JI.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === RI ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === RI ? wW(eI.current) : (eI.current = RI, wW(0))
                                    },
                                    children: (0, JI.jsx)(XI, {
                                      name: "volume",
                                      className: TI()({
                                        Muted: 0 === RI
                                      })
                                    })
                                  }), (0, JI.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: RI,
                                    "aria-label": "Volume",
                                    onChange: II => {
                                      wW(Number(II.target.value))
                                    }
                                  })]
                                }), (0, JI.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var RI;
                                    null === (RI = document.querySelector(`[data-docs-track="${CSS.escape(QW(II.name,II.isSong))}"]`)) || void 0 === RI || RI.focus(), EW()
                                  },
                                  children: (0, JI.jsx)(XI, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var UT = sI(43);
                          const GT = "docsTheme",
                            uT = window.matchMedia("(prefers-color-scheme: light)");

                          function NT(II) {
                            let {
                              theme: RI,
                              onChange: sI
                            } = II;
                            const WI = "dark" === RI ? "light" : "dark";
                            return (0, JI.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${WI} theme`,
                              title: `Switch to ${WI} theme`,
                              onClick: () => {
                                sI(WI)
                              },
                              children: (0, JI.jsx)(XI, {
                                name: "dark" === RI ? "moon" : "sun"
                              })
                            })
                          }
                          const aT = "https://github.com/Bloxdy/code-api",
                            oT = "https://discord.gg/playbloxd",
                            PT = 180,
                            yT = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function hT(II) {
                            let {
                              basePath: RI,
                              activePageId: sI,
                              onNavigate: WI
                            } = II;
                            return (0, JI.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: mI.map((II => (0, JI.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, JI.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: II.title
                                }), II.pageIds.map((II => {
                                  var QI;
                                  const gI = VI(II);
                                  return (0, JI.jsxs)(eI.e, {
                                    to: UI(RI, gI),
                                    className: TI()("DocsNavLink", {
                                      Active: gI.id === sI
                                    }),
                                    "aria-current": gI.id === sI ? "page" : void 0,
                                    onClick: WI,
                                    children: [(0, JI.jsx)(XI, {
                                      name: gI.icon
                                    }), (0, JI.jsx)("span", {
                                      children: null !== (QI = gI.navTitle) && void 0 !== QI ? QI : gI.title
                                    })]
                                  }, gI.id)
                                }))]
                              }, II.title)))
                            })
                          }

                          function Ie(II) {
                            let {
                              basePath: RI,
                              pageId: sI
                            } = II;
                            const WI = mI.flatMap((II => II.pageIds)),
                              QI = WI.indexOf(sI),
                              TI = QI > 0 ? VI(WI[QI - 1]) : null,
                              gI = QI < WI.length - 1 ? VI(WI[QI + 1]) : null;
                            return (0, JI.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [TI ? (0, JI.jsxs)(eI.e, {
                                className: "DocsPagerLink Previous",
                                to: UI(RI, TI),
                                children: [(0, JI.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, JI.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: TI.title
                                })]
                              }) : (0, JI.jsx)("span", {}), gI && (0, JI.jsxs)(eI.e, {
                                className: "DocsPagerLink Next",
                                to: UI(RI, gI),
                                children: [(0, JI.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, JI.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: gI.title
                                })]
                              })]
                            })
                          }

                          function Re(II) {
                            let {
                              basePath: RI,
                              embedded: sI = !1
                            } = II;
                            const {
                              pageSlug: QI = ""
                            } = (0, gI.E)(), OI = (0, gI.w)(), lI = (0, gI.y)(), AI = (cI = QI, iI.find((II => II.slug === cI)));
                            var cI;
                            const [zI, qI] = function() {
                              const [II, RI] = (0, WI.useState)((() => {
                                const II = UT.j.getItem(GT);
                                return "dark" === II || "light" === II ? II : null
                              })), [sI, QI] = (0, WI.useState)(uT.matches ? "light" : "dark");
                              return (0, WI.useEffect)((() => {
                                const II = () => {
                                  QI(uT.matches ? "light" : "dark")
                                };
                                return uT.addEventListener("change", II), () => {
                                  uT.removeEventListener("change", II)
                                }
                              }), []), [null !== II && void 0 !== II ? II : sI, II => {
                                UT.j.setItem(GT, II), RI(II)
                              }]
                            }(), [wI, EI] = (0, WI.useState)(null), [kI, bI] = (0, WI.useState)(!1), [xI, SI] = (0, WI.useState)(!1), [HI, vI] = (0, WI.useState)([]), KI = function(II, RI) {
                              const [sI, QI] = (0, WI.useState)("");
                              return (0, WI.useEffect)((() => {
                                if (!RI) return;
                                let sI = 0;
                                const WI = () => {
                                    var WI, TI;
                                    sI = 0;
                                    const eI = RI.getBoundingClientRect().top + PT;
                                    let gI = null !== (WI = null === (TI = II[0]) || void 0 === TI ? void 0 : TI.anchor) && void 0 !== WI ? WI : "";
                                    for (const RI of II) {
                                      const II = document.getElementById(RI.anchor);
                                      II && II.getBoundingClientRect().top <= eI && (gI = RI.anchor)
                                    }
                                    RI.scrollTop + RI.clientHeight >= RI.scrollHeight - 2 && RI.scrollTop > 0 && II.length > 0 && (gI = II[II.length - 1].anchor), QI(gI)
                                  },
                                  TI = () => {
                                    sI || (sI = requestAnimationFrame(WI))
                                  };
                                return WI(), RI.addEventListener("scroll", TI, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(sI), RI.removeEventListener("scroll", TI)
                                }
                              }), [II, RI]), sI
                            }(HI, wI), rI = "" === QI && OI.hash ? function(II) {
                              const RI = (0, pI.q)(II);
                              if (tI(VI("welcome"), RI)) return null;
                              const sI = Object.hasOwn(YI, RI) ? YI[RI] : null;
                              if (sI) return {
                                page: VI(sI.pageId),
                                anchor: sI.anchor
                              };
                              const WI = VI("readme");
                              return tI(WI, RI) ? {
                                page: WI,
                                anchor: RI
                              } : fI(`#${RI}`)
                            }(OI.hash) : null;
                            (0, WI.useEffect)((() => (MI.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              MI.b.set({
                                musicOnFromPage: !0
                              }), EW()
                            })), []), (0, WI.useEffect)((() => {
                              const II = II => {
                                const RI = II.target;
                                if (RI.closest(".DocsTextDialog")) return;
                                const sI = RI.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(RI.tagName);
                                "k" === II.key && (II.metaKey || II.ctrlKey) || "/" === II.key && !sI ? (II.preventDefault(), SI(!0)) : "Escape" === II.key && bI(!1)
                              };
                              return window.addEventListener("keydown", II), () => {
                                window.removeEventListener("keydown", II)
                              }
                            }), []);
                            const dI = (0, WI.useRef)(null);
                            (0, WI.useLayoutEffect)((() => {
                              var II, RI;
                              if (!wI) return;
                              const sI = dI.current === OI.pathname;
                              dI.current = OI.pathname;
                              const WI = (0, pI.q)(OI.hash),
                                QI = WI ? document.getElementById(WI) : null;
                              if (null === (II = wI.querySelector(".DocsTargeted")) || void 0 === II || II.classList.remove("DocsTargeted"), null === QI || void 0 === QI || null === (RI = QI.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === RI || RI.classList.add("DocsTargeted"), QI) {
                                var TI;
                                const II = QI.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (TI = QI.closest(".DocsChangelogEntry")) && void 0 !== TI ? TI : QI).scrollIntoView({
                                  block: II ? "center" : "start",
                                  behavior: sI ? "smooth" : "auto"
                                })
                              } else sI || wI.scrollTo({
                                top: 0
                              })
                            }), [wI, OI.pathname, OI.hash, OI.key]);
                            const jI = (0, WI.useCallback)((() => {
                                bI(!1)
                              }), []),
                              nI = (0, WI.useCallback)((II => {
                                lI({
                                  hash: II
                                })
                              }), [lI]);
                            if (rI) return (0, JI.jsx)(gI.e, {
                              replace: !0,
                              to: UI(RI, rI.page, rI.anchor)
                            });
                            if (!AI) return (0, JI.jsx)(gI.e, {
                              replace: !0,
                              to: RI
                            });
                            const ZI = sI ? "div" : "main";
                            return (0, JI.jsx)(JR.Provider, {
                              value: RI,
                              children: (0, JI.jsx)(qR.Provider, {
                                value: wI,
                                children: (0, JI.jsxs)("div", {
                                  ref: EI,
                                  className: TI()("DocsSite", {
                                    Embedded: sI,
                                    NavOpen: kI
                                  }),
                                  "data-theme": zI,
                                  children: [(0, JI.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, JI.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": kI ? "Close menu" : "Open menu",
                                      "aria-expanded": kI,
                                      onClick: () => {
                                        bI(!kI)
                                      },
                                      children: (0, JI.jsx)(XI, {
                                        name: kI ? "cross" : "menu"
                                      })
                                    }), (0, JI.jsxs)(eI.e, {
                                      to: RI,
                                      className: "DocsBrand",
                                      children: [(0, JI.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, JI.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, JI.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, JI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        SI(!0)
                                      },
                                      children: [(0, JI.jsx)(XI, {
                                        name: "magnifying-glass"
                                      }), (0, JI.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, JI.jsxs)("kbd", {
                                        children: [yT ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, JI.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, JI.jsxs)("a", {
                                        href: oT,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, JI.jsx)(XI, {
                                          name: "discord"
                                        }), (0, JI.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, JI.jsxs)("a", {
                                        href: aT,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, JI.jsx)(XI, {
                                          name: "external-link"
                                        }), (0, JI.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !sI && (0, JI.jsxs)(eI.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, JI.jsx)(XI, {
                                          name: "play"
                                        }), (0, JI.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, JI.jsx)(NT, {
                                        theme: zI,
                                        onChange: qI
                                      })]
                                    })]
                                  }), (0, JI.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, JI.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, JI.jsx)(hT, {
                                        basePath: RI,
                                        activePageId: AI.id,
                                        onNavigate: jI
                                      })
                                    }), (0, JI.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: jI
                                    }), (0, JI.jsxs)(ZI, {
                                      className: "DocsMain",
                                      children: [(0, JI.jsx)(pT, {
                                        page: AI,
                                        onTocChange: vI
                                      }, AI.id), (0, JI.jsx)(Ie, {
                                        basePath: RI,
                                        pageId: AI.id
                                      })]
                                    }), (0, JI.jsx)("aside", {
                                      className: TI()("DocsToc", {
                                        Timeline: "changelog" === AI.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, JI.jsx)(dT, {
                                        isChangelog: "changelog" === AI.layout,
                                        toc: HI,
                                        activeAnchor: KI,
                                        onNavigate: nI
                                      })
                                    })]
                                  }), (0, JI.jsx)(YT, {}), xI && (0, JI.jsx)(tT, {
                                    basePath: RI,
                                    onClose: () => {
                                      SI(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6491: (II, RI, sI) => {
                          sI.d(RI, {
                            e: () => gI
                          });
                          var WI = sI(73),
                            QI = sI(406),
                            TI = sI(2579),
                            eI = sI(1575);

                          function gI(II) {
                            let {
                              text: RI
                            } = II;
                            const sI = [];
                            let gI = "";
                            return (0, QI.yc)(RI).forEach(((II, RI) => {
                              if ("string" === typeof II || !(0, TI.h)(II.icon)) return void(gI += "string" === typeof II ? II : II.icon);
                              const QI = Math.max(0, gI.trimEnd().search(/\S{1,12}$/));
                              sI.push((0, eI.jsxs)(WI.Fragment, {
                                children: [gI.slice(0, QI), (0, eI.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [gI.slice(QI), (0, eI.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": II.icon,
                                    children: (0, eI.jsx)(TI.d, {
                                      itemName: II.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, RI)), gI = ""
                            })), sI.push(gI), (0, eI.jsx)(eI.Fragment, {
                              children: sI
                            })
                          }
                        }, 6410: (II, RI, sI) => {
                          sI.d(RI, {
                            i: () => EI,
                            e: () => wI
                          });
                          var WI = sI(73),
                            QI = sI(1825),
                            TI = sI(2405),
                            eI = sI(6414),
                            gI = sI(1575);
                          const MI = (0, WI.memo)((function(II) {
                            let {
                              initialParameters: RI
                            } = II;
                            const sI = (0, WI.useRef)(null),
                              QI = (0, WI.useRef)(null),
                              MI = (0, WI.useRef)(0),
                              OI = (0, WI.useRef)(null),
                              lI = RI.description,
                              AI = RI.OQ,
                              {
                                scale: cI,
                                rotation: zI
                              } = null !== RI && void 0 !== RI ? RI : {},
                              JI = (0, eI.g)();
                            return (0, WI.useEffect)((() => {
                              const II = JI.onFrame((() => {
                                const II = JI.getState();
                                if (!II.isActive || !sI.current || !QI.current) return;
                                const RI = II.state;
                                if (sI.current.value = RI.progress, RI.clickCount > MI.current) {
                                  MI.current = RI.clickCount;
                                  const II = QI.current;
                                  II.classList.add("pulse"), OI.current = setTimeout((() => {
                                    II.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(OI.current), II()
                              }
                            }), [JI]), (0, gI.jsx)(gI.Fragment, {
                              children: (0, gI.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== cI && {
                                    "--scale": cI
                                  },
                                  ...null !== zI && {
                                    "--rotation": `${zI}deg`
                                  }
                                },
                                children: [(0, gI.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: sI
                                }), (0, gI.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: QI,
                                  children: (0, gI.jsx)(TI.c, {
                                    text: [{
                                      icon: AI
                                    }]
                                  })
                                }), (0, gI.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, gI.jsx)(TI.c, {
                                    text: lI
                                  })
                                })]
                              })
                            })
                          }));
                          var OI = sI(1368),
                            lI = sI.n(OI);
                          const AI = 2 * Math.PI * 90,
                            cI = (0, WI.memo)((function(II) {
                              let {
                                initialParameters: RI
                              } = II;
                              const sI = (0, WI.useRef)(null),
                                QI = (0, WI.useRef)(null),
                                MI = (0, WI.useRef)(null),
                                OI = RI.label,
                                cI = RI.icon,
                                zI = RI.cQ,
                                {
                                  scale: JI,
                                  rotation: qI,
                                  zQ: XI
                                } = null !== RI && void 0 !== RI ? RI : {},
                                wI = (0, eI.g)();
                              return (0, WI.useEffect)((() => {
                                const II = wI.onFrame((() => {
                                  var II, RI;
                                  const WI = wI.getState();
                                  if (!WI.isActive || !QI.current) return;
                                  const TI = WI.state,
                                    eI = null !== (II = TI.timeRemaining) && void 0 !== II ? II : 0,
                                    gI = null !== (RI = TI.AQ) && void 0 !== RI ? RI : 1,
                                    OI = AI * (1 - eI / gI);
                                  QI.current.style.strokeDashoffset = `${OI}`, sI.current && (sI.current.style.opacity = eI > 0 ? "1" : "0"), MI.current && zI && (MI.current.textContent = `${(eI/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  II()
                                }
                              }), [wI, zI]), (0, gI.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: sI,
                                style: {
                                  ...null !== JI && {
                                    "--scale": JI
                                  },
                                  ...null !== qI && {
                                    "--rotation": `${qI}deg`
                                  }
                                },
                                children: [(0, gI.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, gI.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, gI.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, gI.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: AI,
                                      ref: QI
                                    })]
                                  }), (0, gI.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, gI.jsx)(TI.c, {
                                      text: [{
                                        icon: cI
                                      }],
                                      className: lI()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: XI
                                      })
                                    })
                                  })]
                                }), (0, gI.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, gI.jsx)(TI.c, {
                                    text: OI,
                                    className: "QTETimedClickLabelText"
                                  }), zI && (0, gI.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: MI
                                  })]
                                })]
                              })
                            })),
                            zI = (0, WI.memo)((function(II) {
                              let {
                                initialParameters: RI
                              } = II;
                              const sI = (0, WI.useRef)(null),
                                QI = (0, WI.useRef)(null),
                                MI = (0, WI.useRef)(null),
                                OI = (0, WI.useRef)(!1),
                                lI = RI.description,
                                AI = null === RI || void 0 === RI ? void 0 : RI.icon,
                                cI = (0, eI.g)();
                              return (0, WI.useEffect)((() => {
                                const II = cI.onFrame((() => {
                                  const II = cI.getState();
                                  if (!II.isActive) return;
                                  const RI = II.state;
                                  if (sI.current) {
                                    const II = 100 * (RI.catchZonePosition - RI.qQ / 2);
                                    sI.current.style.left = `${II}%`, sI.current.style.width = 100 * RI.qQ + "%", RI.isCatching !== OI.current && (OI.current = RI.isCatching, RI.isCatching ? sI.current.classList.add("catching") : sI.current.classList.remove("catching"))
                                  }
                                  QI.current && (QI.current.style.left = 100 * RI.moverPosition + "%"), MI.current && (MI.current.value = RI.progress)
                                }));
                                return () => {
                                  II()
                                }
                              }), [cI]), (0, gI.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, gI.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, gI.jsx)(TI.c, {
                                    text: lI
                                  })
                                }), (0, gI.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: MI
                                }), (0, gI.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, gI.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: sI
                                  }), (0, gI.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: QI,
                                    children: (0, gI.jsx)("span", {
                                      children: AI && (0, gI.jsx)(TI.c, {
                                        text: [{
                                          icon: AI,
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
                          var JI = sI(744);
                          const qI = (0, WI.memo)((function(II) {
                              let {
                                initialParameters: RI
                              } = II;
                              const sI = (0, WI.useRef)(null),
                                QI = RI.label,
                                MI = RI.pQ,
                                {
                                  icon: OI,
                                  scale: lI,
                                  rotation: AI
                                } = null !== RI && void 0 !== RI ? RI : {},
                                cI = 100 * (.5 - MI / 2),
                                zI = 100 * MI,
                                qI = (0, eI.g)();
                              return (0, WI.useEffect)((() => {
                                const II = qI.onFrame((() => {
                                  const II = qI.getState();
                                  if (!II.isActive || !sI.current) return;
                                  const RI = II.state;
                                  sI.current.style.left = 100 * RI.markerPosition + "%"
                                }));
                                return () => {
                                  II()
                                }
                              }), [qI]), (0, gI.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, JI.L)(lI) && {
                                    "--scale": lI
                                  },
                                  ...!(0, JI.L)(AI) && {
                                    "--rotation": `${AI}deg`
                                  }
                                },
                                children: [OI && (0, gI.jsx)(TI.c, {
                                  text: [{
                                    icon: OI
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, gI.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, gI.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${cI}%`,
                                      width: `${zI}%`
                                    }
                                  }), (0, gI.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: sI
                                  })]
                                }), (0, gI.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, gI.jsx)(TI.c, {
                                    text: QI
                                  })
                                })]
                              })
                            })),
                            XI = (0, WI.memo)((function(II) {
                              let {
                                initialParameters: RI
                              } = II;
                              const sI = (0, WI.useRef)(null),
                                [QI, MI] = (0, WI.useState)((() => new Array(RI.KQ).fill("pending"))),
                                [OI, lI] = (0, WI.useState)((() => {
                                  const II = RI.jQ;
                                  return (0, JI.L)(II) || II <= 0 ? [] : new Array(II).fill("pending")
                                })),
                                AI = RI.label,
                                {
                                  icon: cI
                                } = RI,
                                zI = (0, WI.useRef)(0),
                                qI = (0, WI.useRef)(0),
                                XI = (0, WI.useRef)([]),
                                wI = (0, eI.g)();
                              return (0, WI.useEffect)((() => {
                                const II = wI.onFrame((() => {
                                  const II = wI.getState();
                                  if (!II.isActive || !sI.current) return;
                                  const RI = II.state,
                                    WI = 30 + 60 * RI.outerCircleProgress;
                                  if (sI.current.setAttribute("r", String(WI)), !0 === RI.lastClickResult && RI.successes > zI.current) {
                                    sI.current.classList.remove("QTERhythmClickOuterCircle--miss"), sI.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const II = setTimeout((() => {
                                      var II;
                                      null === (II = sI.current) || void 0 === II || II.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    XI.current.push(II)
                                  } else if (!1 === RI.lastClickResult && RI.misses > qI.current) {
                                    sI.current.classList.remove("QTERhythmClickOuterCircle--hit"), sI.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const II = setTimeout((() => {
                                      var II;
                                      null === (II = sI.current) || void 0 === II || II.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    XI.current.push(II)
                                  }
                                  RI.successes === zI.current && RI.misses === qI.current || (zI.current = RI.successes, qI.current = RI.misses, MI((II => {
                                    const sI = [...II];
                                    for (let WI = 0; WI < RI.KQ; WI++) sI[WI] = WI < RI.successes ? "success" : "pending";
                                    return sI
                                  })), lI((II => {
                                    if (0 === II.length) return II;
                                    const sI = [...II];
                                    for (let WI = 0; WI < sI.length; WI++) sI[WI] = WI < RI.misses ? "miss" : "pending";
                                    return sI
                                  })))
                                }));
                                return () => {
                                  II();
                                  for (const II of XI.current) clearTimeout(II);
                                  XI.current = []
                                }
                              }), [wI]), (0, gI.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, gI.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: QI.map(((II, RI) => (0, gI.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === II ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, RI)))
                                }), (0, gI.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, gI.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, gI.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, gI.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: sI
                                    })]
                                  }), cI && (0, gI.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, gI.jsx)(TI.c, {
                                      text: [{
                                        icon: cI
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), OI.length > 0 && (0, gI.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: OI.map(((II, RI) => (0, gI.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === II ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, RI)))
                                }), (0, gI.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, gI.jsx)(TI.c, {
                                    text: AI
                                  })
                                })]
                              })
                            }));

                          function wI(II) {
                            let {
                              qte: RI
                            } = II;
                            switch (RI.type) {
                              case "progressBar":
                                return (0, gI.jsx)(MI, {
                                  initialParameters: RI.parameters
                                });
                              case "timedClick":
                                return (0, gI.jsx)(cI, {
                                  initialParameters: RI.parameters
                                });
                              case "gravityBar":
                                return (0, gI.jsx)(zI, {
                                  initialParameters: RI.parameters
                                });
                              case "precisionBar":
                                return (0, gI.jsx)(qI, {
                                  initialParameters: RI.parameters
                                });
                              case "rhythmClick":
                                return (0, gI.jsx)(XI, {
                                  initialParameters: RI.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const EI = (0, WI.memo)((function() {
                            const [II, RI] = (0, WI.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, QI.g)("qteStateUpdated", (II => {
                              RI(II)
                            })), II.isActive && II.type ? (0, gI.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, gI.jsx)(wI, {
                                qte: II
                              })
                            }) : null
                          }))
                        }, 6414: (II, RI, sI) => {
                          sI.d(RI, {
                            e: () => gI,
                            g: () => MI
                          });
                          var WI = sI(73),
                            QI = sI(1605),
                            TI = sI(6423);
                          const eI = {
                              getState: () => TI.d.getCurrentState(),
                              onFrame: QI.O
                            },
                            gI = (0, WI.createContext)(eI);

                          function MI() {
                            return (0, WI.useContext)(gI)
                          }
                        }, 6493: (II, RI, sI) => {
                          sI.d(RI, {
                            b: () => CI,
                            f: () => LI
                          });
                          var WI = sI(6500),
                            QI = sI(406);
                          const TI = 120,
                            eI = 260,
                            gI = 1.15,
                            MI = 1.2,
                            OI = 2,
                            lI = 1.08,
                            AI = .8,
                            cI = .95,
                            zI = 8,
                            JI = "[\"')\\]\u300d\u300f\uff09]*",
                            qI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JI}$`),
                            XI = new RegExp(`[?\uff1f]${JI}$`),
                            wI = new RegExp(`[!\uff01]${JI}$`),
                            EI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            kI = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            bI = new RegExp(`[${kI}]`),
                            xI = new RegExp(`[${kI}]|[^${kI}]+`, "g"),
                            SI = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function HI(II) {
                            let RI = 2166136261;
                            for (let sI = 0; sI < II.length; sI++) RI ^= II.charCodeAt(sI), RI = Math.imul(RI, 16777619);
                            return (RI >>> 0) / 4294967295 * 2 - 1
                          }

                          function pI(II) {
                            var RI;
                            if (bI.test(II)) return 1;
                            const sI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              WI = sI.replace(/[^0-9]/g, "");
                            if (WI.length > 0 && !/\p{L}/u.test(sI)) return Math.min(WI.length, 4);
                            const QI = null !== (RI = sI.match(SI)) && void 0 !== RI ? RI : [];
                            if (0 === QI.length) {
                              var TI, eI;
                              const II = null !== (TI = null === (eI = sI.match(/\p{L}/gu)) || void 0 === eI ? void 0 : eI.length) && void 0 !== TI ? TI : 0;
                              return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), zI)
                            }
                            const gI = sI.replace(/[^\p{L}]/gu, ""),
                              MI = QI.length > 1 && "e" === QI.at(-1) && gI.endsWith("e") && !gI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
                            return Math.min(QI.length - (MI ? 1 : 0), zI)
                          }

                          function vI(II) {
                            return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function KI(II) {
                            const RI = II.replace(/[^\p{L}]/gu, "");
                            return RI.length >= 2 && RI === RI.toUpperCase() && RI !== RI.toLowerCase()
                          }

                          function rI(II, RI) {
                            var sI;
                            const zI = RI && (0, WI.o)(RI),
                              JI = null !== (sI = null === zI || void 0 === zI ? void 0 : zI.syllableMs) && void 0 !== sI ? sI : WI.e,
                              kI = function(II) {
                                const RI = [];
                                for (const WI of (0, QI.yc)(II))
                                  if ("string" === typeof WI)
                                    for (const II of WI.split(/(\s+)/)) {
                                      if ("" === II) continue;
                                      if (/^\s+$/.test(II)) {
                                        RI.push({
                                          kind: "space",
                                          text: II
                                        });
                                        continue
                                      }
                                      if (!bI.test(II)) {
                                        RI.push({
                                          kind: "word",
                                          text: II,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let WI = !0;
                                      for (const QI of null !== (sI = II.match(xI)) && void 0 !== sI ? sI : []) {
                                        var sI;
                                        const II = RI.at(-1);
                                        WI || "word" !== (null === II || void 0 === II ? void 0 : II.kind) || bI.test(QI) || /[\p{L}\p{N}]/u.test(QI) ? (WI || RI.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), RI.push({
                                          kind: "word",
                                          text: QI,
                                          delayMs: 0
                                        }), WI = !1) : II.text += QI
                                      }
                                    } else RI.push({
                                      kind: "icon",
                                      text: WI.icon,
                                      delayMs: 0
                                    });
                                return RI
                              }(II),
                              SI = [];
                            let rI = [];
                            for (const WI of kI) "space" !== WI.kind && (rI.push(WI), qI.test(WI.text) && (SI.push(rI), rI = []));
                            SI.push(rI);
                            const dI = [];
                            let jI = 0;
                            for (const WI of SI) {
                              var nI, ZI;
                              const II = null !== (nI = null === (ZI = WI.at(-1)) || void 0 === ZI ? void 0 : ZI.text) && void 0 !== nI ? nI : "",
                                RI = XI.test(II),
                                sI = wI.test(II),
                                QI = WI.map((II => "word" === II.kind ? pI(II.text) : 1)),
                                kI = QI.findLastIndex((II => II > 0));
                              for (const [XI, wI] of WI.entries()) {
                                const II = "word" === wI.kind,
                                  WI = QI[XI];
                                wI.delayMs = jI;
                                for (let QI = 0; zI && QI < WI; QI++) {
                                  const {
                                    intonation: TI
                                  } = zI;
                                  let eI = kI > 0 ? -TI.declineSemitones * (XI / kI) : 0;
                                  eI += HI(`${vI(wI.text)}|${QI}`) * TI.variationSemitones;
                                  const qI = Math.min(1, TI.variationSemitones);
                                  let EI = zI.glideSemitones,
                                    bI = 1;
                                  sI && (eI += TI.exclaimLiftSemitones, bI *= gI), RI && XI === kI && (eI += TI.questionRiseSemitones * (WI > 1 ? .5 + .5 * QI / (WI - 1) : 1), QI === WI - 1 && (EI = Math.abs(EI) + TI.questionRiseSemitones / 2)), II && KI(wI.text) && (eI += OI * qI, bI *= MI), WI > 1 && 0 === QI && (eI += AI * qI, bI *= lI), dI.push({
                                    atMs: jI + QI * JI,
                                    semitones: eI,
                                    glideSemitones: EI,
                                    durationMs: QI < WI - 1 ? Math.min(zI.durationMs, JI * cI) : zI.durationMs,
                                    level: bI
                                  })
                                }
                                jI += WI * JI + (qI.test(wI.text) ? eI : EI.test(wI.text) ? TI : 0)
                              }
                            }
                            return {
                              pieces: kI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
                                kind: "icon",
                                icon: II.text,
                                delayMs: II.delayMs
                              } : {
                                kind: "word",
                                text: II.text,
                                delayMs: II.delayMs
                              })),
                              blips: dI
                            }
                          }
                          var dI = sI(1468),
                            jI = sI(1525),
                            nI = sI(2456);

                          function ZI(II) {
                            if ("string" === typeof II) return II;
                            const RI = jI.e.get().getCurrentLanguageCode();
                            return (0, dI.v)(RI, II.translationKey, (0, dI.t)(II.params, nI.e.shown))
                          }

                          function LI(II) {
                            const RI = void 0 === II.voice ? null : (0, WI.q)(II.voice),
                              sI = RI && (0, WI.o)(RI);
                            return {
                              plan: rI(ZI(II.line), sI),
                              synth: sI
                            }
                          }

                          function CI(II) {
                            const RI = [];
                            let sI = [];
                            for (const [QI, TI] of II.entries()) {
                              var WI;
                              "space" === TI.kind && (" " !== TI.text || "icon" !== (null === (WI = II[QI + 1]) || void 0 === WI ? void 0 : WI.kind)) ? (sI.length > 0 && RI.push(sI), RI.push([TI]), sI = []) : sI.push(TI)
                            }
                            return sI.length > 0 && RI.push(sI), RI
                          }
                        }, 6506: (II, RI, sI) => {
                          sI.d(RI, {
                            d: () => lI,
                            h: () => AI
                          });
                          var WI = sI(6515),
                            QI = sI(30);
                          const TI = .25,
                            eI = .85,
                            gI = .02,
                            MI = .01;

                          function OI(II, RI, sI, WI, QI, TI, gI) {
                            const {
                              waveform: MI,
                              pitchHz: OI,
                              attackMs: lI,
                              releaseMs: AI,
                              lowpassHz: cI
                            } = sI, zI = QI + WI.durationMs / 1e3, JI = OI * 2 ** (WI.semitones / 12), qI = II.createOscillator();
                            qI.type = MI, qI.frequency.setValueAtTime(JI, QI), qI.frequency.exponentialRampToValueAtTime(JI * 2 ** (WI.glideSemitones / 12), zI);
                            const XI = QI + Math.min(lI, WI.durationMs) / 1e3,
                              wI = II.createGain();
                            wI.gain.setValueAtTime(0, QI), wI.gain.linearRampToValueAtTime(TI, XI), wI.gain.linearRampToValueAtTime(TI * eI, Math.max(XI, zI - AI / 1e3)), wI.gain.linearRampToValueAtTime(0, zI);
                            const EI = [qI];
                            if (null !== cI) {
                              const RI = II.createBiquadFilter();
                              RI.type = "lowpass", RI.frequency.value = cI, EI.push(RI)
                            }
                            EI.push(wI, RI);
                            for (let eI = 1; eI < EI.length; eI++) EI[eI - 1].connect(EI[eI]);
                            return qI.onended = () => {
                              for (const II of EI.slice(0, -1)) II.disconnect();
                              gI()
                            }, qI.start(QI), qI.stop(zI), qI
                          }

                          function lI(II, RI, sI, WI, QI, eI) {
                            if (0 === WI.length) return eI(), () => {};
                            const lI = TI * sI.volume * QI,
                              AI = II.createGain();
                            AI.connect(RI);
                            const cI = II.currentTime + gI,
                              zI = new Set;
                            for (const TI of WI) {
                              const RI = OI(II, AI, sI, TI, cI + TI.atMs / 1e3, lI * TI.level, (() => {
                                zI.delete(RI), 0 === zI.size && (AI.disconnect(), eI())
                              }));
                              zI.add(RI)
                            }
                            return () => {
                              const RI = II.currentTime;
                              AI.gain.setTargetAtTime(0, RI, MI);
                              for (const II of zI) try {
                                II.stop(RI + 5 * MI)
                              } catch {}
                            }
                          }

                          function AI(II, RI) {
                            var sI;
                            const TI = WI.Howler.ctx,
                              eI = WI.Howler.masterGain;
                            if (!TI || !eI || !QI.b.get("soundOnFromAd")) return () => {};
                            const gI = WI.Howler;
                            return null === (sI = gI._autoResume) || void 0 === sI || sI.call(gI), lI(TI, eI, II, RI, QI.b.get("soundVolume"), (() => {
                              var II;
                              null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
                            }))
                          }
                        }, 6475: (II, RI, sI) => {
                          sI.d(RI, {
                            c: () => gI,
                            d: () => QI,
                            f: () => MI,
                            h: () => eI,
                            i: () => TI
                          });
                          var WI = sI(6468);
                          const QI = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            TI = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            eI = `${WI.g} lists every page of the Bloxd Code API docs.`;

                          function gI(II, RI) {
                            return `${II.url}${encodeURIComponent(RI.toWellFormed())}`
                          }

                          function MI(II) {
                            const RI = gI(QI, II);
                            return RI.length <= 3e4 ? {
                              url: RI,
                              sendsPrompt: !0
                            } : {
                              url: new URL(QI.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6515: (II, RI, sI) => {
                          sI.r(RI), sI.d(RI, {
                            Howl: () => QI.Howl,
                            Howler: () => QI.Howler,
                            musicOutput: () => kI,
                            readyAudioContext: () => bI,
                            whenAudioOutput: () => qI
                          });
                          var WI, QI = sI(6517),
                            TI = sI(5379),
                            eI = sI(6167);
                          const gI = QI.Howler;

                          function MI() {
                            var II, RI;
                            if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, eI.g)()) return;
                            const sI = navigator.audioSession;
                            let WI;
                            "auto" === (null === sI || void 0 === sI ? void 0 : sI.type) && (sI.type = "ambient");
                            try {
                              WI = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const QI = WI.createGain();
                            QI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, WI.currentTime), QI.connect(WI.destination), gI.ctx = WI, gI.masterGain = QI, null === (RI = gI._setup) || void 0 === RI || RI.call(gI)
                          }
                          gI._mobileUnloaded = !0;
                          const OI = gI.volume.bind(QI.Howler);
                          gI.volume = function() {
                            return MI(), OI(...arguments)
                          };
                          const lI = gI.mute.bind(QI.Howler);
                          gI.mute = II => (MI(), lI(II));
                          const AI = QI.Howl.prototype,
                            cI = AI.init;
                          AI.init = function(II) {
                            return MI(), cI.call(this, II)
                          };
                          let zI = [];
                          const JI = gI._setup;

                          function qI(II) {
                            gI.ctx && gI.masterGain ? II() : zI.push(II)
                          }

                          function XI() {
                            for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
                              const II = new Audio;
                              II._unlocked = !0, gI._releaseHtml5Audio(II)
                            }
                            for (const RI of gI._howls)
                              if (!RI._webAudio)
                                for (const sI of RI._getSoundIds()) {
                                  var II;
                                  const WI = null === (II = RI._soundById(sI)) || void 0 === II ? void 0 : II._node;
                                  WI && !WI._unlocked && (WI._unlocked = !0, WI.load())
                                }
                          }
                          gI._setup = function() {
                            if (null === JI || void 0 === JI || JI.call(this), gI.ctx && gI.masterGain && zI.length > 0) {
                              const RI = zI;
                              zI = [];
                              for (const sI of RI) try {
                                sI()
                              } catch (II) {
                                console.error("Audio output waiter failed", II)
                              }
                            }
                          }, (0, eI.g)() && (gI._unlockAudio = () => {
                            const II = gI.ctx;
                            if (gI._audioUnlocked || !II) return;
                            gI.autoUnlock = !1;
                            const RI = II.createBuffer(1, 1, 22050);
                            gI._scratchBuffer = RI;
                            const sI = new AbortController;
                            let WI = "afterPaint";
                            const QI = () => {
                                var WI;
                                if (gI._audioUnlocked) return;
                                null === (WI = gI._autoResume) || void 0 === WI || WI.call(gI);
                                const QI = II.createBufferSource();
                                QI.buffer = RI, QI.connect(II.destination), QI.start(0), II.resume().catch((() => {})), QI.onended = () => {
                                  QI.disconnect(0), gI._audioUnlocked = !0, sI.abort();
                                  for (const II of gI._howls) II._emit("unlock")
                                }
                              },
                              MI = () => {
                                XI(), QI()
                              },
                              OI = RI => {
                                if (XI(), "inTap" === WI) {
                                  if ("running" === II.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), QI()
                                } else "afterPaint" === WI && (WI = "queued", (0, TI.c)(RI.timeStamp, (() => {
                                  WI = "inTap", QI()
                                })))
                              };
                            for (const TI of ["touchstart", "touchend"]) document.addEventListener(TI, MI, {
                              capture: !0,
                              signal: sI.signal
                            });
                            for (const TI of eI.b) document.addEventListener(TI, OI, {
                              capture: !0,
                              signal: sI.signal
                            })
                          });
                          let wI = 0;
                          const EI = null === (WI = gI._autoSuspend) || void 0 === WI ? void 0 : WI.bind(QI.Howler);

                          function kI() {
                            bI();
                            const {
                              ctx: II,
                              masterGain: RI
                            } = gI;
                            return II && RI ? {
                              ctx: II,
                              destination: RI,
                              holdAwake: II => {
                                var RI, sI;
                                (wI += II ? 1 : -1, II) ? null === (RI = gI._autoResume) || void 0 === RI || RI.call(gI): null === (sI = gI._autoSuspend) || void 0 === sI || sI.call(gI)
                              },
                              wake: () => {
                                var RI;
                                "running" !== II.state && (null === (RI = gI._autoResume) || void 0 === RI || RI.call(gI), II.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function bI() {
                            var II;
                            (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
                          }
                          EI && (gI._autoSuspend = () => wI > 0 ? QI.Howler : EI())
                        }, 6395: (II, RI, sI) => {
                          sI.d(RI, {
                            d: () => WI,
                            f: () => eI,
                            h: () => XI,
                            l: () => qI,
                            p: () => gI,
                            q: () => QI,
                            r: () => TI,
                            u: () => JI,
                            w: () => zI,
                            y: () => cI
                          });
                          const WI = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function QI(II) {
                            try {
                              return decodeURIComponent(II.slice(1))
                            } catch {
                              return II.slice(1)
                            }
                          }

                          function TI(II) {
                            return II.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const eI = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${WI.source}`, "g");

                          function gI(II, RI) {
                            return 2 === II.length ? RI.replace(/^ (.*) $/, "$1") : RI
                          }

                          function MI(II) {
                            return "" === II.trim()
                          }

                          function OI(II) {
                            const RI = [];
                            for (const sI of II.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) RI.length > 0 && RI[RI.length - 1].endsWith("\\") ? RI[RI.length - 1] += `|${sI}` : RI.push(sI);
                            return RI.map((II => II.trim().replaceAll("\\|", "|")))
                          }
                          const lI = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function AI(II) {
                            const RI = [],
                              sI = [{
                                indent: -1,
                                items: RI
                              }];
                            let WI = null;
                            for (const QI of II) {
                              const II = QI.match(lI);
                              if (!II) {
                                WI && (WI.text += ` ${QI.trim()}`);
                                continue
                              }
                              const RI = II[1].replace(/\t/g, "  ").length;
                              for (; RI <= sI[sI.length - 1].indent;) sI.pop();
                              WI = {
                                text: II[3].trim(),
                                children: []
                              }, sI[sI.length - 1].items.push(WI), sI.push({
                                indent: RI,
                                items: WI.children
                              })
                            }
                            return RI
                          }

                          function cI(II) {
                            const RI = II.replace(/\r\n/g, "\n").split("\n"),
                              sI = [];
                            let WI = 0;
                            for (; WI < RI.length;) {
                              const II = RI[WI];
                              if (MI(II)) {
                                WI++;
                                continue
                              }
                              const QI = II.match(/^\s*```\s*(\w*)\s*$/);
                              if (QI) {
                                const II = [];
                                for (WI++; WI < RI.length && !/^\s*```\s*$/.test(RI[WI]);) II.push(RI[WI]), WI++;
                                WI++, sI.push({
                                  kind: "code",
                                  lang: QI[1] || "text",
                                  code: II.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const eI = II.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (eI) {
                                const II = eI[2].trim();
                                sI.push({
                                  kind: "heading",
                                  level: eI[1].length,
                                  text: II,
                                  anchor: TI(II)
                                }), WI++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(II)) {
                                sI.push({
                                  kind: "rule"
                                }), WI++;
                                continue
                              }
                              if (II.trim().startsWith("|") && WI + 1 < RI.length && /^\s*\|[\s:|-]+\|\s*$/.test(RI[WI + 1])) {
                                const QI = OI(II),
                                  TI = [];
                                for (WI += 2; WI < RI.length && RI[WI].trim().startsWith("|");) TI.push(OI(RI[WI])), WI++;
                                sI.push({
                                  kind: "table",
                                  header: QI,
                                  rows: TI
                                });
                                continue
                              }
                              if (II.startsWith(">")) {
                                const II = [];
                                for (; WI < RI.length && RI[WI].startsWith(">");) II.push(RI[WI].replace(/^>\s?/, "")), WI++;
                                sI.push({
                                  kind: "quote",
                                  blocks: cI(II.join("\n"))
                                });
                                continue
                              }
                              if (lI.test(II)) {
                                const QI = [],
                                  TI = /^\s*\d+\./.test(II);
                                for (; WI < RI.length && !MI(RI[WI]) && (lI.test(RI[WI]) || /^\s+\S/.test(RI[WI]));) QI.push(RI[WI]), WI++;
                                sI.push({
                                  kind: "list",
                                  ordered: TI,
                                  items: AI(QI)
                                });
                                continue
                              }
                              const gI = [];
                              for (; WI < RI.length && !MI(RI[WI]) && !/^\s*```/.test(RI[WI]) && !/^#{1,6}\s/.test(RI[WI]) && !RI[WI].startsWith(">") && !lI.test(RI[WI]) && (!RI[WI].trim().startsWith("|") || 0 !== gI.length);) gI.push(RI[WI].trim()), WI++;
                              0 === gI.length && (gI.push(RI[WI].trim()), WI++), sI.push({
                                kind: "paragraph",
                                text: gI.join(" ")
                              })
                            }
                            return sI
                          }

                          function zI(II) {
                            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const sI = cI(II);
                            let WI = "";
                            const QI = [],
                              TI = [],
                              eI = new Map;
                            for (const OI of sI) {
                              if ("heading" === OI.kind) {
                                var gI;
                                const II = (null !== (gI = eI.get(OI.anchor)) && void 0 !== gI ? gI : 0) + 1;
                                eI.set(OI.anchor, II), II > 1 && (OI.anchor = `${OI.anchor}-${II}`)
                              }
                              if ("heading" === OI.kind && 1 === OI.level && !WI) {
                                WI = OI.text;
                                continue
                              }
                              if ("heading" === OI.kind && OI.level <= RI) {
                                TI.push({
                                  heading: OI,
                                  blocks: []
                                });
                                continue
                              }
                              const II = TI.at(-1);
                              II ? II.blocks.push(OI) : QI.push(OI)
                            }
                            const MI = II => {
                              for (;
                                "rule" === (null === (RI = II.at(-1)) || void 0 === RI ? void 0 : RI.kind);) {
                                var RI;
                                II.pop()
                              }
                            };
                            MI(QI);
                            for (const OI of TI) MI(OI.blocks);
                            return {
                              title: WI,
                              intro: QI,
                              sections: TI
                            }
                          }

                          function JI(II) {
                            return [{
                              heading: null,
                              blocks: II.intro
                            }, ...II.sections.map((II => ({
                              heading: II.heading,
                              blocks: II.blocks
                            })))]
                          }

                          function qI(II) {
                            return II.flatMap((II => "code" === II.kind ? [II] : "quote" === II.kind ? qI(II.blocks) : []))
                          }

                          function XI(II) {
                            switch (II.kind) {
                              case "heading":
                              case "paragraph":
                                return II.text;
                              case "code":
                                return II.code;
                              case "table":
                                return [II.header, ...II.rows].map((II => II.join(" "))).join(" ");
                              case "list": {
                                const RI = II => II.map((II => `${II.text} ${RI(II.children)}`)).join(" ");
                                return RI(II.items)
                              }
                              case "quote":
                                return II.blocks.map(XI).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6468: (II, RI, sI) => {
                          sI.d(RI, {
                            b: () => QI,
                            c: () => MI,
                            e: () => TI,
                            g: () => eI,
                            h: () => gI,
                            k: () => XI,
                            l: () => lI,
                            p: () => AI,
                            t: () => qI,
                            w: () => zI
                          });
                          var WI = sI(2018);
                          const QI = 24e3,
                            TI = "/docs/llms.txt",
                            eI = `${WI.e}${TI}`,
                            gI = "/llms.txt",
                            MI = "/docs/llms-full.txt";

                          function OI(II) {
                            return II || "index"
                          }

                          function lI(II) {
                            return `/docs/${OI(II)}.md`
                          }

                          function AI(II, RI) {
                            return `/docs/${OI(II)}/${RI+1}.md`
                          }
                          const cI = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function zI(II) {
                            const RI = cI.exec(II);
                            return null === RI ? null : {
                              name: RI[1],
                              part: void 0 === RI[2] ? null : Number(RI[2])
                            }
                          }
                          const JI = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function qI(II) {
                            const RI = JI.exec(II);
                            if (null === RI) return null;
                            const [, sI = "", WI] = RI;
                            return void 0 === WI ? lI(sI) : AI(sI, Number(WI) - 1)
                          }

                          function XI(II) {
                            return `/docsHtml/${OI(II)}.html`
                          }
                        }, 6521: (II, RI, sI) => {
                          function WI(II) {
                            return {
                              notAfter: II
                            }
                          }
                          sI.d(RI, {
                            B: () => AI,
                            d: () => MI,
                            e: () => OI,
                            g: () => gI,
                            k: () => WI,
                            m: () => QI,
                            q: () => TI,
                            t: () => eI,
                            x: () => lI
                          });
                          const QI = WI("\\w$."),
                            TI = WI("\\w.,");

                          function eI(II) {
                            return RI => MI(RI, II)
                          }

                          function gI(II) {
                            return RI => !II.test(RI.input.slice(0, RI.index))
                          }

                          function MI(II, RI) {
                            return II.index > 0 && new RegExp(`[${RI}]`).test(II.input[II.index - 1])
                          }

                          function OI(II, RI, sI) {
                            return function(II) {
                              return void 0 !== II && "function" !== typeof II
                            }(sI) ? function(II, RI, sI) {
                              const WI = RI.flags.replace(/[gy]/g, ""),
                                QI = new RegExp(`[^${sI}](?:${RI.source})`, `${WI}g`),
                                TI = [],
                                eI = sI => {
                                  const WI = sI.index + sI[0].length;
                                  return ("" === sI[0] ? cI(II, RI, WI) : WI) - 1
                                },
                                gI = new RegExp(`(?:${RI.source})`, `${WI}y`).exec(II);
                              if (gI) {
                                if (TI.push(gI), !RI.global) return TI;
                                QI.lastIndex = eI(gI)
                              }
                              for (let MI = QI.exec(II); MI; MI = QI.exec(II)) {
                                const sI = cI(II, RI, MI.index) - MI.index;
                                if (MI[0] = MI[0].slice(sI), MI.index += sI, TI.push(MI), !RI.global) break;
                                QI.lastIndex = eI(MI)
                              }
                              return TI
                            }(II, RI, sI.notAfter) : function(II, RI, sI) {
                              const WI = new RegExp(RI.source, `${RI.flags.replace(/[gy]/g,"")}g`),
                                QI = [];
                              for (let TI = WI.exec(II); TI; TI = WI.exec(II))
                                if (!sI || sI(TI)) {
                                  if (QI.push(TI), !RI.global) break;
                                  "" === TI[0] && (WI.lastIndex = cI(II, RI, WI.lastIndex))
                                } else WI.lastIndex = cI(II, RI, TI.index);
                              return QI
                            }(II, RI, sI)
                          }

                          function lI(II, RI, sI, WI) {
                            let QI = "",
                              TI = 0;
                            for (const eI of OI(II, RI, sI)) QI += II.slice(TI, eI.index) + WI(eI), TI = eI.index + eI[0].length;
                            return QI + II.slice(TI)
                          }

                          function AI(II, RI, sI) {
                            const WI = [];
                            let QI = 0;
                            for (const TI of OI(II, RI, sI)) WI.push(II.slice(QI, TI.index)), QI = TI.index + TI[0].length;
                            return [...WI, II.slice(QI)]
                          }

                          function cI(II, RI, sI) {
                            var WI;
                            return sI + (RI.unicode && (null !== (WI = II.codePointAt(sI)) && void 0 !== WI ? WI : 0) > 65535 ? 2 : 1)
                          }
                        }, 6500: (II, RI, sI) => {
                          sI.d(RI, {
                            e: () => QI,
                            g: () => WI,
                            k: () => TI,
                            o: () => MI,
                            q: () => eI
                          });
                          const WI = ["sine", "triangle", "square", "sawtooth"],
                            QI = 55,
                            TI = {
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

                          function eI(II) {
                            return "string" !== typeof II ? II : Object.hasOwn(TI, II) ? TI[II] : null
                          }

                          function gI(II, RI, sI) {
                            return Math.min(sI, Math.max(RI, II))
                          }

                          function MI(II) {
                            const RI = gI(II.durationMs, 10, 500),
                              sI = gI(II.attackMs, 0, RI),
                              {
                                intonation: QI
                              } = II;
                            return {
                              waveform: WI.includes(II.waveform) ? II.waveform : "sine",
                              pitchHz: gI(II.pitchHz, 20, 4e3),
                              glideSemitones: gI(II.glideSemitones, -24, 24),
                              durationMs: RI,
                              attackMs: sI,
                              releaseMs: gI(II.releaseMs, 0, RI - sI),
                              lowpassHz: null === II.lowpassHz ? null : gI(II.lowpassHz, 20, 2e4),
                              volume: gI(II.volume, 0, 2),
                              intonation: {
                                variationSemitones: gI(QI.variationSemitones, 0, 6),
                                declineSemitones: gI(QI.declineSemitones, 0, 12),
                                questionRiseSemitones: gI(QI.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: gI(QI.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: gI(II.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const II in modules) Object.freeze(modules[II]);