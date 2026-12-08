export const id = 107;
export const ids = [107, 123];
export const modules = {
    6897: (PP, JP, RP) => {
      RP.d(JP, {
        e: () => pP,
        g: () => xP
      });
      var AP = RP(1337),
        fP = RP.n(AP),
        sP = RP(71),
        SP = RP(1442),
        GP = RP(6900),
        lP = RP(2359),
        wP = RP(3867),
        IP = RP(6908),
        gP = RP(1536);
      const jP = new WeakMap;
      let vP = 0;

      function yP(PP) {
        let JP = jP.get(PP);
        return void 0 === JP && (JP = vP++, jP.set(PP, JP)), JP
      }

      function zP(PP) {
        let {
          piece: JP
        } = PP;
        return "space" === JP.kind ? (0, gP.jsx)(gP.Fragment, {
          children: JP.text
        }) : (0, gP.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${JP.delayMs}ms`
          },
          children: (0, gP.jsx)(GP.c, {
            text: "icon" === JP.kind ? `[[${JP.icon}]]` : JP.text
          })
        })
      }

      function pP(PP) {
        let {
          display: JP
        } = PP;
        const {
          selectedLanguage: RP
        } = (0, SP.A)(), AP = (0, sP.useMemo)((() => (0, IP.e)((0, IP.i)(JP).plan.pieces)), [JP, RP.code]);
        return (0, gP.jsxs)("div", {
          className: fP()("Dialogue", {
            DialogueAnimateIn: !1 !== JP.animateIn
          }),
          children: [JP.speakerName && (0, gP.jsx)(lP.d, {
            text: JP.speakerName,
            className: "DialogueSpeaker"
          }), (0, gP.jsx)("p", {
            className: "DialogueLine",
            children: AP.map(((PP, JP) => 1 === PP.length && "space" === PP[0].kind ? PP[0].text : (0, gP.jsx)("span", {
              className: "DialogueGlue",
              children: PP.map(((PP, JP) => (0, gP.jsx)(zP, {
                piece: PP
              }, JP)))
            }, JP)))
          })]
        })
      }
      const xP = (0, sP.memo)((function() {
        const PP = (0, wP.j)("dialogue");
        return (0, gP.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: PP && (0, gP.jsx)(pP, {
            display: PP
          }, yP(PP))
        })
      }))
    },
    6766: (PP, JP, RP) => {
        RP.r(JP), RP.d(JP, {
          default: () => RS
        });
        var AP = RP(71),
          fP = RP(1337),
          sP = RP.n(fP),
          SP = RP(1866),
          GP = RP(1871),
          lP = RP(16),
          wP = RP(93),
          IP = RP(6768),
          gP = RP(6777),
          jP = RP(6785),
          vP = RP(5934),
          yP = RP(1536);
        const zP = "/textures/docs/icons";

        function pP(PP) {
          let {
            name: JP,
            isTinted: RP,
            className: AP,
            style: fP
          } = PP;
          const SP = `${zP}/${JP}.png`;
          return RP ? (0, yP.jsxs)("span", {
            className: sP()("DocsPixelIcon", "Tinted", AP),
            "aria-hidden": "true",
            style: fP,
            children: [(0, yP.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${SP}")`,
                WebkitMaskImage: `url("${SP}")`
              }
            }), (0, yP.jsx)("img", {
              src: SP,
              alt: ""
            })]
          }) : (0, yP.jsx)("img", {
            className: sP()("DocsPixelIcon", AP),
            src: SP,
            alt: "",
            "aria-hidden": "true",
            style: fP
          })
        }
        const xP = 1500;

        function LP() {
          const [PP, JP] = (0, AP.useState)(null);
          (0, AP.useEffect)((() => {
            if (null === PP) return;
            const RP = setTimeout((() => {
              JP(null)
            }), xP);
            return () => {
              clearTimeout(RP)
            }
          }), [PP]);
          return [PP, PP => {
            (0, vP.b)(PP).then((() => {
              JP({
                text: PP,
                failed: !1
              })
            }), (RP => {
              console.error("Could not copy to the clipboard", RP), JP({
                text: PP,
                failed: !0
              })
            }))
          }]
        }

        function HP(PP) {
          let {
            text: JP,
            label: RP,
            className: AP
          } = PP;
          const [fP, SP] = LP(), GP = !1 === (null === fP || void 0 === fP ? void 0 : fP.failed);
          return (0, yP.jsxs)("button", {
            type: "button",
            className: sP()("DocsCopyButton", AP, {
              Copied: GP
            }),
            title: "Copy to clipboard",
            "aria-label": RP ? void 0 : `Copy ${JP}`,
            onClick: PP => {
              PP.stopPropagation(), SP(JP)
            },
            children: [(0, yP.jsx)(pP, {
              name: GP ? "check" : "copy"
            }), RP && (0, yP.jsx)("span", {
              children: GP ? "Copied" : null !== fP && void 0 !== fP && fP.failed ? "Copy failed" : RP
            })]
          })
        }
        IP.d.registerLanguage("javascript", gP.e), IP.d.registerLanguage("typescript", jP.d);
        const ZP = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          nP = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          DP = 24;

        function TP(PP) {
          let {
            code: JP,
            lang: RP,
            compact: fP = !1
          } = PP;
          const SP = (0, AP.useMemo)((() => function(PP, JP) {
              const RP = ZP[JP];
              return RP ? IP.d.highlight(PP, {
                language: RP
              }).value : PP.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(JP, RP)), [JP, RP]),
            GP = JP.split("\n").length,
            lP = !fP && GP > DP + 6,
            [wP, gP] = (0, AP.useState)(!1),
            jP = ZP[RP];
          return (0, yP.jsxs)("div", {
            className: sP()("DocsCodeBlock", {
              Compact: fP,
              Collapsed: lP && !wP
            }),
            children: [!fP && (0, yP.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, yP.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: jP ? nP[jP] : "Text"
              }), (0, yP.jsx)(HP, {
                text: JP,
                label: "Copy"
              })]
            }), (0, yP.jsx)("pre", {
              children: (0, yP.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: SP
                }
              })
            }), lP && (0, yP.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": wP,
              onClick: () => {
                gP(!wP)
              },
              children: [(0, yP.jsx)(pP, {
                name: wP ? "chevron-up" : "chevron-down"
              }), wP ? "Show less" : `Show all ${GP} lines`]
            })]
          })
        }
        var hP = RP(6810);
        var aP = RP(6791);
        const YP = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function iP(PP) {
          const JP = new Map;
          let RP, AP = [],
            fP = !1;
          const sP = () => {
            RP && JP.set(RP.name, RP.lines.join("\n").trimEnd())
          };
          for (const SP of PP.split("\n")) {
            const PP = SP.match(YP);
            fP || SP.startsWith("/*") ? (fP || (sP(), RP = void 0), AP.push(SP), fP = !SP.includes("*/")) : PP ? (sP(), RP = {
              name: PP[1],
              lines: [...AP, SP]
            }, AP = []) : RP && (SP.startsWith(" ") || SP.startsWith("\t") || /^[}\])|]/.test(SP)) ? RP.lines.push(SP) : RP && "" !== SP.trim() && (sP(), RP = void 0)
          }
          return sP(), JP
        }

        function WP(PP) {
          return "methods" === PP || "callbacks" === PP || "settings" === PP
        }
        const mP = {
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
              setterSnippet: (PP, JP) => `api.setClientOption(playerId, "${PP}", ${JP})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (PP, JP) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${PP}", ${JP})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (PP, JP) => `api.setMobSetting(mobId, "${PP}", ${JP})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (PP, JP) => `api.setVehicleSetting(vehicleId, "${PP}", ${JP})`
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
          OP = {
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

        function rP(PP) {
          return PP.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function XP(PP) {
          let JP = !1;
          return PP.split("\n").map((PP => (PP.startsWith("```") && (JP = !JP), !JP && /^#{3,} /.test(PP) ? PP.slice(1) : PP))).join("\n")
        }

        function oP(PP) {
          return "readme" === PP ? "getting-started" : rP(PP)
        }
        const NP = "## Glossary of Referenced Types";
        const cP = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...aP.e.flatMap((PP => {
            const JP = {
              id: PP.id,
              slug: oP(PP.id),
              title: PP.title,
              markdown: PP.content,
              ...mP[PP.id]
            };
            if ("readme" === PP.id) return function(PP) {
              const JP = PP.markdown.indexOf(NP),
                RP = PP.markdown.indexOf("\n```", JP),
                AP = PP.markdown.indexOf("\n```", RP + 1);
              if (-1 === JP || -1 === RP || -1 === AP) throw new Error(`Getting started has no "${NP}" section with a code block`);
              const fP = PP.markdown.slice(JP + 31, RP).trim(),
                sP = [...iP(PP.markdown.slice(PP.markdown.indexOf("\n", RP + 1) + 1, AP))].map((PP => {
                  let [JP, RP] = PP;
                  return `## ${JP}\n\n\`\`\`ts\n${RP}\n\`\`\`\n`
                })),
                SP = PP.markdown.slice(PP.markdown.indexOf("\n", AP + 1) + 1);
              return [{
                ...PP,
                markdown: `${PP.markdown.slice(0,JP)}${SP}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${fP}\n\n${sP.join("\n")}`
              }]
            }(JP);
            if ("howTo" === PP.id) {
              const {
                parent: PP,
                guides: RP
              } = function(PP) {
                const [JP, ...RP] = PP.markdown.split(/^(?=## )/m), AP = [JP], fP = [];
                for (const SP of RP) {
                  var sP;
                  const JP = SP.indexOf("\n"),
                    RP = SP.slice(3, JP).trim(),
                    GP = SP.slice(JP + 1);
                  if (!GP.includes("```")) {
                    AP.push(SP);
                    continue
                  }
                  const lP = null !== (sP = OP[RP]) && void 0 !== sP ? sP : {
                    icon: "lightbulb",
                    summary: `How to use ${RP.toLowerCase()} in World Code.`
                  };
                  fP.push({
                    id: `${PP.id}${RP.split(/[^A-Za-z0-9]+/).map((PP=>PP.charAt(0).toUpperCase()+PP.slice(1))).join("")}`,
                    slug: `${PP.slug}-${rP(RP)}`,
                    title: RP,
                    layout: "article",
                    sourceAnchor: (0, hP.w)(RP),
                    markdown: `# ${RP}\n\n${XP(GP)}`,
                    ...lP
                  })
                }
                return {
                  parent: {
                    ...PP,
                    markdown: AP.join(""),
                    childPageIds: fP.map((PP => PP.id))
                  },
                  guides: fP
                }
              }(JP);
              return [PP, ...RP]
            }
            return [JP]
          }))],
          FP = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...cP.filter((PP => void 0 !== PP.sourceAnchor)).map((PP => PP.id))]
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

        function kP(PP) {
          return cP.find((JP => JP.id === PP))
        }
        const qP = new Map;

        function eP(PP) {
          let JP = qP.get(PP.id);
          return JP || (JP = (0, hP.C)(PP.markdown, "changelog" === PP.layout ? 3 : 2), qP.set(PP.id, JP)), JP
        }

        function dP(PP, JP) {
          return eP(PP).sections.some((PP => PP.heading.anchor === JP || PP.blocks.some((PP => "heading" === PP.kind && PP.anchor === JP))))
        }

        function KP(PP) {
          const [JP, ...RP] = PP.replace(/^#/, "").split("-"), AP = cP.find((PP => PP.id === JP));
          if (!AP) return null;
          const fP = RP.length > 0 ? (0, hP.w)(RP.join("-")) : "";
          for (const SP of null !== (sP = AP.childPageIds) && void 0 !== sP ? sP : []) {
            var sP;
            const PP = kP(SP);
            if (PP.sourceAnchor === fP) return {
              page: PP,
              anchor: ""
            };
            if (dP(PP, fP)) return {
              page: PP,
              anchor: fP
            }
          }
          return {
            page: AP,
            anchor: fP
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

        function QP(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const AP = JP.slug ? `${PP}/${JP.slug}` : PP;
          return RP ? `${AP}#${RP}` : AP
        }
        var CP = RP(6815);
        const MP = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          UP = new Set(["GameApi", "Console", "_TypeOf"]),
          tP = 4;

        function bP(PP) {
          let JP = PP.length;
          for (; JP > 0 && "" === PP[JP - 1].trim();) JP--;
          return PP.slice(0, JP)
        }

        function VP(PP) {
          var JP;
          const RP = bP(PP);
          if (null === (JP = RP.at(-1)) || void 0 === JP || !JP.trimEnd().endsWith("*/")) return {
            lines: RP,
            doc: ""
          };
          const AP = RP.findLastIndex((PP => PP.startsWith("/**")));
          return -1 === AP ? {
            lines: RP,
            doc: ""
          } : {
            lines: bP(RP.slice(0, AP)),
            doc: RP.slice(AP).join("\n")
          }
        }

        function EP(PP) {
          var JP;
          const RP = PP.split("\n"),
            AP = RP.flatMap(((PP, JP) => MP.test(PP) ? [JP] : []));
          let fP = VP(RP.slice(0, null !== (JP = AP[0]) && void 0 !== JP ? JP : RP.length)).doc;
          return AP.map(((PP, JP) => {
            var sP;
            const SP = VP(RP.slice(PP, null !== (sP = AP[JP + 1]) && void 0 !== sP ? sP : RP.length)),
              GP = {
                name: RP[PP].match(MP)[1],
                doc: fP,
                lines: SP.lines
              };
            return fP = SP.doc, GP
          }))
        }

        function uP(PP) {
          var JP;
          const RP = PP.match(/^readonly \[([\s\S]*)\]$/);
          return RP ? null !== (JP = RP[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== JP ? JP : [] : null
        }

        function PJ(PP) {
          if (!PP.startsWith("{") || !PP.endsWith("}")) return null;
          const JP = {
              keys: [],
              values: []
            },
            RP = PP => {
              const RP = PP.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              RP && (JP.keys.push(RP[1].startsWith('"') ? RP[1] : `"${RP[1]}"`), JP.values.push(RP[2].trim()))
            };
          let AP = 0,
            fP = "";
          for (const sP of PP.slice(1, -1)) "{[(".includes(sP) ? AP++ : "}])".includes(sP) && AP--, ";" === sP && 0 === AP ? (RP(fP), fP = "") : fP += sP;
          return RP(fP), JP
        }

        function JJ(PP) {
          return PP.length > tP ? `\n\t| ${PP.join("\n\t| ")}` : PP.join(" | ")
        }

        function RJ(PP, JP) {
          const RP = function(PP, JP) {
            return PP.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((PP, RP) => {
              var AP;
              const fP = null === (AP = JP.get(RP)) || void 0 === AP ? void 0 : AP.object;
              return fP ? JJ(fP.values) : PP
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((PP, RP) => {
              var AP, fP;
              const sP = null === (AP = JP.get(RP)) || void 0 === AP || null === (fP = AP.object) || void 0 === fP ? void 0 : fP.values.map(uP);
              return null !== sP && void 0 !== sP && sP.every((PP => null !== PP)) ? JJ([...new Set(sP.flat())]) : PP
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((PP, RP) => {
              var AP;
              const fP = null === (AP = JP.get(RP)) || void 0 === AP ? void 0 : AP.members;
              return fP ? JJ(fP) : PP
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((PP, RP) => {
              var AP;
              const fP = null === (AP = JP.get(RP)) || void 0 === AP ? void 0 : AP.object;
              return fP ? JJ(fP.keys) : PP
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((PP, RP) => {
              var AP, fP;
              return null !== (AP = null === (fP = JP.get(RP)) || void 0 === fP ? void 0 : fP.text) && void 0 !== AP ? AP : PP
            }))
          }(PP.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), JP);
          return [PP.doc, RP].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function AJ(PP) {
          const JP = EP(PP),
            RP = function(PP) {
              const JP = new Map,
                RP = PP.find((PP => "_TypeOf" === PP.name));
              let AP = null;
              const fP = () => {
                if (AP) {
                  const PP = AP.lines.join("\n");
                  JP.set(AP.name, {
                    text: PP,
                    members: uP(PP),
                    object: PJ(PP)
                  })
                }
              };
              for (const sP of RP.lines.slice(1, -1)) {
                const PP = sP.match(/^\t([\w$]+): (.+)$/);
                PP ? (fP(), AP = {
                  name: PP[1],
                  lines: [PP[2]]
                }) : AP && AP.lines.push(sP.replace(/^\t/, ""))
              }
              return fP(), JP
            }(JP),
            AP = new Map;
          for (const fP of JP) UP.has(fP.name) || AP.has(fP.name) || AP.set(fP.name, RJ(fP, RP));
          return AP
        }
        let fJ, sJ, SJ;

        function GJ() {
          return sJ ??= function(PP) {
            const JP = EP(PP).find((PP => "GameApi" === PP.name)),
              RP = new Map,
              AP = JP.lines;
            for (let sP = 0; sP < AP.length; sP++) {
              var fP;
              if (!AP[sP].trimStart().startsWith("/**")) continue;
              const PP = sP;
              for (; sP < AP.length && !AP[sP].includes("*/");) sP++;
              const JP = null === (fP = AP[sP + 1]) || void 0 === fP ? void 0 : fP.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!JP) continue;
              let SP = null;
              const GP = [];
              let lP = "description",
                wP = !1;
              for (const RP of AP.slice(PP, sP + 1).join("\n").split("\n").map((PP => PP.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const PP = RP.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                PP ? (SP = PP[1].trim(), lP = "deprecation") : RP.startsWith("@") ? (lP = "otherTag", wP = !0) : "" === RP.trim() ? wP || (lP = "description", GP.push(RP)) : "deprecation" !== lP || /^[A-Z]/.test(RP.trim()) ? "otherTag" !== lP && (lP = "description", GP.push(RP)) : SP = `${SP} ${RP.trim()}`.trim()
              }
              RP.set(JP[1], {
                deprecation: SP,
                description: GP.join("\n").trim()
              })
            }
            return RP
          }(CP.default), sJ
        }

        function lJ() {
          if (!SJ) {
            SJ = new Map;
            for (const PP of cP) {
              const JP = (0, hP.z)(eP(PP)).flatMap((PP => PP.blocks));
              for (const PP of (0, hP.n)(JP))
                if ("ts" === PP.lang || "typescript" === PP.lang)
                  for (const [JP, RP] of iP(PP.code)) SJ.set(JP, RP)
            }
            for (const [PP, JP] of(fJ ??= AJ(CP.default), fJ)) SJ.has(PP) || SJ.set(PP, JP)
          }
          return SJ
        }
        const wJ = {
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
        let IJ;

        function gJ() {
          if (!IJ) {
            IJ = new Map;
            for (const PP of cP)
              if (WP(PP.layout))
                for (const JP of eP(PP).sections) IJ.has(JP.heading.text) || IJ.set(JP.heading.text, {
                  pageId: PP.id,
                  anchor: JP.heading.anchor
                })
          }
          return IJ
        }

        function jJ(PP) {
          const JP = PP.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return JP ? gJ().get(JP[1]) : void 0
        }
        var vJ = RP(1528);
        const yJ = (0, AP.createContext)("/docs"),
          zJ = (0, AP.createContext)(null),
          pJ = (0, AP.createContext)(!1),
          xJ = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function LJ(PP) {
          const JP = PP.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return JP ? JP[1] : null
        }

        function HJ(PP) {
          let {
            colour: JP
          } = PP;
          return (0, yP.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: JP
            },
            "aria-hidden": "true"
          })
        }

        function ZJ(PP) {
          const JP = [];
          let RP = 0;
          for (const AP of PP.matchAll(xJ)) JP.push(PP.slice(RP, AP.index), (0, yP.jsx)(HJ, {
            colour: AP[0]
          }), AP[0]), RP = AP.index + AP[0].length;
          return JP.push(PP.slice(RP)), JP
        }

        function nJ(PP) {
          let {
            href: JP,
            children: RP
          } = PP;
          const fP = (0, AP.useContext)(yJ);
          if (JP.startsWith("#")) {
            const PP = KP(JP);
            if (PP) return (0, yP.jsx)(SP.d, {
              to: QP(fP, PP.page, PP.anchor),
              children: (0, yP.jsx)(pJ.Provider, {
                value: !0,
                children: RP
              })
            })
          }
          return (0, yP.jsx)("a", {
            href: JP,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, yP.jsx)(pJ.Provider, {
              value: !0,
              children: RP
            })
          })
        }

        function DJ(PP) {
          let {
            code: JP
          } = PP;
          const RP = (0, AP.useContext)(yJ);
          if ((0, AP.useContext)(pJ)) return (0, yP.jsx)("code", {
            className: "DocsInlineCode",
            children: JP
          });
          if (lJ().has(JP)) return (0, yP.jsx)(YJ, {
            type: JP
          });
          const fP = jJ(JP);
          if (fP) return (0, yP.jsx)(SP.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: QP(RP, kP(fP.pageId), fP.anchor),
            children: JP
          });
          const sP = LJ(JP);
          return (0, yP.jsxs)("code", {
            className: "DocsInlineCode",
            children: [sP && (0, yP.jsx)(HJ, {
              colour: sP
            }), JP]
          })
        }

        function TJ(PP) {
          let {
            text: JP
          } = PP;
          const RP = [];
          let fP = 0;
          for (const AP of JP.matchAll(hP.h)) {
            AP.index > fP && RP.push(...ZJ(JP.slice(fP, AP.index)));
            const [, PP, sP, SP, GP, lP] = AP;
            PP ? RP.push((0, yP.jsx)(DJ, {
              code: (0, hP.r)(PP, sP)
            })) : SP ? RP.push((0, yP.jsx)("strong", {
              children: (0, yP.jsx)(TJ, {
                text: SP
              })
            })) : RP.push((0, yP.jsx)(nJ, {
              href: lP,
              children: (0, yP.jsx)(TJ, {
                text: GP
              })
            })), fP = AP.index + AP[0].length
          }
          return fP < JP.length && RP.push(...ZJ(JP.slice(fP))), (0, yP.jsx)(yP.Fragment, {
            children: RP.map(((PP, JP) => (0, yP.jsx)(AP.Fragment, {
              children: PP
            }, JP)))
          })
        }
        const hJ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          aJ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function YJ(PP) {
          let {
            type: JP
          } = PP;
          const RP = lJ(),
            fP = [];
          for (const AP of JP.trim().matchAll(hJ)) {
            const [PP, JP, sP, SP, GP] = AP;
            JP ? fP.push((0, yP.jsx)("span", {
              className: "DocsTypeString",
              children: PP
            })) : sP && RP.has(sP) ? fP.push((0, yP.jsx)(OJ, {
              name: sP,
              definition: RP.get(sP)
            })) : sP ? fP.push((0, yP.jsx)("span", {
              className: aJ.has(sP) ? "DocsTypeKeyword" : "DocsTypeName",
              children: PP
            })) : SP ? fP.push((0, yP.jsx)("span", {
              className: "DocsTypeNumber",
              children: PP
            })) : GP ? fP.push(" ") : fP.push((0, yP.jsx)("span", {
              className: "DocsTypePunctuation",
              children: PP
            }))
          }
          return (0, yP.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: fP.map(((PP, JP) => (0, yP.jsx)(AP.Fragment, {
              children: PP
            }, JP)))
          })
        }
        const iJ = 480,
          WJ = 6;
        let mJ = 0;

        function OJ(PP) {
          let {
            name: JP,
            definition: RP
          } = PP;
          const fP = (0, AP.useContext)(yJ),
            sP = wJ[JP],
            GP = (0, AP.useRef)(null),
            lP = (0, AP.useRef)(null),
            IP = (0, AP.useRef)(null),
            [gP, jP] = (0, AP.useState)(!1),
            [vP, zP] = (0, AP.useState)(null),
            xP = (0, AP.useRef)(),
            LP = (0, AP.useContext)(zJ),
            [HP] = (0, AP.useState)((() => "DocsTypePopover-" + mJ++)),
            ZP = () => {
              clearTimeout(xP.current), jP(!0)
            },
            nP = () => {
              clearTimeout(xP.current), xP.current = setTimeout((() => {
                jP(!1)
              }), 120)
            };
          return (0, AP.useEffect)((() => {
            if (!gP) return;
            const PP = PP => {
              if ("Escape" === PP.key) {
                var JP, RP;
                if (null !== (JP = lP.current) && void 0 !== JP && JP.contains(document.activeElement)) null === (RP = GP.current) || void 0 === RP || RP.focus();
                jP(!1)
              }
            };
            return document.addEventListener("keydown", PP), () => {
              document.removeEventListener("keydown", PP)
            }
          }), [gP]), (0, AP.useEffect)((() => () => {
            clearTimeout(xP.current)
          }), []), (0, AP.useLayoutEffect)((() => {
            if (!gP || !GP.current || !lP.current) return void zP(null);
            const PP = GP.current.getBoundingClientRect(),
              JP = lP.current.offsetHeight,
              RP = Math.min(iJ, window.innerWidth - 32),
              AP = Math.min(Math.max(16, PP.left), window.innerWidth - RP - 16),
              fP = PP.bottom + WJ + JP < window.innerHeight;
            zP({
              left: AP,
              top: fP ? PP.bottom + WJ : Math.max(16, PP.top - WJ - JP)
            })
          }), [gP]), (0, yP.jsxs)(yP.Fragment, {
            children: [(0, yP.jsx)("button", {
              type: "button",
              ref: GP,
              className: "DocsTypeLink",
              "aria-expanded": gP,
              "aria-describedby": gP ? HP : void 0,
              onMouseEnter: ZP,
              onMouseLeave: nP,
              onFocus: ZP,
              onBlur: nP,
              onKeyDown: PP => {
                "Tab" === PP.key && !PP.shiftKey && IP.current && (PP.preventDefault(), IP.current.focus())
              },
              onClick: ZP,
              children: JP
            }), gP && (0, wP.createPortal)((0, yP.jsxs)("span", {
              ref: lP,
              id: HP,
              className: "DocsTypePopover",
              role: "tooltip",
              style: vP ? {
                left: vP.left,
                top: vP.top,
                maxWidth: iJ
              } : {
                visibility: "hidden"
              },
              onMouseEnter: ZP,
              onMouseLeave: nP,
              onFocus: ZP,
              onBlur: nP,
              children: [(0, yP.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, yP.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: JP
                }), sP && (0, yP.jsxs)(SP.d, {
                  ref: IP,
                  className: "DocsTypePopoverLink",
                  to: QP(fP, kP(sP)),
                  onClick: () => {
                    jP(!1)
                  },
                  onKeyDown: PP => {
                    if ("Tab" === PP.key) {
                      var JP;
                      if (PP.preventDefault(), PP.shiftKey || !GP.current || ! function(PP, JP) {
                          const RP = [...document.querySelectorAll(vJ.b)],
                            AP = RP.slice(RP.indexOf(PP) + 1).find((PP => PP.getClientRects().length > 0 && !(null !== JP && void 0 !== JP && JP.contains(PP))));
                          return null === AP || void 0 === AP || AP.focus(), void 0 !== AP
                        }(GP.current, lP.current)) null === (JP = GP.current) || void 0 === JP || JP.focus();
                      PP.shiftKey || jP(!1)
                    }
                  },
                  children: [kP(sP).title, (0, yP.jsx)(pP, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, yP.jsx)(TP, {
                lang: "ts",
                code: RP,
                compact: !0
              })]
            }), null !== LP && void 0 !== LP ? LP : document.body)]
          })
        }
        var rJ = RP(898),
          XJ = RP(6817),
          oJ = RP(6823),
          NJ = RP(6825);
        const cJ = {
          progressBar: {
            hf: 30,
            af: .075,
            Yf: 5,
            Wf: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            mf: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            rf: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Xf: !0,
            scale: 3,
            rotation: 15,
            Nf: !1
          },
          gravityBar: {
            hf: 30,
            kf: .25,
            qf: 3,
            ef: .8,
            gravity: 1,
            df: 1.5,
            Kf: 8,
            Bf: 4,
            Wf: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Cf: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Uf: 5,
            tf: 1200,
            bf: .15,
            Vf: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var FJ = RP(445),
          kJ = RP(2383);

        function qJ(PP) {
          return PP.startsWith("fa-")
        }
        const eJ = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          dJ = {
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

        function KJ(PP) {
          return "string" === typeof PP ? "text" : "entityName" in PP || "translationKey" in PP ? "other" : (0, FJ.Ib)(PP) ? "progressBar" : (0, FJ.Gb)(PP) ? "keyBinding" : "icon" in PP ? "icon" : "str" in PP && "string" === typeof PP.str ? "text" : "other"
        }
        const BJ = [{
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
          QJ = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...BJ],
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
                options: kJ.g
              },
              isRequired: !0
            }, ...BJ],
            other: []
          };

        function CJ(PP) {
          return "string" === typeof PP ? {
            str: PP
          } : PP
        }

        function MJ(PP, JP) {
          let RP = CJ(PP);
          for (const AP of JP) RP = RP && "object" === typeof RP ? RP[AP] : void 0;
          return RP
        }

        function UJ(PP, JP, RP) {
          const AP = (PP, fP) => {
            var sP;
            const SP = JP[fP],
              GP = {
                ...PP
              };
            if (fP === JP.length - 1) return void 0 === RP ? delete GP[SP] : GP[SP] = RP, GP;
            const lP = AP(null !== (sP = PP[SP]) && void 0 !== sP ? sP : {}, fP + 1);
            return 0 === Object.keys(lP).length ? delete GP[SP] : GP[SP] = lP, GP
          };
          return function(PP) {
            const JP = Object.keys(PP);
            return "string" === typeof PP.str && 1 === JP.length ? PP.str : PP
          }(AP(CJ(PP), 0))
        }

        function tJ(PP, JP) {
          const RP = KJ(PP),
            AP = QJ[RP].find((PP => PP.path.join(".") === JP.join("."))),
            fP = null !== AP && void 0 !== AP && AP.isRequired && "other" !== RP ? MJ(dJ[RP], JP) : void 0;
          return UJ(PP, JP, fP)
        }

        function bJ(PP) {
          switch (KJ(PP)) {
            case "text":
              return String(MJ(PP, ["str"]));
            case "icon":
              return String(MJ(PP, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(MJ(PP,["progress"])))}%`;
            case "keyBinding":
              return String(MJ(PP, ["action"]));
            case "other":
              return JSON.stringify(PP)
          }
        }
        const VJ = /^[A-Za-z_$][\w$]*$/;

        function EJ(PP) {
          if (Array.isArray(PP)) return `[${PP.map(EJ).join(", ")}]`;
          if (PP && "object" === typeof PP) {
            const JP = Object.entries(PP).map((PP => {
              let [JP, RP] = PP;
              return `${VJ.test(JP)?JP:JSON.stringify(JP)}: ${EJ(RP)}`
            }));
            return 0 === JP.length ? "{}" : `{ ${JP.join(", ")} }`
          }
          return JSON.stringify(PP)
        }

        function uJ(PP) {
          const JP = PP.map(EJ),
            RP = `[${JP.join(", ")}]`;
          return RP.length <= 60 ? RP : `[\n${JP.map((PP=>`    ${PP},`)).join("\n")}\n]`
        }
        const PR = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function JR(PP) {
          let JP = "";
          for (let fP = 0; fP < PP.length; fP++) {
            const sP = PP[fP];
            if ("\\" === sP) {
              var RP;
              const AP = null !== (RP = PP[fP + 1]) && void 0 !== RP ? RP : "";
              JP += "'" === AP ? "'" : sP + AP, fP++
            } else if ('"' === sP) JP += '\\"';
            else {
              var AP;
              JP += null !== (AP = PR[sP]) && void 0 !== AP ? AP : sP
            }
          }
          return `"${JP}"`
        }

        function RR(PP) {
          if ("string" === typeof PP) return !0;
          if (!PP || "object" !== typeof PP || Array.isArray(PP)) return !1;
          const JP = PP;
          return "ProgressBar" === JP.type ? "number" === typeof JP.progress : "StyledKeyBinding" === JP.type ? kJ.g.includes(JP.action) : "string" === typeof JP.icon || "string" === typeof JP.str || "string" === typeof JP.entityName || "string" === typeof JP.translationKey
        }

        function AR(PP) {
          let JP;
          try {
            JP = function(PP) {
              let JP = "",
                RP = "",
                AP = 0;
              const fP = () => {
                JP += RP.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), RP = ""
              };
              for (; AP < PP.length;) {
                const sP = PP.slice(AP).search(/["'`]|\/\//);
                if (-1 === sP) {
                  RP += PP.slice(AP);
                  break
                }
                RP += PP.slice(AP, AP + sP);
                const SP = AP + sP,
                  GP = PP[SP];
                if ("/" === GP) {
                  const JP = PP.indexOf("\n", SP);
                  AP = -1 === JP ? PP.length : JP;
                  continue
                }
                if (fP(), "`" === GP) throw new Error("Use quotes rather than template strings.");
                let lP = SP + 1;
                for (; lP < PP.length && PP[lP] !== GP;) lP += "\\" === PP[lP] ? 2 : 1;
                if (lP >= PP.length) throw new Error("A string is missing its closing quote.");
                const wP = PP.slice(SP + 1, lP);
                JP += JR(wP), AP = lP + 1
              }
              return fP(), JSON.parse(JP)
            }(PP.trim())
          } catch (AP) {
            return {
              parts: null,
              error: AP instanceof SyntaxError ? "This isn't a valid array yet." : AP.message
            }
          }
          if (!Array.isArray(JP)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const RP = JP.findIndex((PP => !RR(PP)));
          return -1 !== RP ? {
            parts: null,
            error: `Part ${RP+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: JP,
            error: null
          }
        }
        const fR = 1 / rJ.d.clientTicksPerSecond,
          sR = 700,
          SR = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          GR = {
            progressBar: cJ.progressBar.mf,
            timedClick: cJ.timedClick.icon,
            gravityBar: cJ.gravityBar.icon,
            precisionBar: cJ.precisionBar.icon,
            rhythmClick: cJ.rhythmClick.icon
          };

        function lR(PP) {
          let {
            type: JP
          } = PP;
          const [RP, fP] = (0, AP.useState)("ready"), [SP, GP] = (0, AP.useState)(1), [lP, wP] = (0, AP.useState)(!0), IP = (0, AP.useRef)(null), gP = (0, AP.useRef)(null), jP = (0, AP.useRef)(null), vP = (0, AP.useRef)(new Set), zP = (0, AP.useRef)(!1), xP = GR[JP], LP = (0, AP.useMemo)((() => ({
            getState: () => {
              var PP, JP;
              return null !== (PP = null === (JP = jP.current) || void 0 === JP ? void 0 : JP.getState()) && void 0 !== PP ? PP : SR
            },
            onFrame: PP => (vP.current.add(PP), () => {
              vP.current.delete(PP)
            })
          })), []);
          (0, AP.useEffect)((() => {
            const PP = IP.current,
              JP = gP.current;
            if (!PP || !JP) return;
            const RP = new ResizeObserver((() => {
              GP(PP.clientWidth / Math.max(1, JP.offsetWidth))
            }));
            return RP.observe(PP), () => {
              RP.disconnect()
            }
          }), []), (0, AP.useEffect)((() => {
            var PP;
            if ("playing" !== RP) return;
            let AP = !1;
            const sP = new NJ.h[JP](cJ[JP], (PP => {
              AP = !0, wP(!1), fP(PP ? "succeeded" : "failed")
            }), (() => {}));
            jP.current = sP;
            let SP = 0,
              GP = performance.now(),
              lP = requestAnimationFrame((function PP(JP) {
                for (SP += Math.min(.25, (JP - GP) / 1e3), GP = JP; SP >= fR && !AP;) SP -= fR, sP.handleTick(fR);
                for (const RP of vP.current) RP();
                AP || (lP = requestAnimationFrame(PP))
              }));
            return null === (PP = IP.current) || void 0 === PP || PP.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(lP), sP.tearDown(), jP.current = null, zP.current = !1
            }
          }), [RP, JP]), (0, AP.useEffect)((() => {
            if (lP) return;
            const PP = setTimeout((() => {
              wP(!0)
            }), sR);
            return () => {
              clearTimeout(PP)
            }
          }), [lP]);
          const HP = PP => {
            var JP;
            "playing" === RP && zP.current !== PP && (zP.current = PP, null === (JP = jP.current) || void 0 === JP || JP.handleMouseInput(PP))
          };
          return (0, yP.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, yP.jsxs)("div", {
              ref: IP,
              className: sP()("DocsQteStage", {
                Playing: "playing" === RP
              }),
              tabIndex: "playing" === RP ? 0 : -1,
              role: "playing" === RP ? "button" : void 0,
              "aria-label": "playing" === RP ? `${JP} quick time event: click or press Space` : void 0,
              onPointerDown: PP => {
                0 === PP.button && HP(!0)
              },
              onPointerUp: () => {
                HP(!1)
              },
              onPointerLeave: () => {
                HP(!1)
              },
              onPointerCancel: () => {
                HP(!1)
              },
              onKeyDown: PP => {
                "playing" !== RP || " " !== PP.key && "Enter" !== PP.key || (PP.preventDefault(), HP(!0))
              },
              onKeyUp: PP => {
                "playing" !== RP || " " !== PP.key && "Enter" !== PP.key || HP(!1)
              },
              children: [(0, yP.jsx)("div", {
                ref: gP,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${SP})`
                },
                children: "playing" === RP && (0, yP.jsx)(oJ.c.Provider, {
                  value: LP,
                  children: (0, yP.jsx)(XJ.b, {
                    qte: {
                      type: JP,
                      parameters: cJ[JP]
                    }
                  })
                })
              }), "playing" !== RP && (0, yP.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== RP && (0, yP.jsxs)("div", {
                  className: sP()("DocsQteResult", "succeeded" === RP ? "Succeeded" : "Failed"),
                  children: [(0, yP.jsx)(pP, {
                    name: "succeeded" === RP ? "check" : "cross",
                    isTinted: !0
                  }), (0, yP.jsx)("span", {
                    children: "succeeded" === RP ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, yP.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !lP,
                  onClick: () => {
                    fP("playing")
                  },
                  children: [(0, yP.jsx)(pP, {
                    name: "ready" === RP ? "play" : "replay"
                  }), (0, yP.jsx)("span", {
                    children: "ready" === RP ? `Try ${JP}` : "Play again"
                  })]
                })]
              })]
            }), xP && !qJ(xP) && (0, yP.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, yP.jsx)("code", {
                children: xP
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function wR(PP) {
          let {
            level: JP,
            text: RP,
            anchor: AP,
            className: fP
          } = PP;
          const SP = `h${Math.min(JP,6)}`;
          return (0, yP.jsxs)(SP, {
                id: AP,
                className: sP()("DocsHeading", fP),
                children: [(0, yP.jsx)(TJ, {
                      text: RP
                    }), (0, yP.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${AP}`,
                        "aria-label": `Link to ${RP.replace(/`/g,"")}`,children:"#"})]})}function IR(PP){let{items:JP,ordered:RP}=PP;const AP=RP?"ol":"ul";return(0,yP.jsx)(AP,{className:"DocsList",children:JP.map(((PP,JP)=>(0,yP.jsxs)("li",{children:[(0,yP.jsx)(TJ,{text:PP.text}),PP.children.length>0&&(0,yP.jsx)(IR,{items:PP.children,ordered:RP})]},JP)))})}function gR(PP){const JP=PP[0],RP="paragraph"===(null===JP||void 0===JP?void 0:JP.kind)?JP.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(RP)?"warning":/^\*\*(tip|prefer)/.test(RP)?"tip":"note"}function jR(PP){let{block:JP}=PP;switch(JP.kind){case"heading":return(0,yP.jsx)(wR,{level:JP.level,text:JP.text,anchor:JP.anchor});case"paragraph":return(0,yP.jsx)("p",{children:(0,yP.jsx)(TJ,{text:JP.text})});case"code":{const PP="ts"===JP.lang?function(PP){const JP=PP.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return JP&&Object.hasOwn(cJ,JP[1])?JP[1]:null}(JP.code):null;return(0,yP.jsxs)(yP.Fragment,{children:[(0,yP.jsx)(TP,{code:JP.code,lang:JP.lang}),PP&&(0,yP.jsx)(lR,{type:PP})]})}case"table":return(0,yP.jsx)("div",{className:"DocsTableScroll",children:(0,yP.jsxs)("table",{className:"DocsTable",children:[(0,yP.jsx)("thead",{children:(0,yP.jsx)("tr",{children:JP.header.map(((PP,JP)=>(0,yP.jsx)("th",{children:(0,yP.jsx)(TJ,{text:PP})},JP)))})}),(0,yP.jsx)("tbody",{children:JP.rows.map(((PP,JP)=>(0,yP.jsx)("tr",{children:PP.map(((PP,JP)=>(0,yP.jsx)("td",{children:(0,yP.jsx)(TJ,{text:PP})},JP)))},JP)))})]})});case"list":return(0,yP.jsx)(IR,{items:JP.items,ordered:JP.ordered});case"quote":return(0,yP.jsx)("aside",{className:sP()("DocsCallout",gR(JP.blocks)),children:(0,yP.jsx)(vR,{blocks:JP.blocks})});case"rule":return(0,yP.jsx)("hr",{className:"DocsRule"})}}function vR(PP){let{blocks:JP}=PP;return(0,yP.jsx)(yP.Fragment,{children:JP.map(((PP,JP)=>(0,yP.jsx)(jR,{block:PP},JP)))})}var yR=RP(6798),zR=RP(6806);function pR(PP){return"blocks"===PP||"items"===PP}const xR=new Map;function LR(PP){let JP=xR.get(PP);return JP||(JP=function(PP){const JP={entries:[],legend:[],notes:[],examples:[]};let RP=!1;for(const sP of PP.split(/\r?\n/).slice(1)){if(sP.startsWith("#")){const PP=sP.replace(/^# ?/,""),AP=PP.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);AP?JP.legend.push({code:AP[1],meaning:AP[2],usage:AP[3].trim()}):/^Examples:/.test(PP.trim())?RP=!0:RP&&PP.trim()?JP.examples.push(PP.trim()):PP.trim()&&!/^\s/.test(PP)&&JP.notes.push(PP.trim());continue}const PP=sP.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var AP,fP;PP&&JP.entries.push({name:PP[1],variants:null!==(AP=null===(fP=PP[2])||void 0===fP?void 0:fP.split(","))&&void 0!==AP?AP:[]})}return JP}("blocks"===PP?yR:zR),xR.set(PP,JP)),JP}function HR(PP){let{className:JP,value:RP,placeholder:AP,label:fP,onChange:sP,count:SP,children:GP}=PP;return(0,yP.jsxs)("div",{className:JP,children:[(0,yP.jsx)(pP,{name:"magnifying-glass"}),(0,yP.jsx)("input",{type:"search",value:RP,placeholder:AP,"aria-label":fP,onChange:PP=>{sP(PP.target.value)}}),GP,SP&&(0,yP.jsxs)("span",{className:"DocsFilterCount",children:[SP.visible," of ",SP.total]})]})}var ZR=RP(1706);function nR(PP){const JP=PP.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return JP?JP[2]:null}function DR(PP){return"paragraph"===PP.kind&&""===PP.text.trim()}function TR(PP){const JP={name:PP.heading.text,description:[],params:[],returns:null};let RP="description";for(const fP of PP.blocks)if(!DR(fP))if("heading"===fP.kind&&/^Parameters:?$/.test(fP.text))RP="params";else if("heading"===fP.kind&&/^Returns:?$/.test(fP.text))RP="returns",JP.returns={type:"",description:[]};else if("params"!==RP||"table"!==fP.kind){if("returns"===RP&&"paragraph"===fP.kind&&""===JP.returns.type){const PP=nR(fP.text);if(null!==PP){JP.returns.type=PP.replaceAll("\\|","|");continue}}"returns"===RP?JP.returns.description.push(fP):JP.description.push(fP)}else for(const[PP,RP,sP]of fP.rows){var AP;JP.params.push({name:PP,type:null!==(AP=nR(RP))&&void 0!==AP?AP:RP,description:null!==sP&&void 0!==sP?sP:""})}return JP}const hR=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function aR(PP){return PP.filter((PP=>!DR(PP)))}const YR=/^[\w][\w .'&!:()-]*$/,iR=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function WR(PP){var JP;if("code"===PP.kind&&"text"===PP.lang){const JP=PP.code.split("\n").map((PP=>PP.trim())).filter(Boolean);return JP.length>0&&JP.every((PP=>YR.test(PP)))?JP.map((PP=>({name:PP}))):null}return"paragraph"===PP.kind&&iR.test(PP.text.trim())?[...PP.text.matchAll(/`([ ^ `]+)` / g)].flatMap((PP => PP[1].split(/,\s*/).map((PP => ({
                              name: PP.trim()
                            }))))): "table" === PP.kind && null !== (JP = PP.header[0]) && void 0 !== JP && JP.startsWith("Song") ? PP.rows.map((PP => {
                              let [JP, RP] = PP;
                              return {
                                name: JP.replace(/`/g, ""),
                                caption: RP
                              }
                            })) : null
                          }

                          function mR(PP) {
                            const JP = [];
                            for (const RP of PP) {
                              const PP = WR(RP),
                                AP = JP.at(-1),
                                fP = "table" === RP.kind;
                              PP ? "names" === (null === AP || void 0 === AP ? void 0 : AP.kind) && AP.isSongs === fP ? AP.names.push(...PP) : JP.push({
                                kind: "names",
                                names: PP,
                                isSongs: fP
                              }) : JP.push({
                                kind: "block",
                                block: RP
                              })
                            }
                            return JP
                          }
                          const OR = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function rR(PP, JP) {
                            return `${OR[PP]}-${(0,hP.w)(JP)}`
                          }
                          const XR = new WeakMap;

                          function oR(PP, JP, RP) {
                            let AP = XR.get(JP);
                            if (!AP) {
                              AP = new Map;
                              const RP = new Set;
                              for (const fP of (0, hP.z)(JP)) {
                                const JP = mR(aR(fP.blocks)).map((JP => {
                                  if ("block" === JP.kind) return JP;
                                  return {
                                    kind: "names",
                                    names: JP.names.map((JP => {
                                      var AP, sP;
                                      const SP = rR(PP, JP.name);
                                      let GP = SP;
                                      for (let PP = 2; RP.has(GP); PP++) GP = `${SP}-${PP}`;
                                      return RP.add(GP), {
                                        ...JP,
                                        anchor: GP,
                                        heading: null !== (AP = null === (sP = fP.heading) || void 0 === sP ? void 0 : sP.text) && void 0 !== AP ? AP : ""
                                      }
                                    })),
                                    isSongs: JP.isSongs
                                  }
                                }));
                                AP.set(fP.blocks, JP)
                              }
                              XR.set(JP, AP)
                            }
                            const fP = AP.get(RP);
                            if (!fP) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return fP
                          }
                          const NR = "/textures/docs/skinPreviews",
                            cR = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var FR = RP(3571),
                            kR = RP(3587);

                          function qR(PP) {
                            return Object.hasOwn(FR.c, PP) ? FR.c[PP] : null
                          }
                          const eR = {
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
                            blendMode: kR.g.Standard
                          };

                          function dR(PP, JP, RP) {
                            return JP + (RP - JP) * PP()
                          }

                          function KR(PP, JP, RP) {
                            return PP + (JP - PP) * RP
                          }

                          function BR(PP) {
                            return PP.length > 0 && "timeFraction" in PP[0]
                          }

                          function QR(PP, JP) {
                            if (0 === PP.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!BR(PP.colorGradients)) {
                              const RP = PP.colorGradients,
                                {
                                  color: AP
                                } = RP[Math.floor(JP() * RP.length) % RP.length];
                              return [{
                                at: 0,
                                colour: [AP[0] / 255, AP[1] / 255, AP[2] / 255, 1]
                              }]
                            }
                            return [...PP.colorGradients].sort(((PP, JP) => PP.timeFraction - JP.timeFraction)).map((PP => {
                              var RP, AP, fP;
                              const sP = PP.minColor,
                                SP = null !== (RP = PP.maxColor) && void 0 !== RP ? RP : sP,
                                GP = JP(),
                                lP = [KR(sP[0], SP[0], GP) / 255, KR(sP[1], SP[1], GP) / 255, KR(sP[2], SP[2], GP) / 255, KR(null !== (AP = sP[3]) && void 0 !== AP ? AP : 1, null !== (fP = SP[3]) && void 0 !== fP ? fP : 1, GP)];
                              return {
                                at: PP.timeFraction,
                                colour: lP
                              }
                            }))
                          }

                          function CR(PP, JP, RP, AP) {
                            const fP = dR(AP, PP.minEmitPower, PP.maxEmitPower),
                              sP = JP => dR(AP, Math.min(PP.dir1[JP], PP.dir2[JP]), Math.max(PP.dir1[JP], PP.dir2[JP])) * fP,
                              SP = [...PP.velocityGradients].sort(((PP, JP) => PP.timeFraction - JP.timeFraction)).map((PP => ({
                                at: PP.timeFraction,
                                factor: dR(AP, PP.factor, PP.factor2)
                              })));
                            return {
                              pos: [dR(AP, JP[0], RP[0]), dR(AP, JP[1], RP[1]), dR(AP, JP[2], RP[2])],
                              dir: [sP(0), sP(1), sP(2)],
                              age: 0,
                              life: dR(AP, PP.minLifeTime, PP.maxLifeTime),
                              size: dR(AP, PP.minSize, PP.maxSize),
                              colours: QR(PP, AP),
                              velocityFactors: SP
                            }
                          }

                          function MR(PP, JP, RP, AP) {
                            if (JP < PP[0].at) return RP(Math.min(1, PP.length - 1));
                            for (let fP = 0; fP < PP.length - 1; fP++)
                              if (JP <= PP[fP + 1].at) {
                                const sP = PP[fP + 1].at - PP[fP].at;
                                return AP(RP(fP), RP(fP + 1), sP > 0 ? (JP - PP[fP].at) / sP : 1)
                              } return RP(PP.length - 1)
                          }

                          function UR(PP) {
                            return MR(PP.colours, PP.age / PP.life, (JP => PP.colours[JP].colour), ((PP, JP, RP) => [KR(PP[0], JP[0], RP), KR(PP[1], JP[1], RP), KR(PP[2], JP[2], RP), KR(PP[3], JP[3], RP)]))
                          }

                          function tR(PP, JP, RP) {
                            if (PP.age += RP, PP.age >= PP.life) return !1;
                            const AP = function(PP) {
                              return 0 === PP.velocityFactors.length ? 1 : MR(PP.velocityFactors, PP.age / PP.life, (JP => PP.velocityFactors[JP].factor), KR)
                            }(PP) * RP;
                            for (let sP = 0; sP < 3; sP++) {
                              var fP;
                              PP.pos[sP] += PP.dir[sP] * AP, PP.dir[sP] += (null !== (fP = JP[sP]) && void 0 !== fP ? fP : 0) * RP
                            }
                            return !0
                          }

                          function bR(PP) {
                            return String(Math.round(1e6 * PP) / 1e6)
                          }

                          function VR(PP) {
                            return `[${PP.map(bR).join(", ")}]`
                          }

                          function ER(PP, JP) {
                            const RP = `${JP}    `;
                            return `[\n${(BR(PP)?PP.map((PP=>{const JP=[`${RP}    timeFraction: ${bR(PP.timeFraction)},`,`${RP}    minColor: ${VR(PP.minColor)},`];return PP.maxColor&&JP.push(`${RP}    maxColor: ${VR(PP.maxColor)},`),`${RP}{\n${JP.join("\n")}\n${RP}},`})):PP.map((PP=>`
                            $ {
                              RP
                            } {
                              color: $ {
                                VR(PP.color)
                              }
                            }, `))).join("\n")}\n${JP}]`
                          }
                          const uR = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            PA = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const JA = .6;

                          function RA(PP, JP) {
                            return `${JP?"song":"sound"}:${PP}`
                          }
                          let AA = {
                              track: null,
                              volume: JA
                            },
                            fA = null,
                            sA = 0,
                            SA = 0;
                          const GA = new Set;

                          function lA(PP) {
                            AA = {
                              ...AA,
                              ...PP
                            }, GA.forEach((PP => {
                              PP()
                            }))
                          }

                          function wA(PP) {
                            AA.track && lA({
                              track: {
                                ...AA.track,
                                ...PP
                              }
                            })
                          }

                          function IA(PP) {
                            const [JP, RP] = (0, AP.useState)((() => PP(AA))), fP = (0, AP.useRef)(PP);
                            return fP.current = PP, (0, AP.useEffect)((() => {
                              const PP = () => {
                                RP((() => fP.current(AA)))
                              };
                              return GA.add(PP), PP(), () => {
                                GA.delete(PP)
                              }
                            }), []), JP
                          }

                          function gA() {
                            sA++;
                            const PP = fA;
                            fA = null, null === PP || void 0 === PP || PP.stop()
                          }

                          function jA(PP, JP) {
                            let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            gA();
                            const fP = sA,
                              {
                                track: sP
                              } = AA,
                              SP = sP && sP.name === PP && sP.isSong === JP ? sP.duration : 0;
                            SA = AP, lA({
                              track: {
                                name: PP,
                                isSong: JP,
                                status: "loading",
                                duration: SP
                              }
                            }), Promise.all([RP.e(286), RP.e(320)]).then((() => RP(44360))).then((RP => {
                              let {
                                playDocsSound: sP
                              } = RP;
                              fP === sA && (fA = sP(PP, JP, AA.volume, AP, {
                                onPlay: PP => {
                                  fP === sA && wA({
                                    status: "playing",
                                    duration: PP
                                  })
                                },
                                onEnd: PP => {
                                  var JP, RP;
                                  fP === sA && (fA = null, PP ? lA({
                                    track: null
                                  }) : (SA = null !== (JP = null === (RP = AA.track) || void 0 === RP ? void 0 : RP.duration) && void 0 !== JP ? JP : 0, wA({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((JP => {
                              console.error(`Could not play docs sound ${PP}`, JP), fP === sA && lA({
                                track: null
                              })
                            }))
                          }

                          function vA() {
                            const {
                              track: PP
                            } = AA;
                            if (!PP) return;
                            if ("playing" === PP.status && fA) return SA = fA.YH(), fA.pause(), void wA({
                              status: "paused"
                            });
                            if ("loading" === PP.status) return gA(), void wA({
                              status: "paused"
                            });
                            if (fA) return void fA.resume();
                            const JP = PP.duration > 0 && SA >= PP.duration - .05;
                            jA(PP.name, PP.isSong, JP ? 0 : SA)
                          }

                          function yA() {
                            var PP;
                            return fA && "playing" === (null === (PP = AA.track) || void 0 === PP ? void 0 : PP.status) ? fA.YH() : SA
                          }

                          function zA(PP) {
                            var JP;
                            null === (JP = fA) || void 0 === JP || JP.setVolume(PP), lA({
                              volume: PP
                            })
                          }

                          function pA() {
                            gA(), SA = 0, lA({
                              track: null
                            })
                          }
                          const xA = (0, AP.createContext)(null);
                          let LA = null;

                          function HA() {
                            const [PP, JP] = (0, AP.useState)(null);
                            return (0, AP.useEffect)((() => {
                              let PP = !1;
                              return LA ??= Promise.all([RP.e(94), RP.e(98), RP.e(95), RP.e(99), RP.e(96), RP.e(97), RP.e(228), RP.e(39), RP.e(293)]).then((() => RP(44357))), LA.then((RP => {
                                PP || JP(RP)
                              }), (PP => {
                                console.error("Could not load the docs gallery's textures", PP), LA = null
                              })), () => {
                                PP = !0
                              }
                            }), []), PP
                          }
                          const ZA = 24,
                            nA = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function DA(PP, JP) {
                            const RP = "skins" === PP ? function(PP, JP) {
                              const RP = cR.find((JP => PP.startsWith(JP.heading)));
                              return RP ? function(PP, JP) {
                                return `${PP}-${JP}`
                              }(RP.prefix, JP) : null
                            }(JP.heading, JP.name) : null;
                            return null === RP ? null : `${NR}/${RP}.webp`
                          }

                          function TA(PP) {
                            let {
                              kind: JP,
                              entry: RP,
                              assets: fP,
                              renderedUrl: SP
                            } = PP;
                            const {
                              name: GP
                            } = RP, [lP, wP] = (0, AP.useState)(!1);
                            if ("icons" === JP && qJ(GP)) return (0, yP.jsx)(ZR.b, {
                              className: "DocsTileIcon",
                              name: GP
                            });
                            let IP = null;
                            var gP;
                            if ("icons" === JP) IP = null !== (gP = null === fP || void 0 === fP ? void 0 : fP.getIngameIconUrl(GP)) && void 0 !== gP ? gP : null;
                            else if ("particles" === JP) {
                              var jP, vP, zP;
                              IP = null !== (jP = null === fP || void 0 === fP ? void 0 : fP.getParticleTextureUrl(null !== (vP = null === (zP = qR(GP)) || void 0 === zP ? void 0 : zP.texture) && void 0 !== vP ? vP : GP)) && void 0 !== jP ? jP : null
                            } else "skins" === JP && (IP = null !== SP && void 0 !== SP ? SP : nA.test(GP) ? `/textures/charSkins/previews/${GP}_preview.png` : null);
                            return !IP || lP ? (0, yP.jsx)(pP, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === JP ? "person" : "image"
                            }) : (0, yP.jsx)("img", {
                              className: sP()("DocsTileImage", {
                                Pixelated: "skins" !== JP
                              }),
                              src: IP,
                              srcSet: IP === SP ? `${IP} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${IP}`), wP(!0)
                              }
                            })
                          }

                          function hA(PP) {
                            let {
                              entry: JP,
                              isSong: RP
                            } = PP;
                            const AP = IA((PP => {
                                let {
                                  track: AP
                                } = PP;
                                return (null === AP || void 0 === AP ? void 0 : AP.name) === JP.name && AP.isSong === RP ? AP.status : null
                              })),
                              fP = null !== AP && "paused" !== AP;
                            return (0, yP.jsxs)("button", {
                              type: "button",
                              id: JP.anchor,
                              className: sP()("DocsSoundTile", {
                                Playing: fP
                              }),
                              "data-docs-track": RA(JP.name, RP),
                              "aria-label": fP ? `Pause ${JP.name}` : `Play ${JP.name}`,
                              onClick: () => {
                                null !== AP ? vA() : jA(JP.name, RP)
                              },
                              children: [(0, yP.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, yP.jsx)(pP, {
                                  name: fP ? "pause" : "play"
                                })
                              }), (0, yP.jsx)("code", {
                                className: "DocsSoundName",
                                children: JP.name
                              }), JP.caption && (0, yP.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: JP.caption
                              })]
                            })
                          }

                          function aA(PP) {
                            let {
                              kind: JP,
                              names: RP,
                              isSongs: fP
                            } = PP;
                            const SP = HA(),
                              [GP, lP] = LP(),
                              wP = !1 === (null === GP || void 0 === GP ? void 0 : GP.failed) ? GP.text : null,
                              IP = (0, AP.useContext)(xA),
                              [gP, jP] = (0, AP.useState)(""),
                              vP = gP.trim().toLowerCase(),
                              zP = vP ? RP.filter((PP => PP.name.toLowerCase().includes(vP))) : RP;
                            return (0, yP.jsxs)("div", {
                              className: "DocsGallery",
                              children: [RP.length > ZA && (0, yP.jsx)(HR, {
                                className: "DocsGalleryFilter",
                                value: gP,
                                placeholder: `Filter ${RP.length} names\u2026`,
                                label: "Filter names",
                                onChange: jP,
                                count: vP ? {
                                  visible: zP.length,
                                  total: RP.length
                                } : null
                              }), (0, yP.jsx)("div", {
                                className: sP()("DocsGalleryGrid", `Kind-${JP}`, {
                                  Songs: fP
                                }),
                                children: zP.map((PP => {
                                  if ("sounds" === JP) return (0, yP.jsx)(hA, {
                                    entry: PP,
                                    isSong: fP
                                  }, PP.anchor);
                                  if (IP && "particles" === JP && qR(PP.name)) return (0, yP.jsxs)("button", {
                                    type: "button",
                                    id: PP.anchor,
                                    className: sP()("DocsTile Previewable", {
                                      Copied: wP === PP.name
                                    }),
                                    title: `Play "${PP.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      IP(PP.name), lP(PP.name)
                                    },
                                    children: [(0, yP.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, yP.jsx)(TA, {
                                        kind: JP,
                                        entry: PP,
                                        assets: SP,
                                        renderedUrl: null
                                      }), (0, yP.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, yP.jsx)(pP, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, yP.jsx)("span", {
                                      className: "DocsTileName",
                                      children: wP === PP.name ? "Copied!" : PP.name
                                    })]
                                  }, PP.anchor);
                                  const RP = DA(JP, PP);
                                  return (0, yP.jsxs)("button", {
                                    type: "button",
                                    id: PP.anchor,
                                    className: sP()("DocsTile", {
                                      Copied: wP === PP.name
                                    }),
                                    title: `Copy "${PP.name}"`,
                                    onClick: () => {
                                      lP(PP.name)
                                    },
                                    children: [(0, yP.jsx)("span", {
                                      className: sP()("DocsTilePreview", {
                                        Rendered: null !== RP
                                      }),
                                      children: (0, yP.jsx)(TA, {
                                        kind: JP,
                                        entry: PP,
                                        assets: SP,
                                        renderedUrl: RP
                                      })
                                    }), (0, yP.jsx)("span", {
                                      className: "DocsTileName",
                                      children: wP === PP.name ? "Copied!" : PP.name
                                    })]
                                  }, PP.anchor)
                                }))
                              })]
                            })
                          }

                          function YA(PP) {
                            let {
                              kind: JP,
                              content: RP,
                              blocks: AP
                            } = PP;
                            return (0, yP.jsx)(yP.Fragment, {
                              children: oR(JP, RP, AP).map(((PP, RP) => "block" === PP.kind ? (0, yP.jsx)(jR, {
                                block: PP.block
                              }, RP) : (0, yP.jsx)(aA, {
                                kind: JP,
                                names: PP.names,
                                isSongs: PP.isSongs
                              }, RP)))
                            })
                          }
                          const iA = [{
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

                          function WA(PP) {
                            let {
                              cards: JP = iA,
                              label: RP = "Start here"
                            } = PP;
                            const fP = (0, AP.useContext)(yJ);
                            return (0, yP.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": RP,
                              children: JP.map((PP => {
                                let {
                                  pageId: JP,
                                  countNoun: RP
                                } = PP;
                                const AP = kP(JP);
                                return (0, yP.jsxs)(SP.d, {
                                  to: QP(fP, AP),
                                  className: "DocsLandingCard",
                                  children: [(0, yP.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, yP.jsx)(pP, {
                                      name: AP.icon
                                    })
                                  }), (0, yP.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: AP.title
                                  }), (0, yP.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: AP.summary
                                  }), RP && (0, yP.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [eP(AP).sections.length, " ", RP]
                                  })]
                                }, JP)
                              }))
                            })
                          }
                          const mA = 240;

                          function OA(PP) {
                            let {
                              faces: JP
                            } = PP;
                            return (0, yP.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, yP.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${JP.top}")`
                                }
                              }), (0, yP.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${JP.left}")`
                                }
                              }), (0, yP.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${JP.right}")`
                                }
                              })]
                            })
                          }

                          function rA(PP) {
                            let {
                              src: JP
                            } = PP;
                            const [RP, fP] = (0, AP.useState)(!1);
                            return RP ? null : (0, yP.jsx)("img", {
                              src: JP,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${JP}`), fP(!0)
                              }
                            })
                          }

                          function XA(PP) {
                            let {
                              kind: JP
                            } = PP;
                            const RP = LR(JP),
                              fP = HA(),
                              SP = (0, GP.s)(),
                              [lP, wP] = (0, AP.useState)(""),
                              [IP, gP] = (0, AP.useState)(null),
                              [jP, vP] = (0, AP.useState)(mA),
                              [zP, xP] = (0, AP.useState)(null),
                              LP = (0, AP.useRef)(null),
                              ZP = lP.trim().toLowerCase();
                            (0, AP.useEffect)((() => {
                              const PP = (0, hP.v)(SP.hash),
                                AP = RP.entries.find((RP => rR(JP, RP.name) === PP));
                              if (AP) LP.current = AP.name, wP(AP.name), gP(null), xP(AP.name);
                              else if (null !== LP.current) {
                                const PP = LP.current;
                                LP.current = null, wP((JP => JP === PP ? "" : JP)), xP(null)
                              }
                            }), [RP, JP, SP.hash, SP.key]), (0, AP.useEffect)((() => {
                              var PP;
                              null !== zP && (null === (PP = document.getElementById(rR(JP, zP))) || void 0 === PP || PP.scrollIntoView({
                                block: "center"
                              }))
                            }), [JP, zP]);
                            const nP = RP.entries.filter((PP => (!ZP || PP.name.toLowerCase().includes(ZP)) && (!IP || PP.variants.includes(IP))));
                            return (0, yP.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [RP.notes.length > 0 && (0, yP.jsx)("div", {
                                className: "DocsProse",
                                children: RP.notes.map((PP => (0, yP.jsx)("p", {
                                  children: PP
                                }, PP)))
                              }), RP.legend.length > 0 && (0, yP.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, yP.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, yP.jsx)("thead", {
                                    children: (0, yP.jsxs)("tr", {
                                      children: [(0, yP.jsx)("th", {
                                        children: "Code"
                                      }), (0, yP.jsx)("th", {
                                        children: "Variant"
                                      }), (0, yP.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, yP.jsx)("tbody", {
                                    children: RP.legend.map((PP => (0, yP.jsxs)("tr", {
                                      children: [(0, yP.jsx)("td", {
                                        children: (0, yP.jsx)("button", {
                                          type: "button",
                                          className: sP()("DocsVariantChip", {
                                            Active: IP === PP.code
                                          }),
                                          "aria-pressed": IP === PP.code,
                                          title: `Show only ${JP} with ${PP.meaning} variants`,
                                          onClick: () => {
                                            gP(IP === PP.code ? null : PP.code)
                                          },
                                          children: PP.code
                                        })
                                      }), (0, yP.jsx)("td", {
                                        children: PP.meaning
                                      }), (0, yP.jsx)("td", {
                                        children: (0, yP.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: PP.usage
                                        })
                                      })]
                                    }, PP.code)))
                                  })]
                                })
                              }), RP.examples.length > 0 && (0, yP.jsx)(TP, {
                                lang: "text",
                                code: RP.examples.join("\n")
                              }), (0, yP.jsx)(HR, {
                                className: "DocsFilterBar",
                                value: lP,
                                placeholder: `Search ${RP.entries.length} ${JP}\u2026`,
                                label: `Search ${JP}`,
                                onChange: PP => {
                                  wP(PP), vP(mA)
                                },
                                count: ZP || IP ? {
                                  visible: nP.length,
                                  total: RP.entries.length
                                } : null,
                                children: IP && (0, yP.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    gP(null)
                                  },
                                  children: [IP, " ", (0, yP.jsx)(pP, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, yP.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: nP.slice(0, jP).map((PP => {
                                  const RP = "blocks" === JP ? null === fP || void 0 === fP ? void 0 : fP.getBlockFaces(PP.name) : null,
                                    AP = fP && !RP ? fP.getItemTextureUrl(PP.name) : null;
                                  return (0, yP.jsxs)("div", {
                                    id: rR(JP, PP.name),
                                    className: sP()("DocsCatalogueTile", {
                                      Linked: PP.name === zP
                                    }),
                                    children: [(0, yP.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [RP && (0, yP.jsx)(OA, {
                                        faces: RP
                                      }), AP && (0, yP.jsx)(rA, {
                                        src: AP
                                      })]
                                    }), (0, yP.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: PP.name
                                    }), PP.variants.length > 0 && (0, yP.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: PP.variants.map((PP => (0, yP.jsx)("span", {
                                        children: PP
                                      }, PP)))
                                    }), (0, yP.jsx)(HP, {
                                      text: PP.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, PP.name)
                                }))
                              }), nP.length > jP && (0, yP.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  vP(nP.length)
                                },
                                children: ["Show all ", nP.length]
                              }), 0 === nP.length && (0, yP.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", JP, " match."]
                              })]
                            })
                          }
                          var oA = RP(6876),
                            NA = RP(798);
                          const cA = .95 * oA.b;

                          function FA(PP) {
                            return /^\s*```/.test(PP)
                          }

                          function kA(PP, JP) {
                            const RP = [
                              []
                            ];
                            let AP = !1;
                            for (const fP of PP.split("\n")) !AP && JP(fP) && RP.at(-1).length > 0 && RP.push([]), FA(fP) && (AP = !AP), RP.at(-1).push(fP);
                            return RP.map((PP => PP.join("\n").trim())).filter(Boolean)
                          }

                          function qA(PP, JP) {
                            const RP = `${"#".repeat(JP)} `,
                              AP = [];
                            let fP = !1;
                            for (const sP of PP.split("\n")) FA(sP) ? fP = !fP : !fP && sP.startsWith(RP) && AP.push(sP.slice(RP.length).trim());
                            return AP
                          }

                          function eA(PP) {
                            return PP.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class dA {
                            constructor(PP, JP) {
                              this.origin = JP, this.pages = void 0, this.partPaths = new Map;
                              const RP = PP.map((PP => {
                                const JP = JP => this.resolveLinks(PP, JP).length,
                                  RP = function(PP, JP) {
                                    const RP = PP.map((PP => JP(PP.markdown) + 2)),
                                      AP = RP.reduce(((PP, JP) => PP + JP), 0),
                                      fP = AP / Math.ceil(AP / cA),
                                      sP = [];
                                    let SP = 0;
                                    return PP.forEach(((PP, JP) => {
                                      const AP = RP[JP];
                                      (0 === sP.length || SP + AP > cA || SP + AP / 2 > fP) && (sP.push([]), SP = 0), sP.at(-1).push(PP), SP += AP
                                    })), sP
                                  }(function(PP, JP) {
                                    return kA(PP, (PP => PP.startsWith("## "))).flatMap((PP => {
                                      var RP;
                                      const AP = null !== (RP = qA(PP, 2)[0]) && void 0 !== RP ? RP : "";
                                      if (JP(PP) <= cA) return [{
                                        markdown: PP,
                                        section: AP
                                      }];
                                      let fP = !1,
                                        sP = "";
                                      return kA(PP, (PP => {
                                        const JP = fP && "" !== PP.trim();
                                        return fP = "" === PP.trim(), JP
                                      })).map((PP => {
                                        var JP;
                                        const RP = qA(PP, 3),
                                          fP = PP.startsWith("### ") ? RP[0] : sP;
                                        return sP = null !== (JP = RP.at(-1)) && void 0 !== JP ? JP : sP, {
                                          markdown: PP,
                                          section: AP || fP
                                        }
                                      }))
                                    }))
                                  }(eA(PP), JP), JP);
                                return {
                                  page: PP,
                                  groups: RP.length > 1 ? RP : []
                                }
                              }));
                              for (const {
                                  page: AP,
                                  groups: fP
                                }
                                of RP) fP.forEach(((PP, JP) => {
                                const RP = (0, oA.r)(AP.slug, JP);
                                for (const fP of PP.flatMap((PP => [...qA(PP.markdown, 2), ...qA(PP.markdown, 3)]))) {
                                  const PP = `${AP.id}#${(0,hP.w)(fP)}`;
                                  this.partPaths.has(PP) || this.partPaths.set(PP, RP)
                                }
                              }));
                              this.pages = RP.map((PP => {
                                let {
                                  page: JP,
                                  groups: RP
                                } = PP;
                                return {
                                  page: JP,
                                  path: (0, oA.n)(JP.slug),
                                  markdown: `# ${JP.title}\n\n${this.resolveLinks(JP,eA(JP))}\n`,
                                  parts: RP.map(((PP, AP) => this.renderPart(JP, PP, AP, RP.length)))
                                }
                              }))
                            }
                            url(PP) {
                              return `${this.origin}${PP}`
                            }
                            getPage(PP) {
                              return this.pages.find((JP => JP.page.id === PP))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((PP => (PP.parts.length > 0 ? PP.parts : [{
                                path: PP.path,
                                label: "",
                                markdown: PP.markdown
                              }]).filter((PP => PP.markdown.length > oA.b))))
                            }
                            markdownUrl(PP, JP) {
                              const RP = JP && this.partPaths.get(`${PP.id}#${JP}`) || (0, oA.n)(PP.slug);
                              return this.url(JP ? `${RP}#${JP}` : RP)
                            }
                            resolveLinks(PP, JP) {
                              return JP.replace(/\]\((#[^)]+)\)/g, ((JP, RP) => {
                                var AP;
                                const fP = null !== (AP = KP(RP)) && void 0 !== AP ? AP : this.samePageTarget(PP, RP);
                                return fP ? `](${this.markdownUrl(fP.page,fP.anchor)})` : JP
                              }))
                            }
                            samePageTarget(PP, JP) {
                              const RP = (0, hP.w)(JP.slice(1));
                              return dP(PP, RP) ? {
                                page: PP,
                                anchor: RP
                              } : null
                            }
                            renderPart(PP, JP, RP, AP) {
                              const fP = function(PP) {
                                  const JP = PP.map((PP => PP.section)).filter(Boolean);
                                  if (0 === JP.length) return "";
                                  const RP = JP[0],
                                    AP = JP.at(-1);
                                  return RP === AP ? RP : `${RP} to ${AP}`
                                }(JP),
                                sP = JP.map((PP => PP.markdown)).join("\n\n"),
                                SP = fP ? `It covers ${fP}. ` : "",
                                GP = `Part ${RP+1} of ${AP} of [${PP.title}](${this.url((0,oA.n)(PP.slug))}). ${SP}[llms.txt](${this.url(oA.f)}) lists every part.`;
                              return {
                                path: (0, oA.r)(PP.slug, RP),
                                label: fP,
                                markdown: `# ${PP.title}, part ${RP+1} of ${AP}\n\n${GP}\n\n${this.resolveLinks(PP,sP)}\n`
                              }
                            }
                            llmsTxt(PP) {
                              const JP = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${KA(oA.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const RP of FP) {
                                JP.push("", `## ${RP.title}`, "");
                                for (const PP of RP.pageIds) {
                                  const RP = this.getPage(PP),
                                    {
                                      page: AP,
                                      parts: fP
                                    } = RP,
                                    sP = `About ${KA(RP.markdown.length)} tokens${fP.length>0?`, in ${fP.length} parts:`:"."}`;
                                  JP.push(`- [${AP.title}](${this.url(RP.path)}): ${AP.summary} ${sP}`), fP.forEach(((PP, RP) => {
                                    JP.push(`  - [Part ${RP+1}${PP.label?`: ${PP.label}`:""}](${this.url(PP.path)})`)
                                  }))
                                }
                              }
                              return JP.push("", "## Optional", "", `- [Every page in one file](${this.url(oA.e)}): About ${KA(PP.length)} tokens, for a model with a large context window.`, ""), JP.join("\n")
                            }
                            llmsFullTxt() {
                              return FP.flatMap((PP => PP.pageIds.map((PP => this.getPage(PP).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const PP = this.llmsFullTxt(),
                                JP = this.llmsTxt(PP),
                                RP = new Map([
                                  [oA.l, JP],
                                  [oA.f, JP],
                                  [oA.e, PP]
                                ]);
                              for (const AP of this.pages) {
                                RP.set(AP.path, AP.markdown);
                                for (const PP of AP.parts) RP.set(PP.path, PP.markdown)
                              }
                              return RP
                            }
                          }

                          function KA(PP) {
                            return `${Math.max(1,Math.round(PP/4e3))}K`
                          }
                          let BA = null;

                          function QA() {
                            return BA ??= new dA(cP, NA.b), BA
                          }
                          var CA = RP(6882);
                          const MA = [CA.c, CA.l];

                          function UA(PP) {
                            return QA().getPage(PP.id).parts.length > 0 ? `Read ${oA.j}, then the parts of the Bloxd Code API's ${PP.title} page it lists, so I can ask questions about it.` : `Read ${NA.b}${(0,oA.n)(PP.slug)} so I can ask questions about it. ${CA.i}`
                          }

                          function tA(PP) {
                            let {
                              page: JP
                            } = PP;
                            const [RP, AP] = LP();
                            return (0, yP.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, yP.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  AP(QA().getPage(JP.id).markdown)
                                },
                                children: [(0, yP.jsx)(pP, {
                                  name: !1 === (null === RP || void 0 === RP ? void 0 : RP.failed) ? "check" : "copy"
                                }), (0, yP.jsx)("span", {
                                  children: RP ? RP.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), MA.map((PP => (0, yP.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, CA.b)(PP, UA(JP)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, yP.jsx)(pP, {
                                  name: "external-link"
                                }), (0, yP.jsxs)("span", {
                                  children: ["Open in ", PP.name]
                                })]
                              }, PP.name)))]
                            })
                          }
                          var bA = RP(6888);

                          function VA(PP) {
                            let {
                              label: JP,
                              min: RP,
                              max: AP,
                              step: fP,
                              low: sP,
                              high: SP,
                              onChange: GP
                            } = PP;
                            return (0, yP.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, yP.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, yP.jsx)("span", {
                                  children: JP
                                }), (0, yP.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: sP === SP ? sP : `${sP}\u2013${SP}`
                                })]
                              }), (0, yP.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, yP.jsx)("input", {
                                  type: "range",
                                  min: RP,
                                  max: AP,
                                  step: fP,
                                  value: Math.min(AP, sP),
                                  "aria-label": `Minimum ${JP.toLowerCase()}`,
                                  onChange: PP => {
                                    const JP = Number(PP.target.value);
                                    GP(JP, Math.max(JP, SP))
                                  }
                                }), (0, yP.jsx)("input", {
                                  type: "range",
                                  min: RP,
                                  max: AP,
                                  step: fP,
                                  value: Math.min(AP, SP),
                                  "aria-label": `Maximum ${JP.toLowerCase()}`,
                                  onChange: PP => {
                                    const JP = Number(PP.target.value);
                                    GP(Math.min(JP, sP), JP)
                                  }
                                })]
                              })]
                            })
                          }

                          function EA(PP) {
                            let {
                              label: JP,
                              min: RP,
                              max: AP,
                              step: fP,
                              value: sP,
                              onChange: SP,
                              format: GP = String
                            } = PP;
                            return (0, yP.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, yP.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, yP.jsx)("span", {
                                  children: JP
                                }), (0, yP.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: GP(sP)
                                })]
                              }), (0, yP.jsx)("input", {
                                type: "range",
                                min: RP,
                                max: AP,
                                step: fP,
                                value: Math.min(AP, Math.max(RP, sP)),
                                "aria-label": JP,
                                onChange: PP => {
                                  SP(Number(PP.target.value))
                                }
                              })]
                            })
                          }

                          function uA(PP) {
                            let {
                              opts: JP,
                              onChange: RP
                            } = PP;
                            const AP = JP.colorGradients;
                            if (!BR(AP)) return (0, yP.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, yP.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, yP.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, yP.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: AP.map(((PP, JP) => (0, yP.jsx)("input", {
                                  type: "color",
                                  value: (0, bA.f)(PP.color),
                                  "aria-label": `Colour ${JP+1}`,
                                  onChange: PP => {
                                    const fP = [...AP];
                                    fP[JP] = {
                                      color: (0, bA.c)(PP.target.value)
                                    }, RP(fP)
                                  }
                                }, JP)))
                              })]
                            });
                            const fP = (PP, JP) => {
                              const fP = [...AP];
                              fP[PP] = JP, RP(fP)
                            };
                            return (0, yP.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, yP.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, yP.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, yP.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), AP.map(((PP, JP) => {
                                var RP;
                                const AP = null !== (RP = PP.maxColor) && void 0 !== RP ? RP : PP.minColor;
                                return (0, yP.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, yP.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * PP.timeFraction), "%"]
                                  }), (0, yP.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,bA.f)(PP.minColor)}, ${(0,bA.f)(AP)})`
                                    }
                                  }), (0, yP.jsx)("input", {
                                    type: "color",
                                    value: (0, bA.f)(PP.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*PP.timeFraction)}%`,
                                    onChange: RP => {
                                      fP(JP, {
                                        ...PP,
                                        minColor: [...(0, bA.c)(RP.target.value), PP.minColor[3]]
                                      })
                                    }
                                  }), (0, yP.jsx)("input", {
                                    type: "color",
                                    value: (0, bA.f)(AP),
                                    "aria-label": `Maximum colour at ${Math.round(100*PP.timeFraction)}%`,
                                    onChange: RP => {
                                      fP(JP, {
                                        ...PP,
                                        maxColor: [...(0, bA.c)(RP.target.value), AP[3]]
                                      })
                                    }
                                  })]
                                }, JP)
                              }))]
                            })
                          }
                          const Pf = [-.5, -.5, -.5],
                            Jf = [.5, .5, .5],
                            Rf = [0, 1, 2, 3, 4, 5, 6, 7].map((PP => [1 & PP ? Jf[0] : Pf[0], 2 & PP ? Jf[1] : Pf[1], 4 & PP ? Jf[2] : Pf[2]]));class Af {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(PP, JP, RP, AP) {
                              const fP = Math.round(31 * JP),
                                sP = Math.round(31 * RP),
                                SP = Math.round(31 * AP),
                                GP = `${fP}|${sP}|${SP}`;
                              let lP = this.tints.get(PP);
                              (!lP || lP.size > 2e3) && (lP = new Map, this.tints.set(PP, lP));
                              let wP = lP.get(GP);
                              if (wP) return wP;
                              wP = document.createElement("canvas"), wP.width = PP.naturalWidth || 16, wP.height = PP.naturalHeight || 16;
                              const IP = wP.getContext("2d");
                              return IP ? (IP.imageSmoothingEnabled = !1, IP.drawImage(PP, 0, 0, wP.width, wP.height), IP.globalCompositeOperation = "multiply", IP.fillStyle = `rgb(${fP/31*255}, ${sP/31*255}, ${SP/31*255})`, IP.fillRect(0, 0, wP.width, wP.height), IP.globalCompositeOperation = "destination-in", IP.drawImage(PP, 0, 0, wP.width, wP.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), lP.set(GP, wP), wP
                            }
                          }

                          function ff(PP) {
                            let {
                              opts: JP,
                              textureUrl: RP,
                              burst: fP,
                              paused: sP
                            } = PP;
                            const SP = (0, AP.useRef)(null),
                              GP = (0, AP.useRef)(JP);
                            GP.current = JP;
                            const lP = (0, AP.useRef)(sP);
                            lP.current = sP;
                            const wP = (0, AP.useRef)(null),
                              IP = (0, AP.useRef)(null),
                              gP = (0, AP.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(PP) {
                                let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const RP = [-.5, -.5, -.5],
                                  AP = [.5, .5, .5];
                                let fP = .5;
                                for (let sP = 0; sP < 40; sP++) {
                                  const sP = CR(PP, RP, AP, JP),
                                    SP = Math.max(sP.life / 30, .001);
                                  for (; tR(sP, PP.gravity, SP);) fP = Math.max(fP, Math.hypot(sP.pos[0], sP.pos[1], sP.pos[2]) + sP.size / 2)
                                }
                                return fP
                              }(JP)))), [JP]),
                              jP = (0, AP.useRef)(gP);
                            return jP.current = gP, (0, AP.useEffect)((() => {
                              if (wP.current = null, !RP) return;
                              const PP = new Image;
                              let JP = !1;
                              return PP.onload = () => {
                                JP || (wP.current = PP)
                              }, PP.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${RP}`)
                              }, PP.src = RP, () => {
                                JP = !0
                              }
                            }), [RP]), (0, AP.useEffect)((() => {
                              var PP;
                              null === (PP = IP.current) || void 0 === PP || PP.call(IP)
                            }), [JP, fP]), (0, AP.useEffect)((() => {
                              const PP = SP.current,
                                JP = null === PP || void 0 === PP ? void 0 : PP.getContext("2d");
                              if (!PP || !JP) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const RP = new Af;
                              let AP = [],
                                fP = 0,
                                sP = -.7,
                                gP = jP.current,
                                vP = performance.now(),
                                yP = 0,
                                zP = !0,
                                pP = null;
                              const xP = () => {
                                const PP = GP.current,
                                  JP = Math.min(400, Math.max(0, Math.ceil(PP.manualEmitCount)));
                                AP = [];
                                for (let RP = 0; RP < JP; RP++) AP.push(CR(PP, Pf, Jf, Math.random));
                                fP = 0
                              };
                              IP.current = xP, xP();
                              const LP = SP => {
                                yP = requestAnimationFrame(LP);
                                const IP = Math.min(.05, (SP - vP) / 1e3);
                                if (vP = SP, !zP) return;
                                const HP = window.devicePixelRatio || 1,
                                  ZP = Math.round(PP.clientWidth * HP),
                                  nP = Math.round(PP.clientHeight * HP);
                                if (0 === ZP || 0 === nP) return;
                                PP.width === ZP && PP.height === nP || (PP.width = ZP, PP.height = nP);
                                const DP = GP.current;
                                null === pP && (sP += .18 * IP), gP += (jP.current - gP) * Math.min(1, 4 * IP);
                                const TP = .6 * IP;
                                AP = AP.filter((PP => tR(PP, DP.gravity, TP))), 0 !== AP.length || lP.current || (fP += IP, fP > .6 && xP());
                                const hP = function(PP, JP, RP, AP) {
                                  const fP = 3.2 * AP,
                                    sP = .44 * Math.min(PP, JP) * fP / AP,
                                    SP = Math.cos(RP),
                                    GP = Math.sin(RP),
                                    lP = Math.cos(.42),
                                    wP = Math.sin(.42);
                                  return (RP, AP, IP) => {
                                    const gP = RP * GP + IP * SP,
                                      jP = fP - (AP * wP + gP * lP);
                                    if (jP < .05) return null;
                                    const vP = sP / jP;
                                    return {
                                      x: PP / 2 + (RP * SP - IP * GP) * vP,
                                      y: JP / 2 - (AP * lP - gP * wP) * vP,
                                      scale: vP,
                                      depth: jP
                                    }
                                  }
                                }(ZP, nP, sP, gP);
                                ! function(PP, JP, RP, AP, fP) {
                                  const sP = PP.createLinearGradient(0, 0, 0, RP);
                                  sP.addColorStop(0, "#23262d"), sP.addColorStop(1, "#16181c"), PP.globalCompositeOperation = "source-over", PP.globalAlpha = 1, PP.fillStyle = sP, PP.fillRect(0, 0, JP, RP);
                                  const SP = (JP, RP) => {
                                      const fP = AP(JP[0], JP[1], JP[2]),
                                        sP = AP(RP[0], RP[1], RP[2]);
                                      fP && sP && (PP.beginPath(), PP.moveTo(fP.x, fP.y), PP.lineTo(sP.x, sP.y), PP.stroke())
                                    },
                                    GP = Math.ceil(fP) + 1,
                                    lP = Pf[1];
                                  PP.lineWidth = 1, PP.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let wP = -GP; wP <= GP; wP++) SP([wP + .5, lP, .5 - GP], [wP + .5, lP, GP + .5]), SP([.5 - GP, lP, wP + .5], [GP + .5, lP, wP + .5]);
                                  PP.strokeStyle = "rgba(255, 255, 255, 0.28)", PP.setLineDash([4, 4]);
                                  for (const wP of Rf)
                                    for (const PP of Rf) {
                                      const JP = [0, 1, 2].filter((JP => wP[JP] !== PP[JP]));
                                      1 === JP.length && wP[JP[0]] < PP[JP[0]] && SP(wP, PP)
                                    }
                                  PP.setLineDash([])
                                }(JP, ZP, nP, hP, gP);
                                const aP = wP.current,
                                  YP = AP.map((PP => ({
                                    particle: PP,
                                    at: hP(PP.pos[0], PP.pos[1], PP.pos[2])
                                  }))).filter((PP => null !== PP.at)).sort(((PP, JP) => JP.at.depth - PP.at.depth));
                                JP.imageSmoothingEnabled = !1;
                                for (const PP of function(PP) {
                                    switch (PP) {
                                      case kR.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case kR.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case kR.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case kR.g.MultiplyAdd:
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
                                  }(DP.blendMode)) {
                                  JP.globalCompositeOperation = PP.operation;
                                  for (const {
                                      particle: AP,
                                      at: fP
                                    }
                                    of YP) {
                                    const [sP, SP, GP, lP] = UR(AP), wP = Math.max(1, AP.size * fP.scale);
                                    JP.globalAlpha = PP.usesAlpha ? Math.min(1, Math.max(0, lP)) : 1, aP ? JP.drawImage(RP.get(aP, sP, SP, GP), fP.x - wP / 2, fP.y - wP / 2, wP, wP) : (JP.fillStyle = `rgb(${255*sP}, ${255*SP}, ${255*GP})`, JP.fillRect(fP.x - wP / 2, fP.y - wP / 2, wP, wP))
                                  }
                                }
                                JP.globalCompositeOperation = "source-over", JP.globalAlpha = 1
                              };
                              yP = requestAnimationFrame(LP);
                              const HP = new IntersectionObserver((PP => {
                                let [JP] = PP;
                                zP = JP.isIntersecting
                              }));
                              HP.observe(PP);
                              const ZP = JP => {
                                  pP = JP.clientX, PP.setPointerCapture(JP.pointerId)
                                },
                                nP = PP => {
                                  null !== pP && (sP += .01 * (PP.clientX - pP), pP = PP.clientX)
                                },
                                DP = () => {
                                  pP = null
                                };
                              return PP.addEventListener("pointerdown", ZP), PP.addEventListener("pointermove", nP), PP.addEventListener("pointerup", DP), PP.addEventListener("pointercancel", DP), () => {
                                cancelAnimationFrame(yP), HP.disconnect(), IP.current = null, PP.removeEventListener("pointerdown", ZP), PP.removeEventListener("pointermove", nP), PP.removeEventListener("pointerup", DP), PP.removeEventListener("pointercancel", DP)
                              }
                            }), []), (0, yP.jsx)("canvas", {
                              ref: SP,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${JP.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const sf = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Sf = [{
                              mode: kR.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: kR.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: kR.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: kR.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: kR.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Gf = (0, AP.forwardRef)((function(PP, JP) {
                              var RP, fP;
                              let {
                                textures: SP
                              } = PP;
                              const GP = HA(),
                                lP = (0, AP.useRef)(null),
                                [wP, IP] = (0, AP.useState)(eR),
                                [gP, jP] = (0, AP.useState)("example"),
                                [vP, zP] = (0, AP.useState)(0),
                                [xP, LP] = (0, AP.useState)(!1),
                                ZP = PP => {
                                  const JP = "example" === PP ? eR : qR(PP);
                                  JP && (IP(JP), jP(PP))
                                };
                              (0, AP.useImperativeHandle)(JP, (() => ({
                                preview: PP => {
                                  var JP;
                                  ZP(PP), null === (JP = lP.current) || void 0 === JP || JP.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const nP = PP => {
                                  IP({
                                    ...wP,
                                    ...PP
                                  }), jP(null)
                                },
                                DP = function(PP, JP) {
                                  if (null !== JP) return `${uR}    presetId: "${JP}",\n${PA}\n})`;
                                  const RP = PP.velocityGradients.map((PP => `        {\n            timeFraction: ${bR(PP.timeFraction)},\n            factor: ${bR(PP.factor)},\n            factor2: ${bR(PP.factor2)},\n        },`)),
                                    AP = [`    dir1: ${VR(PP.dir1)},`, `    dir2: ${VR(PP.dir2)},`, PA, `    texture: "${PP.texture}",`, `    minLifeTime: ${bR(PP.minLifeTime)},`, `    maxLifeTime: ${bR(PP.maxLifeTime)},`, `    minEmitPower: ${bR(PP.minEmitPower)},`, `    maxEmitPower: ${bR(PP.maxEmitPower)},`, `    minSize: ${bR(PP.minSize)},`, `    maxSize: ${bR(PP.maxSize)},`, `    manualEmitCount: ${bR(PP.manualEmitCount)},`, `    gravity: ${VR(PP.gravity)},`, `    colorGradients: ${ER(PP.colorGradients,"    ")},`, `    velocityGradients: ${RP.length>0?`[\n${RP.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${bR(PP.blendMode)},`];
                                  return void 0 !== PP.hideDist && AP.push(`    hideDist: ${bR(PP.hideDist)},`), `${uR}${AP.join("\n")}\n})`
                                }(wP, null === gP || "example" === gP ? null : gP),
                                hP = SP.includes(wP.texture) ? SP : [...SP, wP.texture];
                              return (0, yP.jsxs)("section", {
                                ref: lP,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, yP.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, yP.jsxs)("div", {
                                    children: [(0, yP.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, yP.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, yP.jsx)(HP, {
                                    text: DP,
                                    label: "Copy code"
                                  })]
                                }), (0, yP.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, yP.jsx)("button", {
                                    type: "button",
                                    className: sP()("DocsVariantChip", {
                                      Active: "example" === gP
                                    }),
                                    onClick: () => {
                                      ZP("example")
                                    },
                                    children: "Example"
                                  }), sf.filter((PP => null !== qR(PP))).map((PP => (0, yP.jsx)("button", {
                                    type: "button",
                                    className: sP()("DocsVariantChip", {
                                      Active: gP === PP
                                    }),
                                    onClick: () => {
                                      ZP(PP)
                                    },
                                    children: PP
                                  }, PP))), (0, yP.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== gP && void 0 !== gP ? gP : "custom",
                                    "aria-label": "Preset",
                                    onChange: PP => {
                                      ZP(PP.target.value)
                                    },
                                    children: [(0, yP.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === gP && (0, yP.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), FR.b.map((PP => (0, yP.jsx)("option", {
                                      value: PP,
                                      children: PP
                                    }, PP)))]
                                  })]
                                }), (0, yP.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, yP.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, yP.jsx)(ff, {
                                      opts: wP,
                                      textureUrl: null !== (RP = null === GP || void 0 === GP ? void 0 : GP.getParticleTextureUrl(wP.texture)) && void 0 !== RP ? RP : null,
                                      burst: vP,
                                      paused: xP
                                    }), (0, yP.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, yP.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          zP(vP + 1)
                                        },
                                        children: [(0, yP.jsx)(pP, {
                                          name: "replay"
                                        }), (0, yP.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, yP.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": xP,
                                        onClick: () => {
                                          LP(!xP)
                                        },
                                        children: [(0, yP.jsx)(pP, {
                                          name: xP ? "play" : "pause"
                                        }), (0, yP.jsx)("span", {
                                          children: xP ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, yP.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, yP.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, yP.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, yP.jsx)("span", {
                                          children: "Texture"
                                        }), (0, yP.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: wP.texture
                                        })]
                                      }), (0, yP.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: hP.map((PP => {
                                          var JP;
                                          const RP = null !== (JP = null === GP || void 0 === GP ? void 0 : GP.getParticleTextureUrl(PP)) && void 0 !== JP ? JP : null;
                                          return (0, yP.jsx)("button", {
                                            type: "button",
                                            className: sP()("DocsParticleTexture", {
                                              Active: wP.texture === PP
                                            }),
                                            title: PP,
                                            "aria-label": PP,
                                            "aria-pressed": wP.texture === PP,
                                            onClick: () => {
                                              nP({
                                                texture: PP
                                              })
                                            },
                                            children: RP ? (0, yP.jsx)("img", {
                                              src: RP,
                                              alt: ""
                                            }) : (0, yP.jsx)(pP, {
                                              name: "image"
                                            })
                                          }, PP)
                                        }))
                                      })]
                                    }), (0, yP.jsx)(EA, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: wP.manualEmitCount,
                                      onChange: PP => {
                                        nP({
                                          manualEmitCount: PP
                                        })
                                      }
                                    }), (0, yP.jsx)(VA, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: wP.minLifeTime,
                                      high: wP.maxLifeTime,
                                      onChange: (PP, JP) => {
                                        nP({
                                          minLifeTime: PP,
                                          maxLifeTime: JP
                                        })
                                      }
                                    }), (0, yP.jsx)(VA, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: wP.minEmitPower,
                                      high: wP.maxEmitPower,
                                      onChange: (PP, JP) => {
                                        nP({
                                          minEmitPower: PP,
                                          maxEmitPower: JP
                                        })
                                      }
                                    }), (0, yP.jsx)(VA, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: wP.minSize,
                                      high: wP.maxSize,
                                      onChange: (PP, JP) => {
                                        nP({
                                          minSize: PP,
                                          maxSize: JP
                                        })
                                      }
                                    }), (0, yP.jsx)(EA, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (fP = wP.gravity[1]) && void 0 !== fP ? fP : 0,
                                      onChange: PP => {
                                        var JP, RP;
                                        nP({
                                          gravity: [null !== (JP = wP.gravity[0]) && void 0 !== JP ? JP : 0, PP, null !== (RP = wP.gravity[2]) && void 0 !== RP ? RP : 0]
                                        })
                                      }
                                    }), (0, yP.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, yP.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, yP.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, yP.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: wP.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: PP => {
                                          nP({
                                            blendMode: Number(PP.target.value)
                                          })
                                        },
                                        children: Sf.map((PP => {
                                          let {
                                            mode: JP,
                                            label: RP
                                          } = PP;
                                          return (0, yP.jsx)("option", {
                                            value: JP,
                                            children: RP
                                          }, JP)
                                        }))
                                      })]
                                    }), (0, yP.jsx)(uA, {
                                      opts: wP,
                                      onChange: PP => {
                                        nP({
                                          colorGradients: PP
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, yP.jsx)(TP, {
                                  code: DP,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var lf = RP(6105),
                            wf = RP(2359);

                          function If(PP, JP) {
                            return PP ? lf.d.includes(JP) ? PP.getIngameIconUrl(JP) : PP.getItemIconUrl(JP) : null
                          }

                          function gf(PP) {
                            var JP, RP, AP;
                            let {
                              part: fP,
                              assets: SP
                            } = PP;
                            const GP = If(SP, fP.icon),
                              lP = null !== (JP = null === (RP = fP.style) || void 0 === RP ? void 0 : RP.fontSize) && void 0 !== JP ? JP : "1.8em",
                              wP = (0, FJ.ic)(fP.style);
                            return (0, yP.jsxs)("span", {
                              className: sP()("DocsBloxdTextIcon", {
                                Missing: !GP
                              }),
                              style: {
                                width: lP,
                                height: lP,
                                opacity: null === (AP = fP.style) || void 0 === AP ? void 0 : AP.opacity
                              },
                              title: GP ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [GP && wP && (0, yP.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: wP,
                                  maskImage: `url("${GP}")`,
                                  WebkitMaskImage: `url("${GP}")`
                                }
                              }), GP ? (0, yP.jsx)("img", {
                                src: GP,
                                alt: "",
                                className: sP()({
                                  Tinted: wP
                                })
                              }) : (0, yP.jsx)(pP, {
                                name: "image"
                              })]
                            })
                          }

                          function jf(PP) {
                            let {
                              parts: JP,
                              className: RP
                            } = PP;
                            const AP = HA(),
                              fP = [];
                            let SP = [];
                            const GP = PP => {
                              SP.length > 0 && (fP.push((0, yP.jsx)(wf.d, {
                                text: SP
                              }, `run-${PP}`)), SP = [])
                            };
                            return JP.forEach(((PP, JP) => {
                              "icon" !== KJ(PP) || qJ(PP.icon) ? SP.push(PP) : (GP(JP), fP.push((0, yP.jsx)(gf, {
                                part: PP,
                                assets: AP
                              }, `icon-${JP}`)))
                            })), GP(JP.length), (0, yP.jsx)("div", {
                              className: sP()("DocsStyledTextPreview", RP),
                              children: fP
                            })
                          }
                          const vf = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let yf = null;

                          function zf(PP) {
                            if (yf ??= document.createElement("canvas").getContext("2d"), !yf) return "#000000";
                            yf.fillStyle = "#000000", yf.fillStyle = PP;
                            const JP = yf.fillStyle;
                            return JP.startsWith("#") ? JP : "#000000"
                          }

                          function pf(PP) {
                            let {
                              value: JP,
                              label: RP,
                              onChange: AP
                            } = PP;
                            return (0, yP.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, yP.jsx)("input", {
                                type: "color",
                                value: zf(JP),
                                "aria-label": `${RP} picker`,
                                onChange: PP => {
                                  AP(PP.target.value)
                                }
                              }), (0, yP.jsx)("input", {
                                type: "text",
                                value: JP,
                                placeholder: "#ffb914 or gold",
                                "aria-label": RP,
                                spellCheck: !1,
                                onChange: PP => {
                                  AP(PP.target.value)
                                }
                              })]
                            })
                          }

                          function xf(PP) {
                            let {
                              value: JP,
                              fontAwesomeIcons: RP,
                              onChange: fP
                            } = PP;
                            const SP = HA(),
                              [GP, lP] = (0, AP.useState)(qJ(JP) ? "fontAwesome" : "bloxd"),
                              [wP, IP] = (0, AP.useState)(""),
                              gP = wP.trim().toLowerCase(),
                              jP = "bloxd" === GP ? lf.d : RP,
                              vP = gP ? jP.filter((PP => PP.toLowerCase().includes(gP))) : jP;
                            return (0, yP.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, yP.jsx)("input", {
                                type: "text",
                                value: JP,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: PP => {
                                  fP(PP.target.value)
                                }
                              }), (0, yP.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, yP.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((PP => (0, yP.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": GP === PP,
                                    className: sP()("DocsVariantChip", {
                                      Active: GP === PP
                                    }),
                                    onClick: () => {
                                      lP(PP)
                                    },
                                    children: "bloxd" === PP ? `Bloxd icons (${lf.d.length})` : `Font Awesome (${RP.length})`
                                  }, PP))), (0, yP.jsx)("input", {
                                    type: "search",
                                    value: wP,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: PP => {
                                      IP(PP.target.value)
                                    }
                                  })
                                ]
                              }), (0, yP.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [vP.map((PP => {
                                  const RP = "bloxd" === GP ? If(SP, PP) : null;
                                  return (0, yP.jsx)("button", {
                                    type: "button",
                                    title: PP,
                                    "aria-label": PP,
                                    "aria-pressed": PP === JP,
                                    className: sP()("DocsIconPickerOption", {
                                      Active: PP === JP
                                    }),
                                    onClick: () => {
                                      fP(PP)
                                    },
                                    children: "fontAwesome" === GP ? (0, yP.jsx)(ZR.b, {
                                      name: PP
                                    }) : RP ? (0, yP.jsx)("img", {
                                      src: RP,
                                      alt: ""
                                    }) : (0, yP.jsx)(pP, {
                                      name: "image"
                                    })
                                  }, PP)
                                })), 0 === vP.length && (0, yP.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", wP, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Lf(PP) {
                            let {
                              property: JP,
                              value: RP,
                              fontAwesomeIcons: AP,
                              onChange: fP
                            } = PP;
                            const {
                              field: sP,
                              label: SP
                            } = JP, GP = PP => "" !== PP || JP.isRequired ? PP : void 0;
                            switch (sP.kind) {
                              case "text":
                                return sP.multiline ? (0, yP.jsx)("textarea", {
                                  value: String(null !== RP && void 0 !== RP ? RP : ""),
                                  rows: 2,
                                  "aria-label": SP,
                                  onChange: PP => {
                                    fP(PP.target.value)
                                  }
                                }) : (0, yP.jsx)("input", {
                                  type: "text",
                                  value: String(null !== RP && void 0 !== RP ? RP : ""),
                                  "aria-label": SP,
                                  onChange: PP => {
                                    fP(GP(PP.target.value))
                                  }
                                });
                              case "size":
                                return (0, yP.jsx)("input", {
                                  type: "text",
                                  value: String(null !== RP && void 0 !== RP ? RP : ""),
                                  placeholder: JP.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": SP,
                                  spellCheck: !1,
                                  onChange: PP => {
                                    fP(GP(PP.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, yP.jsx)(pf, {
                                  value: String(null !== RP && void 0 !== RP ? RP : ""),
                                  label: SP,
                                  onChange: PP => {
                                    fP(GP(PP))
                                  }
                                });
                              case "colours": {
                                const PP = Array.isArray(RP) ? RP : [],
                                  JP = PP => {
                                    fP(PP.length > 0 ? PP : void 0)
                                  };
                                return (0, yP.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [PP.map(((RP, AP) => (0, yP.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, yP.jsx)(pf, {
                                      value: RP,
                                      label: `${SP} ${AP+1}`,
                                      onChange: RP => {
                                        JP(PP.map(((PP, JP) => JP === AP ? RP : PP)))
                                      }
                                    }), (0, yP.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${AP+1}`,
                                      onClick: () => {
                                        JP(PP.filter(((PP, JP) => JP !== AP)))
                                      },
                                      children: (0, yP.jsx)(pP, {
                                        name: "cross"
                                      })
                                    })]
                                  }, AP))), (0, yP.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var RP;
                                      JP([...PP, null !== (RP = PP.at(-1)) && void 0 !== RP ? RP : "#ffffff"])
                                    },
                                    children: [(0, yP.jsx)(pP, {
                                      name: "plus"
                                    }), 0 === PP.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var lP;
                                const PP = "number" === typeof RP ? RP : Number(null !== (lP = JP.defaultText) && void 0 !== lP ? lP : 0);
                                return (0, yP.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, yP.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: PP,
                                    "aria-label": SP,
                                    onChange: PP => {
                                      fP(Number(PP.target.value))
                                    }
                                  }), (0, yP.jsx)("output", {
                                    children: PP.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, yP.jsxs)("select", {
                                  value: String(null !== RP && void 0 !== RP ? RP : ""),
                                  "aria-label": SP,
                                  onChange: PP => {
                                    fP(GP(PP.target.value))
                                  },
                                  children: [!JP.isRequired && (0, yP.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", JP.defaultText, ")"]
                                  }), sP.options.map((PP => (0, yP.jsx)("option", {
                                    value: PP,
                                    children: PP
                                  }, PP)))]
                                });
                              case "icon":
                                return (0, yP.jsx)(xf, {
                                  value: String(null !== RP && void 0 !== RP ? RP : ""),
                                  fontAwesomeIcons: AP,
                                  onChange: fP
                                })
                            }
                          }

                          function Hf(PP) {
                            let JP;
                            try {
                              JP = JSON.parse(PP)
                            } catch (RP) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${RP.message}`
                              }
                            }
                            return RR(JP) ? {
                              part: JP,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Zf(PP) {
                            let {
                              parts: JP,
                              index: RP,
                              fontAwesomeIcons: fP,
                              onChange: sP,
                              WK: SP,
                              onClose: GP
                            } = PP;
                            const lP = (0, AP.useContext)(zJ),
                              IP = (0, AP.useRef)(null),
                              gP = JP[RP],
                              jP = KJ(gP),
                              [vP, zP] = (0, AP.useState)((() => JSON.stringify(gP, null, 2))),
                              xP = (0, AP.useMemo)((() => "other" === jP ? Hf(vP).error : null), [jP, vP]);
                            (0, AP.useEffect)((() => {
                              var PP;
                              null === (PP = IP.current) || void 0 === PP || PP.focus()
                            }), []);
                            const LP = (0, yP.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: PP => {
                                PP.target === PP.currentTarget && GP()
                              },
                              children: (0, yP.jsxs)("div", {
                                ref: IP,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${RP+1}: ${eJ[jP]}`,
                                tabIndex: -1,
                                onKeyDown: PP => {
                                  "Escape" === PP.key ? (PP.stopPropagation(), GP()) : "Tab" === PP.key && IP.current && function(PP, JP) {
                                    const RP = Array.from(PP.querySelectorAll(vJ.b)),
                                      AP = RP[0],
                                      fP = RP.at(-1);
                                    if (!AP || !fP) return;
                                    const sP = document.activeElement;
                                    !JP.shiftKey || sP !== AP && sP !== PP ? JP.shiftKey || sP !== fP || (JP.preventDefault(), AP.focus()) : (JP.preventDefault(), fP.focus())
                                  }(IP.current, PP)
                                },
                                children: [(0, yP.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, yP.jsxs)("div", {
                                    children: [(0, yP.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", RP + 1]
                                    }), (0, yP.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: eJ[jP]
                                    })]
                                  }), (0, yP.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: GP,
                                    children: (0, yP.jsx)(pP, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, yP.jsx)(jf, {
                                  parts: JP,
                                  className: "DocsTextDialogPreview"
                                }), (0, yP.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === jP ? (0, yP.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, yP.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, yP.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: vP,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: PP => {
                                        zP(PP.target.value);
                                        const JP = Hf(PP.target.value);
                                        null !== JP.part && sP(JP.part)
                                      }
                                    }), xP && (0, yP.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: xP
                                    })]
                                  }) : QJ[jP].map((PP => {
                                    const JP = MJ(gP, PP.path),
                                      RP = PP.isRequired ? JSON.stringify(tJ(gP, PP.path)) === JSON.stringify(gP) : void 0 === JP;
                                    return (0, yP.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, yP.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, yP.jsx)("span", {
                                          children: PP.label
                                        }), (0, yP.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: RP,
                                          "aria-label": `Reset ${PP.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            sP(tJ(gP, PP.path))
                                          },
                                          children: [(0, yP.jsx)(pP, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, yP.jsx)(Lf, {
                                        property: PP,
                                        value: JP,
                                        fontAwesomeIcons: fP,
                                        onChange: JP => {
                                          sP(UJ(gP, PP.path, JP))
                                        }
                                      }), !PP.isRequired && (0, yP.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", PP.defaultText]
                                      })]
                                    }, PP.path.join("."))
                                  }))
                                }), (0, yP.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, yP.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: SP,
                                    children: [(0, yP.jsx)(pP, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, yP.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: GP,
                                    children: "Done"
                                  })]
                                }), (0, yP.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: vf.map((PP => (0, yP.jsx)("option", {
                                    value: PP
                                  }, PP)))
                                })]
                              })
                            });
                            return lP ? (0, wP.createPortal)(LP, lP) : LP
                          }
                          const nf = [{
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
                            Df = Object.keys(dJ);

                          function Tf(PP) {
                            let {
                              fontAwesomeIcons: JP
                            } = PP;
                            const [RP, fP] = (0, AP.useState)(nf[0].parts), [SP, GP] = (0, AP.useState)((() => uJ(nf[0].parts))), [lP, wP] = (0, AP.useState)(null), [IP, gP] = (0, AP.useState)(!1), [jP, vP] = (0, AP.useState)(null), [zP, xP] = (0, AP.useState)(!1), [LP, HP] = (0, AP.useState)(null), ZP = (0, AP.useRef)(null), nP = uJ(RP);
                            (0, AP.useLayoutEffect)((() => {
                              var PP;
                              if (!LP) return;
                              const JP = PP => {
                                  var JP;
                                  return null === (JP = ZP.current) || void 0 === JP ? void 0 : JP.querySelector(`[data-focus-key="${PP}"]`)
                                },
                                RP = JP(LP.key);
                              null === (PP = RP && !RP.disabled ? RP : JP(LP.fallback)) || void 0 === PP || PP.focus(), HP(null)
                            }), [LP]);
                            const DP = PP => {
                                fP(PP), GP(uJ(PP)), wP(null)
                              },
                              hP = PP => {
                                DP(RP.filter(((JP, RP) => RP !== PP))), HP({
                                  key: `edit-${Math.min(PP,RP.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              aP = (PP, JP) => {
                                const AP = [...RP],
                                  [fP] = AP.splice(PP, 1);
                                AP.splice(PP + JP, 0, fP), DP(AP);
                                HP({
                                  key: `${JP<0?"up":"down"}-${PP+JP}`,
                                  fallback: `edit-${PP+JP}`
                                })
                              };
                            return (0, yP.jsxs)("section", {
                              ref: ZP,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, yP.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, yP.jsxs)("div", {
                                  children: [(0, yP.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, yP.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, yP.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: nf.map((PP => (0, yP.jsx)("button", {
                                  type: "button",
                                  className: sP()("DocsVariantChip", {
                                    Active: nP === uJ(PP.parts)
                                  }),
                                  onClick: () => {
                                    DP(PP.parts)
                                  },
                                  children: PP.label
                                }, PP.label)))
                              }), (0, yP.jsx)(jf, {
                                parts: RP,
                                className: "DocsTextEditorPreview"
                              }), (0, yP.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, yP.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, yP.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, yP.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [RP.map(((PP, JP) => {
                                      const AP = KJ(PP);
                                      return (0, yP.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, yP.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${JP}`,
                                          "aria-label": `Edit part ${JP+1}, ${eJ[AP]}`,
                                          onClick: () => {
                                            vP(JP)
                                          },
                                          children: [(0, yP.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: eJ[AP]
                                          }), (0, yP.jsx)(jf, {
                                            parts: [PP],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== AP && (0, yP.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: bJ(PP)
                                          })]
                                        }), (0, yP.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, yP.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${JP+1} up`,
                                            "data-focus-key": `up-${JP}`,
                                            disabled: 0 === JP,
                                            onClick: () => {
                                              aP(JP, -1)
                                            },
                                            children: (0, yP.jsx)(pP, {
                                              name: "chevron-up"
                                            })
                                          }), (0, yP.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${JP+1} down`,
                                            "data-focus-key": `down-${JP}`,
                                            disabled: JP === RP.length - 1,
                                            onClick: () => {
                                              aP(JP, 1)
                                            },
                                            children: (0, yP.jsx)(pP, {
                                              name: "chevron-down"
                                            })
                                          }), (0, yP.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${JP+1}`,
                                            onClick: () => {
                                              hP(JP)
                                            },
                                            children: (0, yP.jsx)(pP, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, JP)
                                    })), 0 === RP.length && (0, yP.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, yP.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: PP => {
                                      "Escape" === PP.key && zP && (PP.stopPropagation(), xP(!1), HP({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, yP.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": zP,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        xP(!zP)
                                      },
                                      children: [(0, yP.jsx)(pP, {
                                        name: "plus"
                                      }), "Add a part", (0, yP.jsx)(pP, {
                                        name: zP ? "chevron-up" : "chevron-down"
                                      })]
                                    }), zP && (0, yP.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Df.map((PP => (0, yP.jsx)("li", {
                                        children: (0, yP.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (PP => {
                                              DP([...RP, dJ[PP]]), xP(!1), vP(RP.length)
                                            })(PP)
                                          },
                                          children: eJ[PP]
                                        })
                                      }, PP)))
                                    })]
                                  })]
                                }), (0, yP.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, yP.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, yP.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": IP,
                                      onClick: () => {
                                        gP(!IP)
                                      },
                                      children: [(0, yP.jsx)(pP, {
                                        name: IP ? "check" : "pencil"
                                      }), IP ? "Done" : "Edit"]
                                    })]
                                  }), IP ? (0, yP.jsxs)(yP.Fragment, {
                                    children: [(0, yP.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: SP,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: PP => {
                                        GP(PP.target.value);
                                        const JP = AR(PP.target.value);
                                        wP(JP.error), JP.parts && fP(JP.parts)
                                      }
                                    }), lP && (0, yP.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: lP
                                    })]
                                  }) : (0, yP.jsx)(TP, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${nP})`
                                  })]
                                })]
                              }), null !== jP && jP < RP.length && (0, yP.jsx)(Zf, {
                                parts: RP,
                                index: jP,
                                fontAwesomeIcons: JP,
                                onChange: PP => {
                                  ((PP, JP) => {
                                    DP(RP.map(((RP, AP) => AP === PP ? JP : RP)))
                                  })(jP, PP)
                                },
                                WK: () => {
                                  hP(jP), vP(null)
                                },
                                onClose: () => {
                                  vP(null), HP({
                                    key: `edit-${jP}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var hf = RP(6917),
                            af = RP(6897),
                            Yf = RP(6908),
                            Wf = RP(6919);
                          const mf = 40,
                            Of = 800,
                            rf = 150,
                            Xf = 8e3,
                            of = 2e3;

                          function Nf(PP, JP) {
                            return 12 * Math.log2(JP / PP)
                          }

                          function Ff(PP, JP) {
                            return Math.round(PP * 2 ** (JP / 12) * 10) / 10
                          }

                          function kf(PP) {
                            return `${PP} ms`
                          }

                          function qf(PP) {
                            return `${PP} st`
                          }
                          const ef = [{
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

                          function df(PP) {
                            let {
                              synth: JP,
                              onChange: RP
                            } = PP;
                            const AP = (0, hf.i)(JP);
                            return (0, yP.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, yP.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, yP.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, yP.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, yP.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, yP.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, yP.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: hf.f.map((PP => (0, yP.jsx)("button", {
                                      type: "button",
                                      className: sP()("DocsVariantChip", {
                                        Active: JP.waveform === PP
                                      }),
                                      "aria-pressed": JP.waveform === PP,
                                      onClick: () => {
                                        RP({
                                          waveform: PP
                                        })
                                      },
                                      children: PP
                                    }, PP)))
                                  })]
                                }), (0, yP.jsx)(EA, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Nf(mf, Of),
                                  step: .1,
                                  value: Nf(mf, JP.pitchHz),
                                  format: () => `${JP.pitchHz} Hz`,
                                  onChange: PP => {
                                    RP({
                                      pitchHz: Ff(mf, PP)
                                    })
                                  }
                                }), (0, yP.jsx)(EA, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: JP.syllableMs,
                                  format: kf,
                                  onChange: PP => {
                                    RP({
                                      syllableMs: PP
                                    })
                                  }
                                }), (0, yP.jsx)(EA, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: JP.volume,
                                  onChange: PP => {
                                    RP({
                                      volume: PP
                                    })
                                  }
                                })]
                              }), (0, yP.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, yP.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, yP.jsx)(EA, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: JP.durationMs,
                                  format: kf,
                                  onChange: PP => {
                                    RP({
                                      durationMs: PP
                                    })
                                  }
                                }), (0, yP.jsx)(EA, {
                                  label: "Fade in",
                                  min: 0,
                                  max: AP.durationMs,
                                  step: 1,
                                  value: AP.attackMs,
                                  format: kf,
                                  onChange: PP => {
                                    RP({
                                      attackMs: PP
                                    })
                                  }
                                }), (0, yP.jsx)(EA, {
                                  label: "Fade out",
                                  min: 0,
                                  max: AP.durationMs - AP.attackMs,
                                  step: 1,
                                  value: AP.releaseMs,
                                  format: kf,
                                  onChange: PP => {
                                    RP({
                                      releaseMs: PP
                                    })
                                  }
                                }), (0, yP.jsx)(EA, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: JP.glideSemitones,
                                  format: qf,
                                  onChange: PP => {
                                    RP({
                                      glideSemitones: PP
                                    })
                                  }
                                }), (0, yP.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, yP.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== JP.lowpassHz,
                                    onChange: PP => {
                                      RP({
                                        lowpassHz: PP.target.checked ? of : null
                                      })
                                    }
                                  }), (0, yP.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== JP.lowpassHz && (0, yP.jsx)(EA, {
                                  label: "Filter",
                                  min: 0,
                                  max: Nf(rf, Xf),
                                  step: .1,
                                  value: Nf(rf, JP.lowpassHz),
                                  format: () => `${JP.lowpassHz} Hz`,
                                  onChange: PP => {
                                    RP({
                                      lowpassHz: Ff(rf, PP)
                                    })
                                  }
                                })]
                              }), (0, yP.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, yP.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), ef.map((PP => {
                                  let {
                                    key: AP,
                                    label: fP,
                                    max: sP
                                  } = PP;
                                  return (0, yP.jsx)(EA, {
                                    label: fP,
                                    min: 0,
                                    max: sP,
                                    step: .1,
                                    value: JP.intonation[AP],
                                    format: qf,
                                    onChange: PP => {
                                      RP({
                                        intonation: {
                                          ...JP.intonation,
                                          [AP]: PP
                                        }
                                      })
                                    }
                                  }, AP)
                                }))]
                              })]
                            })
                          }
                          const Kf = Object.keys(hf.h),
                            Bf = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Qf(PP) {
                            var JP;
                            const RP = JSON.stringify((0, hf.i)(PP));
                            return null !== (JP = Kf.find((PP => JSON.stringify((0, hf.i)(hf.h[PP])) === RP))) && void 0 !== JP ? JP : null
                          }

                          function Cf(PP) {
                            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof PP || null === PP) return JSON.stringify(PP);
                            return `{\n${Object.entries(PP).map((PP=>{let[RP,AP]=PP;return`${JP}    ${RP}: ${Cf(AP,`${JP}    `)},`})).join("\n")}\n${JP}}`
                          }

                          function Mf(PP, JP, RP) {
                            const AP = Qf(PP),
                              fP = [`    line: ${JSON.stringify(JP)},`];
                            return RP && fP.push(`    speakerName: ${JSON.stringify(RP)},`), fP.push("    voice,"), `const voice = ${AP?JSON.stringify(AP):Cf((0,hf.i)(PP))}\n\napi.setClientOption(playerId, "dialogue", {\n${fP.join("\n")}\n})`
                          }
                          const Uf = 400,
                            tf = 90;
                          let bf = null;

                          function Vf(PP, JP, RP) {
                            return bf ??= new AudioContext, bf.resume(), (0, Wf.c)(bf, bf.destination, PP, JP, RP, (() => {}))
                          }

                          function Ef() {
                            const [PP, JP] = (0, AP.useState)(hf.h.regular), [RP, fP] = (0, AP.useState)(Bf[0]), [SP, GP] = (0, AP.useState)("Innkeeper"), [lP, wP] = (0, AP.useState)(0), IP = IA((PP => PP.volume)), gP = (0, AP.useRef)(null), jP = (0, AP.useRef)(0), vP = (0, AP.useRef)(0), zP = () => {
                              var PP;
                              null === (PP = gP.current) || void 0 === PP || PP.call(gP), gP.current = null
                            };
                            (0, AP.useEffect)((() => () => {
                              var PP;
                              null === (PP = gP.current) || void 0 === PP || PP.call(gP), window.clearTimeout(jP.current)
                            }), []);
                            const xP = (0, AP.useMemo)((() => ({
                                line: RP,
                                speakerName: SP || void 0,
                                voice: PP
                              })), [RP, SP, PP]),
                              LP = (0, AP.useRef)(xP);
                            LP.current = xP;
                            const ZP = Qf(PP),
                              nP = PP => {
                                window.clearTimeout(jP.current), zP();
                                const {
                                  plan: JP,
                                  synth: RP
                                } = (0, Yf.i)(PP);
                                RP && (gP.current = Vf(RP, JP.blips, IP)), wP((PP => PP + 1))
                              },
                              DP = Mf(PP, RP, SP);
                            return (0, yP.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, yP.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, yP.jsxs)("div", {
                                  children: [(0, yP.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, yP.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, yP.jsx)(HP, {
                                  text: DP,
                                  label: "Copy code"
                                })]
                              }), (0, yP.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Kf.map((PP => (0, yP.jsx)("button", {
                                  type: "button",
                                  className: sP()("DocsVariantChip", {
                                    Active: ZP === PP
                                  }),
                                  "aria-pressed": ZP === PP,
                                  onClick: () => {
                                    (PP => {
                                      const RP = hf.h[PP];
                                      JP(RP), nP({
                                        ...xP,
                                        voice: RP
                                      })
                                    })(PP)
                                  },
                                  children: PP
                                }, PP))), !ZP && (0, yP.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, yP.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, yP.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, yP.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, yP.jsx)(af.e, {
                                      display: xP
                                    }, lP)
                                  }), (0, yP.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: PP => {
                                      PP.preventDefault(), nP(xP)
                                    },
                                    children: [(0, yP.jsx)("input", {
                                      value: RP,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: PP => {
                                        fP(PP.target.value)
                                      }
                                    }), (0, yP.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, yP.jsx)(pP, {
                                        name: "play"
                                      }), (0, yP.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, yP.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Bf.map((PP => (0, yP.jsx)("button", {
                                      type: "button",
                                      className: sP()("DocsVariantChip", {
                                        Active: RP === PP
                                      }),
                                      onClick: () => {
                                        var JP;
                                        fP(JP = PP), nP({
                                          ...xP,
                                          line: JP
                                        })
                                      },
                                      children: PP
                                    }, PP)))
                                  }), (0, yP.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, yP.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, yP.jsx)("input", {
                                      value: SP,
                                      placeholder: "No name",
                                      onChange: PP => {
                                        GP(PP.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, yP.jsx)(df, {
                                  synth: PP,
                                  onChange: RP => {
                                    const AP = {
                                      ...PP,
                                      ...RP
                                    };
                                    JP(AP);
                                    const fP = {
                                        ...xP,
                                        voice: AP
                                      },
                                      sP = performance.now();
                                    if (sP - vP.current >= tf) {
                                      vP.current = sP, zP();
                                      const PP = (0, Yf.i)(fP).plan.blips[0];
                                      PP && (gP.current = Vf((0, hf.i)(AP), [{
                                        ...PP,
                                        atMs: 0
                                      }], IP))
                                    }
                                    window.clearTimeout(jP.current), jP.current = window.setTimeout((() => {
                                      nP(LP.current)
                                    }), Uf)
                                  }
                                })]
                              }), (0, yP.jsx)(TP, {
                                code: DP,
                                lang: "ts"
                              })]
                            })
                          }
                          var uf = RP(6933);
                          const Ps = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Rs = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            As = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Rs}`, "g"), uf.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, uf.l]
                            ];

                          function fs(PP) {
                            return `${PP.pageId}#${PP.anchor}`
                          }
                          let ss, Ss, Gs;

                          function ls(PP) {
                            const JP = (0, hP.j)(PP),
                              RP = new Set;
                            for (const [, , AP] of JP.matchAll(hP.e)) {
                              const PP = AP.startsWith("#") ? KP(AP) : null,
                                JP = PP ? fs({
                                  pageId: PP.page.id,
                                  anchor: PP.anchor
                                }) : null;
                              null !== JP && (ss || (ss = new Set(cP.flatMap((PP => WP(PP.layout) ? eP(PP).sections.map((JP => fs({
                                pageId: PP.id,
                                anchor: JP.heading.anchor
                              }))) : [])))), ss).has(JP) && RP.add(JP)
                            }
                            for (const [, , AP] of JP.matchAll(Ps)) {
                              const PP = jJ(AP);
                              PP && RP.add(fs(PP))
                            }
                            return RP
                          }

                          function ws(PP, JP) {
                            const RP = new Set,
                              AP = function(PP) {
                                return PP.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(PP);
                            for (const [, fP] of AP.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) RP.add(fP);
                            for (const [fP, sP] of As)
                              for (const [, PP] of(0, uf.d)(AP, fP, sP)) JP.has(PP) && RP.add(PP);
                            return RP
                          }

                          function Is(PP, JP, RP, AP) {
                            const fP = PP.get(JP);
                            fP ? !AP && fP.some((PP => PP.pageId === RP.pageId)) || fP.push(RP) : PP.set(JP, [RP])
                          }
                          const gs = /^[A-Za-z_$][\w$]*$/;

                          function vs(PP) {
                            return gs.test(PP.name) ? PP.name : "options"
                          }

                          function ys(PP, JP) {
                            const RP = PP.params.map(vs).join(", ");
                            return JP ? `${PP.name} = (${RP}) => {\n\t\n}` : `api.${PP.name}(${RP})`
                          }

                          function zs(PP) {
                            let {
                              method: JP,
                              isCallback: RP
                            } = PP;
                            return (0, yP.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, yP.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [RP ? (0, yP.jsxs)(yP.Fragment, {
                                  children: [(0, yP.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: JP.name
                                  }), (0, yP.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, yP.jsxs)(yP.Fragment, {
                                  children: [(0, yP.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, yP.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: JP.name
                                  }), (0, yP.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), JP.params.map(((PP, RP) => (0, yP.jsxs)(AP.Fragment, {
                                  children: [RP > 0 && (0, yP.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, yP.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${JP.name}-${vs(PP)}`,
                                    children: PP.name
                                  })]
                                }, PP.name))), (0, yP.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: RP ? ") => " : ")"
                                }), RP && !JP.returns && (0, yP.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), JP.returns && JP.returns.type && (0, yP.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!RP && (0, yP.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, yP.jsx)(YJ, {
                                  type: JP.returns.type
                                })]
                              })]
                            })
                          }

                          function ps(PP) {
                            let {
                              title: JP,
                              references: RP
                            } = PP;
                            const fP = (0, AP.useContext)(yJ);
                            return (0, yP.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, yP.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: JP
                              }), RP.map((PP => (0, yP.jsx)(SP.d, {
                                to: QP(fP, kP(PP.pageId), PP.anchor),
                                children: PP.label
                              }, `${PP.pageId}#${PP.anchor}`)))]
                            })
                          }

                          function xs(PP) {
                            var JP, RP;
                            let {
                              pageId: AP,
                              anchor: fP
                            } = PP;
                            const sP = fs({
                                pageId: AP,
                                anchor: fP
                              }),
                              SP = null !== (JP = function() {
                                if (!Gs) {
                                  Gs = new Map;
                                  const AP = new Set(cP.filter((PP => "callbacks" === PP.layout)).flatMap((PP => eP(PP).sections.map((PP => PP.heading.text)))));
                                  for (const fP of cP)
                                    if ("article" === fP.layout || "snippets" === fP.layout)
                                      for (const sP of (0, hP.z)(eP(fP)))
                                        for (const {
                                            code: SP
                                          }
                                          of(0, hP.n)(sP.blocks))
                                          for (const GP of ws(SP, AP)) {
                                            const AP = gJ().get(GP);
                                            if (AP) {
                                              var PP, JP, RP;
                                              const SP = {
                                                pageId: fP.id,
                                                anchor: null !== (PP = null === (JP = sP.heading) || void 0 === JP ? void 0 : JP.anchor) && void 0 !== PP ? PP : "",
                                                label: null !== (RP = fP.navTitle) && void 0 !== RP ? RP : fP.title
                                              };
                                              Is(Gs, fs(AP), SP, !1)
                                            }
                                          }
                                }
                                return Gs
                              }().get(sP)) && void 0 !== JP ? JP : [],
                              GP = null !== (RP = function() {
                                if (!Ss) {
                                  Ss = new Map;
                                  const PP = kP("changelog");
                                  for (const JP of eP(PP).sections) {
                                    const RP = new Set(JP.blocks.flatMap((PP => [...ls(PP)])));
                                    for (const AP of RP) {
                                      const RP = {
                                        pageId: PP.id,
                                        anchor: JP.heading.anchor,
                                        label: JP.heading.text
                                      };
                                      Is(Ss, AP, RP, !0)
                                    }
                                  }
                                }
                                return Ss
                              }().get(sP)) && void 0 !== RP ? RP : [];
                            return 0 === SP.length && 0 === GP.length ? null : (0, yP.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [SP.length > 0 && (0, yP.jsx)(ps, {
                                title: "Used in",
                                references: SP
                              }), GP.length > 0 && (0, yP.jsx)(ps, {
                                title: "Changelog",
                                references: GP
                              })]
                            })
                          }

                          function Ls(PP) {
                            let {
                              method: JP,
                              pageId: RP,
                              anchor: AP,
                              isCallback: fP
                            } = PP;
                            const sP = fP ? void 0 : GJ().get(JP.name),
                              SP = JP.description.length > 0 || null === sP || void 0 === sP || !sP.description ? JP.description : (0, hP.F)(sP.description);
                            return (0, yP.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, yP.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, yP.jsx)(wR, {
                                  level: 2,
                                  text: JP.name,
                                  anchor: AP,
                                  className: "DocsCardTitle"
                                }), (0, yP.jsx)(HP, {
                                  text: ys(JP, fP),
                                  label: fP ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, yP.jsx)(zs, {
                                method: JP,
                                isCallback: fP
                              }), sP && null !== sP.deprecation && (0, yP.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, yP.jsx)("strong", {
                                  children: "Deprecated"
                                }), sP.deprecation && (0, yP.jsxs)(yP.Fragment, {
                                  children: [": ", (0, yP.jsx)(TJ, {
                                    text: (GP = sP.deprecation, (0, uf.q)(GP, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, uf.h)("`\\w"), (PP => {
                                      let [JP] = PP;
                                      return gJ().has(JP) ? `\`${JP}\`` : JP
                                    })))
                                  })]
                                })]
                              }), SP.length > 0 && (0, yP.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, yP.jsx)(vR, {
                                  blocks: SP
                                })
                              }), JP.params.length > 0 && (0, yP.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, yP.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, yP.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: JP.params.map((PP => (0, yP.jsxs)("div", {
                                    id: `${JP.name}-${vs(PP)}`,
                                    className: "DocsParam",
                                    children: [(0, yP.jsxs)("dt", {
                                      children: [(0, yP.jsx)("code", {
                                        className: "DocsParamName",
                                        children: PP.name
                                      }), (0, yP.jsx)(YJ, {
                                        type: PP.type
                                      })]
                                    }), PP.description && (0, yP.jsx)("dd", {
                                      children: (0, yP.jsx)(TJ, {
                                        text: PP.description
                                      })
                                    })]
                                  }, PP.name)))
                                })]
                              }), JP.returns && (JP.returns.type || JP.returns.description.length > 0) && (0, yP.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, yP.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, yP.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [JP.returns.type && (0, yP.jsx)(YJ, {
                                    type: JP.returns.type
                                  }), JP.returns.description.length > 0 && (0, yP.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, yP.jsx)(vR, {
                                      blocks: JP.returns.description
                                    })
                                  })]
                                })]
                              }), (0, yP.jsx)(xs, {
                                pageId: RP,
                                anchor: AP
                              })]
                            });
                            var GP
                          }

                          function Hs(PP) {
                            var JP;
                            return null !== PP.defaultValue && "undefined" !== PP.defaultValue ? PP.defaultValue : null !== (JP = PP.example) && void 0 !== JP ? JP : "value"
                          }

                          function Zs(PP) {
                            let {
                              setting: JP,
                              pageId: RP,
                              anchor: AP,
                              setterSnippet: fP
                            } = PP;
                            const sP = null === JP.defaultValue ? null : LJ(JP.defaultValue);
                            return (0, yP.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, yP.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, yP.jsx)(wR, {
                                  level: 2,
                                  text: JP.name,
                                  anchor: AP,
                                  className: "DocsCardTitle"
                                }), (0, yP.jsx)(HP, {
                                  text: fP(JP.name, Hs(JP)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, yP.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, yP.jsxs)("div", {
                                  children: [(0, yP.jsx)("dt", {
                                    children: "Type"
                                  }), (0, yP.jsx)("dd", {
                                    children: (0, yP.jsx)(YJ, {
                                      type: JP.type
                                    })
                                  })]
                                }), null !== JP.defaultValue && (0, yP.jsxs)("div", {
                                  children: [(0, yP.jsx)("dt", {
                                    children: "Default"
                                  }), (0, yP.jsx)("dd", {
                                    children: (0, yP.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [sP && (0, yP.jsx)(HJ, {
                                        colour: sP
                                      }), JP.defaultValue]
                                    })
                                  })]
                                }), null !== JP.example && (0, yP.jsxs)("div", {
                                  children: [(0, yP.jsx)("dt", {
                                    children: "Example"
                                  }), (0, yP.jsx)("dd", {
                                    children: (0, yP.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: JP.example
                                    })
                                  })]
                                })]
                              }), JP.description.length > 0 && (0, yP.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, yP.jsx)(vR, {
                                  blocks: JP.description
                                })
                              }), (0, yP.jsx)(xs, {
                                pageId: RP,
                                anchor: AP
                              })]
                            })
                          }

                          function ns(PP) {
                            let {
                              section: JP
                            } = PP;
                            return (0, yP.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, yP.jsx)(wR, {
                                level: 2,
                                text: JP.heading.text,
                                anchor: JP.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, yP.jsx)("div", {
                                className: "DocsProse",
                                children: (0, yP.jsx)(vR, {
                                  blocks: JP.blocks
                                })
                              })]
                            })
                          }

                          function Ds(PP) {
                            let {
                              section: JP
                            } = PP;
                            return (0, yP.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, yP.jsx)(wR, {
                                level: JP.heading.level,
                                text: JP.heading.text,
                                anchor: JP.heading.anchor
                              }), (0, yP.jsx)(vR, {
                                blocks: JP.blocks
                              })]
                            })
                          }
                          const Ts = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function hs(PP) {
                            let {
                              page: JP,
                              section: RP
                            } = PP;
                            if ("methods" === JP.layout || "callbacks" === JP.layout) return (0, yP.jsx)(Ls, {
                              method: TR(RP),
                              pageId: JP.id,
                              anchor: RP.heading.anchor,
                              isCallback: "callbacks" === JP.layout
                            });
                            if ("settings" === JP.layout) {
                              const PP = function(PP) {
                                const JP = {
                                  name: PP.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const AP of PP.blocks) {
                                  var RP;
                                  if (DR(AP)) continue;
                                  const PP = "paragraph" === AP.kind ? AP.text.match(hR) : null;
                                  if (!PP) {
                                    JP.description.push(AP);
                                    continue
                                  }
                                  const fP = null !== (RP = nR(PP[2])) && void 0 !== RP ? RP : PP[2];
                                  "Type" === PP[1] ? JP.type = fP : "Default" === PP[1] ? JP.defaultValue = fP : "" !== fP && (JP.example = fP)
                                }
                                return JP.type ? JP : null
                              }(RP);
                              if (PP) return (0, yP.jsx)(Zs, {
                                setting: PP,
                                pageId: JP.id,
                                anchor: RP.heading.anchor,
                                setterSnippet: JP.setterSnippet
                              })
                            }
                            return "snippets" === JP.layout ? (0, yP.jsx)(ns, {
                              section: RP
                            }) : "changelog" === JP.layout ? (0, yP.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, yP.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, yP.jsx)(wR, {
                                  level: 2,
                                  text: RP.heading.text,
                                  anchor: RP.heading.anchor
                                })
                              }), (0, yP.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, yP.jsx)(vR, {
                                  blocks: aR(RP.blocks)
                                })
                              })]
                            }) : JP.gallery ? (0, yP.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, yP.jsx)(wR, {
                                level: RP.heading.level,
                                text: RP.heading.text,
                                anchor: RP.heading.anchor
                              }), (0, yP.jsx)(YA, {
                                kind: JP.gallery,
                                content: eP(JP),
                                blocks: RP.blocks
                              })]
                            }) : (0, yP.jsx)(Ds, {
                              section: RP
                            })
                          }

                          function as(PP) {
                            let {
                              page: JP,
                              onTocChange: RP
                            } = PP;
                            const fP = eP(JP),
                              [sP, SP] = (0, AP.useState)(""),
                              GP = "article" !== JP.layout,
                              lP = pR(JP.gallery) ? JP.gallery : null,
                              wP = null !== lP,
                              IP = sP.trim().toLowerCase(),
                              gP = (0, AP.useRef)(null),
                              jP = (0, AP.useCallback)((PP => {
                                var JP;
                                null === (JP = gP.current) || void 0 === JP || JP.preview(PP)
                              }), []),
                              vP = (0, AP.useMemo)((() => {
                                if (!JP.hasParticlePlayground) return [];
                                const PP = mR(fP.intro).find((PP => "names" === PP.kind && !PP.names.some((PP => null !== qR(PP.name)))));
                                return "names" === (null === PP || void 0 === PP ? void 0 : PP.kind) ? PP.names.map((PP => PP.name)) : []
                              }), [JP, fP]),
                              zP = (0, AP.useMemo)((() => {
                                if (!JP.hasTextPlayground) return [];
                                const PP = fP.sections.flatMap((PP => PP.blocks.flatMap((PP => {
                                  var JP;
                                  return (null !== (JP = WR(PP)) && void 0 !== JP ? JP : []).flatMap((PP => qJ(PP.name) ? [PP.name] : []))
                                }))));
                                return [...new Set(PP)]
                              }), [JP, fP]),
                              pP = (0, AP.useMemo)((() => IP ? fP.sections.filter((PP => function(PP, JP) {
                                return !!PP.heading.text.toLowerCase().includes(JP) || PP.blocks.some((PP => (0, hP.j)(PP).toLowerCase().includes(JP)))
                              }(PP, IP))) : fP.sections), [fP, IP]),
                              xP = (0, AP.useMemo)((() => function(PP, JP) {
                                return "article" !== PP.layout ? JP.map((PP => ({
                                  anchor: PP.heading.anchor,
                                  text: PP.heading.text,
                                  level: 2
                                }))) : JP.flatMap((PP => {
                                  const JP = PP.blocks.flatMap((PP => "heading" === PP.kind && 3 === PP.level ? [{
                                    anchor: PP.anchor,
                                    text: PP.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: PP.heading.anchor,
                                    text: PP.heading.text,
                                    level: 2
                                  }, ...JP]
                                }))
                              }(JP, pP)), [JP, pP]);
                            return (0, AP.useEffect)((() => {
                              RP(xP)
                            }), [xP, RP]), (0, yP.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, yP.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, yP.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: fP.title || JP.title
                                }), (0, yP.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: JP.summary
                                }), (0, yP.jsx)(tA, {
                                  page: JP
                                }), GP && (0, yP.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, yP.jsxs)("span", {
                                    children: [(0, yP.jsx)("strong", {
                                      children: fP.sections.length
                                    }), " ", Ts[JP.layout]]
                                  })
                                })]
                              }), "" === JP.slug && (0, yP.jsx)(WA, {}), lP && (0, yP.jsx)(XA, {
                                kind: lP
                              }, lP), JP.hasParticlePlayground && (0, yP.jsx)(Gf, {
                                ref: gP,
                                textures: vP
                              }), !wP && fP.intro.length > 0 && (0, yP.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: JP.gallery ? (0, yP.jsx)(xA.Provider, {
                                  value: JP.hasParticlePlayground ? jP : null,
                                  children: (0, yP.jsx)(YA, {
                                    kind: JP.gallery,
                                    content: fP,
                                    blocks: fP.intro
                                  })
                                }) : (0, yP.jsx)(vR, {
                                  blocks: aR(fP.intro)
                                })
                              }), JP.hasTextPlayground && (0, yP.jsx)(Tf, {
                                fontAwesomeIcons: zP
                              }), JP.hasVoicePlayground && (0, yP.jsx)(Ef, {}), JP.childPageIds && (0, yP.jsx)(WA, {
                                cards: JP.childPageIds.map((PP => ({
                                  pageId: PP
                                }))),
                                label: JP.title
                              }), GP && (0, yP.jsx)(HR, {
                                className: "DocsFilterBar",
                                value: sP,
                                placeholder: `Filter ${fP.sections.length} ${Ts[JP.layout]}\u2026`,
                                label: `Filter ${Ts[JP.layout]}`,
                                onChange: SP,
                                count: IP ? {
                                  visible: pP.length,
                                  total: fP.sections.length
                                } : null
                              }), !wP && (0, yP.jsxs)("div", {
                                className: `DocsSections Layout-${JP.layout}`,
                                children: [pP.map((PP => (0, yP.jsx)(hs, {
                                  page: JP,
                                  section: PP
                                }, PP.heading.anchor))), 0 === pP.length && (0, yP.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Ts[JP.layout], " match \u201c", sP, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Ys = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function is(PP) {
                            let {
                              entry: JP,
                              isActive: RP,
                              onNavigate: AP,
                              label: fP,
                              children: SP
                            } = PP;
                            return (0, yP.jsx)("a", {
                              href: `#${JP.anchor}`,
                              "aria-label": fP,
                              className: sP()(`Level${JP.level}`, {
                                Active: RP
                              }),
                              "aria-current": RP ? "location" : void 0,
                              onClick: PP => {
                                PP.preventDefault(), AP(JP.anchor)
                              },
                              children: SP
                            })
                          }

                          function Ws(PP) {
                            let {
                              toc: JP,
                              activeAnchor: RP,
                              onNavigate: fP
                            } = PP;
                            const SP = Math.max(0, JP.findIndex((PP => PP.anchor === RP))),
                              GP = (0, AP.useRef)(null),
                              lP = (0, AP.useRef)(!1);
                            (0, AP.useEffect)((() => {
                              var PP, RP;
                              const AP = null === (PP = GP.current) || void 0 === PP ? void 0 : PP.closest(".DocsToc"),
                                fP = null === (RP = GP.current) || void 0 === RP ? void 0 : RP.querySelector(".DocsTimelineNotch.Active");
                              if (!AP || !fP) return;
                              let sP = 0;
                              if (SP === JP.length - 1) sP = AP.scrollHeight;
                              else if (SP > 0) {
                                const PP = AP.getBoundingClientRect(),
                                  JP = fP.getBoundingClientRect();
                                sP = AP.scrollTop + JP.top + JP.height / 2 - (PP.top + AP.clientHeight / 2)
                              }
                              AP.scrollTo({
                                top: sP,
                                behavior: lP.current ? "smooth" : "auto"
                              }), lP.current = !0
                            }), [SP, JP.length]);
                            const wP = [];
                            return JP.forEach(((PP, JP) => {
                              var RP, AP, fP;
                              const sP = function(PP) {
                                  const JP = PP.trim().match(Ys);
                                  return JP ? {
                                    day: JP[1],
                                    month: `${JP[2]} ${JP[3]}`
                                  } : null
                                }(PP.text),
                                SP = null !== (RP = null === sP || void 0 === sP ? void 0 : sP.month) && void 0 !== RP ? RP : null;
                              null !== SP && (null === (AP = wP.at(-1)) || void 0 === AP ? void 0 : AP.month) === SP || wP.push({
                                month: SP,
                                entries: []
                              }), wP.at(-1).entries.push({
                                entry: PP,
                                day: null !== (fP = null === sP || void 0 === sP ? void 0 : sP.day) && void 0 !== fP ? fP : null,
                                index: JP
                              })
                            })), (0, yP.jsx)("ol", {
                              ref: GP,
                              className: "DocsTimeline",
                              children: wP.map((PP => {
                                let {
                                  month: JP,
                                  entries: RP
                                } = PP;
                                return (0, yP.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [JP && (0, yP.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: JP
                                  }), (0, yP.jsx)("ol", {
                                    children: RP.map((PP => {
                                      let {
                                        entry: JP,
                                        day: RP,
                                        index: AP
                                      } = PP;
                                      return (0, yP.jsx)("li", {
                                        className: sP()("DocsTimelineNotch", {
                                          Passed: AP < SP,
                                          Active: AP === SP
                                        }),
                                        children: (0, yP.jsx)(is, {
                                          entry: JP,
                                          isActive: AP === SP,
                                          onNavigate: fP,
                                          label: JP.text,
                                          children: (0, yP.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== RP && void 0 !== RP ? RP : JP.text
                                          })
                                        })
                                      }, JP.anchor)
                                    }))
                                  })]
                                }, RP[0].entry.anchor)
                              }))
                            })
                          }

                          function ms(PP) {
                            let {
                              isChangelog: JP,
                              toc: RP,
                              activeAnchor: AP,
                              onNavigate: fP
                            } = PP;
                            return 0 === RP.length ? null : (0, yP.jsxs)(yP.Fragment, {
                              children: [(0, yP.jsx)("div", {
                                className: "DocsTocTitle",
                                children: JP ? "Updates" : "On this page"
                              }), JP ? (0, yP.jsx)(Ws, {
                                toc: RP,
                                activeAnchor: AP,
                                onNavigate: fP
                              }) : (0, yP.jsx)("ul", {
                                children: RP.map((PP => (0, yP.jsx)("li", {
                                  children: (0, yP.jsx)(is, {
                                    entry: PP,
                                    isActive: PP.anchor === AP,
                                    onNavigate: fP,
                                    children: PP.text.replace(/`/g, "")
                                  })
                                }, PP.anchor)))
                              })]
                            })
                          }
                          const Os = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            rs = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Xs = 20,
                            os = 10,
                            Ns = 40,
                            cs = 120;
                          let Fs;

                          function ks(PP) {
                            const JP = PP.gallery;
                            if (!JP) return [];
                            if (pR(JP)) return function(PP) {
                              return LR(PP).entries.map((PP => PP.name))
                            }(JP).map((RP => ({
                              page: PP,
                              anchor: rR(JP, RP),
                              title: RP,
                              kind: rs[JP],
                              text: "",
                              listedUnder: PP.title
                            })));
                            const RP = eP(PP);
                            return (0, hP.z)(RP).flatMap((AP => {
                              const fP = AP.heading ? `${PP.title} \u203a ${AP.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : PP.title;
                              return oR(JP, RP, AP.blocks).flatMap((RP => "names" !== RP.kind ? [] : RP.names.map((AP => {
                                const sP = RP.isSongs ? "Song" : rs[JP];
                                return {
                                  page: PP,
                                  anchor: AP.anchor,
                                  title: AP.name,
                                  kind: sP,
                                  text: "",
                                  listedUnder: fP
                                }
                              }))))
                            }))
                          }

                          function qs(PP, JP, RP) {
                            const AP = PP.title.toLowerCase();
                            let fP = 0;
                            if (AP === JP) fP = 100;
                            else if (AP.startsWith(JP)) fP = 80;
                            else if (AP.includes(JP)) fP = 60;
                            else if (RP.every((PP => AP.includes(PP)))) fP = 45;
                            else {
                              if (!PP.text.toLowerCase().includes(JP)) return 0;
                              fP = 20
                            }
                            return fP - Math.min(AP.length / 10, 9) + ("Page" === PP.kind ? 8 : "Method" === PP.kind ? 3 : 0) - (PP.listedUnder ? Xs : 0)
                          }

                          function es(PP, JP) {
                            const RP = PP.toLowerCase().indexOf(JP),
                              AP = Math.max(0, RP - cs / 3);
                            return `${AP>0?"\u2026":""}${PP.slice(AP,AP+cs)}${AP+cs<PP.length?"\u2026":""}`
                          }

                          function ds(PP) {
                            let {
                              text: JP,
                              query: RP
                            } = PP;
                            const AP = RP ? JP.toLowerCase().indexOf(RP) : -1;
                            return -1 === AP ? (0, yP.jsx)(yP.Fragment, {
                              children: JP
                            }) : (0, yP.jsxs)(yP.Fragment, {
                              children: [JP.slice(0, AP), (0, yP.jsx)("mark", {
                                children: JP.slice(AP, AP + RP.length)
                              }), JP.slice(AP + RP.length)]
                            })
                          }

                          function Ks(PP) {
                            let {
                              basePath: JP,
                              onClose: RP
                            } = PP;
                            const fP = (0, GP.v)(),
                              [SP, lP] = (0, AP.useState)(""),
                              [wP, IP] = (0, AP.useState)(0),
                              gP = (0, AP.useRef)(null),
                              jP = (0, AP.useRef)(null),
                              vP = SP.trim().toLowerCase(),
                              zP = (0, AP.useMemo)((() => {
                                const PP = (Fs || (Fs = cP.flatMap((PP => {
                                  const JP = eP(PP);
                                  return [{
                                    page: PP,
                                    anchor: "",
                                    title: PP.title,
                                    kind: "Page",
                                    text: PP.summary
                                  }, ...JP.sections.flatMap((JP => {
                                    const RP = JP.blocks.filter((PP => "paragraph" === PP.kind)).map(hP.j).join(" ").replace(/[`*]/g, ""),
                                      AP = {
                                        page: PP,
                                        anchor: JP.heading.anchor,
                                        title: JP.heading.text.replace(/`/g, ""),
                                        kind: Os[PP.layout],
                                        text: RP
                                      },
                                      fP = JP.blocks.flatMap((JP => "article" === PP.layout && "heading" === JP.kind && 3 === JP.level ? [{
                                        page: PP,
                                        anchor: JP.anchor,
                                        title: JP.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: AP.title
                                      }] : []));
                                    return [AP, ...fP]
                                  })), ...ks(PP)]
                                }))), Fs);
                                if (!vP) return PP.filter((PP => "Page" === PP.kind));
                                const JP = vP.split(/\s+/);
                                let RP = 0;
                                return PP.map((PP => ({
                                  entry: PP,
                                  score: qs(PP, vP, JP)
                                }))).filter((PP => PP.score > 0)).sort(((PP, JP) => JP.score - PP.score)).filter((PP => !PP.entry.listedUnder || (RP++, RP <= os))).slice(0, Ns).map((PP => PP.entry))
                              }), [vP]);
                            (0, AP.useEffect)((() => {
                              IP(0)
                            }), [vP]), (0, AP.useEffect)((() => {
                              const PP = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === PP || void 0 === PP || PP.focus()
                              }
                            }), []), (0, AP.useEffect)((() => {
                              var PP, JP;
                              null === (PP = gP.current) || void 0 === PP || null === (JP = PP.querySelector(".Active")) || void 0 === JP || JP.scrollIntoView({
                                block: "nearest"
                              })
                            }), [wP]);
                            const xP = PP => {
                              fP(QP(JP, PP.page, PP.anchor)), RP()
                            };
                            return (0, yP.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: PP => {
                                PP.target === PP.currentTarget && RP()
                              },
                              children: (0, yP.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: PP => {
                                  PP.target !== jP.current && PP.preventDefault()
                                },
                                onKeyDown: PP => {
                                  if ("Escape" === PP.key) RP();
                                  else if ("Tab" === PP.key) {
                                    var JP;
                                    PP.preventDefault(), null === (JP = jP.current) || void 0 === JP || JP.focus()
                                  }
                                },
                                children: [(0, yP.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, yP.jsx)(pP, {
                                    name: "magnifying-glass"
                                  }), (0, yP.jsx)("input", {
                                    ref: jP,
                                    autoFocus: !0,
                                    value: SP,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": zP.length > 0 ? `DocsSearchResult-${wP}` : void 0,
                                    onChange: PP => {
                                      lP(PP.target.value)
                                    },
                                    onKeyDown: PP => {
                                      if ("ArrowDown" === PP.key || "ArrowUp" === PP.key) {
                                        PP.preventDefault();
                                        const JP = "ArrowDown" === PP.key ? 1 : -1;
                                        IP((wP + JP + zP.length) % Math.max(zP.length, 1))
                                      } else "Enter" === PP.key && zP[wP] && xP(zP[wP])
                                    }
                                  }), (0, yP.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, yP.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: gP,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!vP && (0, yP.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), zP.map(((PP, JP) => {
                                    var RP;
                                    return (0, yP.jsxs)("li", {
                                      id: `DocsSearchResult-${JP}`,
                                      role: "option",
                                      "aria-selected": JP === wP,
                                      className: sP()("DocsSearchResult", {
                                        Active: JP === wP
                                      }),
                                      onMouseMove: () => {
                                        IP(JP)
                                      },
                                      onClick: () => {
                                        xP(PP)
                                      },
                                      children: [(0, yP.jsx)(pP, {
                                        name: PP.page.icon
                                      }), (0, yP.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, yP.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, yP.jsx)(ds, {
                                            text: PP.title,
                                            query: vP
                                          })
                                        }), PP.text && (0, yP.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, yP.jsx)(ds, {
                                            text: es(PP.text, vP),
                                            query: vP
                                          })
                                        })]
                                      }), (0, yP.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === PP.kind ? "Page" : null !== (RP = PP.listedUnder) && void 0 !== RP ? RP : `${PP.kind} \xb7 ${PP.page.title}`
                                      })]
                                    }, `${PP.page.id}#${PP.anchor}`)
                                  })), vP && 0 === zP.length && (0, yP.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", SP, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Bs(PP, JP) {
                            if (JP < 10) return `${PP.toFixed(1)}s`;
                            const RP = Math.floor(PP);
                            return `${Math.floor(RP/60)}:${String(RP%60).padStart(2,"0")}`
                          }

                          function Qs() {
                            const PP = IA((PP => PP.track)),
                              JP = IA((PP => PP.volume)),
                              [RP, fP] = (0, AP.useState)(0),
                              SP = (0, AP.useRef)(JA);
                            if ((0, AP.useEffect)((() => {
                                if (!PP) return;
                                if (fP(yA()), "playing" !== PP.status) return;
                                let JP = 0;
                                const RP = () => {
                                  fP(yA()), JP = requestAnimationFrame(RP)
                                };
                                return JP = requestAnimationFrame(RP), () => {
                                  cancelAnimationFrame(JP)
                                }
                              }), [PP]), !PP) return null;
                            const GP = "paused" !== PP.status,
                              lP = Math.min(RP, PP.duration);
                            return (0, yP.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, yP.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, yP.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": GP ? `Pause ${PP.name}` : `Play ${PP.name}`,
                                  onClick: vA,
                                  children: (0, yP.jsx)(pP, {
                                    name: GP ? "pause" : "play"
                                  })
                                }), (0, yP.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, yP.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, yP.jsx)("code", {
                                      children: PP.name
                                    }), (0, yP.jsx)("span", {
                                      children: PP.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, yP.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, yP.jsx)("span", {
                                      children: Bs(lP, PP.duration)
                                    }), (0, yP.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: PP.duration || 1,
                                      step: .01,
                                      value: lP,
                                      disabled: 0 === PP.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Bs(lP,PP.duration)} of ${Bs(PP.duration,PP.duration)}`,
                                      onChange: PP => {
                                        const JP = Number(PP.target.value);
                                        ! function(PP) {
                                          var JP;
                                          SA = PP, null === (JP = fA) || void 0 === JP || JP.seek(PP)
                                        }(JP), fP(JP)
                                      }
                                    }), (0, yP.jsx)("span", {
                                      children: PP.duration > 0 ? Bs(PP.duration, PP.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, yP.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, yP.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === JP ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === JP ? zA(SP.current) : (SP.current = JP, zA(0))
                                    },
                                    children: (0, yP.jsx)(pP, {
                                      name: "volume",
                                      className: sP()({
                                        Muted: 0 === JP
                                      })
                                    })
                                  }), (0, yP.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: JP,
                                    "aria-label": "Volume",
                                    onChange: PP => {
                                      zA(Number(PP.target.value))
                                    }
                                  })]
                                }), (0, yP.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var JP;
                                    null === (JP = document.querySelector(`[data-docs-track="${CSS.escape(RA(PP.name,PP.isSong))}"]`)) || void 0 === JP || JP.focus(), pA()
                                  },
                                  children: (0, yP.jsx)(pP, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Cs = RP(36);
                          const Ms = "docsTheme",
                            Us = window.matchMedia("(prefers-color-scheme: light)");

                          function ts(PP) {
                            let {
                              theme: JP,
                              onChange: RP
                            } = PP;
                            const AP = "dark" === JP ? "light" : "dark";
                            return (0, yP.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${AP} theme`,
                              title: `Switch to ${AP} theme`,
                              onClick: () => {
                                RP(AP)
                              },
                              children: (0, yP.jsx)(pP, {
                                name: "dark" === JP ? "moon" : "sun"
                              })
                            })
                          }
                          const bs = "https://github.com/Bloxdy/code-api",
                            Vs = "https://discord.gg/playbloxd",
                            Es = 180,
                            us = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function PS(PP) {
                            let {
                              basePath: JP,
                              activePageId: RP,
                              onNavigate: AP
                            } = PP;
                            return (0, yP.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: FP.map((PP => (0, yP.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, yP.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: PP.title
                                }), PP.pageIds.map((PP => {
                                  var fP;
                                  const GP = kP(PP);
                                  return (0, yP.jsxs)(SP.d, {
                                    to: QP(JP, GP),
                                    className: sP()("DocsNavLink", {
                                      Active: GP.id === RP
                                    }),
                                    "aria-current": GP.id === RP ? "page" : void 0,
                                    onClick: AP,
                                    children: [(0, yP.jsx)(pP, {
                                      name: GP.icon
                                    }), (0, yP.jsx)("span", {
                                      children: null !== (fP = GP.navTitle) && void 0 !== fP ? fP : GP.title
                                    })]
                                  }, GP.id)
                                }))]
                              }, PP.title)))
                            })
                          }

                          function JS(PP) {
                            let {
                              basePath: JP,
                              pageId: RP
                            } = PP;
                            const AP = FP.flatMap((PP => PP.pageIds)),
                              fP = AP.indexOf(RP),
                              sP = fP > 0 ? kP(AP[fP - 1]) : null,
                              GP = fP < AP.length - 1 ? kP(AP[fP + 1]) : null;
                            return (0, yP.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [sP ? (0, yP.jsxs)(SP.d, {
                                className: "DocsPagerLink Previous",
                                to: QP(JP, sP),
                                children: [(0, yP.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, yP.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: sP.title
                                })]
                              }) : (0, yP.jsx)("span", {}), GP && (0, yP.jsxs)(SP.d, {
                                className: "DocsPagerLink Next",
                                to: QP(JP, GP),
                                children: [(0, yP.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, yP.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: GP.title
                                })]
                              })]
                            })
                          }

                          function RS(PP) {
                            let {
                              basePath: JP,
                              embedded: RP = !1
                            } = PP;
                            const {
                              pageSlug: fP = ""
                            } = (0, GP.A)(), wP = (0, GP.s)(), IP = (0, GP.v)(), gP = (jP = fP, cP.find((PP => PP.slug === jP)));
                            var jP;
                            const [vP, zP] = function() {
                              const [PP, JP] = (0, AP.useState)((() => {
                                const PP = Cs.h.getItem(Ms);
                                return "dark" === PP || "light" === PP ? PP : null
                              })), [RP, fP] = (0, AP.useState)(Us.matches ? "light" : "dark");
                              return (0, AP.useEffect)((() => {
                                const PP = () => {
                                  fP(Us.matches ? "light" : "dark")
                                };
                                return Us.addEventListener("change", PP), () => {
                                  Us.removeEventListener("change", PP)
                                }
                              }), []), [null !== PP && void 0 !== PP ? PP : RP, PP => {
                                Cs.h.setItem(Ms, PP), JP(PP)
                              }]
                            }(), [xP, LP] = (0, AP.useState)(null), [HP, ZP] = (0, AP.useState)(!1), [nP, DP] = (0, AP.useState)(!1), [TP, aP] = (0, AP.useState)([]), YP = function(PP, JP) {
                              const [RP, fP] = (0, AP.useState)("");
                              return (0, AP.useEffect)((() => {
                                if (!JP) return;
                                let RP = 0;
                                const AP = () => {
                                    var AP, sP;
                                    RP = 0;
                                    const SP = JP.getBoundingClientRect().top + Es;
                                    let GP = null !== (AP = null === (sP = PP[0]) || void 0 === sP ? void 0 : sP.anchor) && void 0 !== AP ? AP : "";
                                    for (const JP of PP) {
                                      const PP = document.getElementById(JP.anchor);
                                      PP && PP.getBoundingClientRect().top <= SP && (GP = JP.anchor)
                                    }
                                    JP.scrollTop + JP.clientHeight >= JP.scrollHeight - 2 && JP.scrollTop > 0 && PP.length > 0 && (GP = PP[PP.length - 1].anchor), fP(GP)
                                  },
                                  sP = () => {
                                    RP || (RP = requestAnimationFrame(AP))
                                  };
                                return AP(), JP.addEventListener("scroll", sP, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(RP), JP.removeEventListener("scroll", sP)
                                }
                              }), [PP, JP]), RP
                            }(TP, xP), iP = "" === fP && wP.hash ? function(PP) {
                              const JP = (0, hP.v)(PP);
                              if (dP(kP("welcome"), JP)) return null;
                              const RP = Object.hasOwn(BP, JP) ? BP[JP] : null;
                              if (RP) return {
                                page: kP(RP.pageId),
                                anchor: RP.anchor
                              };
                              const AP = kP("readme");
                              return dP(AP, JP) ? {
                                page: AP,
                                anchor: JP
                              } : KP(`#${JP}`)
                            }(wP.hash) : null;
                            (0, AP.useEffect)((() => (lP.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              lP.e.set({
                                musicOnFromPage: !0
                              }), pA()
                            })), []), (0, AP.useEffect)((() => {
                              const PP = PP => {
                                const JP = PP.target;
                                if (JP.closest(".DocsTextDialog")) return;
                                const RP = JP.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(JP.tagName);
                                "k" === PP.key && (PP.metaKey || PP.ctrlKey) || "/" === PP.key && !RP ? (PP.preventDefault(), DP(!0)) : "Escape" === PP.key && ZP(!1)
                              };
                              return window.addEventListener("keydown", PP), () => {
                                window.removeEventListener("keydown", PP)
                              }
                            }), []);
                            const WP = (0, AP.useRef)(null);
                            (0, AP.useLayoutEffect)((() => {
                              var PP, JP;
                              if (!xP) return;
                              const RP = WP.current === wP.pathname;
                              WP.current = wP.pathname;
                              const AP = (0, hP.v)(wP.hash),
                                fP = AP ? document.getElementById(AP) : null;
                              if (null === (PP = xP.querySelector(".DocsTargeted")) || void 0 === PP || PP.classList.remove("DocsTargeted"), null === fP || void 0 === fP || null === (JP = fP.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === JP || JP.classList.add("DocsTargeted"), fP) {
                                var sP;
                                const PP = fP.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (sP = fP.closest(".DocsChangelogEntry")) && void 0 !== sP ? sP : fP).scrollIntoView({
                                  block: PP ? "center" : "start",
                                  behavior: RP ? "smooth" : "auto"
                                })
                              } else RP || xP.scrollTo({
                                top: 0
                              })
                            }), [xP, wP.pathname, wP.hash, wP.key]);
                            const mP = (0, AP.useCallback)((() => {
                                ZP(!1)
                              }), []),
                              OP = (0, AP.useCallback)((PP => {
                                IP({
                                  hash: PP
                                })
                              }), [IP]);
                            if (iP) return (0, yP.jsx)(GP.d, {
                              replace: !0,
                              to: QP(JP, iP.page, iP.anchor)
                            });
                            if (!gP) return (0, yP.jsx)(GP.d, {
                              replace: !0,
                              to: JP
                            });
                            const rP = RP ? "div" : "main";
                            return (0, yP.jsx)(yJ.Provider, {
                              value: JP,
                              children: (0, yP.jsx)(zJ.Provider, {
                                value: xP,
                                children: (0, yP.jsxs)("div", {
                                  ref: LP,
                                  className: sP()("DocsSite", {
                                    Embedded: RP,
                                    NavOpen: HP
                                  }),
                                  "data-theme": vP,
                                  children: [(0, yP.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, yP.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": HP ? "Close menu" : "Open menu",
                                      "aria-expanded": HP,
                                      onClick: () => {
                                        ZP(!HP)
                                      },
                                      children: (0, yP.jsx)(pP, {
                                        name: HP ? "cross" : "menu"
                                      })
                                    }), (0, yP.jsxs)(SP.d, {
                                      to: JP,
                                      className: "DocsBrand",
                                      children: [(0, yP.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, yP.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, yP.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, yP.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        DP(!0)
                                      },
                                      children: [(0, yP.jsx)(pP, {
                                        name: "magnifying-glass"
                                      }), (0, yP.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, yP.jsxs)("kbd", {
                                        children: [us ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, yP.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, yP.jsxs)("a", {
                                        href: Vs,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, yP.jsx)(pP, {
                                          name: "discord"
                                        }), (0, yP.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, yP.jsxs)("a", {
                                        href: bs,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, yP.jsx)(pP, {
                                          name: "external-link"
                                        }), (0, yP.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !RP && (0, yP.jsxs)(SP.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, yP.jsx)(pP, {
                                          name: "play"
                                        }), (0, yP.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, yP.jsx)(ts, {
                                        theme: vP,
                                        onChange: zP
                                      })]
                                    })]
                                  }), (0, yP.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, yP.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, yP.jsx)(PS, {
                                        basePath: JP,
                                        activePageId: gP.id,
                                        onNavigate: mP
                                      })
                                    }), (0, yP.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: mP
                                    }), (0, yP.jsxs)(rP, {
                                      className: "DocsMain",
                                      children: [(0, yP.jsx)(as, {
                                        page: gP,
                                        onTocChange: aP
                                      }, gP.id), (0, yP.jsx)(JS, {
                                        basePath: JP,
                                        pageId: gP.id
                                      })]
                                    }), (0, yP.jsx)("aside", {
                                      className: sP()("DocsToc", {
                                        Timeline: "changelog" === gP.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, yP.jsx)(ms, {
                                        isChangelog: "changelog" === gP.layout,
                                        toc: TP,
                                        activeAnchor: YP,
                                        onNavigate: OP
                                      })
                                    })]
                                  }), (0, yP.jsx)(Qs, {}), nP && (0, yP.jsx)(Ks, {
                                    basePath: JP,
                                    onClose: () => {
                                      DP(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6900: (PP, JP, RP) => {
                          RP.d(JP, {
                            c: () => GP
                          });
                          var AP = RP(71),
                            fP = RP(445),
                            sP = RP(2537),
                            SP = RP(1536);

                          function GP(PP) {
                            let {
                              text: JP
                            } = PP;
                            const RP = [];
                            let GP = "";
                            return (0, fP.nc)(JP).forEach(((PP, JP) => {
                              if ("string" === typeof PP || !(0, sP.h)(PP.icon)) return void(GP += "string" === typeof PP ? PP : PP.icon);
                              const fP = Math.max(0, GP.trimEnd().search(/\S{1,12}$/));
                              RP.push((0, SP.jsxs)(AP.Fragment, {
                                children: [GP.slice(0, fP), (0, SP.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [GP.slice(fP), (0, SP.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": PP.icon,
                                    children: (0, SP.jsx)(sP.d, {
                                      itemName: PP.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, JP)), GP = ""
                            })), RP.push(GP), (0, SP.jsx)(SP.Fragment, {
                              children: RP
                            })
                          }
                        }, 6817: (PP, JP, RP) => {
                          RP.d(JP, {
                            d: () => LP,
                            b: () => xP
                          });
                          var AP = RP(71),
                            fP = RP(1781),
                            sP = RP(2359),
                            SP = RP(6823),
                            GP = RP(1536);
                          const lP = (0, AP.memo)((function(PP) {
                            let {
                              initialParameters: JP
                            } = PP;
                            const RP = (0, AP.useRef)(null),
                              fP = (0, AP.useRef)(null),
                              lP = (0, AP.useRef)(0),
                              wP = (0, AP.useRef)(null),
                              IP = JP.description,
                              gP = JP.mf,
                              {
                                scale: jP,
                                rotation: vP
                              } = null !== JP && void 0 !== JP ? JP : {},
                              yP = (0, SP.d)();
                            return (0, AP.useEffect)((() => {
                              const PP = yP.onFrame((() => {
                                const PP = yP.getState();
                                if (!PP.isActive || !RP.current || !fP.current) return;
                                const JP = PP.state;
                                if (RP.current.value = JP.progress, JP.clickCount > lP.current) {
                                  lP.current = JP.clickCount;
                                  const PP = fP.current;
                                  PP.classList.add("pulse"), wP.current = setTimeout((() => {
                                    PP.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(wP.current), PP()
                              }
                            }), [yP]), (0, GP.jsx)(GP.Fragment, {
                              children: (0, GP.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== jP && {
                                    "--scale": jP
                                  },
                                  ...null !== vP && {
                                    "--rotation": `${vP}deg`
                                  }
                                },
                                children: [(0, GP.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: RP
                                }), (0, GP.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: fP,
                                  children: (0, GP.jsx)(sP.d, {
                                    text: [{
                                      icon: gP
                                    }]
                                  })
                                }), (0, GP.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, GP.jsx)(sP.d, {
                                    text: IP
                                  })
                                })]
                              })
                            })
                          }));
                          var wP = RP(1337),
                            IP = RP.n(wP);
                          const gP = 2 * Math.PI * 90,
                            jP = (0, AP.memo)((function(PP) {
                              let {
                                initialParameters: JP
                              } = PP;
                              const RP = (0, AP.useRef)(null),
                                fP = (0, AP.useRef)(null),
                                lP = (0, AP.useRef)(null),
                                wP = JP.label,
                                jP = JP.icon,
                                vP = JP.Xf,
                                {
                                  scale: yP,
                                  rotation: zP,
                                  Nf: pP
                                } = null !== JP && void 0 !== JP ? JP : {},
                                xP = (0, SP.d)();
                              return (0, AP.useEffect)((() => {
                                const PP = xP.onFrame((() => {
                                  var PP, JP;
                                  const AP = xP.getState();
                                  if (!AP.isActive || !fP.current) return;
                                  const sP = AP.state,
                                    SP = null !== (PP = sP.timeRemaining) && void 0 !== PP ? PP : 0,
                                    GP = null !== (JP = sP.rf) && void 0 !== JP ? JP : 1,
                                    wP = gP * (1 - SP / GP);
                                  fP.current.style.strokeDashoffset = `${wP}`, RP.current && (RP.current.style.opacity = SP > 0 ? "1" : "0"), lP.current && vP && (lP.current.textContent = `${(SP/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  PP()
                                }
                              }), [xP, vP]), (0, GP.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: RP,
                                style: {
                                  ...null !== yP && {
                                    "--scale": yP
                                  },
                                  ...null !== zP && {
                                    "--rotation": `${zP}deg`
                                  }
                                },
                                children: [(0, GP.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, GP.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, GP.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, GP.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: gP,
                                      ref: fP
                                    })]
                                  }), (0, GP.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, GP.jsx)(sP.d, {
                                      text: [{
                                        icon: jP
                                      }],
                                      className: IP()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: pP
                                      })
                                    })
                                  })]
                                }), (0, GP.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, GP.jsx)(sP.d, {
                                    text: wP,
                                    className: "QTETimedClickLabelText"
                                  }), vP && (0, GP.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: lP
                                  })]
                                })]
                              })
                            })),
                            vP = (0, AP.memo)((function(PP) {
                              let {
                                initialParameters: JP
                              } = PP;
                              const RP = (0, AP.useRef)(null),
                                fP = (0, AP.useRef)(null),
                                lP = (0, AP.useRef)(null),
                                wP = (0, AP.useRef)(!1),
                                IP = JP.description,
                                gP = null === JP || void 0 === JP ? void 0 : JP.icon,
                                jP = (0, SP.d)();
                              return (0, AP.useEffect)((() => {
                                const PP = jP.onFrame((() => {
                                  const PP = jP.getState();
                                  if (!PP.isActive) return;
                                  const JP = PP.state;
                                  if (RP.current) {
                                    const PP = 100 * (JP.catchZonePosition - JP.kf / 2);
                                    RP.current.style.left = `${PP}%`, RP.current.style.width = 100 * JP.kf + "%", JP.isCatching !== wP.current && (wP.current = JP.isCatching, JP.isCatching ? RP.current.classList.add("catching") : RP.current.classList.remove("catching"))
                                  }
                                  fP.current && (fP.current.style.left = 100 * JP.moverPosition + "%"), lP.current && (lP.current.value = JP.progress)
                                }));
                                return () => {
                                  PP()
                                }
                              }), [jP]), (0, GP.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, GP.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, GP.jsx)(sP.d, {
                                    text: IP
                                  })
                                }), (0, GP.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: lP
                                }), (0, GP.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, GP.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: RP
                                  }), (0, GP.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: fP,
                                    children: (0, GP.jsx)("span", {
                                      children: gP && (0, GP.jsx)(sP.d, {
                                        text: [{
                                          icon: gP,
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
                          var yP = RP(766);
                          const zP = (0, AP.memo)((function(PP) {
                              let {
                                initialParameters: JP
                              } = PP;
                              const RP = (0, AP.useRef)(null),
                                fP = JP.label,
                                lP = JP.Cf,
                                {
                                  icon: wP,
                                  scale: IP,
                                  rotation: gP
                                } = null !== JP && void 0 !== JP ? JP : {},
                                jP = 100 * (.5 - lP / 2),
                                vP = 100 * lP,
                                zP = (0, SP.d)();
                              return (0, AP.useEffect)((() => {
                                const PP = zP.onFrame((() => {
                                  const PP = zP.getState();
                                  if (!PP.isActive || !RP.current) return;
                                  const JP = PP.state;
                                  RP.current.style.left = 100 * JP.markerPosition + "%"
                                }));
                                return () => {
                                  PP()
                                }
                              }), [zP]), (0, GP.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, yP.J)(IP) && {
                                    "--scale": IP
                                  },
                                  ...!(0, yP.J)(gP) && {
                                    "--rotation": `${gP}deg`
                                  }
                                },
                                children: [wP && (0, GP.jsx)(sP.d, {
                                  text: [{
                                    icon: wP
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, GP.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, GP.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${jP}%`,
                                      width: `${vP}%`
                                    }
                                  }), (0, GP.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: RP
                                  })]
                                }), (0, GP.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, GP.jsx)(sP.d, {
                                    text: fP
                                  })
                                })]
                              })
                            })),
                            pP = (0, AP.memo)((function(PP) {
                              let {
                                initialParameters: JP
                              } = PP;
                              const RP = (0, AP.useRef)(null),
                                [fP, lP] = (0, AP.useState)((() => new Array(JP.Uf).fill("pending"))),
                                [wP, IP] = (0, AP.useState)((() => {
                                  const PP = JP.Vf;
                                  return (0, yP.J)(PP) || PP <= 0 ? [] : new Array(PP).fill("pending")
                                })),
                                gP = JP.label,
                                {
                                  icon: jP
                                } = JP,
                                vP = (0, AP.useRef)(0),
                                zP = (0, AP.useRef)(0),
                                pP = (0, AP.useRef)([]),
                                xP = (0, SP.d)();
                              return (0, AP.useEffect)((() => {
                                const PP = xP.onFrame((() => {
                                  const PP = xP.getState();
                                  if (!PP.isActive || !RP.current) return;
                                  const JP = PP.state,
                                    AP = 30 + 60 * JP.outerCircleProgress;
                                  if (RP.current.setAttribute("r", String(AP)), !0 === JP.lastClickResult && JP.successes > vP.current) {
                                    RP.current.classList.remove("QTERhythmClickOuterCircle--miss"), RP.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const PP = setTimeout((() => {
                                      var PP;
                                      null === (PP = RP.current) || void 0 === PP || PP.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    pP.current.push(PP)
                                  } else if (!1 === JP.lastClickResult && JP.misses > zP.current) {
                                    RP.current.classList.remove("QTERhythmClickOuterCircle--hit"), RP.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const PP = setTimeout((() => {
                                      var PP;
                                      null === (PP = RP.current) || void 0 === PP || PP.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    pP.current.push(PP)
                                  }
                                  JP.successes === vP.current && JP.misses === zP.current || (vP.current = JP.successes, zP.current = JP.misses, lP((PP => {
                                    const RP = [...PP];
                                    for (let AP = 0; AP < JP.Uf; AP++) RP[AP] = AP < JP.successes ? "success" : "pending";
                                    return RP
                                  })), IP((PP => {
                                    if (0 === PP.length) return PP;
                                    const RP = [...PP];
                                    for (let AP = 0; AP < RP.length; AP++) RP[AP] = AP < JP.misses ? "miss" : "pending";
                                    return RP
                                  })))
                                }));
                                return () => {
                                  PP();
                                  for (const PP of pP.current) clearTimeout(PP);
                                  pP.current = []
                                }
                              }), [xP]), (0, GP.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, GP.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: fP.map(((PP, JP) => (0, GP.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === PP ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, JP)))
                                }), (0, GP.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, GP.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, GP.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, GP.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: RP
                                    })]
                                  }), jP && (0, GP.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, GP.jsx)(sP.d, {
                                      text: [{
                                        icon: jP
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), wP.length > 0 && (0, GP.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: wP.map(((PP, JP) => (0, GP.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === PP ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, JP)))
                                }), (0, GP.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, GP.jsx)(sP.d, {
                                    text: gP
                                  })
                                })]
                              })
                            }));

                          function xP(PP) {
                            let {
                              qte: JP
                            } = PP;
                            switch (JP.type) {
                              case "progressBar":
                                return (0, GP.jsx)(lP, {
                                  initialParameters: JP.parameters
                                });
                              case "timedClick":
                                return (0, GP.jsx)(jP, {
                                  initialParameters: JP.parameters
                                });
                              case "gravityBar":
                                return (0, GP.jsx)(vP, {
                                  initialParameters: JP.parameters
                                });
                              case "precisionBar":
                                return (0, GP.jsx)(zP, {
                                  initialParameters: JP.parameters
                                });
                              case "rhythmClick":
                                return (0, GP.jsx)(pP, {
                                  initialParameters: JP.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const LP = (0, AP.memo)((function() {
                            const [PP, JP] = (0, AP.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, fP.h)("qteStateUpdated", (PP => {
                              JP(PP)
                            })), PP.isActive && PP.type ? (0, GP.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, GP.jsx)(xP, {
                                qte: PP
                              })
                            }) : null
                          }))
                        }, 6823: (PP, JP, RP) => {
                          RP.d(JP, {
                            c: () => GP,
                            d: () => lP
                          });
                          var AP = RP(71),
                            fP = RP(1554),
                            sP = RP(6825);
                          const SP = {
                              getState: () => sP.e.getCurrentState(),
                              onFrame: fP.I
                            },
                            GP = (0, AP.createContext)(SP);

                          function lP() {
                            return (0, AP.useContext)(GP)
                          }
                        }, 6908: (PP, JP, RP) => {
                          RP.d(JP, {
                            e: () => oP,
                            i: () => XP
                          });
                          var AP = RP(6917),
                            fP = RP(445);
                          const sP = 120,
                            SP = 260,
                            GP = 1.15,
                            lP = 1.2,
                            wP = 2,
                            IP = 1.08,
                            gP = .8,
                            jP = .95,
                            vP = 8,
                            yP = "[\"')\\]\u300d\u300f\uff09]*",
                            zP = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yP}$`),
                            pP = new RegExp(`[?\uff1f]${yP}$`),
                            xP = new RegExp(`[!\uff01]${yP}$`),
                            LP = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            HP = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            ZP = new RegExp(`[${HP}]`),
                            nP = new RegExp(`[${HP}]|[^${HP}]+`, "g"),
                            DP = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function TP(PP) {
                            let JP = 2166136261;
                            for (let RP = 0; RP < PP.length; RP++) JP ^= PP.charCodeAt(RP), JP = Math.imul(JP, 16777619);
                            return (JP >>> 0) / 4294967295 * 2 - 1
                          }

                          function hP(PP) {
                            var JP;
                            if (ZP.test(PP)) return 1;
                            const RP = PP.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              AP = RP.replace(/[^0-9]/g, "");
                            if (AP.length > 0 && !/\p{L}/u.test(RP)) return Math.min(AP.length, 4);
                            const fP = null !== (JP = RP.match(DP)) && void 0 !== JP ? JP : [];
                            if (0 === fP.length) {
                              var sP, SP;
                              const PP = null !== (sP = null === (SP = RP.match(/\p{L}/gu)) || void 0 === SP ? void 0 : SP.length) && void 0 !== sP ? sP : 0;
                              return 0 === PP ? 0 : Math.min(Math.max(1, Math.round(PP / 2.5)), vP)
                            }
                            const GP = RP.replace(/[^\p{L}]/gu, ""),
                              lP = fP.length > 1 && "e" === fP.at(-1) && GP.endsWith("e") && !GP.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(PP.replace(/[^\p{L}]/gu, ""));
                            return Math.min(fP.length - (lP ? 1 : 0), vP)
                          }

                          function aP(PP) {
                            return PP.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function YP(PP) {
                            const JP = PP.replace(/[^\p{L}]/gu, "");
                            return JP.length >= 2 && JP === JP.toUpperCase() && JP !== JP.toLowerCase()
                          }

                          function iP(PP, JP) {
                            var RP;
                            const vP = JP && (0, AP.i)(JP),
                              yP = null !== (RP = null === vP || void 0 === vP ? void 0 : vP.syllableMs) && void 0 !== RP ? RP : AP.c,
                              HP = function(PP) {
                                const JP = [];
                                for (const AP of (0, fP.nc)(PP))
                                  if ("string" === typeof AP)
                                    for (const PP of AP.split(/(\s+)/)) {
                                      if ("" === PP) continue;
                                      if (/^\s+$/.test(PP)) {
                                        JP.push({
                                          kind: "space",
                                          text: PP
                                        });
                                        continue
                                      }
                                      if (!ZP.test(PP)) {
                                        JP.push({
                                          kind: "word",
                                          text: PP,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let AP = !0;
                                      for (const fP of null !== (RP = PP.match(nP)) && void 0 !== RP ? RP : []) {
                                        var RP;
                                        const PP = JP.at(-1);
                                        AP || "word" !== (null === PP || void 0 === PP ? void 0 : PP.kind) || ZP.test(fP) || /[\p{L}\p{N}]/u.test(fP) ? (AP || JP.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), JP.push({
                                          kind: "word",
                                          text: fP,
                                          delayMs: 0
                                        }), AP = !1) : PP.text += fP
                                      }
                                    } else JP.push({
                                      kind: "icon",
                                      text: AP.icon,
                                      delayMs: 0
                                    });
                                return JP
                              }(PP),
                              DP = [];
                            let iP = [];
                            for (const AP of HP) "space" !== AP.kind && (iP.push(AP), zP.test(AP.text) && (DP.push(iP), iP = []));
                            DP.push(iP);
                            const WP = [];
                            let mP = 0;
                            for (const AP of DP) {
                              var OP, rP;
                              const PP = null !== (OP = null === (rP = AP.at(-1)) || void 0 === rP ? void 0 : rP.text) && void 0 !== OP ? OP : "",
                                JP = pP.test(PP),
                                RP = xP.test(PP),
                                fP = AP.map((PP => "word" === PP.kind ? hP(PP.text) : 1)),
                                HP = fP.findLastIndex((PP => PP > 0));
                              for (const [pP, xP] of AP.entries()) {
                                const PP = "word" === xP.kind,
                                  AP = fP[pP];
                                xP.delayMs = mP;
                                for (let fP = 0; vP && fP < AP; fP++) {
                                  const {
                                    intonation: sP
                                  } = vP;
                                  let SP = HP > 0 ? -sP.declineSemitones * (pP / HP) : 0;
                                  SP += TP(`${aP(xP.text)}|${fP}`) * sP.variationSemitones;
                                  const zP = Math.min(1, sP.variationSemitones);
                                  let LP = vP.glideSemitones,
                                    ZP = 1;
                                  RP && (SP += sP.exclaimLiftSemitones, ZP *= GP), JP && pP === HP && (SP += sP.questionRiseSemitones * (AP > 1 ? .5 + .5 * fP / (AP - 1) : 1), fP === AP - 1 && (LP = Math.abs(LP) + sP.questionRiseSemitones / 2)), PP && YP(xP.text) && (SP += wP * zP, ZP *= lP), AP > 1 && 0 === fP && (SP += gP * zP, ZP *= IP), WP.push({
                                    atMs: mP + fP * yP,
                                    semitones: SP,
                                    glideSemitones: LP,
                                    durationMs: fP < AP - 1 ? Math.min(vP.durationMs, yP * jP) : vP.durationMs,
                                    level: ZP
                                  })
                                }
                                mP += AP * yP + (zP.test(xP.text) ? SP : LP.test(xP.text) ? sP : 0)
                              }
                            }
                            return {
                              pieces: HP.map((PP => "space" === PP.kind ? PP : "icon" === PP.kind ? {
                                kind: "icon",
                                icon: PP.text,
                                delayMs: PP.delayMs
                              } : {
                                kind: "word",
                                text: PP.text,
                                delayMs: PP.delayMs
                              })),
                              blips: WP
                            }
                          }
                          var WP = RP(1442),
                            mP = RP(1486),
                            OP = RP(2412);

                          function rP(PP) {
                            if ("string" === typeof PP) return PP;
                            const JP = mP.g.get().getCurrentLanguageCode();
                            return (0, WP.t)(JP, PP.translationKey, (0, WP.q)(PP.params, OP.b.shown))
                          }

                          function XP(PP) {
                            const JP = void 0 === PP.voice ? null : (0, AP.l)(PP.voice),
                              RP = JP && (0, AP.i)(JP);
                            return {
                              plan: iP(rP(PP.line), RP),
                              synth: RP
                            }
                          }

                          function oP(PP) {
                            const JP = [];
                            let RP = [];
                            for (const [fP, sP] of PP.entries()) {
                              var AP;
                              "space" === sP.kind && (" " !== sP.text || "icon" !== (null === (AP = PP[fP + 1]) || void 0 === AP ? void 0 : AP.kind)) ? (RP.length > 0 && JP.push(RP), JP.push([sP]), RP = []) : RP.push(sP)
                            }
                            return RP.length > 0 && JP.push(RP), JP
                          }
                        }, 6919: (PP, JP, RP) => {
                          RP.d(JP, {
                            c: () => IP,
                            f: () => gP
                          });
                          var AP = RP(6921),
                            fP = RP(16);
                          const sP = .25,
                            SP = .85,
                            GP = .02,
                            lP = .01;

                          function wP(PP, JP, RP, AP, fP, sP, GP) {
                            const {
                              waveform: lP,
                              pitchHz: wP,
                              attackMs: IP,
                              releaseMs: gP,
                              lowpassHz: jP
                            } = RP, vP = fP + AP.durationMs / 1e3, yP = wP * 2 ** (AP.semitones / 12), zP = PP.createOscillator();
                            zP.type = lP, zP.frequency.setValueAtTime(yP, fP), zP.frequency.exponentialRampToValueAtTime(yP * 2 ** (AP.glideSemitones / 12), vP);
                            const pP = fP + Math.min(IP, AP.durationMs) / 1e3,
                              xP = PP.createGain();
                            xP.gain.setValueAtTime(0, fP), xP.gain.linearRampToValueAtTime(sP, pP), xP.gain.linearRampToValueAtTime(sP * SP, Math.max(pP, vP - gP / 1e3)), xP.gain.linearRampToValueAtTime(0, vP);
                            const LP = [zP];
                            if (null !== jP) {
                              const JP = PP.createBiquadFilter();
                              JP.type = "lowpass", JP.frequency.value = jP, LP.push(JP)
                            }
                            LP.push(xP, JP);
                            for (let SP = 1; SP < LP.length; SP++) LP[SP - 1].connect(LP[SP]);
                            return zP.onended = () => {
                              for (const PP of LP.slice(0, -1)) PP.disconnect();
                              GP()
                            }, zP.start(fP), zP.stop(vP), zP
                          }

                          function IP(PP, JP, RP, AP, fP, SP) {
                            if (0 === AP.length) return SP(), () => {};
                            const IP = sP * RP.volume * fP,
                              gP = PP.createGain();
                            gP.connect(JP);
                            const jP = PP.currentTime + GP,
                              vP = new Set;
                            for (const sP of AP) {
                              const JP = wP(PP, gP, RP, sP, jP + sP.atMs / 1e3, IP * sP.level, (() => {
                                vP.delete(JP), 0 === vP.size && (gP.disconnect(), SP())
                              }));
                              vP.add(JP)
                            }
                            return () => {
                              const JP = PP.currentTime;
                              gP.gain.setTargetAtTime(0, JP, lP);
                              for (const PP of vP) try {
                                PP.stop(JP + 5 * lP)
                              } catch {}
                            }
                          }

                          function gP(PP, JP) {
                            var RP;
                            const sP = AP.Howler.ctx,
                              SP = AP.Howler.masterGain;
                            if (!sP || !SP || !fP.e.get("soundOnFromAd")) return () => {};
                            const GP = AP.Howler;
                            return null === (RP = GP._autoResume) || void 0 === RP || RP.call(GP), IP(sP, SP, PP, JP, fP.e.get("soundVolume"), (() => {
                              var PP;
                              null === (PP = GP._autoSuspend) || void 0 === PP || PP.call(GP)
                            }))
                          }
                        }, 6882: (PP, JP, RP) => {
                          RP.d(JP, {
                            b: () => GP,
                            c: () => fP,
                            e: () => lP,
                            i: () => SP,
                            l: () => sP
                          });
                          var AP = RP(6876);
                          const fP = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            sP = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            SP = `${AP.j} lists every page of the Bloxd Code API docs.`;

                          function GP(PP, JP) {
                            return `${PP.url}${encodeURIComponent(JP.toWellFormed())}`
                          }

                          function lP(PP) {
                            const JP = GP(fP, PP);
                            return JP.length <= 3e4 ? {
                              url: JP,
                              sendsPrompt: !0
                            } : {
                              url: new URL(fP.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6888: (PP, JP, RP) => {
                          function AP(PP) {
                            return `#${[0,1,2].map((JP=>Math.round(Math.min(255,Math.max(0,PP[JP]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function fP(PP) {
                            return [parseInt(PP.slice(1, 3), 16), parseInt(PP.slice(3, 5), 16), parseInt(PP.slice(5, 7), 16)]
                          }
                          RP.d(JP, {
                            c: () => fP,
                            f: () => AP
                          })
                        }, 6921: (PP, JP, RP) => {
                          RP.r(JP), RP.d(JP, {
                            Howl: () => fP.Howl,
                            Howler: () => fP.Howler,
                            howlerOutput: () => lP,
                            howlerResumed: () => TP,
                            musicOutput: () => ZP,
                            readyAudioContext: () => aP,
                            resumeHowler: () => DP,
                            whenAudioOutput: () => pP
                          });
                          var AP, fP = RP(6930),
                            sP = RP(5610),
                            SP = RP(6333);
                          const GP = fP.Howler,
                            lP = GP;

                          function wP() {
                            var PP, JP;
                            if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
                            const RP = navigator.audioSession;
                            let AP;
                            "auto" === (null === RP || void 0 === RP ? void 0 : RP.type) && (RP.type = "ambient");
                            try {
                              AP = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const fP = AP.createGain();
                            fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
                          }
                          GP._mobileUnloaded = !0;
                          const IP = GP.volume.bind(fP.Howler);
                          GP.volume = function() {
                            return wP(), IP(...arguments)
                          };
                          const gP = GP.mute.bind(fP.Howler);
                          GP.mute = PP => (wP(), gP(PP));
                          const jP = fP.Howl.prototype,
                            vP = jP.init;
                          jP.init = function(PP) {
                            return wP(), vP.call(this, PP)
                          };
                          let yP = [];
                          const zP = GP._setup;

                          function pP(PP) {
                            GP.ctx && GP.masterGain ? PP() : yP.push(PP)
                          }

                          function xP() {
                            for (; GP._html5AudioPool.length < GP.html5PoolSize;) {
                              const PP = new Audio;
                              PP._unlocked = !0, GP._releaseHtml5Audio(PP)
                            }
                            for (const JP of GP._howls)
                              if (!JP._webAudio)
                                for (const RP of JP._getSoundIds()) {
                                  var PP;
                                  const AP = null === (PP = JP._soundById(RP)) || void 0 === PP ? void 0 : PP._node;
                                  AP && !AP._unlocked && (AP._unlocked = !0, AP.load())
                                }
                          }
                          GP._setup = function() {
                            if (null === zP || void 0 === zP || zP.call(this), GP.ctx && GP.masterGain && yP.length > 0) {
                              const JP = yP;
                              yP = [];
                              for (const RP of JP) try {
                                RP()
                              } catch (PP) {
                                console.error("Audio output waiter failed", PP)
                              }
                            }
                          }, (0, SP.k)() && (GP._unlockAudio = () => {
                            const PP = GP.ctx;
                            if (GP._audioUnlocked || !PP) return;
                            GP.autoUnlock = !1;
                            const JP = PP.createBuffer(1, 1, 22050);
                            GP._scratchBuffer = JP;
                            const RP = new AbortController;
                            let AP = "afterPaint";
                            const fP = () => {
                                var AP;
                                if (GP._audioUnlocked) return;
                                null === (AP = GP._autoResume) || void 0 === AP || AP.call(GP);
                                const fP = PP.createBufferSource();
                                fP.buffer = JP, fP.connect(PP.destination), fP.start(0), PP.resume().catch((() => {})), fP.onended = () => {
                                  fP.disconnect(0), GP._audioUnlocked = !0, RP.abort();
                                  for (const PP of GP._howls) PP._emit("unlock")
                                }
                              },
                              lP = () => {
                                xP(), fP()
                              },
                              wP = JP => {
                                if (xP(), "inTap" === AP) {
                                  if ("running" === PP.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), fP()
                                } else "afterPaint" === AP && (AP = "queued", (0, sP.e)(JP.timeStamp, (() => {
                                  AP = "inTap", fP()
                                })))
                              };
                            for (const sP of ["touchstart", "touchend"]) document.addEventListener(sP, lP, {
                              capture: !0,
                              signal: RP.signal
                            });
                            for (const sP of SP.c) document.addEventListener(sP, wP, {
                              capture: !0,
                              signal: RP.signal
                            })
                          });
                          let LP = 0;
                          const HP = null === (AP = GP._autoSuspend) || void 0 === AP ? void 0 : AP.bind(fP.Howler);

                          function ZP() {
                            aP();
                            const {
                              ctx: PP,
                              masterGain: JP
                            } = GP;
                            return PP && JP ? {
                              ctx: PP,
                              destination: JP,
                              holdAwake: PP => {
                                var JP, RP;
                                (LP += PP ? 1 : -1, PP) ? null === (JP = GP._autoResume) || void 0 === JP || JP.call(GP): null === (RP = GP._autoSuspend) || void 0 === RP || RP.call(GP)
                              },
                              sleep: () => {
                                var JP;
                                if (LP > 0 || "suspending" === GP.state || "running" !== PP.state) return;
                                nP(), null === (JP = GP._autoSuspend) || void 0 === JP || JP.call(GP);
                                const RP = GP._suspendTimer;
                                if (null === RP || void 0 === RP) return;
                                clearTimeout(RP), GP._suspendTimer = null, GP.state = "suspending";
                                const AP = () => {
                                  var PP, JP;
                                  (GP.state = "suspended", GP._resumeAfterSuspend) && (delete GP._resumeAfterSuspend, null === (PP = GP._autoResume) || void 0 === PP || PP.call(GP), null === (JP = GP._autoSuspend) || void 0 === JP || JP.call(GP))
                                };
                                PP.suspend().then(AP, AP)
                              },
                              wake: DP
                            } : null
                          }

                          function nP() {
                            GP._suspendTimer && (clearTimeout(GP._suspendTimer), GP._suspendTimer = null)
                          }

                          function DP() {
                            const PP = GP.ctx;
                            if (PP && "running" !== PP.state) {
                              if ("suspending" === GP.state) return GP._resumeAfterSuspend = !0, void PP.resume().catch((() => {}));
                              nP(), PP.resume().then(hP, (() => {}))
                            }
                          }

                          function TP() {
                            "suspending" !== GP.state ? hP() : GP._resumeAfterSuspend = !0
                          }

                          function hP() {
                            var PP;
                            GP.state = "running";
                            for (const JP of GP._howls) JP._emit("resume");
                            null === (PP = GP._autoSuspend) || void 0 === PP || PP.call(GP)
                          }

                          function aP() {
                            var PP;
                            (GP.volume(), GP.ctx && GP.autoUnlock) && (null === (PP = GP._unlockAudio) || void 0 === PP || PP.call(GP))
                          }
                          HP && (GP._autoSuspend = () => LP > 0 ? fP.Howler : HP())
                        }, 6810: (PP, JP, RP) => {
                          RP.d(JP, {
                            C: () => vP,
                            F: () => jP,
                            e: () => AP,
                            h: () => SP,
                            j: () => pP,
                            n: () => zP,
                            r: () => GP,
                            v: () => fP,
                            w: () => sP,
                            z: () => yP
                          });
                          const AP = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function fP(PP) {
                            try {
                              return decodeURIComponent(PP.slice(1))
                            } catch {
                              return PP.slice(1)
                            }
                          }

                          function sP(PP) {
                            return PP.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const SP = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${AP.source}`, "g");

                          function GP(PP, JP) {
                            return 2 === PP.length ? JP.replace(/^ (.*) $/, "$1") : JP
                          }

                          function lP(PP) {
                            return "" === PP.trim()
                          }

                          function wP(PP) {
                            const JP = [];
                            for (const RP of PP.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) JP.length > 0 && JP[JP.length - 1].endsWith("\\") ? JP[JP.length - 1] += `|${RP}` : JP.push(RP);
                            return JP.map((PP => PP.trim().replaceAll("\\|", "|")))
                          }
                          const IP = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function gP(PP) {
                            const JP = [],
                              RP = [{
                                indent: -1,
                                items: JP
                              }];
                            let AP = null;
                            for (const fP of PP) {
                              const PP = fP.match(IP);
                              if (!PP) {
                                AP && (AP.text += ` ${fP.trim()}`);
                                continue
                              }
                              const JP = PP[1].replace(/\t/g, "  ").length;
                              for (; JP <= RP[RP.length - 1].indent;) RP.pop();
                              AP = {
                                text: PP[3].trim(),
                                children: []
                              }, RP[RP.length - 1].items.push(AP), RP.push({
                                indent: JP,
                                items: AP.children
                              })
                            }
                            return JP
                          }

                          function jP(PP) {
                            const JP = PP.replace(/\r\n/g, "\n").split("\n"),
                              RP = [];
                            let AP = 0;
                            for (; AP < JP.length;) {
                              const PP = JP[AP];
                              if (lP(PP)) {
                                AP++;
                                continue
                              }
                              const fP = PP.match(/^\s*```\s*(\w*)\s*$/);
                              if (fP) {
                                const PP = [];
                                for (AP++; AP < JP.length && !/^\s*```\s*$/.test(JP[AP]);) PP.push(JP[AP]), AP++;
                                AP++, RP.push({
                                  kind: "code",
                                  lang: fP[1] || "text",
                                  code: PP.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const SP = PP.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (SP) {
                                const PP = SP[2].trim();
                                RP.push({
                                  kind: "heading",
                                  level: SP[1].length,
                                  text: PP,
                                  anchor: sP(PP)
                                }), AP++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(PP)) {
                                RP.push({
                                  kind: "rule"
                                }), AP++;
                                continue
                              }
                              if (PP.trim().startsWith("|") && AP + 1 < JP.length && /^\s*\|[\s:|-]+\|\s*$/.test(JP[AP + 1])) {
                                const fP = wP(PP),
                                  sP = [];
                                for (AP += 2; AP < JP.length && JP[AP].trim().startsWith("|");) sP.push(wP(JP[AP])), AP++;
                                RP.push({
                                  kind: "table",
                                  header: fP,
                                  rows: sP
                                });
                                continue
                              }
                              if (PP.startsWith(">")) {
                                const PP = [];
                                for (; AP < JP.length && JP[AP].startsWith(">");) PP.push(JP[AP].replace(/^>\s?/, "")), AP++;
                                RP.push({
                                  kind: "quote",
                                  blocks: jP(PP.join("\n"))
                                });
                                continue
                              }
                              if (IP.test(PP)) {
                                const fP = [],
                                  sP = /^\s*\d+\./.test(PP);
                                for (; AP < JP.length && !lP(JP[AP]) && (IP.test(JP[AP]) || /^\s+\S/.test(JP[AP]));) fP.push(JP[AP]), AP++;
                                RP.push({
                                  kind: "list",
                                  ordered: sP,
                                  items: gP(fP)
                                });
                                continue
                              }
                              const GP = [];
                              for (; AP < JP.length && !lP(JP[AP]) && !/^\s*```/.test(JP[AP]) && !/^#{1,6}\s/.test(JP[AP]) && !JP[AP].startsWith(">") && !IP.test(JP[AP]) && (!JP[AP].trim().startsWith("|") || 0 !== GP.length);) GP.push(JP[AP].trim()), AP++;
                              0 === GP.length && (GP.push(JP[AP].trim()), AP++), RP.push({
                                kind: "paragraph",
                                text: GP.join(" ")
                              })
                            }
                            return RP
                          }

                          function vP(PP) {
                            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const RP = jP(PP);
                            let AP = "";
                            const fP = [],
                              sP = [],
                              SP = new Map;
                            for (const wP of RP) {
                              if ("heading" === wP.kind) {
                                var GP;
                                const PP = (null !== (GP = SP.get(wP.anchor)) && void 0 !== GP ? GP : 0) + 1;
                                SP.set(wP.anchor, PP), PP > 1 && (wP.anchor = `${wP.anchor}-${PP}`)
                              }
                              if ("heading" === wP.kind && 1 === wP.level && !AP) {
                                AP = wP.text;
                                continue
                              }
                              if ("heading" === wP.kind && wP.level <= JP) {
                                sP.push({
                                  heading: wP,
                                  blocks: []
                                });
                                continue
                              }
                              const PP = sP.at(-1);
                              PP ? PP.blocks.push(wP) : fP.push(wP)
                            }
                            const lP = PP => {
                              for (;
                                "rule" === (null === (JP = PP.at(-1)) || void 0 === JP ? void 0 : JP.kind);) {
                                var JP;
                                PP.pop()
                              }
                            };
                            lP(fP);
                            for (const wP of sP) lP(wP.blocks);
                            return {
                              title: AP,
                              intro: fP,
                              sections: sP
                            }
                          }

                          function yP(PP) {
                            return [{
                              heading: null,
                              blocks: PP.intro
                            }, ...PP.sections.map((PP => ({
                              heading: PP.heading,
                              blocks: PP.blocks
                            })))]
                          }

                          function zP(PP) {
                            return PP.flatMap((PP => "code" === PP.kind ? [PP] : "quote" === PP.kind ? zP(PP.blocks) : []))
                          }

                          function pP(PP) {
                            switch (PP.kind) {
                              case "heading":
                              case "paragraph":
                                return PP.text;
                              case "code":
                                return PP.code;
                              case "table":
                                return [PP.header, ...PP.rows].map((PP => PP.join(" "))).join(" ");
                              case "list": {
                                const JP = PP => PP.map((PP => `${PP.text} ${JP(PP.children)}`)).join(" ");
                                return JP(PP.items)
                              }
                              case "quote":
                                return PP.blocks.map(pP).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6876: (PP, JP, RP) => {
                          RP.d(JP, {
                            b: () => fP,
                            e: () => lP,
                            f: () => sP,
                            j: () => SP,
                            l: () => GP,
                            m: () => pP,
                            n: () => IP,
                            r: () => gP,
                            s: () => zP,
                            t: () => vP
                          });
                          var AP = RP(798);
                          const fP = 24e3,
                            sP = "/docs/llms.txt",
                            SP = `${AP.b}${sP}`,
                            GP = "/llms.txt",
                            lP = "/docs/llms-full.txt";

                          function wP(PP) {
                            return PP || "index"
                          }

                          function IP(PP) {
                            return `/docs/${wP(PP)}.md`
                          }

                          function gP(PP, JP) {
                            return `/docs/${wP(PP)}/${JP+1}.md`
                          }
                          const jP = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function vP(PP) {
                            const JP = jP.exec(PP);
                            return null === JP ? null : {
                              name: JP[1],
                              part: void 0 === JP[2] ? null : Number(JP[2])
                            }
                          }
                          const yP = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function zP(PP) {
                            const JP = yP.exec(PP);
                            if (null === JP) return null;
                            const [, RP = "", AP] = JP;
                            return void 0 === AP ? IP(RP) : gP(RP, Number(AP) - 1)
                          }

                          function pP(PP) {
                            return `/docsHtml/${wP(PP)}.html`
                          }
                        }, 6933: (PP, JP, RP) => {
                          function AP(PP) {
                            return {
                              notAfter: PP
                            }
                          }
                          RP.d(JP, {
                            c: () => lP,
                            d: () => wP,
                            e: () => GP,
                            h: () => AP,
                            l: () => fP,
                            n: () => sP,
                            p: () => SP,
                            q: () => IP,
                            s: () => gP
                          });
                          const fP = AP("\\w$."),
                            sP = AP("\\w.,");

                          function SP(PP) {
                            return JP => lP(JP, PP)
                          }

                          function GP(PP) {
                            return JP => !PP.test(JP.input.slice(0, JP.index))
                          }

                          function lP(PP, JP) {
                            return PP.index > 0 && new RegExp(`[${JP}]`).test(PP.input[PP.index - 1])
                          }

                          function wP(PP, JP, RP) {
                            return function(PP) {
                              return void 0 !== PP && "function" !== typeof PP
                            }(RP) ? function(PP, JP, RP) {
                              const AP = JP.flags.replace(/[gy]/g, ""),
                                fP = new RegExp(`[^${RP}](?:${JP.source})`, `${AP}g`),
                                sP = [],
                                SP = RP => {
                                  const AP = RP.index + RP[0].length;
                                  return ("" === RP[0] ? jP(PP, JP, AP) : AP) - 1
                                },
                                GP = new RegExp(`(?:${JP.source})`, `${AP}y`).exec(PP);
                              if (GP) {
                                if (sP.push(GP), !JP.global) return sP;
                                fP.lastIndex = SP(GP)
                              }
                              for (let lP = fP.exec(PP); lP; lP = fP.exec(PP)) {
                                const RP = jP(PP, JP, lP.index) - lP.index;
                                if (lP[0] = lP[0].slice(RP), lP.index += RP, sP.push(lP), !JP.global) break;
                                fP.lastIndex = SP(lP)
                              }
                              return sP
                            }(PP, JP, RP.notAfter) : function(PP, JP, RP) {
                              const AP = new RegExp(JP.source, `${JP.flags.replace(/[gy]/g,"")}g`),
                                fP = [];
                              for (let sP = AP.exec(PP); sP; sP = AP.exec(PP))
                                if (!RP || RP(sP)) {
                                  if (fP.push(sP), !JP.global) break;
                                  "" === sP[0] && (AP.lastIndex = jP(PP, JP, AP.lastIndex))
                                } else AP.lastIndex = jP(PP, JP, sP.index);
                              return fP
                            }(PP, JP, RP)
                          }

                          function IP(PP, JP, RP, AP) {
                            let fP = "",
                              sP = 0;
                            for (const SP of wP(PP, JP, RP)) fP += PP.slice(sP, SP.index) + AP(SP), sP = SP.index + SP[0].length;
                            return fP + PP.slice(sP)
                          }

                          function gP(PP, JP, RP) {
                            const AP = [];
                            let fP = 0;
                            for (const sP of wP(PP, JP, RP)) AP.push(PP.slice(fP, sP.index)), fP = sP.index + sP[0].length;
                            return [...AP, PP.slice(fP)]
                          }

                          function jP(PP, JP, RP) {
                            var AP;
                            return RP + (JP.unicode && (null !== (AP = PP.codePointAt(RP)) && void 0 !== AP ? AP : 0) > 65535 ? 2 : 1)
                          }
                        }, 6917: (PP, JP, RP) => {
                          RP.d(JP, {
                            c: () => fP,
                            f: () => AP,
                            h: () => sP,
                            i: () => lP,
                            l: () => SP
                          });
                          const AP = ["sine", "triangle", "square", "sawtooth"],
                            fP = 55,
                            sP = {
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

                          function SP(PP) {
                            return "string" !== typeof PP ? PP : Object.hasOwn(sP, PP) ? sP[PP] : null
                          }

                          function GP(PP, JP, RP) {
                            return Math.min(RP, Math.max(JP, PP))
                          }

                          function lP(PP) {
                            const JP = GP(PP.durationMs, 10, 500),
                              RP = GP(PP.attackMs, 0, JP),
                              {
                                intonation: fP
                              } = PP;
                            return {
                              waveform: AP.includes(PP.waveform) ? PP.waveform : "sine",
                              pitchHz: GP(PP.pitchHz, 20, 4e3),
                              glideSemitones: GP(PP.glideSemitones, -24, 24),
                              durationMs: JP,
                              attackMs: RP,
                              releaseMs: GP(PP.releaseMs, 0, JP - RP),
                              lowpassHz: null === PP.lowpassHz ? null : GP(PP.lowpassHz, 20, 2e4),
                              volume: GP(PP.volume, 0, 2),
                              intonation: {
                                variationSemitones: GP(fP.variationSemitones, 0, 6),
                                declineSemitones: GP(fP.declineSemitones, 0, 12),
                                questionRiseSemitones: GP(fP.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: GP(fP.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: GP(PP.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const PP in modules) Object.freeze(modules[PP]);