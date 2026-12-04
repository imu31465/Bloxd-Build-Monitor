export const id = 104;
export const ids = [104, 120];
export const modules = {
    6536: (FF, cF, IF) => {
      IF.d(cF, {
        b: () => BF,
        f: () => JF
      });
      var KF = IF(1294),
        sF = IF.n(KF),
        AF = IF(83),
        uF = IF(1393),
        iF = IF(6544),
        bF = IF(2249),
        oF = IF(3761),
        rF = IF(6549),
        GF = IF(1490);
      const kF = new WeakMap;
      let QF = 0;

      function YF(FF) {
        let cF = kF.get(FF);
        return void 0 === cF && (cF = QF++, kF.set(FF, cF)), cF
      }

      function zF(FF) {
        let {
          piece: cF
        } = FF;
        return "space" === cF.kind ? (0, GF.jsx)(GF.Fragment, {
          children: cF.text
        }) : (0, GF.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${cF.delayMs}ms`
          },
          children: (0, GF.jsx)(iF.e, {
            text: "icon" === cF.kind ? `[[${cF.icon}]]` : cF.text
          })
        })
      }

      function BF(FF) {
        let {
          display: cF
        } = FF;
        const {
          selectedLanguage: IF
        } = (0, uF.F)(), KF = (0, AF.useMemo)((() => (0, rF.d)((0, rF.h)(cF).plan.pieces)), [cF, IF.code]);
        return (0, GF.jsxs)("div", {
          className: sF()("Dialogue", {
            DialogueAnimateIn: !1 !== cF.animateIn
          }),
          children: [cF.speakerName && (0, GF.jsx)(bF.d, {
            text: cF.speakerName,
            className: "DialogueSpeaker"
          }), (0, GF.jsx)("p", {
            className: "DialogueLine",
            children: KF.map(((FF, cF) => 1 === FF.length && "space" === FF[0].kind ? FF[0].text : (0, GF.jsx)("span", {
              className: "DialogueGlue",
              children: FF.map(((FF, cF) => (0, GF.jsx)(zF, {
                piece: FF
              }, cF)))
            }, cF)))
          })]
        })
      }
      const JF = (0, AF.memo)((function() {
        const FF = (0, oF.e)("dialogue");
        return (0, GF.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: FF && (0, GF.jsx)(BF, {
            display: FF
          }, YF(FF))
        })
      }))
    },
    6425: (FF, cF, IF) => {
        IF.r(cF), IF.d(cF, {
          default: () => cu
        });
        var KF = IF(83),
          sF = IF(1294),
          AF = IF.n(sF),
          uF = IF(1777),
          iF = IF(1786),
          bF = IF(26),
          oF = IF(103),
          rF = IF(6428),
          GF = IF(6444),
          kF = IF(6447),
          QF = IF(5626),
          YF = IF(1490);
        const zF = "/textures/docs/icons";

        function BF(FF) {
          let {
            name: cF,
            isTinted: IF,
            className: KF,
            style: sF
          } = FF;
          const uF = `${zF}/${cF}.png`;
          return IF ? (0, YF.jsxs)("span", {
            className: AF()("DocsPixelIcon", "Tinted", KF),
            "aria-hidden": "true",
            style: sF,
            children: [(0, YF.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${uF}")`,
                WebkitMaskImage: `url("${uF}")`
              }
            }), (0, YF.jsx)("img", {
              src: uF,
              alt: ""
            })]
          }) : (0, YF.jsx)("img", {
            className: AF()("DocsPixelIcon", KF),
            src: uF,
            alt: "",
            "aria-hidden": "true",
            style: sF
          })
        }
        const JF = 1500;

        function SF() {
          const [FF, cF] = (0, KF.useState)(null);
          (0, KF.useEffect)((() => {
            if (null === FF) return;
            const IF = setTimeout((() => {
              cF(null)
            }), JF);
            return () => {
              clearTimeout(IF)
            }
          }), [FF]);
          return [FF, FF => {
            (0, QF.b)(FF).then((() => {
              cF({
                text: FF,
                failed: !1
              })
            }), (IF => {
              console.error("Could not copy to the clipboard", IF), cF({
                text: FF,
                failed: !0
              })
            }))
          }]
        }

        function VF(FF) {
          let {
            text: cF,
            label: IF,
            className: KF
          } = FF;
          const [sF, uF] = SF(), iF = !1 === (null === sF || void 0 === sF ? void 0 : sF.failed);
          return (0, YF.jsxs)("button", {
            type: "button",
            className: AF()("DocsCopyButton", KF, {
              Copied: iF
            }),
            title: "Copy to clipboard",
            "aria-label": IF ? void 0 : `Copy ${cF}`,
            onClick: FF => {
              FF.stopPropagation(), uF(cF)
            },
            children: [(0, YF.jsx)(BF, {
              name: iF ? "check" : "copy"
            }), IF && (0, YF.jsx)("span", {
              children: iF ? "Copied" : null !== sF && void 0 !== sF && sF.failed ? "Copy failed" : IF
            })]
          })
        }
        rF.c.registerLanguage("javascript", GF.b), rF.c.registerLanguage("typescript", kF.e);
        const tF = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          RF = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          pF = 24;

        function fF(FF) {
          let {
            code: cF,
            lang: IF,
            compact: sF = !1
          } = FF;
          const uF = (0, KF.useMemo)((() => function(FF, cF) {
              const IF = tF[cF];
              return IF ? rF.c.highlight(FF, {
                language: IF
              }).value : FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(cF, IF)), [cF, IF]),
            iF = cF.split("\n").length,
            bF = !sF && iF > pF + 6,
            [oF, GF] = (0, KF.useState)(!1),
            kF = tF[IF];
          return (0, YF.jsxs)("div", {
            className: AF()("DocsCodeBlock", {
              Compact: sF,
              Collapsed: bF && !oF
            }),
            children: [!sF && (0, YF.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, YF.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: kF ? RF[kF] : "Text"
              }), (0, YF.jsx)(VF, {
                text: cF,
                label: "Copy"
              })]
            }), (0, YF.jsx)("pre", {
              children: (0, YF.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: uF
                }
              })
            }), bF && (0, YF.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": oF,
              onClick: () => {
                GF(!oF)
              },
              children: [(0, YF.jsx)(BF, {
                name: oF ? "chevron-up" : "chevron-down"
              }), oF ? "Show less" : `Show all ${iF} lines`]
            })]
          })
        }
        var MF = IF(6467);
        var eF = IF(6453);
        const DF = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function LF(FF) {
          const cF = new Map;
          let IF, KF = [],
            sF = !1;
          const AF = () => {
            IF && cF.set(IF.name, IF.lines.join("\n").trimEnd())
          };
          for (const uF of FF.split("\n")) {
            const FF = uF.match(DF);
            sF || uF.startsWith("/*") ? (sF || (AF(), IF = void 0), KF.push(uF), sF = !uF.includes("*/")) : FF ? (AF(), IF = {
              name: FF[1],
              lines: [...KF, uF]
            }, KF = []) : IF && (uF.startsWith(" ") || uF.startsWith("\t") || /^[}\])|]/.test(uF)) ? IF.lines.push(uF) : IF && "" !== uF.trim() && (AF(), IF = void 0)
          }
          return AF(), cF
        }

        function CF(FF) {
          return "methods" === FF || "callbacks" === FF || "settings" === FF
        }
        const xF = {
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
              setterSnippet: (FF, cF) => `api.setClientOption(playerId, "${FF}", ${cF})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (FF, cF) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${FF}", ${cF})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (FF, cF) => `api.setMobSetting(mobId, "${FF}", ${cF})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (FF, cF) => `api.setVehicleSetting(vehicleId, "${FF}", ${cF})`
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
          aF = {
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

        function qF(FF) {
          return FF.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function PF(FF) {
          let cF = !1;
          return FF.split("\n").map((FF => (FF.startsWith("```") && (cF = !cF), !cF && /^#{3,} /.test(FF) ? FF.slice(1) : FF))).join("\n")
        }

        function TF(FF) {
          return "readme" === FF ? "getting-started" : qF(FF)
        }
        const dF = "## Glossary of Referenced Types";
        const XF = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...eF.e.flatMap((FF => {
            const cF = {
              id: FF.id,
              slug: TF(FF.id),
              title: FF.title,
              markdown: FF.content,
              ...xF[FF.id]
            };
            if ("readme" === FF.id) return function(FF) {
              const cF = FF.markdown.indexOf(dF),
                IF = FF.markdown.indexOf("\n```", cF),
                KF = FF.markdown.indexOf("\n```", IF + 1);
              if (-1 === cF || -1 === IF || -1 === KF) throw new Error(`Getting started has no "${dF}" section with a code block`);
              const sF = FF.markdown.slice(cF + 31, IF).trim(),
                AF = [...LF(FF.markdown.slice(FF.markdown.indexOf("\n", IF + 1) + 1, KF))].map((FF => {
                  let [cF, IF] = FF;
                  return `## ${cF}\n\n\`\`\`ts\n${IF}\n\`\`\`\n`
                })),
                uF = FF.markdown.slice(FF.markdown.indexOf("\n", KF + 1) + 1);
              return [{
                ...FF,
                markdown: `${FF.markdown.slice(0,cF)}${uF}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${sF}\n\n${AF.join("\n")}`
              }]
            }(cF);
            if ("howTo" === FF.id) {
              const {
                parent: FF,
                guides: IF
              } = function(FF) {
                const [cF, ...IF] = FF.markdown.split(/^(?=## )/m), KF = [cF], sF = [];
                for (const uF of IF) {
                  var AF;
                  const cF = uF.indexOf("\n"),
                    IF = uF.slice(3, cF).trim(),
                    iF = uF.slice(cF + 1);
                  if (!iF.includes("```")) {
                    KF.push(uF);
                    continue
                  }
                  const bF = null !== (AF = aF[IF]) && void 0 !== AF ? AF : {
                    icon: "lightbulb",
                    summary: `How to use ${IF.toLowerCase()} in World Code.`
                  };
                  sF.push({
                    id: `${FF.id}${IF.split(/[^A-Za-z0-9]+/).map((FF=>FF.charAt(0).toUpperCase()+FF.slice(1))).join("")}`,
                    slug: `${FF.slug}-${qF(IF)}`,
                    title: IF,
                    layout: "article",
                    sourceAnchor: (0, MF.q)(IF),
                    markdown: `# ${IF}\n\n${PF(iF)}`,
                    ...bF
                  })
                }
                return {
                  parent: {
                    ...FF,
                    markdown: KF.join(""),
                    childPageIds: sF.map((FF => FF.id))
                  },
                  guides: sF
                }
              }(cF);
              return [FF, ...IF]
            }
            return [cF]
          }))],
          yF = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...XF.filter((FF => void 0 !== FF.sourceAnchor)).map((FF => FF.id))]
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

        function lF(FF) {
          return XF.find((cF => cF.id === FF))
        }
        const HF = new Map;

        function OF(FF) {
          let cF = HF.get(FF.id);
          return cF || (cF = (0, MF.w)(FF.markdown, "changelog" === FF.layout ? 3 : 2), HF.set(FF.id, cF)), cF
        }

        function UF(FF, cF) {
          return OF(FF).sections.some((FF => FF.heading.anchor === cF || FF.blocks.some((FF => "heading" === FF.kind && FF.anchor === cF))))
        }

        function hF(FF) {
          const [cF, ...IF] = FF.replace(/^#/, "").split("-"), KF = XF.find((FF => FF.id === cF));
          if (!KF) return null;
          const sF = IF.length > 0 ? (0, MF.q)(IF.join("-")) : "";
          for (const uF of null !== (AF = KF.childPageIds) && void 0 !== AF ? AF : []) {
            var AF;
            const FF = lF(uF);
            if (FF.sourceAnchor === sF) return {
              page: FF,
              anchor: ""
            };
            if (UF(FF, sF)) return {
              page: FF,
              anchor: sF
            }
          }
          return {
            page: KF,
            anchor: sF
          }
        }
        const mF = {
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

        function nF(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const KF = cF.slug ? `${FF}/${cF.slug}` : FF;
          return IF ? `${KF}#${IF}` : KF
        }
        var ZF = IF(6470);
        const jF = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          NF = new Set(["GameApi", "Console", "_TypeOf"]),
          wF = 4;

        function EF(FF) {
          let cF = FF.length;
          for (; cF > 0 && "" === FF[cF - 1].trim();) cF--;
          return FF.slice(0, cF)
        }

        function gF(FF) {
          var cF;
          const IF = EF(FF);
          if (null === (cF = IF.at(-1)) || void 0 === cF || !cF.trimEnd().endsWith("*/")) return {
            lines: IF,
            doc: ""
          };
          const KF = IF.findLastIndex((FF => FF.startsWith("/**")));
          return -1 === KF ? {
            lines: IF,
            doc: ""
          } : {
            lines: EF(IF.slice(0, KF)),
            doc: IF.slice(KF).join("\n")
          }
        }

        function WF(FF) {
          var cF;
          const IF = FF.split("\n"),
            KF = IF.flatMap(((FF, cF) => jF.test(FF) ? [cF] : []));
          let sF = gF(IF.slice(0, null !== (cF = KF[0]) && void 0 !== cF ? cF : IF.length)).doc;
          return KF.map(((FF, cF) => {
            var AF;
            const uF = gF(IF.slice(FF, null !== (AF = KF[cF + 1]) && void 0 !== AF ? AF : IF.length)),
              iF = {
                name: IF[FF].match(jF)[1],
                doc: sF,
                lines: uF.lines
              };
            return sF = uF.doc, iF
          }))
        }

        function vF(FF) {
          var cF;
          const IF = FF.match(/^readonly \[([\s\S]*)\]$/);
          return IF ? null !== (cF = IF[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== cF ? cF : [] : null
        }

        function Fc(FF) {
          if (!FF.startsWith("{") || !FF.endsWith("}")) return null;
          const cF = {
              keys: [],
              values: []
            },
            IF = FF => {
              const IF = FF.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              IF && (cF.keys.push(IF[1].startsWith('"') ? IF[1] : `"${IF[1]}"`), cF.values.push(IF[2].trim()))
            };
          let KF = 0,
            sF = "";
          for (const AF of FF.slice(1, -1)) "{[(".includes(AF) ? KF++ : "}])".includes(AF) && KF--, ";" === AF && 0 === KF ? (IF(sF), sF = "") : sF += AF;
          return IF(sF), cF
        }

        function cc(FF) {
          return FF.length > wF ? `\n\t| ${FF.join("\n\t| ")}` : FF.join(" | ")
        }

        function Ic(FF, cF) {
          const IF = function(FF, cF) {
            return FF.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((FF, IF) => {
              var KF;
              const sF = null === (KF = cF.get(IF)) || void 0 === KF ? void 0 : KF.object;
              return sF ? cc(sF.values) : FF
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((FF, IF) => {
              var KF, sF;
              const AF = null === (KF = cF.get(IF)) || void 0 === KF || null === (sF = KF.object) || void 0 === sF ? void 0 : sF.values.map(vF);
              return null !== AF && void 0 !== AF && AF.every((FF => null !== FF)) ? cc([...new Set(AF.flat())]) : FF
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((FF, IF) => {
              var KF;
              const sF = null === (KF = cF.get(IF)) || void 0 === KF ? void 0 : KF.members;
              return sF ? cc(sF) : FF
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((FF, IF) => {
              var KF;
              const sF = null === (KF = cF.get(IF)) || void 0 === KF ? void 0 : KF.object;
              return sF ? cc(sF.keys) : FF
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((FF, IF) => {
              var KF, sF;
              return null !== (KF = null === (sF = cF.get(IF)) || void 0 === sF ? void 0 : sF.text) && void 0 !== KF ? KF : FF
            }))
          }(FF.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), cF);
          return [FF.doc, IF].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Kc(FF) {
          const cF = WF(FF),
            IF = function(FF) {
              const cF = new Map,
                IF = FF.find((FF => "_TypeOf" === FF.name));
              let KF = null;
              const sF = () => {
                if (KF) {
                  const FF = KF.lines.join("\n");
                  cF.set(KF.name, {
                    text: FF,
                    members: vF(FF),
                    object: Fc(FF)
                  })
                }
              };
              for (const AF of IF.lines.slice(1, -1)) {
                const FF = AF.match(/^\t([\w$]+): (.+)$/);
                FF ? (sF(), KF = {
                  name: FF[1],
                  lines: [FF[2]]
                }) : KF && KF.lines.push(AF.replace(/^\t/, ""))
              }
              return sF(), cF
            }(cF),
            KF = new Map;
          for (const sF of cF) NF.has(sF.name) || KF.has(sF.name) || KF.set(sF.name, Ic(sF, IF));
          return KF
        }
        let sc, Ac, uc;

        function ic() {
          return Ac ??= function(FF) {
            const cF = WF(FF).find((FF => "GameApi" === FF.name)),
              IF = new Map,
              KF = cF.lines;
            for (let AF = 0; AF < KF.length; AF++) {
              var sF;
              if (!KF[AF].trimStart().startsWith("/**")) continue;
              const FF = AF;
              for (; AF < KF.length && !KF[AF].includes("*/");) AF++;
              const cF = null === (sF = KF[AF + 1]) || void 0 === sF ? void 0 : sF.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!cF) continue;
              let uF = null;
              const iF = [];
              let bF = "description",
                oF = !1;
              for (const IF of KF.slice(FF, AF + 1).join("\n").split("\n").map((FF => FF.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const FF = IF.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                FF ? (uF = FF[1].trim(), bF = "deprecation") : IF.startsWith("@") ? (bF = "otherTag", oF = !0) : "" === IF.trim() ? oF || (bF = "description", iF.push(IF)) : "deprecation" !== bF || /^[A-Z]/.test(IF.trim()) ? "otherTag" !== bF && (bF = "description", iF.push(IF)) : uF = `${uF} ${IF.trim()}`.trim()
              }
              IF.set(cF[1], {
                deprecation: uF,
                description: iF.join("\n").trim()
              })
            }
            return IF
          }(ZF.default), Ac
        }

        function bc() {
          if (!uc) {
            uc = new Map;
            for (const FF of XF) {
              const cF = (0, MF.u)(OF(FF)).flatMap((FF => FF.blocks));
              for (const FF of (0, MF.j)(cF))
                if ("ts" === FF.lang || "typescript" === FF.lang)
                  for (const [cF, IF] of LF(FF.code)) uc.set(cF, IF)
            }
            for (const [FF, cF] of(sc ??= Kc(ZF.default), sc)) uc.has(FF) || uc.set(FF, cF)
          }
          return uc
        }
        const oc = {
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
        let rc;

        function Gc() {
          if (!rc) {
            rc = new Map;
            for (const FF of XF)
              if (CF(FF.layout))
                for (const cF of OF(FF).sections) rc.has(cF.heading.text) || rc.set(cF.heading.text, {
                  pageId: FF.id,
                  anchor: cF.heading.anchor
                })
          }
          return rc
        }

        function kc(FF) {
          const cF = FF.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return cF ? Gc().get(cF[1]) : void 0
        }
        var Qc = IF(1481);
        const Yc = (0, KF.createContext)("/docs"),
          zc = (0, KF.createContext)(null),
          Bc = (0, KF.createContext)(!1),
          Jc = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Sc(FF) {
          const cF = FF.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return cF ? cF[1] : null
        }

        function Vc(FF) {
          let {
            colour: cF
          } = FF;
          return (0, YF.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: cF
            },
            "aria-hidden": "true"
          })
        }

        function tc(FF) {
          const cF = [];
          let IF = 0;
          for (const KF of FF.matchAll(Jc)) cF.push(FF.slice(IF, KF.index), (0, YF.jsx)(Vc, {
            colour: KF[0]
          }), KF[0]), IF = KF.index + KF[0].length;
          return cF.push(FF.slice(IF)), cF
        }

        function Rc(FF) {
          let {
            href: cF,
            children: IF
          } = FF;
          const sF = (0, KF.useContext)(Yc);
          if (cF.startsWith("#")) {
            const FF = hF(cF);
            if (FF) return (0, YF.jsx)(uF.d, {
              to: nF(sF, FF.page, FF.anchor),
              children: (0, YF.jsx)(Bc.Provider, {
                value: !0,
                children: IF
              })
            })
          }
          return (0, YF.jsx)("a", {
            href: cF,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, YF.jsx)(Bc.Provider, {
              value: !0,
              children: IF
            })
          })
        }

        function pc(FF) {
          let {
            code: cF
          } = FF;
          const IF = (0, KF.useContext)(Yc);
          if ((0, KF.useContext)(Bc)) return (0, YF.jsx)("code", {
            className: "DocsInlineCode",
            children: cF
          });
          if (bc().has(cF)) return (0, YF.jsx)(Dc, {
            type: cF
          });
          const sF = kc(cF);
          if (sF) return (0, YF.jsx)(uF.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: nF(IF, lF(sF.pageId), sF.anchor),
            children: cF
          });
          const AF = Sc(cF);
          return (0, YF.jsxs)("code", {
            className: "DocsInlineCode",
            children: [AF && (0, YF.jsx)(Vc, {
              colour: AF
            }), cF]
          })
        }

        function fc(FF) {
          let {
            text: cF
          } = FF;
          const IF = [];
          let sF = 0;
          for (const KF of cF.matchAll(MF.e)) {
            KF.index > sF && IF.push(...tc(cF.slice(sF, KF.index)));
            const [, FF, AF, uF, iF, bF] = KF;
            FF ? IF.push((0, YF.jsx)(pc, {
              code: (0, MF.k)(FF, AF)
            })) : uF ? IF.push((0, YF.jsx)("strong", {
              children: (0, YF.jsx)(fc, {
                text: uF
              })
            })) : IF.push((0, YF.jsx)(Rc, {
              href: bF,
              children: (0, YF.jsx)(fc, {
                text: iF
              })
            })), sF = KF.index + KF[0].length
          }
          return sF < cF.length && IF.push(...tc(cF.slice(sF))), (0, YF.jsx)(YF.Fragment, {
            children: IF.map(((FF, cF) => (0, YF.jsx)(KF.Fragment, {
              children: FF
            }, cF)))
          })
        }
        const Mc = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          ec = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Dc(FF) {
          let {
            type: cF
          } = FF;
          const IF = bc(),
            sF = [];
          for (const KF of cF.trim().matchAll(Mc)) {
            const [FF, cF, AF, uF, iF] = KF;
            cF ? sF.push((0, YF.jsx)("span", {
              className: "DocsTypeString",
              children: FF
            })) : AF && IF.has(AF) ? sF.push((0, YF.jsx)(ac, {
              name: AF,
              definition: IF.get(AF)
            })) : AF ? sF.push((0, YF.jsx)("span", {
              className: ec.has(AF) ? "DocsTypeKeyword" : "DocsTypeName",
              children: FF
            })) : uF ? sF.push((0, YF.jsx)("span", {
              className: "DocsTypeNumber",
              children: FF
            })) : iF ? sF.push(" ") : sF.push((0, YF.jsx)("span", {
              className: "DocsTypePunctuation",
              children: FF
            }))
          }
          return (0, YF.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: sF.map(((FF, cF) => (0, YF.jsx)(KF.Fragment, {
              children: FF
            }, cF)))
          })
        }
        const Lc = 480,
          Cc = 6;
        let xc = 0;

        function ac(FF) {
          let {
            name: cF,
            definition: IF
          } = FF;
          const sF = (0, KF.useContext)(Yc),
            AF = oc[cF],
            iF = (0, KF.useRef)(null),
            bF = (0, KF.useRef)(null),
            rF = (0, KF.useRef)(null),
            [GF, kF] = (0, KF.useState)(!1),
            [QF, zF] = (0, KF.useState)(null),
            JF = (0, KF.useRef)(),
            SF = (0, KF.useContext)(zc),
            [VF] = (0, KF.useState)((() => "DocsTypePopover-" + xc++)),
            tF = () => {
              clearTimeout(JF.current), kF(!0)
            },
            RF = () => {
              clearTimeout(JF.current), JF.current = setTimeout((() => {
                kF(!1)
              }), 120)
            };
          return (0, KF.useEffect)((() => {
            if (!GF) return;
            const FF = FF => {
              if ("Escape" === FF.key) {
                var cF, IF;
                if (null !== (cF = bF.current) && void 0 !== cF && cF.contains(document.activeElement)) null === (IF = iF.current) || void 0 === IF || IF.focus();
                kF(!1)
              }
            };
            return document.addEventListener("keydown", FF), () => {
              document.removeEventListener("keydown", FF)
            }
          }), [GF]), (0, KF.useEffect)((() => () => {
            clearTimeout(JF.current)
          }), []), (0, KF.useLayoutEffect)((() => {
            if (!GF || !iF.current || !bF.current) return void zF(null);
            const FF = iF.current.getBoundingClientRect(),
              cF = bF.current.offsetHeight,
              IF = Math.min(Lc, window.innerWidth - 32),
              KF = Math.min(Math.max(16, FF.left), window.innerWidth - IF - 16),
              sF = FF.bottom + Cc + cF < window.innerHeight;
            zF({
              left: KF,
              top: sF ? FF.bottom + Cc : Math.max(16, FF.top - Cc - cF)
            })
          }), [GF]), (0, YF.jsxs)(YF.Fragment, {
            children: [(0, YF.jsx)("button", {
              type: "button",
              ref: iF,
              className: "DocsTypeLink",
              "aria-expanded": GF,
              "aria-describedby": GF ? VF : void 0,
              onMouseEnter: tF,
              onMouseLeave: RF,
              onFocus: tF,
              onBlur: RF,
              onKeyDown: FF => {
                "Tab" === FF.key && !FF.shiftKey && rF.current && (FF.preventDefault(), rF.current.focus())
              },
              onClick: tF,
              children: cF
            }), GF && (0, oF.createPortal)((0, YF.jsxs)("span", {
              ref: bF,
              id: VF,
              className: "DocsTypePopover",
              role: "tooltip",
              style: QF ? {
                left: QF.left,
                top: QF.top,
                maxWidth: Lc
              } : {
                visibility: "hidden"
              },
              onMouseEnter: tF,
              onMouseLeave: RF,
              onFocus: tF,
              onBlur: RF,
              children: [(0, YF.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, YF.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: cF
                }), AF && (0, YF.jsxs)(uF.d, {
                  ref: rF,
                  className: "DocsTypePopoverLink",
                  to: nF(sF, lF(AF)),
                  onClick: () => {
                    kF(!1)
                  },
                  onKeyDown: FF => {
                    if ("Tab" === FF.key) {
                      var cF;
                      if (FF.preventDefault(), FF.shiftKey || !iF.current || ! function(FF, cF) {
                          const IF = [...document.querySelectorAll(Qc.e)],
                            KF = IF.slice(IF.indexOf(FF) + 1).find((FF => FF.getClientRects().length > 0 && !(null !== cF && void 0 !== cF && cF.contains(FF))));
                          return null === KF || void 0 === KF || KF.focus(), void 0 !== KF
                        }(iF.current, bF.current)) null === (cF = iF.current) || void 0 === cF || cF.focus();
                      FF.shiftKey || kF(!1)
                    }
                  },
                  children: [lF(AF).title, (0, YF.jsx)(BF, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, YF.jsx)(fF, {
                lang: "ts",
                code: IF,
                compact: !0
              })]
            }), null !== SF && void 0 !== SF ? SF : document.body)]
          })
        }
        var qc = IF(879),
          Pc = IF(6473),
          Tc = IF(6482),
          dc = IF(6491);
        const Xc = {
          progressBar: {
            QI: 30,
            YI: .075,
            zI: 5,
            BI: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            JI: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            VI: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            tI: !0,
            scale: 3,
            rotation: 15,
            RI: !1
          },
          gravityBar: {
            QI: 30,
            fI: .25,
            MI: 3,
            eI: .8,
            gravity: 1,
            DI: 1.5,
            LI: 8,
            CI: 4,
            BI: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            aI: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            TI: 5,
            dI: 1200,
            XI: .15,
            yI: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var yc = IF(440),
          lc = IF(2276);

        function Hc(FF) {
          return FF.startsWith("fa-")
        }
        const Oc = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Uc = {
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

        function hc(FF) {
          return "string" === typeof FF ? "text" : "entityName" in FF || "translationKey" in FF ? "other" : (0, yc.Hb)(FF) ? "progressBar" : (0, yc.Db)(FF) ? "keyBinding" : "icon" in FF ? "icon" : "str" in FF && "string" === typeof FF.str ? "text" : "other"
        }
        const mc = [{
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
          nc = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...mc],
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
                options: lc.m
              },
              isRequired: !0
            }, ...mc],
            other: []
          };

        function Zc(FF) {
          return "string" === typeof FF ? {
            str: FF
          } : FF
        }

        function jc(FF, cF) {
          let IF = Zc(FF);
          for (const KF of cF) IF = IF && "object" === typeof IF ? IF[KF] : void 0;
          return IF
        }

        function Nc(FF, cF, IF) {
          const KF = (FF, sF) => {
            var AF;
            const uF = cF[sF],
              iF = {
                ...FF
              };
            if (sF === cF.length - 1) return void 0 === IF ? delete iF[uF] : iF[uF] = IF, iF;
            const bF = KF(null !== (AF = FF[uF]) && void 0 !== AF ? AF : {}, sF + 1);
            return 0 === Object.keys(bF).length ? delete iF[uF] : iF[uF] = bF, iF
          };
          return function(FF) {
            const cF = Object.keys(FF);
            return "string" === typeof FF.str && 1 === cF.length ? FF.str : FF
          }(KF(Zc(FF), 0))
        }

        function wc(FF, cF) {
          const IF = hc(FF),
            KF = nc[IF].find((FF => FF.path.join(".") === cF.join("."))),
            sF = null !== KF && void 0 !== KF && KF.isRequired && "other" !== IF ? jc(Uc[IF], cF) : void 0;
          return Nc(FF, cF, sF)
        }

        function Ec(FF) {
          switch (hc(FF)) {
            case "text":
              return String(jc(FF, ["str"]));
            case "icon":
              return String(jc(FF, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(jc(FF,["progress"])))}%`;
            case "keyBinding":
              return String(jc(FF, ["action"]));
            case "other":
              return JSON.stringify(FF)
          }
        }
        const gc = /^[A-Za-z_$][\w$]*$/;

        function Wc(FF) {
          if (Array.isArray(FF)) return `[${FF.map(Wc).join(", ")}]`;
          if (FF && "object" === typeof FF) {
            const cF = Object.entries(FF).map((FF => {
              let [cF, IF] = FF;
              return `${gc.test(cF)?cF:JSON.stringify(cF)}: ${Wc(IF)}`
            }));
            return 0 === cF.length ? "{}" : `{ ${cF.join(", ")} }`
          }
          return JSON.stringify(FF)
        }

        function vc(FF) {
          const cF = FF.map(Wc),
            IF = `[${cF.join(", ")}]`;
          return IF.length <= 60 ? IF : `[\n${cF.map((FF=>`    ${FF},`)).join("\n")}\n]`
        }
        const FI = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function cI(FF) {
          let cF = "";
          for (let sF = 0; sF < FF.length; sF++) {
            const AF = FF[sF];
            if ("\\" === AF) {
              var IF;
              const KF = null !== (IF = FF[sF + 1]) && void 0 !== IF ? IF : "";
              cF += "'" === KF ? "'" : AF + KF, sF++
            } else if ('"' === AF) cF += '\\"';
            else {
              var KF;
              cF += null !== (KF = FI[AF]) && void 0 !== KF ? KF : AF
            }
          }
          return `"${cF}"`
        }

        function II(FF) {
          if ("string" === typeof FF) return !0;
          if (!FF || "object" !== typeof FF || Array.isArray(FF)) return !1;
          const cF = FF;
          return "ProgressBar" === cF.type ? "number" === typeof cF.progress : "StyledKeyBinding" === cF.type ? lc.m.includes(cF.action) : "string" === typeof cF.icon || "string" === typeof cF.str || "string" === typeof cF.entityName || "string" === typeof cF.translationKey
        }

        function KI(FF) {
          let cF;
          try {
            cF = function(FF) {
              let cF = "",
                IF = "",
                KF = 0;
              const sF = () => {
                cF += IF.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), IF = ""
              };
              for (; KF < FF.length;) {
                const AF = FF.slice(KF).search(/["'`]|\/\//);
                if (-1 === AF) {
                  IF += FF.slice(KF);
                  break
                }
                IF += FF.slice(KF, KF + AF);
                const uF = KF + AF,
                  iF = FF[uF];
                if ("/" === iF) {
                  const cF = FF.indexOf("\n", uF);
                  KF = -1 === cF ? FF.length : cF;
                  continue
                }
                if (sF(), "`" === iF) throw new Error("Use quotes rather than template strings.");
                let bF = uF + 1;
                for (; bF < FF.length && FF[bF] !== iF;) bF += "\\" === FF[bF] ? 2 : 1;
                if (bF >= FF.length) throw new Error("A string is missing its closing quote.");
                const oF = FF.slice(uF + 1, bF);
                cF += cI(oF), KF = bF + 1
              }
              return sF(), JSON.parse(cF)
            }(FF.trim())
          } catch (KF) {
            return {
              parts: null,
              error: KF instanceof SyntaxError ? "This isn't a valid array yet." : KF.message
            }
          }
          if (!Array.isArray(cF)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const IF = cF.findIndex((FF => !II(FF)));
          return -1 !== IF ? {
            parts: null,
            error: `Part ${IF+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: cF,
            error: null
          }
        }
        const sI = 1 / qc.g.clientTicksPerSecond,
          AI = 700,
          uI = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          iI = {
            progressBar: Xc.progressBar.JI,
            timedClick: Xc.timedClick.icon,
            gravityBar: Xc.gravityBar.icon,
            precisionBar: Xc.precisionBar.icon,
            rhythmClick: Xc.rhythmClick.icon
          };

        function bI(FF) {
          let {
            type: cF
          } = FF;
          const [IF, sF] = (0, KF.useState)("ready"), [uF, iF] = (0, KF.useState)(1), [bF, oF] = (0, KF.useState)(!0), rF = (0, KF.useRef)(null), GF = (0, KF.useRef)(null), kF = (0, KF.useRef)(null), QF = (0, KF.useRef)(new Set), zF = (0, KF.useRef)(!1), JF = iI[cF], SF = (0, KF.useMemo)((() => ({
            getState: () => {
              var FF, cF;
              return null !== (FF = null === (cF = kF.current) || void 0 === cF ? void 0 : cF.getState()) && void 0 !== FF ? FF : uI
            },
            onFrame: FF => (QF.current.add(FF), () => {
              QF.current.delete(FF)
            })
          })), []);
          (0, KF.useEffect)((() => {
            const FF = rF.current,
              cF = GF.current;
            if (!FF || !cF) return;
            const IF = new ResizeObserver((() => {
              iF(FF.clientWidth / Math.max(1, cF.offsetWidth))
            }));
            return IF.observe(FF), () => {
              IF.disconnect()
            }
          }), []), (0, KF.useEffect)((() => {
            var FF;
            if ("playing" !== IF) return;
            let KF = !1;
            const AF = new dc.g[cF](Xc[cF], (FF => {
              KF = !0, oF(!1), sF(FF ? "succeeded" : "failed")
            }), (() => {}));
            kF.current = AF;
            let uF = 0,
              iF = performance.now(),
              bF = requestAnimationFrame((function FF(cF) {
                for (uF += Math.min(.25, (cF - iF) / 1e3), iF = cF; uF >= sI && !KF;) uF -= sI, AF.handleTick(sI);
                for (const IF of QF.current) IF();
                KF || (bF = requestAnimationFrame(FF))
              }));
            return null === (FF = rF.current) || void 0 === FF || FF.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(bF), AF.tearDown(), kF.current = null, zF.current = !1
            }
          }), [IF, cF]), (0, KF.useEffect)((() => {
            if (bF) return;
            const FF = setTimeout((() => {
              oF(!0)
            }), AI);
            return () => {
              clearTimeout(FF)
            }
          }), [bF]);
          const VF = FF => {
            var cF;
            "playing" === IF && zF.current !== FF && (zF.current = FF, null === (cF = kF.current) || void 0 === cF || cF.handleMouseInput(FF))
          };
          return (0, YF.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, YF.jsxs)("div", {
              ref: rF,
              className: AF()("DocsQteStage", {
                Playing: "playing" === IF
              }),
              tabIndex: "playing" === IF ? 0 : -1,
              role: "playing" === IF ? "button" : void 0,
              "aria-label": "playing" === IF ? `${cF} quick time event: click or press Space` : void 0,
              onPointerDown: FF => {
                0 === FF.button && VF(!0)
              },
              onPointerUp: () => {
                VF(!1)
              },
              onPointerLeave: () => {
                VF(!1)
              },
              onPointerCancel: () => {
                VF(!1)
              },
              onKeyDown: FF => {
                "playing" !== IF || " " !== FF.key && "Enter" !== FF.key || (FF.preventDefault(), VF(!0))
              },
              onKeyUp: FF => {
                "playing" !== IF || " " !== FF.key && "Enter" !== FF.key || VF(!1)
              },
              children: [(0, YF.jsx)("div", {
                ref: GF,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${uF})`
                },
                children: "playing" === IF && (0, YF.jsx)(Tc.b.Provider, {
                  value: SF,
                  children: (0, YF.jsx)(Pc.c, {
                    qte: {
                      type: cF,
                      parameters: Xc[cF]
                    }
                  })
                })
              }), "playing" !== IF && (0, YF.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== IF && (0, YF.jsxs)("div", {
                  className: AF()("DocsQteResult", "succeeded" === IF ? "Succeeded" : "Failed"),
                  children: [(0, YF.jsx)(BF, {
                    name: "succeeded" === IF ? "check" : "cross",
                    isTinted: !0
                  }), (0, YF.jsx)("span", {
                    children: "succeeded" === IF ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, YF.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !bF,
                  onClick: () => {
                    sF("playing")
                  },
                  children: [(0, YF.jsx)(BF, {
                    name: "ready" === IF ? "play" : "replay"
                  }), (0, YF.jsx)("span", {
                    children: "ready" === IF ? `Try ${cF}` : "Play again"
                  })]
                })]
              })]
            }), JF && !Hc(JF) && (0, YF.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, YF.jsx)("code", {
                children: JF
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function oI(FF) {
          let {
            level: cF,
            text: IF,
            anchor: KF,
            className: sF
          } = FF;
          const uF = `h${Math.min(cF,6)}`;
          return (0, YF.jsxs)(uF, {
                id: KF,
                className: AF()("DocsHeading", sF),
                children: [(0, YF.jsx)(fc, {
                      text: IF
                    }), (0, YF.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${KF}`,
                        "aria-label": `Link to ${IF.replace(/`/g,"")}`,children:"#"})]})}function rI(FF){let{items:cF,ordered:IF}=FF;const KF=IF?"ol":"ul";return(0,YF.jsx)(KF,{className:"DocsList",children:cF.map(((FF,cF)=>(0,YF.jsxs)("li",{children:[(0,YF.jsx)(fc,{text:FF.text}),FF.children.length>0&&(0,YF.jsx)(rI,{items:FF.children,ordered:IF})]},cF)))})}function GI(FF){const cF=FF[0],IF="paragraph"===(null===cF||void 0===cF?void 0:cF.kind)?cF.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(IF)?"warning":/^\*\*(tip|prefer)/.test(IF)?"tip":"note"}function kI(FF){let{block:cF}=FF;switch(cF.kind){case"heading":return(0,YF.jsx)(oI,{level:cF.level,text:cF.text,anchor:cF.anchor});case"paragraph":return(0,YF.jsx)("p",{children:(0,YF.jsx)(fc,{text:cF.text})});case"code":{const FF="ts"===cF.lang?function(FF){const cF=FF.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return cF&&Object.hasOwn(Xc,cF[1])?cF[1]:null}(cF.code):null;return(0,YF.jsxs)(YF.Fragment,{children:[(0,YF.jsx)(fF,{code:cF.code,lang:cF.lang}),FF&&(0,YF.jsx)(bI,{type:FF})]})}case"table":return(0,YF.jsx)("div",{className:"DocsTableScroll",children:(0,YF.jsxs)("table",{className:"DocsTable",children:[(0,YF.jsx)("thead",{children:(0,YF.jsx)("tr",{children:cF.header.map(((FF,cF)=>(0,YF.jsx)("th",{children:(0,YF.jsx)(fc,{text:FF})},cF)))})}),(0,YF.jsx)("tbody",{children:cF.rows.map(((FF,cF)=>(0,YF.jsx)("tr",{children:FF.map(((FF,cF)=>(0,YF.jsx)("td",{children:(0,YF.jsx)(fc,{text:FF})},cF)))},cF)))})]})});case"list":return(0,YF.jsx)(rI,{items:cF.items,ordered:cF.ordered});case"quote":return(0,YF.jsx)("aside",{className:AF()("DocsCallout",GI(cF.blocks)),children:(0,YF.jsx)(QI,{blocks:cF.blocks})});case"rule":return(0,YF.jsx)("hr",{className:"DocsRule"})}}function QI(FF){let{blocks:cF}=FF;return(0,YF.jsx)(YF.Fragment,{children:cF.map(((FF,cF)=>(0,YF.jsx)(kI,{block:FF},cF)))})}var YI=IF(6457),zI=IF(6462);function BI(FF){return"blocks"===FF||"items"===FF}const JI=new Map;function SI(FF){let cF=JI.get(FF);return cF||(cF=function(FF){const cF={entries:[],legend:[],notes:[],examples:[]};let IF=!1;for(const AF of FF.split(/\r?\n/).slice(1)){if(AF.startsWith("#")){const FF=AF.replace(/^# ?/,""),KF=FF.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);KF?cF.legend.push({code:KF[1],meaning:KF[2],usage:KF[3].trim()}):/^Examples:/.test(FF.trim())?IF=!0:IF&&FF.trim()?cF.examples.push(FF.trim()):FF.trim()&&!/^\s/.test(FF)&&cF.notes.push(FF.trim());continue}const FF=AF.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var KF,sF;FF&&cF.entries.push({name:FF[1],variants:null!==(KF=null===(sF=FF[2])||void 0===sF?void 0:sF.split(","))&&void 0!==KF?KF:[]})}return cF}("blocks"===FF?YI:zI),JI.set(FF,cF)),cF}function VI(FF){let{className:cF,value:IF,placeholder:KF,label:sF,onChange:AF,count:uF,children:iF}=FF;return(0,YF.jsxs)("div",{className:cF,children:[(0,YF.jsx)(BF,{name:"magnifying-glass"}),(0,YF.jsx)("input",{type:"search",value:IF,placeholder:KF,"aria-label":sF,onChange:FF=>{AF(FF.target.value)}}),iF,uF&&(0,YF.jsxs)("span",{className:"DocsFilterCount",children:[uF.visible," of ",uF.total]})]})}var tI=IF(1625);function RI(FF){const cF=FF.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return cF?cF[2]:null}function pI(FF){return"paragraph"===FF.kind&&""===FF.text.trim()}function fI(FF){const cF={name:FF.heading.text,description:[],params:[],returns:null};let IF="description";for(const sF of FF.blocks)if(!pI(sF))if("heading"===sF.kind&&/^Parameters:?$/.test(sF.text))IF="params";else if("heading"===sF.kind&&/^Returns:?$/.test(sF.text))IF="returns",cF.returns={type:"",description:[]};else if("params"!==IF||"table"!==sF.kind){if("returns"===IF&&"paragraph"===sF.kind&&""===cF.returns.type){const FF=RI(sF.text);if(null!==FF){cF.returns.type=FF.replaceAll("\\|","|");continue}}"returns"===IF?cF.returns.description.push(sF):cF.description.push(sF)}else for(const[FF,IF,AF]of sF.rows){var KF;cF.params.push({name:FF,type:null!==(KF=RI(IF))&&void 0!==KF?KF:IF,description:null!==AF&&void 0!==AF?AF:""})}return cF}const MI=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function eI(FF){return FF.filter((FF=>!pI(FF)))}const DI=/^[\w][\w .'&!:()-]*$/,LI=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function CI(FF){var cF;if("code"===FF.kind&&"text"===FF.lang){const cF=FF.code.split("\n").map((FF=>FF.trim())).filter(Boolean);return cF.length>0&&cF.every((FF=>DI.test(FF)))?cF.map((FF=>({name:FF}))):null}return"paragraph"===FF.kind&&LI.test(FF.text.trim())?[...FF.text.matchAll(/`([ ^ `]+)` / g)].flatMap((FF => FF[1].split(/,\s*/).map((FF => ({
                              name: FF.trim()
                            }))))): "table" === FF.kind && null !== (cF = FF.header[0]) && void 0 !== cF && cF.startsWith("Song") ? FF.rows.map((FF => {
                              let [cF, IF] = FF;
                              return {
                                name: cF.replace(/`/g, ""),
                                caption: IF
                              }
                            })) : null
                          }

                          function xI(FF) {
                            const cF = [];
                            for (const IF of FF) {
                              const FF = CI(IF),
                                KF = cF.at(-1),
                                sF = "table" === IF.kind;
                              FF ? "names" === (null === KF || void 0 === KF ? void 0 : KF.kind) && KF.isSongs === sF ? KF.names.push(...FF) : cF.push({
                                kind: "names",
                                names: FF,
                                isSongs: sF
                              }) : cF.push({
                                kind: "block",
                                block: IF
                              })
                            }
                            return cF
                          }
                          const aI = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function qI(FF, cF) {
                            return `${aI[FF]}-${(0,MF.q)(cF)}`
                          }
                          const PI = new WeakMap;

                          function TI(FF, cF, IF) {
                            let KF = PI.get(cF);
                            if (!KF) {
                              KF = new Map;
                              const IF = new Set;
                              for (const sF of (0, MF.u)(cF)) {
                                const cF = xI(eI(sF.blocks)).map((cF => {
                                  if ("block" === cF.kind) return cF;
                                  return {
                                    kind: "names",
                                    names: cF.names.map((cF => {
                                      var KF, AF;
                                      const uF = qI(FF, cF.name);
                                      let iF = uF;
                                      for (let FF = 2; IF.has(iF); FF++) iF = `${uF}-${FF}`;
                                      return IF.add(iF), {
                                        ...cF,
                                        anchor: iF,
                                        heading: null !== (KF = null === (AF = sF.heading) || void 0 === AF ? void 0 : AF.text) && void 0 !== KF ? KF : ""
                                      }
                                    })),
                                    isSongs: cF.isSongs
                                  }
                                }));
                                KF.set(sF.blocks, cF)
                              }
                              PI.set(cF, KF)
                            }
                            const sF = KF.get(IF);
                            if (!sF) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return sF
                          }
                          const dI = "/textures/docs/skinPreviews",
                            XI = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var yI = IF(3320),
                            lI = IF(3339);

                          function HI(FF) {
                            return Object.hasOwn(yI.c, FF) ? yI.c[FF] : null
                          }
                          const OI = {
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
                            blendMode: lI.g.Standard
                          };

                          function UI(FF, cF, IF) {
                            return cF + (IF - cF) * FF()
                          }

                          function hI(FF, cF, IF) {
                            return FF + (cF - FF) * IF
                          }

                          function mI(FF) {
                            return FF.length > 0 && "timeFraction" in FF[0]
                          }

                          function nI(FF, cF) {
                            if (0 === FF.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!mI(FF.colorGradients)) {
                              const IF = FF.colorGradients,
                                {
                                  color: KF
                                } = IF[Math.floor(cF() * IF.length) % IF.length];
                              return [{
                                at: 0,
                                colour: [KF[0] / 255, KF[1] / 255, KF[2] / 255, 1]
                              }]
                            }
                            return [...FF.colorGradients].sort(((FF, cF) => FF.timeFraction - cF.timeFraction)).map((FF => {
                              var IF, KF, sF;
                              const AF = FF.minColor,
                                uF = null !== (IF = FF.maxColor) && void 0 !== IF ? IF : AF,
                                iF = cF(),
                                bF = [hI(AF[0], uF[0], iF) / 255, hI(AF[1], uF[1], iF) / 255, hI(AF[2], uF[2], iF) / 255, hI(null !== (KF = AF[3]) && void 0 !== KF ? KF : 1, null !== (sF = uF[3]) && void 0 !== sF ? sF : 1, iF)];
                              return {
                                at: FF.timeFraction,
                                colour: bF
                              }
                            }))
                          }

                          function ZI(FF, cF, IF, KF) {
                            const sF = UI(KF, FF.minEmitPower, FF.maxEmitPower),
                              AF = cF => UI(KF, Math.min(FF.dir1[cF], FF.dir2[cF]), Math.max(FF.dir1[cF], FF.dir2[cF])) * sF,
                              uF = [...FF.velocityGradients].sort(((FF, cF) => FF.timeFraction - cF.timeFraction)).map((FF => ({
                                at: FF.timeFraction,
                                factor: UI(KF, FF.factor, FF.factor2)
                              })));
                            return {
                              pos: [UI(KF, cF[0], IF[0]), UI(KF, cF[1], IF[1]), UI(KF, cF[2], IF[2])],
                              dir: [AF(0), AF(1), AF(2)],
                              age: 0,
                              life: UI(KF, FF.minLifeTime, FF.maxLifeTime),
                              size: UI(KF, FF.minSize, FF.maxSize),
                              colours: nI(FF, KF),
                              velocityFactors: uF
                            }
                          }

                          function jI(FF, cF, IF, KF) {
                            if (cF < FF[0].at) return IF(Math.min(1, FF.length - 1));
                            for (let sF = 0; sF < FF.length - 1; sF++)
                              if (cF <= FF[sF + 1].at) {
                                const AF = FF[sF + 1].at - FF[sF].at;
                                return KF(IF(sF), IF(sF + 1), AF > 0 ? (cF - FF[sF].at) / AF : 1)
                              } return IF(FF.length - 1)
                          }

                          function NI(FF) {
                            return jI(FF.colours, FF.age / FF.life, (cF => FF.colours[cF].colour), ((FF, cF, IF) => [hI(FF[0], cF[0], IF), hI(FF[1], cF[1], IF), hI(FF[2], cF[2], IF), hI(FF[3], cF[3], IF)]))
                          }

                          function wI(FF, cF, IF) {
                            if (FF.age += IF, FF.age >= FF.life) return !1;
                            const KF = function(FF) {
                              return 0 === FF.velocityFactors.length ? 1 : jI(FF.velocityFactors, FF.age / FF.life, (cF => FF.velocityFactors[cF].factor), hI)
                            }(FF) * IF;
                            for (let AF = 0; AF < 3; AF++) {
                              var sF;
                              FF.pos[AF] += FF.dir[AF] * KF, FF.dir[AF] += (null !== (sF = cF[AF]) && void 0 !== sF ? sF : 0) * IF
                            }
                            return !0
                          }

                          function EI(FF) {
                            return String(Math.round(1e6 * FF) / 1e6)
                          }

                          function gI(FF) {
                            return `[${FF.map(EI).join(", ")}]`
                          }

                          function WI(FF, cF) {
                            const IF = `${cF}    `;
                            return `[\n${(mI(FF)?FF.map((FF=>{const cF=[`${IF}    timeFraction: ${EI(FF.timeFraction)},`,`${IF}    minColor: ${gI(FF.minColor)},`];return FF.maxColor&&cF.push(`${IF}    maxColor: ${gI(FF.maxColor)},`),`${IF}{\n${cF.join("\n")}\n${IF}},`})):FF.map((FF=>`
                            $ {
                              IF
                            } {
                              color: $ {
                                gI(FF.color)
                              }
                            }, `))).join("\n")}\n${cF}]`
                          }
                          const vI = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            FK = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const cK = .6;

                          function IK(FF, cF) {
                            return `${cF?"song":"sound"}:${FF}`
                          }
                          let KK = {
                              track: null,
                              volume: cK
                            },
                            sK = null,
                            AK = 0,
                            uK = 0;
                          const iK = new Set;

                          function bK(FF) {
                            KK = {
                              ...KK,
                              ...FF
                            }, iK.forEach((FF => {
                              FF()
                            }))
                          }

                          function oK(FF) {
                            KK.track && bK({
                              track: {
                                ...KK.track,
                                ...FF
                              }
                            })
                          }

                          function rK(FF) {
                            const [cF, IF] = (0, KF.useState)((() => FF(KK))), sF = (0, KF.useRef)(FF);
                            return sF.current = FF, (0, KF.useEffect)((() => {
                              const FF = () => {
                                IF((() => sF.current(KK)))
                              };
                              return iK.add(FF), FF(), () => {
                                iK.delete(FF)
                              }
                            }), []), cF
                          }

                          function GK() {
                            AK++;
                            const FF = sK;
                            sK = null, null === FF || void 0 === FF || FF.stop()
                          }

                          function kK(FF, cF) {
                            let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            GK();
                            const sF = AK,
                              {
                                track: AF
                              } = KK,
                              uF = AF && AF.name === FF && AF.isSong === cF ? AF.duration : 0;
                            uK = KF, bK({
                              track: {
                                name: FF,
                                isSong: cF,
                                status: "loading",
                                duration: uF
                              }
                            }), Promise.all([IF.e(280), IF.e(310)]).then((() => IF(43275))).then((IF => {
                              let {
                                playDocsSound: AF
                              } = IF;
                              sF === AK && (sK = AF(FF, cF, KK.volume, KF, {
                                onPlay: FF => {
                                  sF === AK && oK({
                                    status: "playing",
                                    duration: FF
                                  })
                                },
                                onEnd: FF => {
                                  var cF, IF;
                                  sF === AK && (sK = null, FF ? bK({
                                    track: null
                                  }) : (uK = null !== (cF = null === (IF = KK.track) || void 0 === IF ? void 0 : IF.duration) && void 0 !== cF ? cF : 0, oK({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((cF => {
                              console.error(`Could not play docs sound ${FF}`, cF), sF === AK && bK({
                                track: null
                              })
                            }))
                          }

                          function QK() {
                            const {
                              track: FF
                            } = KK;
                            if (!FF) return;
                            if ("playing" === FF.status && sK) return uK = sK.VV(), sK.pause(), void oK({
                              status: "paused"
                            });
                            if ("loading" === FF.status) return GK(), void oK({
                              status: "paused"
                            });
                            if (sK) return void sK.resume();
                            const cF = FF.duration > 0 && uK >= FF.duration - .05;
                            kK(FF.name, FF.isSong, cF ? 0 : uK)
                          }

                          function YK() {
                            var FF;
                            return sK && "playing" === (null === (FF = KK.track) || void 0 === FF ? void 0 : FF.status) ? sK.VV() : uK
                          }

                          function zK(FF) {
                            var cF;
                            null === (cF = sK) || void 0 === cF || cF.setVolume(FF), bK({
                              volume: FF
                            })
                          }

                          function BK() {
                            GK(), uK = 0, bK({
                              track: null
                            })
                          }
                          const JK = (0, KF.createContext)(null);
                          let SK = null;

                          function VK() {
                            const [FF, cF] = (0, KF.useState)(null);
                            return (0, KF.useEffect)((() => {
                              let FF = !1;
                              return SK ??= Promise.all([IF.e(92), IF.e(96), IF.e(93), IF.e(97), IF.e(94), IF.e(95), IF.e(224), IF.e(39), IF.e(285)]).then((() => IF(43267))), SK.then((IF => {
                                FF || cF(IF)
                              }), (FF => {
                                console.error("Could not load the docs gallery's textures", FF), SK = null
                              })), () => {
                                FF = !0
                              }
                            }), []), FF
                          }
                          const tK = 24,
                            RK = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function pK(FF, cF) {
                            const IF = "skins" === FF ? function(FF, cF) {
                              const IF = XI.find((cF => FF.startsWith(cF.heading)));
                              return IF ? function(FF, cF) {
                                return `${FF}-${cF}`
                              }(IF.prefix, cF) : null
                            }(cF.heading, cF.name) : null;
                            return null === IF ? null : `${dI}/${IF}.webp`
                          }

                          function fK(FF) {
                            let {
                              kind: cF,
                              entry: IF,
                              assets: sF,
                              renderedUrl: uF
                            } = FF;
                            const {
                              name: iF
                            } = IF, [bF, oF] = (0, KF.useState)(!1);
                            if ("icons" === cF && Hc(iF)) return (0, YF.jsx)(tI.b, {
                              className: "DocsTileIcon",
                              name: iF
                            });
                            let rF = null;
                            var GF;
                            if ("icons" === cF) rF = null !== (GF = null === sF || void 0 === sF ? void 0 : sF.getIngameIconUrl(iF)) && void 0 !== GF ? GF : null;
                            else if ("particles" === cF) {
                              var kF, QF, zF;
                              rF = null !== (kF = null === sF || void 0 === sF ? void 0 : sF.getParticleTextureUrl(null !== (QF = null === (zF = HI(iF)) || void 0 === zF ? void 0 : zF.texture) && void 0 !== QF ? QF : iF)) && void 0 !== kF ? kF : null
                            } else "skins" === cF && (rF = null !== uF && void 0 !== uF ? uF : RK.test(iF) ? `/textures/charSkins/previews/${iF}_preview.png` : null);
                            return !rF || bF ? (0, YF.jsx)(BF, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === cF ? "person" : "image"
                            }) : (0, YF.jsx)("img", {
                              className: AF()("DocsTileImage", {
                                Pixelated: "skins" !== cF
                              }),
                              src: rF,
                              srcSet: rF === uF ? `${rF} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${rF}`), oF(!0)
                              }
                            })
                          }

                          function MK(FF) {
                            let {
                              entry: cF,
                              isSong: IF
                            } = FF;
                            const KF = rK((FF => {
                                let {
                                  track: KF
                                } = FF;
                                return (null === KF || void 0 === KF ? void 0 : KF.name) === cF.name && KF.isSong === IF ? KF.status : null
                              })),
                              sF = null !== KF && "paused" !== KF;
                            return (0, YF.jsxs)("button", {
                              type: "button",
                              id: cF.anchor,
                              className: AF()("DocsSoundTile", {
                                Playing: sF
                              }),
                              "data-docs-track": IK(cF.name, IF),
                              "aria-label": sF ? `Pause ${cF.name}` : `Play ${cF.name}`,
                              onClick: () => {
                                null !== KF ? QK() : kK(cF.name, IF)
                              },
                              children: [(0, YF.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, YF.jsx)(BF, {
                                  name: sF ? "pause" : "play"
                                })
                              }), (0, YF.jsx)("code", {
                                className: "DocsSoundName",
                                children: cF.name
                              }), cF.caption && (0, YF.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: cF.caption
                              })]
                            })
                          }

                          function eK(FF) {
                            let {
                              kind: cF,
                              names: IF,
                              isSongs: sF
                            } = FF;
                            const uF = VK(),
                              [iF, bF] = SF(),
                              oF = !1 === (null === iF || void 0 === iF ? void 0 : iF.failed) ? iF.text : null,
                              rF = (0, KF.useContext)(JK),
                              [GF, kF] = (0, KF.useState)(""),
                              QF = GF.trim().toLowerCase(),
                              zF = QF ? IF.filter((FF => FF.name.toLowerCase().includes(QF))) : IF;
                            return (0, YF.jsxs)("div", {
                              className: "DocsGallery",
                              children: [IF.length > tK && (0, YF.jsx)(VI, {
                                className: "DocsGalleryFilter",
                                value: GF,
                                placeholder: `Filter ${IF.length} names\u2026`,
                                label: "Filter names",
                                onChange: kF,
                                count: QF ? {
                                  visible: zF.length,
                                  total: IF.length
                                } : null
                              }), (0, YF.jsx)("div", {
                                className: AF()("DocsGalleryGrid", `Kind-${cF}`, {
                                  Songs: sF
                                }),
                                children: zF.map((FF => {
                                  if ("sounds" === cF) return (0, YF.jsx)(MK, {
                                    entry: FF,
                                    isSong: sF
                                  }, FF.anchor);
                                  if (rF && "particles" === cF && HI(FF.name)) return (0, YF.jsxs)("button", {
                                    type: "button",
                                    id: FF.anchor,
                                    className: AF()("DocsTile Previewable", {
                                      Copied: oF === FF.name
                                    }),
                                    title: `Play "${FF.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      rF(FF.name), bF(FF.name)
                                    },
                                    children: [(0, YF.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, YF.jsx)(fK, {
                                        kind: cF,
                                        entry: FF,
                                        assets: uF,
                                        renderedUrl: null
                                      }), (0, YF.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, YF.jsx)(BF, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, YF.jsx)("span", {
                                      className: "DocsTileName",
                                      children: oF === FF.name ? "Copied!" : FF.name
                                    })]
                                  }, FF.anchor);
                                  const IF = pK(cF, FF);
                                  return (0, YF.jsxs)("button", {
                                    type: "button",
                                    id: FF.anchor,
                                    className: AF()("DocsTile", {
                                      Copied: oF === FF.name
                                    }),
                                    title: `Copy "${FF.name}"`,
                                    onClick: () => {
                                      bF(FF.name)
                                    },
                                    children: [(0, YF.jsx)("span", {
                                      className: AF()("DocsTilePreview", {
                                        Rendered: null !== IF
                                      }),
                                      children: (0, YF.jsx)(fK, {
                                        kind: cF,
                                        entry: FF,
                                        assets: uF,
                                        renderedUrl: IF
                                      })
                                    }), (0, YF.jsx)("span", {
                                      className: "DocsTileName",
                                      children: oF === FF.name ? "Copied!" : FF.name
                                    })]
                                  }, FF.anchor)
                                }))
                              })]
                            })
                          }

                          function DK(FF) {
                            let {
                              kind: cF,
                              content: IF,
                              blocks: KF
                            } = FF;
                            return (0, YF.jsx)(YF.Fragment, {
                              children: TI(cF, IF, KF).map(((FF, IF) => "block" === FF.kind ? (0, YF.jsx)(kI, {
                                block: FF.block
                              }, IF) : (0, YF.jsx)(eK, {
                                kind: cF,
                                names: FF.names,
                                isSongs: FF.isSongs
                              }, IF)))
                            })
                          }
                          const LK = [{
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

                          function CK(FF) {
                            let {
                              cards: cF = LK,
                              label: IF = "Start here"
                            } = FF;
                            const sF = (0, KF.useContext)(Yc);
                            return (0, YF.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": IF,
                              children: cF.map((FF => {
                                let {
                                  pageId: cF,
                                  countNoun: IF
                                } = FF;
                                const KF = lF(cF);
                                return (0, YF.jsxs)(uF.d, {
                                  to: nF(sF, KF),
                                  className: "DocsLandingCard",
                                  children: [(0, YF.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, YF.jsx)(BF, {
                                      name: KF.icon
                                    })
                                  }), (0, YF.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: KF.title
                                  }), (0, YF.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: KF.summary
                                  }), IF && (0, YF.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [OF(KF).sections.length, " ", IF]
                                  })]
                                }, cF)
                              }))
                            })
                          }
                          const xK = 240;

                          function aK(FF) {
                            let {
                              faces: cF
                            } = FF;
                            return (0, YF.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, YF.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${cF.top}")`
                                }
                              }), (0, YF.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${cF.left}")`
                                }
                              }), (0, YF.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${cF.right}")`
                                }
                              })]
                            })
                          }

                          function qK(FF) {
                            let {
                              src: cF
                            } = FF;
                            const [IF, sF] = (0, KF.useState)(!1);
                            return IF ? null : (0, YF.jsx)("img", {
                              src: cF,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${cF}`), sF(!0)
                              }
                            })
                          }

                          function PK(FF) {
                            let {
                              kind: cF
                            } = FF;
                            const IF = SI(cF),
                              sF = VK(),
                              uF = (0, iF.w)(),
                              [bF, oF] = (0, KF.useState)(""),
                              [rF, GF] = (0, KF.useState)(null),
                              [kF, QF] = (0, KF.useState)(xK),
                              [zF, JF] = (0, KF.useState)(null),
                              SF = (0, KF.useRef)(null),
                              tF = bF.trim().toLowerCase();
                            (0, KF.useEffect)((() => {
                              const FF = (0, MF.m)(uF.hash),
                                KF = IF.entries.find((IF => qI(cF, IF.name) === FF));
                              if (KF) SF.current = KF.name, oF(KF.name), GF(null), JF(KF.name);
                              else if (null !== SF.current) {
                                const FF = SF.current;
                                SF.current = null, oF((cF => cF === FF ? "" : cF)), JF(null)
                              }
                            }), [IF, cF, uF.hash, uF.key]), (0, KF.useEffect)((() => {
                              var FF;
                              null !== zF && (null === (FF = document.getElementById(qI(cF, zF))) || void 0 === FF || FF.scrollIntoView({
                                block: "center"
                              }))
                            }), [cF, zF]);
                            const RF = IF.entries.filter((FF => (!tF || FF.name.toLowerCase().includes(tF)) && (!rF || FF.variants.includes(rF))));
                            return (0, YF.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [IF.notes.length > 0 && (0, YF.jsx)("div", {
                                className: "DocsProse",
                                children: IF.notes.map((FF => (0, YF.jsx)("p", {
                                  children: FF
                                }, FF)))
                              }), IF.legend.length > 0 && (0, YF.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, YF.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, YF.jsx)("thead", {
                                    children: (0, YF.jsxs)("tr", {
                                      children: [(0, YF.jsx)("th", {
                                        children: "Code"
                                      }), (0, YF.jsx)("th", {
                                        children: "Variant"
                                      }), (0, YF.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, YF.jsx)("tbody", {
                                    children: IF.legend.map((FF => (0, YF.jsxs)("tr", {
                                      children: [(0, YF.jsx)("td", {
                                        children: (0, YF.jsx)("button", {
                                          type: "button",
                                          className: AF()("DocsVariantChip", {
                                            Active: rF === FF.code
                                          }),
                                          "aria-pressed": rF === FF.code,
                                          title: `Show only ${cF} with ${FF.meaning} variants`,
                                          onClick: () => {
                                            GF(rF === FF.code ? null : FF.code)
                                          },
                                          children: FF.code
                                        })
                                      }), (0, YF.jsx)("td", {
                                        children: FF.meaning
                                      }), (0, YF.jsx)("td", {
                                        children: (0, YF.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: FF.usage
                                        })
                                      })]
                                    }, FF.code)))
                                  })]
                                })
                              }), IF.examples.length > 0 && (0, YF.jsx)(fF, {
                                lang: "text",
                                code: IF.examples.join("\n")
                              }), (0, YF.jsx)(VI, {
                                className: "DocsFilterBar",
                                value: bF,
                                placeholder: `Search ${IF.entries.length} ${cF}\u2026`,
                                label: `Search ${cF}`,
                                onChange: FF => {
                                  oF(FF), QF(xK)
                                },
                                count: tF || rF ? {
                                  visible: RF.length,
                                  total: IF.entries.length
                                } : null,
                                children: rF && (0, YF.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    GF(null)
                                  },
                                  children: [rF, " ", (0, YF.jsx)(BF, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, YF.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: RF.slice(0, kF).map((FF => {
                                  const IF = "blocks" === cF ? null === sF || void 0 === sF ? void 0 : sF.getBlockFaces(FF.name) : null,
                                    KF = sF && !IF ? sF.getItemTextureUrl(FF.name) : null;
                                  return (0, YF.jsxs)("div", {
                                    id: qI(cF, FF.name),
                                    className: AF()("DocsCatalogueTile", {
                                      Linked: FF.name === zF
                                    }),
                                    children: [(0, YF.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [IF && (0, YF.jsx)(aK, {
                                        faces: IF
                                      }), KF && (0, YF.jsx)(qK, {
                                        src: KF
                                      })]
                                    }), (0, YF.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: FF.name
                                    }), FF.variants.length > 0 && (0, YF.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: FF.variants.map((FF => (0, YF.jsx)("span", {
                                        children: FF
                                      }, FF)))
                                    }), (0, YF.jsx)(VF, {
                                      text: FF.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, FF.name)
                                }))
                              }), RF.length > kF && (0, YF.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  QF(RF.length)
                                },
                                children: ["Show all ", RF.length]
                              }), 0 === RF.length && (0, YF.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", cF, " match."]
                              })]
                            })
                          }
                          var TK = IF(6529),
                            dK = IF(776);
                          const XK = .95 * TK.b;

                          function yK(FF) {
                            return /^\s*```/.test(FF)
                          }

                          function lK(FF, cF) {
                            const IF = [
                              []
                            ];
                            let KF = !1;
                            for (const sF of FF.split("\n")) !KF && cF(sF) && IF.at(-1).length > 0 && IF.push([]), yK(sF) && (KF = !KF), IF.at(-1).push(sF);
                            return IF.map((FF => FF.join("\n").trim())).filter(Boolean)
                          }

                          function HK(FF, cF) {
                            const IF = `${"#".repeat(cF)} `,
                              KF = [];
                            let sF = !1;
                            for (const AF of FF.split("\n")) yK(AF) ? sF = !sF : !sF && AF.startsWith(IF) && KF.push(AF.slice(IF.length).trim());
                            return KF
                          }

                          function OK(FF) {
                            return FF.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class UK {
                            constructor(FF, cF) {
                              this.origin = cF, this.pages = void 0, this.partPaths = new Map;
                              const IF = FF.map((FF => {
                                const cF = cF => this.resolveLinks(FF, cF).length,
                                  IF = function(FF, cF) {
                                    const IF = FF.map((FF => cF(FF.markdown) + 2)),
                                      KF = IF.reduce(((FF, cF) => FF + cF), 0),
                                      sF = KF / Math.ceil(KF / XK),
                                      AF = [];
                                    let uF = 0;
                                    return FF.forEach(((FF, cF) => {
                                      const KF = IF[cF];
                                      (0 === AF.length || uF + KF > XK || uF + KF / 2 > sF) && (AF.push([]), uF = 0), AF.at(-1).push(FF), uF += KF
                                    })), AF
                                  }(function(FF, cF) {
                                    return lK(FF, (FF => FF.startsWith("## "))).flatMap((FF => {
                                      var IF;
                                      const KF = null !== (IF = HK(FF, 2)[0]) && void 0 !== IF ? IF : "";
                                      if (cF(FF) <= XK) return [{
                                        markdown: FF,
                                        section: KF
                                      }];
                                      let sF = !1,
                                        AF = "";
                                      return lK(FF, (FF => {
                                        const cF = sF && "" !== FF.trim();
                                        return sF = "" === FF.trim(), cF
                                      })).map((FF => {
                                        var cF;
                                        const IF = HK(FF, 3),
                                          sF = FF.startsWith("### ") ? IF[0] : AF;
                                        return AF = null !== (cF = IF.at(-1)) && void 0 !== cF ? cF : AF, {
                                          markdown: FF,
                                          section: KF || sF
                                        }
                                      }))
                                    }))
                                  }(OK(FF), cF), cF);
                                return {
                                  page: FF,
                                  groups: IF.length > 1 ? IF : []
                                }
                              }));
                              for (const {
                                  page: KF,
                                  groups: sF
                                }
                                of IF) sF.forEach(((FF, cF) => {
                                const IF = (0, TK.t)(KF.slug, cF);
                                for (const sF of FF.flatMap((FF => [...HK(FF.markdown, 2), ...HK(FF.markdown, 3)]))) {
                                  const FF = `${KF.id}#${(0,MF.q)(sF)}`;
                                  this.partPaths.has(FF) || this.partPaths.set(FF, IF)
                                }
                              }));
                              this.pages = IF.map((FF => {
                                let {
                                  page: cF,
                                  groups: IF
                                } = FF;
                                return {
                                  page: cF,
                                  path: (0, TK.r)(cF.slug),
                                  markdown: `# ${cF.title}\n\n${this.resolveLinks(cF,OK(cF))}\n`,
                                  parts: IF.map(((FF, KF) => this.renderPart(cF, FF, KF, IF.length)))
                                }
                              }))
                            }
                            url(FF) {
                              return `${this.origin}${FF}`
                            }
                            getPage(FF) {
                              return this.pages.find((cF => cF.page.id === FF))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((FF => (FF.parts.length > 0 ? FF.parts : [{
                                path: FF.path,
                                label: "",
                                markdown: FF.markdown
                              }]).filter((FF => FF.markdown.length > TK.b))))
                            }
                            markdownUrl(FF, cF) {
                              const IF = cF && this.partPaths.get(`${FF.id}#${cF}`) || (0, TK.r)(FF.slug);
                              return this.url(cF ? `${IF}#${cF}` : IF)
                            }
                            resolveLinks(FF, cF) {
                              return cF.replace(/\]\((#[^)]+)\)/g, ((cF, IF) => {
                                var KF;
                                const sF = null !== (KF = hF(IF)) && void 0 !== KF ? KF : this.samePageTarget(FF, IF);
                                return sF ? `](${this.markdownUrl(sF.page,sF.anchor)})` : cF
                              }))
                            }
                            samePageTarget(FF, cF) {
                              const IF = (0, MF.q)(cF.slice(1));
                              return UF(FF, IF) ? {
                                page: FF,
                                anchor: IF
                              } : null
                            }
                            renderPart(FF, cF, IF, KF) {
                              const sF = function(FF) {
                                  const cF = FF.map((FF => FF.section)).filter(Boolean);
                                  if (0 === cF.length) return "";
                                  const IF = cF[0],
                                    KF = cF.at(-1);
                                  return IF === KF ? IF : `${IF} to ${KF}`
                                }(cF),
                                AF = cF.map((FF => FF.markdown)).join("\n\n"),
                                uF = sF ? `It covers ${sF}. ` : "",
                                iF = `Part ${IF+1} of ${KF} of [${FF.title}](${this.url((0,TK.r)(FF.slug))}). ${uF}[llms.txt](${this.url(TK.g)}) lists every part.`;
                              return {
                                path: (0, TK.t)(FF.slug, IF),
                                label: sF,
                                markdown: `# ${FF.title}, part ${IF+1} of ${KF}\n\n${iF}\n\n${this.resolveLinks(FF,AF)}\n`
                              }
                            }
                            llmsTxt(FF) {
                              const cF = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${hK(TK.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const IF of yF) {
                                cF.push("", `## ${IF.title}`, "");
                                for (const FF of IF.pageIds) {
                                  const IF = this.getPage(FF),
                                    {
                                      page: KF,
                                      parts: sF
                                    } = IF,
                                    AF = `About ${hK(IF.markdown.length)} tokens${sF.length>0?`, in ${sF.length} parts:`:"."}`;
                                  cF.push(`- [${KF.title}](${this.url(IF.path)}): ${KF.summary} ${AF}`), sF.forEach(((FF, IF) => {
                                    cF.push(`  - [Part ${IF+1}${FF.label?`: ${FF.label}`:""}](${this.url(FF.path)})`)
                                  }))
                                }
                              }
                              return cF.push("", "## Optional", "", `- [Every page in one file](${this.url(TK.d)}): About ${hK(FF.length)} tokens, for a model with a large context window.`, ""), cF.join("\n")
                            }
                            llmsFullTxt() {
                              return yF.flatMap((FF => FF.pageIds.map((FF => this.getPage(FF).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const FF = this.llmsFullTxt(),
                                cF = this.llmsTxt(FF),
                                IF = new Map([
                                  [TK.m, cF],
                                  [TK.g, cF],
                                  [TK.d, FF]
                                ]);
                              for (const KF of this.pages) {
                                IF.set(KF.path, KF.markdown);
                                for (const FF of KF.parts) IF.set(FF.path, FF.markdown)
                              }
                              return IF
                            }
                          }

                          function hK(FF) {
                            return `${Math.max(1,Math.round(FF/4e3))}K`
                          }
                          let mK = null;

                          function nK() {
                            return mK ??= new UK(XF, dK.e), mK
                          }
                          var ZK = IF(6531);
                          const jK = [ZK.h, ZK.p];

                          function NK(FF) {
                            return nK().getPage(FF.id).parts.length > 0 ? `Read ${TK.i}, then the parts of the Bloxd Code API's ${FF.title} page it lists, so I can ask questions about it.` : `Read ${dK.e}${(0,TK.r)(FF.slug)} so I can ask questions about it. ${ZK.o}`
                          }

                          function wK(FF) {
                            let {
                              page: cF
                            } = FF;
                            const [IF, KF] = SF();
                            return (0, YF.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, YF.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  KF(nK().getPage(cF.id).markdown)
                                },
                                children: [(0, YF.jsx)(BF, {
                                  name: !1 === (null === IF || void 0 === IF ? void 0 : IF.failed) ? "check" : "copy"
                                }), (0, YF.jsx)("span", {
                                  children: IF ? IF.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), jK.map((FF => (0, YF.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, ZK.e)(FF, NK(cF)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, YF.jsx)(BF, {
                                  name: "external-link"
                                }), (0, YF.jsxs)("span", {
                                  children: ["Open in ", FF.name]
                                })]
                              }, FF.name)))]
                            })
                          }

                          function EK(FF) {
                            return `#${[0,1,2].map((cF=>Math.round(Math.min(255,Math.max(0,FF[cF]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function gK(FF) {
                            return [parseInt(FF.slice(1, 3), 16), parseInt(FF.slice(3, 5), 16), parseInt(FF.slice(5, 7), 16)]
                          }

                          function WK(FF) {
                            let {
                              label: cF,
                              min: IF,
                              max: KF,
                              step: sF,
                              low: AF,
                              high: uF,
                              onChange: iF
                            } = FF;
                            return (0, YF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, YF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, YF.jsx)("span", {
                                  children: cF
                                }), (0, YF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: AF === uF ? AF : `${AF}\u2013${uF}`
                                })]
                              }), (0, YF.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, YF.jsx)("input", {
                                  type: "range",
                                  min: IF,
                                  max: KF,
                                  step: sF,
                                  value: Math.min(KF, AF),
                                  "aria-label": `Minimum ${cF.toLowerCase()}`,
                                  onChange: FF => {
                                    const cF = Number(FF.target.value);
                                    iF(cF, Math.max(cF, uF))
                                  }
                                }), (0, YF.jsx)("input", {
                                  type: "range",
                                  min: IF,
                                  max: KF,
                                  step: sF,
                                  value: Math.min(KF, uF),
                                  "aria-label": `Maximum ${cF.toLowerCase()}`,
                                  onChange: FF => {
                                    const cF = Number(FF.target.value);
                                    iF(Math.min(cF, AF), cF)
                                  }
                                })]
                              })]
                            })
                          }

                          function vK(FF) {
                            let {
                              label: cF,
                              min: IF,
                              max: KF,
                              step: sF,
                              value: AF,
                              onChange: uF,
                              format: iF = String
                            } = FF;
                            return (0, YF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, YF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, YF.jsx)("span", {
                                  children: cF
                                }), (0, YF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: iF(AF)
                                })]
                              }), (0, YF.jsx)("input", {
                                type: "range",
                                min: IF,
                                max: KF,
                                step: sF,
                                value: Math.min(KF, Math.max(IF, AF)),
                                "aria-label": cF,
                                onChange: FF => {
                                  uF(Number(FF.target.value))
                                }
                              })]
                            })
                          }

                          function Fs(FF) {
                            let {
                              opts: cF,
                              onChange: IF
                            } = FF;
                            const KF = cF.colorGradients;
                            if (!mI(KF)) return (0, YF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, YF.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, YF.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, YF.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: KF.map(((FF, cF) => (0, YF.jsx)("input", {
                                  type: "color",
                                  value: EK(FF.color),
                                  "aria-label": `Colour ${cF+1}`,
                                  onChange: FF => {
                                    const sF = [...KF];
                                    sF[cF] = {
                                      color: gK(FF.target.value)
                                    }, IF(sF)
                                  }
                                }, cF)))
                              })]
                            });
                            const sF = (FF, cF) => {
                              const sF = [...KF];
                              sF[FF] = cF, IF(sF)
                            };
                            return (0, YF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, YF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, YF.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, YF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), KF.map(((FF, cF) => {
                                var IF;
                                const KF = null !== (IF = FF.maxColor) && void 0 !== IF ? IF : FF.minColor;
                                return (0, YF.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, YF.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * FF.timeFraction), "%"]
                                  }), (0, YF.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${EK(FF.minColor)}, ${EK(KF)})`
                                    }
                                  }), (0, YF.jsx)("input", {
                                    type: "color",
                                    value: EK(FF.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*FF.timeFraction)}%`,
                                    onChange: IF => {
                                      sF(cF, {
                                        ...FF,
                                        minColor: [...gK(IF.target.value), FF.minColor[3]]
                                      })
                                    }
                                  }), (0, YF.jsx)("input", {
                                    type: "color",
                                    value: EK(KF),
                                    "aria-label": `Maximum colour at ${Math.round(100*FF.timeFraction)}%`,
                                    onChange: IF => {
                                      sF(cF, {
                                        ...FF,
                                        maxColor: [...gK(IF.target.value), KF[3]]
                                      })
                                    }
                                  })]
                                }, cF)
                              }))]
                            })
                          }
                          const cs = [-.5, -.5, -.5],
                            Is = [.5, .5, .5],
                            Ks = [0, 1, 2, 3, 4, 5, 6, 7].map((FF => [1 & FF ? Is[0] : cs[0], 2 & FF ? Is[1] : cs[1], 4 & FF ? Is[2] : cs[2]]));class ss {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(FF, cF, IF, KF) {
                              const sF = Math.round(31 * cF),
                                AF = Math.round(31 * IF),
                                uF = Math.round(31 * KF),
                                iF = `${sF}|${AF}|${uF}`;
                              let bF = this.tints.get(FF);
                              (!bF || bF.size > 2e3) && (bF = new Map, this.tints.set(FF, bF));
                              let oF = bF.get(iF);
                              if (oF) return oF;
                              oF = document.createElement("canvas"), oF.width = FF.naturalWidth || 16, oF.height = FF.naturalHeight || 16;
                              const rF = oF.getContext("2d");
                              return rF ? (rF.imageSmoothingEnabled = !1, rF.drawImage(FF, 0, 0, oF.width, oF.height), rF.globalCompositeOperation = "multiply", rF.fillStyle = `rgb(${sF/31*255}, ${AF/31*255}, ${uF/31*255})`, rF.fillRect(0, 0, oF.width, oF.height), rF.globalCompositeOperation = "destination-in", rF.drawImage(FF, 0, 0, oF.width, oF.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), bF.set(iF, oF), oF
                            }
                          }

                          function As(FF) {
                            let {
                              opts: cF,
                              textureUrl: IF,
                              burst: sF,
                              paused: AF
                            } = FF;
                            const uF = (0, KF.useRef)(null),
                              iF = (0, KF.useRef)(cF);
                            iF.current = cF;
                            const bF = (0, KF.useRef)(AF);
                            bF.current = AF;
                            const oF = (0, KF.useRef)(null),
                              rF = (0, KF.useRef)(null),
                              GF = (0, KF.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(FF) {
                                let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const IF = [-.5, -.5, -.5],
                                  KF = [.5, .5, .5];
                                let sF = .5;
                                for (let AF = 0; AF < 40; AF++) {
                                  const AF = ZI(FF, IF, KF, cF),
                                    uF = Math.max(AF.life / 30, .001);
                                  for (; wI(AF, FF.gravity, uF);) sF = Math.max(sF, Math.hypot(AF.pos[0], AF.pos[1], AF.pos[2]) + AF.size / 2)
                                }
                                return sF
                              }(cF)))), [cF]),
                              kF = (0, KF.useRef)(GF);
                            return kF.current = GF, (0, KF.useEffect)((() => {
                              if (oF.current = null, !IF) return;
                              const FF = new Image;
                              let cF = !1;
                              return FF.onload = () => {
                                cF || (oF.current = FF)
                              }, FF.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${IF}`)
                              }, FF.src = IF, () => {
                                cF = !0
                              }
                            }), [IF]), (0, KF.useEffect)((() => {
                              var FF;
                              null === (FF = rF.current) || void 0 === FF || FF.call(rF)
                            }), [cF, sF]), (0, KF.useEffect)((() => {
                              const FF = uF.current,
                                cF = null === FF || void 0 === FF ? void 0 : FF.getContext("2d");
                              if (!FF || !cF) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const IF = new ss;
                              let KF = [],
                                sF = 0,
                                AF = -.7,
                                GF = kF.current,
                                QF = performance.now(),
                                YF = 0,
                                zF = !0,
                                BF = null;
                              const JF = () => {
                                const FF = iF.current,
                                  cF = Math.min(400, Math.max(0, Math.ceil(FF.manualEmitCount)));
                                KF = [];
                                for (let IF = 0; IF < cF; IF++) KF.push(ZI(FF, cs, Is, Math.random));
                                sF = 0
                              };
                              rF.current = JF, JF();
                              const SF = uF => {
                                YF = requestAnimationFrame(SF);
                                const rF = Math.min(.05, (uF - QF) / 1e3);
                                if (QF = uF, !zF) return;
                                const VF = window.devicePixelRatio || 1,
                                  tF = Math.round(FF.clientWidth * VF),
                                  RF = Math.round(FF.clientHeight * VF);
                                if (0 === tF || 0 === RF) return;
                                FF.width === tF && FF.height === RF || (FF.width = tF, FF.height = RF);
                                const pF = iF.current;
                                null === BF && (AF += .18 * rF), GF += (kF.current - GF) * Math.min(1, 4 * rF);
                                const fF = .6 * rF;
                                KF = KF.filter((FF => wI(FF, pF.gravity, fF))), 0 !== KF.length || bF.current || (sF += rF, sF > .6 && JF());
                                const MF = function(FF, cF, IF, KF) {
                                  const sF = 3.2 * KF,
                                    AF = .44 * Math.min(FF, cF) * sF / KF,
                                    uF = Math.cos(IF),
                                    iF = Math.sin(IF),
                                    bF = Math.cos(.42),
                                    oF = Math.sin(.42);
                                  return (IF, KF, rF) => {
                                    const GF = IF * iF + rF * uF,
                                      kF = sF - (KF * oF + GF * bF);
                                    if (kF < .05) return null;
                                    const QF = AF / kF;
                                    return {
                                      x: FF / 2 + (IF * uF - rF * iF) * QF,
                                      y: cF / 2 - (KF * bF - GF * oF) * QF,
                                      scale: QF,
                                      depth: kF
                                    }
                                  }
                                }(tF, RF, AF, GF);
                                ! function(FF, cF, IF, KF, sF) {
                                  const AF = FF.createLinearGradient(0, 0, 0, IF);
                                  AF.addColorStop(0, "#23262d"), AF.addColorStop(1, "#16181c"), FF.globalCompositeOperation = "source-over", FF.globalAlpha = 1, FF.fillStyle = AF, FF.fillRect(0, 0, cF, IF);
                                  const uF = (cF, IF) => {
                                      const sF = KF(cF[0], cF[1], cF[2]),
                                        AF = KF(IF[0], IF[1], IF[2]);
                                      sF && AF && (FF.beginPath(), FF.moveTo(sF.x, sF.y), FF.lineTo(AF.x, AF.y), FF.stroke())
                                    },
                                    iF = Math.ceil(sF) + 1,
                                    bF = cs[1];
                                  FF.lineWidth = 1, FF.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let oF = -iF; oF <= iF; oF++) uF([oF + .5, bF, .5 - iF], [oF + .5, bF, iF + .5]), uF([.5 - iF, bF, oF + .5], [iF + .5, bF, oF + .5]);
                                  FF.strokeStyle = "rgba(255, 255, 255, 0.28)", FF.setLineDash([4, 4]);
                                  for (const oF of Ks)
                                    for (const FF of Ks) {
                                      const cF = [0, 1, 2].filter((cF => oF[cF] !== FF[cF]));
                                      1 === cF.length && oF[cF[0]] < FF[cF[0]] && uF(oF, FF)
                                    }
                                  FF.setLineDash([])
                                }(cF, tF, RF, MF, GF);
                                const eF = oF.current,
                                  DF = KF.map((FF => ({
                                    particle: FF,
                                    at: MF(FF.pos[0], FF.pos[1], FF.pos[2])
                                  }))).filter((FF => null !== FF.at)).sort(((FF, cF) => cF.at.depth - FF.at.depth));
                                cF.imageSmoothingEnabled = !1;
                                for (const FF of function(FF) {
                                    switch (FF) {
                                      case lI.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case lI.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case lI.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case lI.g.MultiplyAdd:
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
                                  }(pF.blendMode)) {
                                  cF.globalCompositeOperation = FF.operation;
                                  for (const {
                                      particle: KF,
                                      at: sF
                                    }
                                    of DF) {
                                    const [AF, uF, iF, bF] = NI(KF), oF = Math.max(1, KF.size * sF.scale);
                                    cF.globalAlpha = FF.usesAlpha ? Math.min(1, Math.max(0, bF)) : 1, eF ? cF.drawImage(IF.get(eF, AF, uF, iF), sF.x - oF / 2, sF.y - oF / 2, oF, oF) : (cF.fillStyle = `rgb(${255*AF}, ${255*uF}, ${255*iF})`, cF.fillRect(sF.x - oF / 2, sF.y - oF / 2, oF, oF))
                                  }
                                }
                                cF.globalCompositeOperation = "source-over", cF.globalAlpha = 1
                              };
                              YF = requestAnimationFrame(SF);
                              const VF = new IntersectionObserver((FF => {
                                let [cF] = FF;
                                zF = cF.isIntersecting
                              }));
                              VF.observe(FF);
                              const tF = cF => {
                                  BF = cF.clientX, FF.setPointerCapture(cF.pointerId)
                                },
                                RF = FF => {
                                  null !== BF && (AF += .01 * (FF.clientX - BF), BF = FF.clientX)
                                },
                                pF = () => {
                                  BF = null
                                };
                              return FF.addEventListener("pointerdown", tF), FF.addEventListener("pointermove", RF), FF.addEventListener("pointerup", pF), FF.addEventListener("pointercancel", pF), () => {
                                cancelAnimationFrame(YF), VF.disconnect(), rF.current = null, FF.removeEventListener("pointerdown", tF), FF.removeEventListener("pointermove", RF), FF.removeEventListener("pointerup", pF), FF.removeEventListener("pointercancel", pF)
                              }
                            }), []), (0, YF.jsx)("canvas", {
                              ref: uF,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${cF.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const us = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            is = [{
                              mode: lI.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: lI.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: lI.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: lI.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: lI.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            bs = (0, KF.forwardRef)((function(FF, cF) {
                              var IF, sF;
                              let {
                                textures: uF
                              } = FF;
                              const iF = VK(),
                                bF = (0, KF.useRef)(null),
                                [oF, rF] = (0, KF.useState)(OI),
                                [GF, kF] = (0, KF.useState)("example"),
                                [QF, zF] = (0, KF.useState)(0),
                                [JF, SF] = (0, KF.useState)(!1),
                                tF = FF => {
                                  const cF = "example" === FF ? OI : HI(FF);
                                  cF && (rF(cF), kF(FF))
                                };
                              (0, KF.useImperativeHandle)(cF, (() => ({
                                preview: FF => {
                                  var cF;
                                  tF(FF), null === (cF = bF.current) || void 0 === cF || cF.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const RF = FF => {
                                  rF({
                                    ...oF,
                                    ...FF
                                  }), kF(null)
                                },
                                pF = function(FF, cF) {
                                  if (null !== cF) return `${vI}    presetId: "${cF}",\n${FK}\n})`;
                                  const IF = FF.velocityGradients.map((FF => `        {\n            timeFraction: ${EI(FF.timeFraction)},\n            factor: ${EI(FF.factor)},\n            factor2: ${EI(FF.factor2)},\n        },`)),
                                    KF = [`    dir1: ${gI(FF.dir1)},`, `    dir2: ${gI(FF.dir2)},`, FK, `    texture: "${FF.texture}",`, `    minLifeTime: ${EI(FF.minLifeTime)},`, `    maxLifeTime: ${EI(FF.maxLifeTime)},`, `    minEmitPower: ${EI(FF.minEmitPower)},`, `    maxEmitPower: ${EI(FF.maxEmitPower)},`, `    minSize: ${EI(FF.minSize)},`, `    maxSize: ${EI(FF.maxSize)},`, `    manualEmitCount: ${EI(FF.manualEmitCount)},`, `    gravity: ${gI(FF.gravity)},`, `    colorGradients: ${WI(FF.colorGradients,"    ")},`, `    velocityGradients: ${IF.length>0?`[\n${IF.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${EI(FF.blendMode)},`];
                                  return void 0 !== FF.hideDist && KF.push(`    hideDist: ${EI(FF.hideDist)},`), `${vI}${KF.join("\n")}\n})`
                                }(oF, null === GF || "example" === GF ? null : GF),
                                MF = uF.includes(oF.texture) ? uF : [...uF, oF.texture];
                              return (0, YF.jsxs)("section", {
                                ref: bF,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, YF.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, YF.jsxs)("div", {
                                    children: [(0, YF.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, YF.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, YF.jsx)(VF, {
                                    text: pF,
                                    label: "Copy code"
                                  })]
                                }), (0, YF.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, YF.jsx)("button", {
                                    type: "button",
                                    className: AF()("DocsVariantChip", {
                                      Active: "example" === GF
                                    }),
                                    onClick: () => {
                                      tF("example")
                                    },
                                    children: "Example"
                                  }), us.filter((FF => null !== HI(FF))).map((FF => (0, YF.jsx)("button", {
                                    type: "button",
                                    className: AF()("DocsVariantChip", {
                                      Active: GF === FF
                                    }),
                                    onClick: () => {
                                      tF(FF)
                                    },
                                    children: FF
                                  }, FF))), (0, YF.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== GF && void 0 !== GF ? GF : "custom",
                                    "aria-label": "Preset",
                                    onChange: FF => {
                                      tF(FF.target.value)
                                    },
                                    children: [(0, YF.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === GF && (0, YF.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), yI.b.map((FF => (0, YF.jsx)("option", {
                                      value: FF,
                                      children: FF
                                    }, FF)))]
                                  })]
                                }), (0, YF.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, YF.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, YF.jsx)(As, {
                                      opts: oF,
                                      textureUrl: null !== (IF = null === iF || void 0 === iF ? void 0 : iF.getParticleTextureUrl(oF.texture)) && void 0 !== IF ? IF : null,
                                      burst: QF,
                                      paused: JF
                                    }), (0, YF.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, YF.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          zF(QF + 1)
                                        },
                                        children: [(0, YF.jsx)(BF, {
                                          name: "replay"
                                        }), (0, YF.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, YF.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": JF,
                                        onClick: () => {
                                          SF(!JF)
                                        },
                                        children: [(0, YF.jsx)(BF, {
                                          name: JF ? "play" : "pause"
                                        }), (0, YF.jsx)("span", {
                                          children: JF ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, YF.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, YF.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, YF.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, YF.jsx)("span", {
                                          children: "Texture"
                                        }), (0, YF.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: oF.texture
                                        })]
                                      }), (0, YF.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: MF.map((FF => {
                                          var cF;
                                          const IF = null !== (cF = null === iF || void 0 === iF ? void 0 : iF.getParticleTextureUrl(FF)) && void 0 !== cF ? cF : null;
                                          return (0, YF.jsx)("button", {
                                            type: "button",
                                            className: AF()("DocsParticleTexture", {
                                              Active: oF.texture === FF
                                            }),
                                            title: FF,
                                            "aria-label": FF,
                                            "aria-pressed": oF.texture === FF,
                                            onClick: () => {
                                              RF({
                                                texture: FF
                                              })
                                            },
                                            children: IF ? (0, YF.jsx)("img", {
                                              src: IF,
                                              alt: ""
                                            }) : (0, YF.jsx)(BF, {
                                              name: "image"
                                            })
                                          }, FF)
                                        }))
                                      })]
                                    }), (0, YF.jsx)(vK, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: oF.manualEmitCount,
                                      onChange: FF => {
                                        RF({
                                          manualEmitCount: FF
                                        })
                                      }
                                    }), (0, YF.jsx)(WK, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: oF.minLifeTime,
                                      high: oF.maxLifeTime,
                                      onChange: (FF, cF) => {
                                        RF({
                                          minLifeTime: FF,
                                          maxLifeTime: cF
                                        })
                                      }
                                    }), (0, YF.jsx)(WK, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: oF.minEmitPower,
                                      high: oF.maxEmitPower,
                                      onChange: (FF, cF) => {
                                        RF({
                                          minEmitPower: FF,
                                          maxEmitPower: cF
                                        })
                                      }
                                    }), (0, YF.jsx)(WK, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: oF.minSize,
                                      high: oF.maxSize,
                                      onChange: (FF, cF) => {
                                        RF({
                                          minSize: FF,
                                          maxSize: cF
                                        })
                                      }
                                    }), (0, YF.jsx)(vK, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (sF = oF.gravity[1]) && void 0 !== sF ? sF : 0,
                                      onChange: FF => {
                                        var cF, IF;
                                        RF({
                                          gravity: [null !== (cF = oF.gravity[0]) && void 0 !== cF ? cF : 0, FF, null !== (IF = oF.gravity[2]) && void 0 !== IF ? IF : 0]
                                        })
                                      }
                                    }), (0, YF.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, YF.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, YF.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, YF.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: oF.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: FF => {
                                          RF({
                                            blendMode: Number(FF.target.value)
                                          })
                                        },
                                        children: is.map((FF => {
                                          let {
                                            mode: cF,
                                            label: IF
                                          } = FF;
                                          return (0, YF.jsx)("option", {
                                            value: cF,
                                            children: IF
                                          }, cF)
                                        }))
                                      })]
                                    }), (0, YF.jsx)(Fs, {
                                      opts: oF,
                                      onChange: FF => {
                                        RF({
                                          colorGradients: FF
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, YF.jsx)(fF, {
                                  code: pF,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var os = IF(5798),
                            rs = IF(2249);

                          function Gs(FF, cF) {
                            return FF ? os.d.includes(cF) ? FF.getIngameIconUrl(cF) : FF.getItemIconUrl(cF) : null
                          }

                          function ks(FF) {
                            var cF, IF, KF;
                            let {
                              part: sF,
                              assets: uF
                            } = FF;
                            const iF = Gs(uF, sF.icon),
                              bF = null !== (cF = null === (IF = sF.style) || void 0 === IF ? void 0 : IF.fontSize) && void 0 !== cF ? cF : "1.8em",
                              oF = (0, yc.kc)(sF.style);
                            return (0, YF.jsxs)("span", {
                              className: AF()("DocsBloxdTextIcon", {
                                Missing: !iF
                              }),
                              style: {
                                width: bF,
                                height: bF,
                                opacity: null === (KF = sF.style) || void 0 === KF ? void 0 : KF.opacity
                              },
                              title: iF ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [iF && oF && (0, YF.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: oF,
                                  maskImage: `url("${iF}")`,
                                  WebkitMaskImage: `url("${iF}")`
                                }
                              }), iF ? (0, YF.jsx)("img", {
                                src: iF,
                                alt: "",
                                className: AF()({
                                  Tinted: oF
                                })
                              }) : (0, YF.jsx)(BF, {
                                name: "image"
                              })]
                            })
                          }

                          function Qs(FF) {
                            let {
                              parts: cF,
                              className: IF
                            } = FF;
                            const KF = VK(),
                              sF = [];
                            let uF = [];
                            const iF = FF => {
                              uF.length > 0 && (sF.push((0, YF.jsx)(rs.d, {
                                text: uF
                              }, `run-${FF}`)), uF = [])
                            };
                            return cF.forEach(((FF, cF) => {
                              "icon" !== hc(FF) || Hc(FF.icon) ? uF.push(FF) : (iF(cF), sF.push((0, YF.jsx)(ks, {
                                part: FF,
                                assets: KF
                              }, `icon-${cF}`)))
                            })), iF(cF.length), (0, YF.jsx)("div", {
                              className: AF()("DocsStyledTextPreview", IF),
                              children: sF
                            })
                          }
                          const Ys = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let zs = null;

                          function Bs(FF) {
                            if (zs ??= document.createElement("canvas").getContext("2d"), !zs) return "#000000";
                            zs.fillStyle = "#000000", zs.fillStyle = FF;
                            const cF = zs.fillStyle;
                            return cF.startsWith("#") ? cF : "#000000"
                          }

                          function Ss(FF) {
                            let {
                              value: cF,
                              label: IF,
                              onChange: KF
                            } = FF;
                            return (0, YF.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, YF.jsx)("input", {
                                type: "color",
                                value: Bs(cF),
                                "aria-label": `${IF} picker`,
                                onChange: FF => {
                                  KF(FF.target.value)
                                }
                              }), (0, YF.jsx)("input", {
                                type: "text",
                                value: cF,
                                placeholder: "#ffb914 or gold",
                                "aria-label": IF,
                                spellCheck: !1,
                                onChange: FF => {
                                  KF(FF.target.value)
                                }
                              })]
                            })
                          }

                          function Vs(FF) {
                            let {
                              value: cF,
                              fontAwesomeIcons: IF,
                              onChange: sF
                            } = FF;
                            const uF = VK(),
                              [iF, bF] = (0, KF.useState)(Hc(cF) ? "fontAwesome" : "bloxd"),
                              [oF, rF] = (0, KF.useState)(""),
                              GF = oF.trim().toLowerCase(),
                              kF = "bloxd" === iF ? os.d : IF,
                              QF = GF ? kF.filter((FF => FF.toLowerCase().includes(GF))) : kF;
                            return (0, YF.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, YF.jsx)("input", {
                                type: "text",
                                value: cF,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: FF => {
                                  sF(FF.target.value)
                                }
                              }), (0, YF.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, YF.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((FF => (0, YF.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": iF === FF,
                                    className: AF()("DocsVariantChip", {
                                      Active: iF === FF
                                    }),
                                    onClick: () => {
                                      bF(FF)
                                    },
                                    children: "bloxd" === FF ? `Bloxd icons (${os.d.length})` : `Font Awesome (${IF.length})`
                                  }, FF))), (0, YF.jsx)("input", {
                                    type: "search",
                                    value: oF,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: FF => {
                                      rF(FF.target.value)
                                    }
                                  })
                                ]
                              }), (0, YF.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [QF.map((FF => {
                                  const IF = "bloxd" === iF ? Gs(uF, FF) : null;
                                  return (0, YF.jsx)("button", {
                                    type: "button",
                                    title: FF,
                                    "aria-label": FF,
                                    "aria-pressed": FF === cF,
                                    className: AF()("DocsIconPickerOption", {
                                      Active: FF === cF
                                    }),
                                    onClick: () => {
                                      sF(FF)
                                    },
                                    children: "fontAwesome" === iF ? (0, YF.jsx)(tI.b, {
                                      name: FF
                                    }) : IF ? (0, YF.jsx)("img", {
                                      src: IF,
                                      alt: ""
                                    }) : (0, YF.jsx)(BF, {
                                      name: "image"
                                    })
                                  }, FF)
                                })), 0 === QF.length && (0, YF.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", oF, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function ts(FF) {
                            let {
                              property: cF,
                              value: IF,
                              fontAwesomeIcons: KF,
                              onChange: sF
                            } = FF;
                            const {
                              field: AF,
                              label: uF
                            } = cF, iF = FF => "" !== FF || cF.isRequired ? FF : void 0;
                            switch (AF.kind) {
                              case "text":
                                return AF.multiline ? (0, YF.jsx)("textarea", {
                                  value: String(null !== IF && void 0 !== IF ? IF : ""),
                                  rows: 2,
                                  "aria-label": uF,
                                  onChange: FF => {
                                    sF(FF.target.value)
                                  }
                                }) : (0, YF.jsx)("input", {
                                  type: "text",
                                  value: String(null !== IF && void 0 !== IF ? IF : ""),
                                  "aria-label": uF,
                                  onChange: FF => {
                                    sF(iF(FF.target.value))
                                  }
                                });
                              case "size":
                                return (0, YF.jsx)("input", {
                                  type: "text",
                                  value: String(null !== IF && void 0 !== IF ? IF : ""),
                                  placeholder: cF.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": uF,
                                  spellCheck: !1,
                                  onChange: FF => {
                                    sF(iF(FF.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, YF.jsx)(Ss, {
                                  value: String(null !== IF && void 0 !== IF ? IF : ""),
                                  label: uF,
                                  onChange: FF => {
                                    sF(iF(FF))
                                  }
                                });
                              case "colours": {
                                const FF = Array.isArray(IF) ? IF : [],
                                  cF = FF => {
                                    sF(FF.length > 0 ? FF : void 0)
                                  };
                                return (0, YF.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [FF.map(((IF, KF) => (0, YF.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, YF.jsx)(Ss, {
                                      value: IF,
                                      label: `${uF} ${KF+1}`,
                                      onChange: IF => {
                                        cF(FF.map(((FF, cF) => cF === KF ? IF : FF)))
                                      }
                                    }), (0, YF.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${KF+1}`,
                                      onClick: () => {
                                        cF(FF.filter(((FF, cF) => cF !== KF)))
                                      },
                                      children: (0, YF.jsx)(BF, {
                                        name: "cross"
                                      })
                                    })]
                                  }, KF))), (0, YF.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var IF;
                                      cF([...FF, null !== (IF = FF.at(-1)) && void 0 !== IF ? IF : "#ffffff"])
                                    },
                                    children: [(0, YF.jsx)(BF, {
                                      name: "plus"
                                    }), 0 === FF.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var bF;
                                const FF = "number" === typeof IF ? IF : Number(null !== (bF = cF.defaultText) && void 0 !== bF ? bF : 0);
                                return (0, YF.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, YF.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: FF,
                                    "aria-label": uF,
                                    onChange: FF => {
                                      sF(Number(FF.target.value))
                                    }
                                  }), (0, YF.jsx)("output", {
                                    children: FF.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, YF.jsxs)("select", {
                                  value: String(null !== IF && void 0 !== IF ? IF : ""),
                                  "aria-label": uF,
                                  onChange: FF => {
                                    sF(iF(FF.target.value))
                                  },
                                  children: [!cF.isRequired && (0, YF.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", cF.defaultText, ")"]
                                  }), AF.options.map((FF => (0, YF.jsx)("option", {
                                    value: FF,
                                    children: FF
                                  }, FF)))]
                                });
                              case "icon":
                                return (0, YF.jsx)(Vs, {
                                  value: String(null !== IF && void 0 !== IF ? IF : ""),
                                  fontAwesomeIcons: KF,
                                  onChange: sF
                                })
                            }
                          }

                          function Rs(FF) {
                            let cF;
                            try {
                              cF = JSON.parse(FF)
                            } catch (IF) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${IF.message}`
                              }
                            }
                            return II(cF) ? {
                              part: cF,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function ps(FF) {
                            let {
                              parts: cF,
                              index: IF,
                              fontAwesomeIcons: sF,
                              onChange: AF,
                              jU: uF,
                              onClose: iF
                            } = FF;
                            const bF = (0, KF.useContext)(zc),
                              rF = (0, KF.useRef)(null),
                              GF = cF[IF],
                              kF = hc(GF),
                              [QF, zF] = (0, KF.useState)((() => JSON.stringify(GF, null, 2))),
                              JF = (0, KF.useMemo)((() => "other" === kF ? Rs(QF).error : null), [kF, QF]);
                            (0, KF.useEffect)((() => {
                              var FF;
                              null === (FF = rF.current) || void 0 === FF || FF.focus()
                            }), []);
                            const SF = (0, YF.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: FF => {
                                FF.target === FF.currentTarget && iF()
                              },
                              children: (0, YF.jsxs)("div", {
                                ref: rF,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${IF+1}: ${Oc[kF]}`,
                                tabIndex: -1,
                                onKeyDown: FF => {
                                  "Escape" === FF.key ? (FF.stopPropagation(), iF()) : "Tab" === FF.key && rF.current && function(FF, cF) {
                                    const IF = Array.from(FF.querySelectorAll(Qc.e)),
                                      KF = IF[0],
                                      sF = IF.at(-1);
                                    if (!KF || !sF) return;
                                    const AF = document.activeElement;
                                    !cF.shiftKey || AF !== KF && AF !== FF ? cF.shiftKey || AF !== sF || (cF.preventDefault(), KF.focus()) : (cF.preventDefault(), sF.focus())
                                  }(rF.current, FF)
                                },
                                children: [(0, YF.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, YF.jsxs)("div", {
                                    children: [(0, YF.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", IF + 1]
                                    }), (0, YF.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Oc[kF]
                                    })]
                                  }), (0, YF.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: iF,
                                    children: (0, YF.jsx)(BF, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, YF.jsx)(Qs, {
                                  parts: cF,
                                  className: "DocsTextDialogPreview"
                                }), (0, YF.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === kF ? (0, YF.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, YF.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, YF.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: QF,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: FF => {
                                        zF(FF.target.value);
                                        const cF = Rs(FF.target.value);
                                        null !== cF.part && AF(cF.part)
                                      }
                                    }), JF && (0, YF.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: JF
                                    })]
                                  }) : nc[kF].map((FF => {
                                    const cF = jc(GF, FF.path),
                                      IF = FF.isRequired ? JSON.stringify(wc(GF, FF.path)) === JSON.stringify(GF) : void 0 === cF;
                                    return (0, YF.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, YF.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, YF.jsx)("span", {
                                          children: FF.label
                                        }), (0, YF.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: IF,
                                          "aria-label": `Reset ${FF.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            AF(wc(GF, FF.path))
                                          },
                                          children: [(0, YF.jsx)(BF, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, YF.jsx)(ts, {
                                        property: FF,
                                        value: cF,
                                        fontAwesomeIcons: sF,
                                        onChange: cF => {
                                          AF(Nc(GF, FF.path, cF))
                                        }
                                      }), !FF.isRequired && (0, YF.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", FF.defaultText]
                                      })]
                                    }, FF.path.join("."))
                                  }))
                                }), (0, YF.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, YF.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: uF,
                                    children: [(0, YF.jsx)(BF, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, YF.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: iF,
                                    children: "Done"
                                  })]
                                }), (0, YF.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Ys.map((FF => (0, YF.jsx)("option", {
                                    value: FF
                                  }, FF)))
                                })]
                              })
                            });
                            return bF ? (0, oF.createPortal)(SF, bF) : SF
                          }
                          const fs = [{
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
                            Ms = Object.keys(Uc);

                          function es(FF) {
                            let {
                              fontAwesomeIcons: cF
                            } = FF;
                            const [IF, sF] = (0, KF.useState)(fs[0].parts), [uF, iF] = (0, KF.useState)((() => vc(fs[0].parts))), [bF, oF] = (0, KF.useState)(null), [rF, GF] = (0, KF.useState)(!1), [kF, QF] = (0, KF.useState)(null), [zF, JF] = (0, KF.useState)(!1), [SF, VF] = (0, KF.useState)(null), tF = (0, KF.useRef)(null), RF = vc(IF);
                            (0, KF.useLayoutEffect)((() => {
                              var FF;
                              if (!SF) return;
                              const cF = FF => {
                                  var cF;
                                  return null === (cF = tF.current) || void 0 === cF ? void 0 : cF.querySelector(`[data-focus-key="${FF}"]`)
                                },
                                IF = cF(SF.key);
                              null === (FF = IF && !IF.disabled ? IF : cF(SF.fallback)) || void 0 === FF || FF.focus(), VF(null)
                            }), [SF]);
                            const pF = FF => {
                                sF(FF), iF(vc(FF)), oF(null)
                              },
                              MF = FF => {
                                pF(IF.filter(((cF, IF) => IF !== FF))), VF({
                                  key: `edit-${Math.min(FF,IF.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              eF = (FF, cF) => {
                                const KF = [...IF],
                                  [sF] = KF.splice(FF, 1);
                                KF.splice(FF + cF, 0, sF), pF(KF);
                                VF({
                                  key: `${cF<0?"up":"down"}-${FF+cF}`,
                                  fallback: `edit-${FF+cF}`
                                })
                              };
                            return (0, YF.jsxs)("section", {
                              ref: tF,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, YF.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, YF.jsxs)("div", {
                                  children: [(0, YF.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, YF.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, YF.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: fs.map((FF => (0, YF.jsx)("button", {
                                  type: "button",
                                  className: AF()("DocsVariantChip", {
                                    Active: RF === vc(FF.parts)
                                  }),
                                  onClick: () => {
                                    pF(FF.parts)
                                  },
                                  children: FF.label
                                }, FF.label)))
                              }), (0, YF.jsx)(Qs, {
                                parts: IF,
                                className: "DocsTextEditorPreview"
                              }), (0, YF.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, YF.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, YF.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, YF.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [IF.map(((FF, cF) => {
                                      const KF = hc(FF);
                                      return (0, YF.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, YF.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${cF}`,
                                          "aria-label": `Edit part ${cF+1}, ${Oc[KF]}`,
                                          onClick: () => {
                                            QF(cF)
                                          },
                                          children: [(0, YF.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Oc[KF]
                                          }), (0, YF.jsx)(Qs, {
                                            parts: [FF],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== KF && (0, YF.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: Ec(FF)
                                          })]
                                        }), (0, YF.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, YF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${cF+1} up`,
                                            "data-focus-key": `up-${cF}`,
                                            disabled: 0 === cF,
                                            onClick: () => {
                                              eF(cF, -1)
                                            },
                                            children: (0, YF.jsx)(BF, {
                                              name: "chevron-up"
                                            })
                                          }), (0, YF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${cF+1} down`,
                                            "data-focus-key": `down-${cF}`,
                                            disabled: cF === IF.length - 1,
                                            onClick: () => {
                                              eF(cF, 1)
                                            },
                                            children: (0, YF.jsx)(BF, {
                                              name: "chevron-down"
                                            })
                                          }), (0, YF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${cF+1}`,
                                            onClick: () => {
                                              MF(cF)
                                            },
                                            children: (0, YF.jsx)(BF, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, cF)
                                    })), 0 === IF.length && (0, YF.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, YF.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: FF => {
                                      "Escape" === FF.key && zF && (FF.stopPropagation(), JF(!1), VF({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, YF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": zF,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        JF(!zF)
                                      },
                                      children: [(0, YF.jsx)(BF, {
                                        name: "plus"
                                      }), "Add a part", (0, YF.jsx)(BF, {
                                        name: zF ? "chevron-up" : "chevron-down"
                                      })]
                                    }), zF && (0, YF.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Ms.map((FF => (0, YF.jsx)("li", {
                                        children: (0, YF.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (FF => {
                                              pF([...IF, Uc[FF]]), JF(!1), QF(IF.length)
                                            })(FF)
                                          },
                                          children: Oc[FF]
                                        })
                                      }, FF)))
                                    })]
                                  })]
                                }), (0, YF.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, YF.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, YF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": rF,
                                      onClick: () => {
                                        GF(!rF)
                                      },
                                      children: [(0, YF.jsx)(BF, {
                                        name: rF ? "check" : "pencil"
                                      }), rF ? "Done" : "Edit"]
                                    })]
                                  }), rF ? (0, YF.jsxs)(YF.Fragment, {
                                    children: [(0, YF.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: uF,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: FF => {
                                        iF(FF.target.value);
                                        const cF = KI(FF.target.value);
                                        oF(cF.error), cF.parts && sF(cF.parts)
                                      }
                                    }), bF && (0, YF.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: bF
                                    })]
                                  }) : (0, YF.jsx)(fF, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${RF})`
                                  })]
                                })]
                              }), null !== kF && kF < IF.length && (0, YF.jsx)(ps, {
                                parts: IF,
                                index: kF,
                                fontAwesomeIcons: cF,
                                onChange: FF => {
                                  ((FF, cF) => {
                                    pF(IF.map(((IF, KF) => KF === FF ? cF : IF)))
                                  })(kF, FF)
                                },
                                jU: () => {
                                  MF(kF), QF(null)
                                },
                                onClose: () => {
                                  QF(null), VF({
                                    key: `edit-${kF}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Ds = IF(6555),
                            Ls = IF(6536),
                            Cs = IF(6549),
                            xs = IF(6560);
                          const as = 40,
                            qs = 800,
                            Ps = 150,
                            Ts = 8e3,
                            ds = 2e3;

                          function Xs(FF, cF) {
                            return 12 * Math.log2(cF / FF)
                          }

                          function ys(FF, cF) {
                            return Math.round(FF * 2 ** (cF / 12) * 10) / 10
                          }

                          function ls(FF) {
                            return `${FF} ms`
                          }

                          function Hs(FF) {
                            return `${FF} st`
                          }
                          const Os = [{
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

                          function Us(FF) {
                            let {
                              synth: cF,
                              onChange: IF
                            } = FF;
                            const KF = (0, Ds.k)(cF);
                            return (0, YF.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, YF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, YF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, YF.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, YF.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, YF.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, YF.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Ds.f.map((FF => (0, YF.jsx)("button", {
                                      type: "button",
                                      className: AF()("DocsVariantChip", {
                                        Active: cF.waveform === FF
                                      }),
                                      "aria-pressed": cF.waveform === FF,
                                      onClick: () => {
                                        IF({
                                          waveform: FF
                                        })
                                      },
                                      children: FF
                                    }, FF)))
                                  })]
                                }), (0, YF.jsx)(vK, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Xs(as, qs),
                                  step: .1,
                                  value: Xs(as, cF.pitchHz),
                                  format: () => `${cF.pitchHz} Hz`,
                                  onChange: FF => {
                                    IF({
                                      pitchHz: ys(as, FF)
                                    })
                                  }
                                }), (0, YF.jsx)(vK, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: cF.syllableMs,
                                  format: ls,
                                  onChange: FF => {
                                    IF({
                                      syllableMs: FF
                                    })
                                  }
                                }), (0, YF.jsx)(vK, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: cF.volume,
                                  onChange: FF => {
                                    IF({
                                      volume: FF
                                    })
                                  }
                                })]
                              }), (0, YF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, YF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, YF.jsx)(vK, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: cF.durationMs,
                                  format: ls,
                                  onChange: FF => {
                                    IF({
                                      durationMs: FF
                                    })
                                  }
                                }), (0, YF.jsx)(vK, {
                                  label: "Fade in",
                                  min: 0,
                                  max: KF.durationMs,
                                  step: 1,
                                  value: KF.attackMs,
                                  format: ls,
                                  onChange: FF => {
                                    IF({
                                      attackMs: FF
                                    })
                                  }
                                }), (0, YF.jsx)(vK, {
                                  label: "Fade out",
                                  min: 0,
                                  max: KF.durationMs - KF.attackMs,
                                  step: 1,
                                  value: KF.releaseMs,
                                  format: ls,
                                  onChange: FF => {
                                    IF({
                                      releaseMs: FF
                                    })
                                  }
                                }), (0, YF.jsx)(vK, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: cF.glideSemitones,
                                  format: Hs,
                                  onChange: FF => {
                                    IF({
                                      glideSemitones: FF
                                    })
                                  }
                                }), (0, YF.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, YF.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== cF.lowpassHz,
                                    onChange: FF => {
                                      IF({
                                        lowpassHz: FF.target.checked ? ds : null
                                      })
                                    }
                                  }), (0, YF.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== cF.lowpassHz && (0, YF.jsx)(vK, {
                                  label: "Filter",
                                  min: 0,
                                  max: Xs(Ps, Ts),
                                  step: .1,
                                  value: Xs(Ps, cF.lowpassHz),
                                  format: () => `${cF.lowpassHz} Hz`,
                                  onChange: FF => {
                                    IF({
                                      lowpassHz: ys(Ps, FF)
                                    })
                                  }
                                })]
                              }), (0, YF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, YF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Os.map((FF => {
                                  let {
                                    key: KF,
                                    label: sF,
                                    max: AF
                                  } = FF;
                                  return (0, YF.jsx)(vK, {
                                    label: sF,
                                    min: 0,
                                    max: AF,
                                    step: .1,
                                    value: cF.intonation[KF],
                                    format: Hs,
                                    onChange: FF => {
                                      IF({
                                        intonation: {
                                          ...cF.intonation,
                                          [KF]: FF
                                        }
                                      })
                                    }
                                  }, KF)
                                }))]
                              })]
                            })
                          }
                          const hs = Object.keys(Ds.j),
                            ms = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function ns(FF) {
                            var cF;
                            const IF = JSON.stringify((0, Ds.k)(FF));
                            return null !== (cF = hs.find((FF => JSON.stringify((0, Ds.k)(Ds.j[FF])) === IF))) && void 0 !== cF ? cF : null
                          }

                          function Zs(FF) {
                            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof FF || null === FF) return JSON.stringify(FF);
                            return `{\n${Object.entries(FF).map((FF=>{let[IF,KF]=FF;return`${cF}    ${IF}: ${Zs(KF,`${cF}    `)},`})).join("\n")}\n${cF}}`
                          }

                          function Ns(FF, cF, IF) {
                            const KF = ns(FF),
                              sF = [`    line: ${JSON.stringify(cF)},`];
                            return IF && sF.push(`    speakerName: ${JSON.stringify(IF)},`), sF.push("    voice,"), `const voice = ${KF?JSON.stringify(KF):Zs((0,Ds.k)(FF))}\n\napi.setClientOption(playerId, "dialogue", {\n${sF.join("\n")}\n})`
                          }
                          const ws = 400,
                            Es = 90;
                          let gs = null;

                          function Ws(FF, cF, IF) {
                            return gs ??= new AudioContext, gs.resume(), (0, xs.d)(gs, gs.destination, FF, cF, IF, (() => {}))
                          }

                          function vs() {
                            const [FF, cF] = (0, KF.useState)(Ds.j.regular), [IF, sF] = (0, KF.useState)(ms[0]), [uF, iF] = (0, KF.useState)("Innkeeper"), [bF, oF] = (0, KF.useState)(0), rF = rK((FF => FF.volume)), GF = (0, KF.useRef)(null), kF = (0, KF.useRef)(0), QF = (0, KF.useRef)(0), zF = () => {
                              var FF;
                              null === (FF = GF.current) || void 0 === FF || FF.call(GF), GF.current = null
                            };
                            (0, KF.useEffect)((() => () => {
                              var FF;
                              null === (FF = GF.current) || void 0 === FF || FF.call(GF), window.clearTimeout(kF.current)
                            }), []);
                            const JF = (0, KF.useMemo)((() => ({
                                line: IF,
                                speakerName: uF || void 0,
                                voice: FF
                              })), [IF, uF, FF]),
                              SF = (0, KF.useRef)(JF);
                            SF.current = JF;
                            const tF = ns(FF),
                              RF = FF => {
                                window.clearTimeout(kF.current), zF();
                                const {
                                  plan: cF,
                                  synth: IF
                                } = (0, Cs.h)(FF);
                                IF && (GF.current = Ws(IF, cF.blips, rF)), oF((FF => FF + 1))
                              },
                              pF = Ns(FF, IF, uF);
                            return (0, YF.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, YF.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, YF.jsxs)("div", {
                                  children: [(0, YF.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, YF.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, YF.jsx)(VF, {
                                  text: pF,
                                  label: "Copy code"
                                })]
                              }), (0, YF.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [hs.map((FF => (0, YF.jsx)("button", {
                                  type: "button",
                                  className: AF()("DocsVariantChip", {
                                    Active: tF === FF
                                  }),
                                  "aria-pressed": tF === FF,
                                  onClick: () => {
                                    (FF => {
                                      const IF = Ds.j[FF];
                                      cF(IF), RF({
                                        ...JF,
                                        voice: IF
                                      })
                                    })(FF)
                                  },
                                  children: FF
                                }, FF))), !tF && (0, YF.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, YF.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, YF.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, YF.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, YF.jsx)(Ls.b, {
                                      display: JF
                                    }, bF)
                                  }), (0, YF.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: FF => {
                                      FF.preventDefault(), RF(JF)
                                    },
                                    children: [(0, YF.jsx)("input", {
                                      value: IF,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: FF => {
                                        sF(FF.target.value)
                                      }
                                    }), (0, YF.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, YF.jsx)(BF, {
                                        name: "play"
                                      }), (0, YF.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, YF.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: ms.map((FF => (0, YF.jsx)("button", {
                                      type: "button",
                                      className: AF()("DocsVariantChip", {
                                        Active: IF === FF
                                      }),
                                      onClick: () => {
                                        var cF;
                                        sF(cF = FF), RF({
                                          ...JF,
                                          line: cF
                                        })
                                      },
                                      children: FF
                                    }, FF)))
                                  }), (0, YF.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, YF.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, YF.jsx)("input", {
                                      value: uF,
                                      placeholder: "No name",
                                      onChange: FF => {
                                        iF(FF.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, YF.jsx)(Us, {
                                  synth: FF,
                                  onChange: IF => {
                                    const KF = {
                                      ...FF,
                                      ...IF
                                    };
                                    cF(KF);
                                    const sF = {
                                        ...JF,
                                        voice: KF
                                      },
                                      AF = performance.now();
                                    if (AF - QF.current >= Es) {
                                      QF.current = AF, zF();
                                      const FF = (0, Cs.h)(sF).plan.blips[0];
                                      FF && (GF.current = Ws((0, Ds.k)(KF), [{
                                        ...FF,
                                        atMs: 0
                                      }], rF))
                                    }
                                    window.clearTimeout(kF.current), kF.current = window.setTimeout((() => {
                                      RF(SF.current)
                                    }), ws)
                                  }
                                })]
                              }), (0, YF.jsx)(fF, {
                                code: pF,
                                lang: "ts"
                              })]
                            })
                          }
                          var FA = IF(6581);
                          const cA = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            IA = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            KA = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${IA}`, "g"), FA.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, FA.l]
                            ];

                          function sA(FF) {
                            return `${FF.pageId}#${FF.anchor}`
                          }
                          let AA, uA, iA;

                          function bA(FF) {
                            const cF = (0, MF.h)(FF),
                              IF = new Set;
                            for (const [, , KF] of cF.matchAll(MF.b)) {
                              const FF = KF.startsWith("#") ? hF(KF) : null,
                                cF = FF ? sA({
                                  pageId: FF.page.id,
                                  anchor: FF.anchor
                                }) : null;
                              null !== cF && (AA || (AA = new Set(XF.flatMap((FF => CF(FF.layout) ? OF(FF).sections.map((cF => sA({
                                pageId: FF.id,
                                anchor: cF.heading.anchor
                              }))) : [])))), AA).has(cF) && IF.add(cF)
                            }
                            for (const [, , KF] of cF.matchAll(cA)) {
                              const FF = kc(KF);
                              FF && IF.add(sA(FF))
                            }
                            return IF
                          }

                          function oA(FF, cF) {
                            const IF = new Set,
                              KF = function(FF) {
                                return FF.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(FF);
                            for (const [, sF] of KF.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) IF.add(sF);
                            for (const [sF, AF] of KA)
                              for (const [, FF] of(0, FA.g)(KF, sF, AF)) cF.has(FF) && IF.add(FF);
                            return IF
                          }

                          function rA(FF, cF, IF, KF) {
                            const sF = FF.get(cF);
                            sF ? !KF && sF.some((FF => FF.pageId === IF.pageId)) || sF.push(IF) : FF.set(cF, [IF])
                          }
                          const GA = /^[A-Za-z_$][\w$]*$/;

                          function kA(FF) {
                            return GA.test(FF.name) ? FF.name : "options"
                          }

                          function QA(FF, cF) {
                            const IF = FF.params.map(kA).join(", ");
                            return cF ? `${FF.name} = (${IF}) => {\n\t\n}` : `api.${FF.name}(${IF})`
                          }

                          function YA(FF) {
                            let {
                              method: cF,
                              isCallback: IF
                            } = FF;
                            return (0, YF.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, YF.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [IF ? (0, YF.jsxs)(YF.Fragment, {
                                  children: [(0, YF.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: cF.name
                                  }), (0, YF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, YF.jsxs)(YF.Fragment, {
                                  children: [(0, YF.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, YF.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: cF.name
                                  }), (0, YF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), cF.params.map(((FF, IF) => (0, YF.jsxs)(KF.Fragment, {
                                  children: [IF > 0 && (0, YF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, YF.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${cF.name}-${kA(FF)}`,
                                    children: FF.name
                                  })]
                                }, FF.name))), (0, YF.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: IF ? ") => " : ")"
                                }), IF && !cF.returns && (0, YF.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), cF.returns && cF.returns.type && (0, YF.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!IF && (0, YF.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, YF.jsx)(Dc, {
                                  type: cF.returns.type
                                })]
                              })]
                            })
                          }

                          function zA(FF) {
                            let {
                              title: cF,
                              references: IF
                            } = FF;
                            const sF = (0, KF.useContext)(Yc);
                            return (0, YF.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, YF.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: cF
                              }), IF.map((FF => (0, YF.jsx)(uF.d, {
                                to: nF(sF, lF(FF.pageId), FF.anchor),
                                children: FF.label
                              }, `${FF.pageId}#${FF.anchor}`)))]
                            })
                          }

                          function BA(FF) {
                            var cF, IF;
                            let {
                              pageId: KF,
                              anchor: sF
                            } = FF;
                            const AF = sA({
                                pageId: KF,
                                anchor: sF
                              }),
                              uF = null !== (cF = function() {
                                if (!iA) {
                                  iA = new Map;
                                  const KF = new Set(XF.filter((FF => "callbacks" === FF.layout)).flatMap((FF => OF(FF).sections.map((FF => FF.heading.text)))));
                                  for (const sF of XF)
                                    if ("article" === sF.layout || "snippets" === sF.layout)
                                      for (const AF of (0, MF.u)(OF(sF)))
                                        for (const {
                                            code: uF
                                          }
                                          of(0, MF.j)(AF.blocks))
                                          for (const iF of oA(uF, KF)) {
                                            const KF = Gc().get(iF);
                                            if (KF) {
                                              var FF, cF, IF;
                                              const uF = {
                                                pageId: sF.id,
                                                anchor: null !== (FF = null === (cF = AF.heading) || void 0 === cF ? void 0 : cF.anchor) && void 0 !== FF ? FF : "",
                                                label: null !== (IF = sF.navTitle) && void 0 !== IF ? IF : sF.title
                                              };
                                              rA(iA, sA(KF), uF, !1)
                                            }
                                          }
                                }
                                return iA
                              }().get(AF)) && void 0 !== cF ? cF : [],
                              iF = null !== (IF = function() {
                                if (!uA) {
                                  uA = new Map;
                                  const FF = lF("changelog");
                                  for (const cF of OF(FF).sections) {
                                    const IF = new Set(cF.blocks.flatMap((FF => [...bA(FF)])));
                                    for (const KF of IF) {
                                      const IF = {
                                        pageId: FF.id,
                                        anchor: cF.heading.anchor,
                                        label: cF.heading.text
                                      };
                                      rA(uA, KF, IF, !0)
                                    }
                                  }
                                }
                                return uA
                              }().get(AF)) && void 0 !== IF ? IF : [];
                            return 0 === uF.length && 0 === iF.length ? null : (0, YF.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [uF.length > 0 && (0, YF.jsx)(zA, {
                                title: "Used in",
                                references: uF
                              }), iF.length > 0 && (0, YF.jsx)(zA, {
                                title: "Changelog",
                                references: iF
                              })]
                            })
                          }

                          function JA(FF) {
                            let {
                              method: cF,
                              pageId: IF,
                              anchor: KF,
                              isCallback: sF
                            } = FF;
                            const AF = sF ? void 0 : ic().get(cF.name),
                              uF = cF.description.length > 0 || null === AF || void 0 === AF || !AF.description ? cF.description : (0, MF.y)(AF.description);
                            return (0, YF.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, YF.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, YF.jsx)(oI, {
                                  level: 2,
                                  text: cF.name,
                                  anchor: KF,
                                  className: "DocsCardTitle"
                                }), (0, YF.jsx)(VF, {
                                  text: QA(cF, sF),
                                  label: sF ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, YF.jsx)(YA, {
                                method: cF,
                                isCallback: sF
                              }), AF && null !== AF.deprecation && (0, YF.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, YF.jsx)("strong", {
                                  children: "Deprecated"
                                }), AF.deprecation && (0, YF.jsxs)(YF.Fragment, {
                                  children: [": ", (0, YF.jsx)(fc, {
                                    text: (iF = AF.deprecation, (0, FA.t)(iF, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, FA.k)("`\\w"), (FF => {
                                      let [cF] = FF;
                                      return Gc().has(cF) ? `\`${cF}\`` : cF
                                    })))
                                  })]
                                })]
                              }), uF.length > 0 && (0, YF.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, YF.jsx)(QI, {
                                  blocks: uF
                                })
                              }), cF.params.length > 0 && (0, YF.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, YF.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, YF.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: cF.params.map((FF => (0, YF.jsxs)("div", {
                                    id: `${cF.name}-${kA(FF)}`,
                                    className: "DocsParam",
                                    children: [(0, YF.jsxs)("dt", {
                                      children: [(0, YF.jsx)("code", {
                                        className: "DocsParamName",
                                        children: FF.name
                                      }), (0, YF.jsx)(Dc, {
                                        type: FF.type
                                      })]
                                    }), FF.description && (0, YF.jsx)("dd", {
                                      children: (0, YF.jsx)(fc, {
                                        text: FF.description
                                      })
                                    })]
                                  }, FF.name)))
                                })]
                              }), cF.returns && (cF.returns.type || cF.returns.description.length > 0) && (0, YF.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, YF.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, YF.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [cF.returns.type && (0, YF.jsx)(Dc, {
                                    type: cF.returns.type
                                  }), cF.returns.description.length > 0 && (0, YF.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, YF.jsx)(QI, {
                                      blocks: cF.returns.description
                                    })
                                  })]
                                })]
                              }), (0, YF.jsx)(BA, {
                                pageId: IF,
                                anchor: KF
                              })]
                            });
                            var iF
                          }

                          function SA(FF) {
                            var cF;
                            return null !== FF.defaultValue && "undefined" !== FF.defaultValue ? FF.defaultValue : null !== (cF = FF.example) && void 0 !== cF ? cF : "value"
                          }

                          function VA(FF) {
                            let {
                              setting: cF,
                              pageId: IF,
                              anchor: KF,
                              setterSnippet: sF
                            } = FF;
                            const AF = null === cF.defaultValue ? null : Sc(cF.defaultValue);
                            return (0, YF.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, YF.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, YF.jsx)(oI, {
                                  level: 2,
                                  text: cF.name,
                                  anchor: KF,
                                  className: "DocsCardTitle"
                                }), (0, YF.jsx)(VF, {
                                  text: sF(cF.name, SA(cF)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, YF.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, YF.jsxs)("div", {
                                  children: [(0, YF.jsx)("dt", {
                                    children: "Type"
                                  }), (0, YF.jsx)("dd", {
                                    children: (0, YF.jsx)(Dc, {
                                      type: cF.type
                                    })
                                  })]
                                }), null !== cF.defaultValue && (0, YF.jsxs)("div", {
                                  children: [(0, YF.jsx)("dt", {
                                    children: "Default"
                                  }), (0, YF.jsx)("dd", {
                                    children: (0, YF.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [AF && (0, YF.jsx)(Vc, {
                                        colour: AF
                                      }), cF.defaultValue]
                                    })
                                  })]
                                }), null !== cF.example && (0, YF.jsxs)("div", {
                                  children: [(0, YF.jsx)("dt", {
                                    children: "Example"
                                  }), (0, YF.jsx)("dd", {
                                    children: (0, YF.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: cF.example
                                    })
                                  })]
                                })]
                              }), cF.description.length > 0 && (0, YF.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, YF.jsx)(QI, {
                                  blocks: cF.description
                                })
                              }), (0, YF.jsx)(BA, {
                                pageId: IF,
                                anchor: KF
                              })]
                            })
                          }

                          function tA(FF) {
                            let {
                              section: cF
                            } = FF;
                            return (0, YF.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, YF.jsx)(oI, {
                                level: 2,
                                text: cF.heading.text,
                                anchor: cF.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, YF.jsx)("div", {
                                className: "DocsProse",
                                children: (0, YF.jsx)(QI, {
                                  blocks: cF.blocks
                                })
                              })]
                            })
                          }

                          function RA(FF) {
                            let {
                              section: cF
                            } = FF;
                            return (0, YF.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, YF.jsx)(oI, {
                                level: cF.heading.level,
                                text: cF.heading.text,
                                anchor: cF.heading.anchor
                              }), (0, YF.jsx)(QI, {
                                blocks: cF.blocks
                              })]
                            })
                          }
                          const pA = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function fA(FF) {
                            let {
                              page: cF,
                              section: IF
                            } = FF;
                            if ("methods" === cF.layout || "callbacks" === cF.layout) return (0, YF.jsx)(JA, {
                              method: fI(IF),
                              pageId: cF.id,
                              anchor: IF.heading.anchor,
                              isCallback: "callbacks" === cF.layout
                            });
                            if ("settings" === cF.layout) {
                              const FF = function(FF) {
                                const cF = {
                                  name: FF.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const KF of FF.blocks) {
                                  var IF;
                                  if (pI(KF)) continue;
                                  const FF = "paragraph" === KF.kind ? KF.text.match(MI) : null;
                                  if (!FF) {
                                    cF.description.push(KF);
                                    continue
                                  }
                                  const sF = null !== (IF = RI(FF[2])) && void 0 !== IF ? IF : FF[2];
                                  "Type" === FF[1] ? cF.type = sF : "Default" === FF[1] ? cF.defaultValue = sF : "" !== sF && (cF.example = sF)
                                }
                                return cF.type ? cF : null
                              }(IF);
                              if (FF) return (0, YF.jsx)(VA, {
                                setting: FF,
                                pageId: cF.id,
                                anchor: IF.heading.anchor,
                                setterSnippet: cF.setterSnippet
                              })
                            }
                            return "snippets" === cF.layout ? (0, YF.jsx)(tA, {
                              section: IF
                            }) : "changelog" === cF.layout ? (0, YF.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, YF.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, YF.jsx)(oI, {
                                  level: 2,
                                  text: IF.heading.text,
                                  anchor: IF.heading.anchor
                                })
                              }), (0, YF.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, YF.jsx)(QI, {
                                  blocks: eI(IF.blocks)
                                })
                              })]
                            }) : cF.gallery ? (0, YF.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, YF.jsx)(oI, {
                                level: IF.heading.level,
                                text: IF.heading.text,
                                anchor: IF.heading.anchor
                              }), (0, YF.jsx)(DK, {
                                kind: cF.gallery,
                                content: OF(cF),
                                blocks: IF.blocks
                              })]
                            }) : (0, YF.jsx)(RA, {
                              section: IF
                            })
                          }

                          function MA(FF) {
                            let {
                              page: cF,
                              onTocChange: IF
                            } = FF;
                            const sF = OF(cF),
                              [AF, uF] = (0, KF.useState)(""),
                              iF = "article" !== cF.layout,
                              bF = BI(cF.gallery) ? cF.gallery : null,
                              oF = null !== bF,
                              rF = AF.trim().toLowerCase(),
                              GF = (0, KF.useRef)(null),
                              kF = (0, KF.useCallback)((FF => {
                                var cF;
                                null === (cF = GF.current) || void 0 === cF || cF.preview(FF)
                              }), []),
                              QF = (0, KF.useMemo)((() => {
                                if (!cF.hasParticlePlayground) return [];
                                const FF = xI(sF.intro).find((FF => "names" === FF.kind && !FF.names.some((FF => null !== HI(FF.name)))));
                                return "names" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.names.map((FF => FF.name)) : []
                              }), [cF, sF]),
                              zF = (0, KF.useMemo)((() => {
                                if (!cF.hasTextPlayground) return [];
                                const FF = sF.sections.flatMap((FF => FF.blocks.flatMap((FF => {
                                  var cF;
                                  return (null !== (cF = CI(FF)) && void 0 !== cF ? cF : []).flatMap((FF => Hc(FF.name) ? [FF.name] : []))
                                }))));
                                return [...new Set(FF)]
                              }), [cF, sF]),
                              BF = (0, KF.useMemo)((() => rF ? sF.sections.filter((FF => function(FF, cF) {
                                return !!FF.heading.text.toLowerCase().includes(cF) || FF.blocks.some((FF => (0, MF.h)(FF).toLowerCase().includes(cF)))
                              }(FF, rF))) : sF.sections), [sF, rF]),
                              JF = (0, KF.useMemo)((() => function(FF, cF) {
                                return "article" !== FF.layout ? cF.map((FF => ({
                                  anchor: FF.heading.anchor,
                                  text: FF.heading.text,
                                  level: 2
                                }))) : cF.flatMap((FF => {
                                  const cF = FF.blocks.flatMap((FF => "heading" === FF.kind && 3 === FF.level ? [{
                                    anchor: FF.anchor,
                                    text: FF.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: FF.heading.anchor,
                                    text: FF.heading.text,
                                    level: 2
                                  }, ...cF]
                                }))
                              }(cF, BF)), [cF, BF]);
                            return (0, KF.useEffect)((() => {
                              IF(JF)
                            }), [JF, IF]), (0, YF.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, YF.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, YF.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: sF.title || cF.title
                                }), (0, YF.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: cF.summary
                                }), (0, YF.jsx)(wK, {
                                  page: cF
                                }), iF && (0, YF.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, YF.jsxs)("span", {
                                    children: [(0, YF.jsx)("strong", {
                                      children: sF.sections.length
                                    }), " ", pA[cF.layout]]
                                  })
                                })]
                              }), "" === cF.slug && (0, YF.jsx)(CK, {}), bF && (0, YF.jsx)(PK, {
                                kind: bF
                              }, bF), cF.hasParticlePlayground && (0, YF.jsx)(bs, {
                                ref: GF,
                                textures: QF
                              }), !oF && sF.intro.length > 0 && (0, YF.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: cF.gallery ? (0, YF.jsx)(JK.Provider, {
                                  value: cF.hasParticlePlayground ? kF : null,
                                  children: (0, YF.jsx)(DK, {
                                    kind: cF.gallery,
                                    content: sF,
                                    blocks: sF.intro
                                  })
                                }) : (0, YF.jsx)(QI, {
                                  blocks: eI(sF.intro)
                                })
                              }), cF.hasTextPlayground && (0, YF.jsx)(es, {
                                fontAwesomeIcons: zF
                              }), cF.hasVoicePlayground && (0, YF.jsx)(vs, {}), cF.childPageIds && (0, YF.jsx)(CK, {
                                cards: cF.childPageIds.map((FF => ({
                                  pageId: FF
                                }))),
                                label: cF.title
                              }), iF && (0, YF.jsx)(VI, {
                                className: "DocsFilterBar",
                                value: AF,
                                placeholder: `Filter ${sF.sections.length} ${pA[cF.layout]}\u2026`,
                                label: `Filter ${pA[cF.layout]}`,
                                onChange: uF,
                                count: rF ? {
                                  visible: BF.length,
                                  total: sF.sections.length
                                } : null
                              }), !oF && (0, YF.jsxs)("div", {
                                className: `DocsSections Layout-${cF.layout}`,
                                children: [BF.map((FF => (0, YF.jsx)(fA, {
                                  page: cF,
                                  section: FF
                                }, FF.heading.anchor))), 0 === BF.length && (0, YF.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", pA[cF.layout], " match \u201c", AF, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const eA = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function DA(FF) {
                            let {
                              entry: cF,
                              isActive: IF,
                              onNavigate: KF,
                              label: sF,
                              children: uF
                            } = FF;
                            return (0, YF.jsx)("a", {
                              href: `#${cF.anchor}`,
                              "aria-label": sF,
                              className: AF()(`Level${cF.level}`, {
                                Active: IF
                              }),
                              "aria-current": IF ? "location" : void 0,
                              onClick: FF => {
                                FF.preventDefault(), KF(cF.anchor)
                              },
                              children: uF
                            })
                          }

                          function LA(FF) {
                            let {
                              toc: cF,
                              activeAnchor: IF,
                              onNavigate: sF
                            } = FF;
                            const uF = Math.max(0, cF.findIndex((FF => FF.anchor === IF))),
                              iF = (0, KF.useRef)(null),
                              bF = (0, KF.useRef)(!1);
                            (0, KF.useEffect)((() => {
                              var FF, IF;
                              const KF = null === (FF = iF.current) || void 0 === FF ? void 0 : FF.closest(".DocsToc"),
                                sF = null === (IF = iF.current) || void 0 === IF ? void 0 : IF.querySelector(".DocsTimelineNotch.Active");
                              if (!KF || !sF) return;
                              let AF = 0;
                              if (uF === cF.length - 1) AF = KF.scrollHeight;
                              else if (uF > 0) {
                                const FF = KF.getBoundingClientRect(),
                                  cF = sF.getBoundingClientRect();
                                AF = KF.scrollTop + cF.top + cF.height / 2 - (FF.top + KF.clientHeight / 2)
                              }
                              KF.scrollTo({
                                top: AF,
                                behavior: bF.current ? "smooth" : "auto"
                              }), bF.current = !0
                            }), [uF, cF.length]);
                            const oF = [];
                            return cF.forEach(((FF, cF) => {
                              var IF, KF, sF;
                              const AF = function(FF) {
                                  const cF = FF.trim().match(eA);
                                  return cF ? {
                                    day: cF[1],
                                    month: `${cF[2]} ${cF[3]}`
                                  } : null
                                }(FF.text),
                                uF = null !== (IF = null === AF || void 0 === AF ? void 0 : AF.month) && void 0 !== IF ? IF : null;
                              null !== uF && (null === (KF = oF.at(-1)) || void 0 === KF ? void 0 : KF.month) === uF || oF.push({
                                month: uF,
                                entries: []
                              }), oF.at(-1).entries.push({
                                entry: FF,
                                day: null !== (sF = null === AF || void 0 === AF ? void 0 : AF.day) && void 0 !== sF ? sF : null,
                                index: cF
                              })
                            })), (0, YF.jsx)("ol", {
                              ref: iF,
                              className: "DocsTimeline",
                              children: oF.map((FF => {
                                let {
                                  month: cF,
                                  entries: IF
                                } = FF;
                                return (0, YF.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [cF && (0, YF.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: cF
                                  }), (0, YF.jsx)("ol", {
                                    children: IF.map((FF => {
                                      let {
                                        entry: cF,
                                        day: IF,
                                        index: KF
                                      } = FF;
                                      return (0, YF.jsx)("li", {
                                        className: AF()("DocsTimelineNotch", {
                                          Passed: KF < uF,
                                          Active: KF === uF
                                        }),
                                        children: (0, YF.jsx)(DA, {
                                          entry: cF,
                                          isActive: KF === uF,
                                          onNavigate: sF,
                                          label: cF.text,
                                          children: (0, YF.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== IF && void 0 !== IF ? IF : cF.text
                                          })
                                        })
                                      }, cF.anchor)
                                    }))
                                  })]
                                }, IF[0].entry.anchor)
                              }))
                            })
                          }

                          function CA(FF) {
                            let {
                              isChangelog: cF,
                              toc: IF,
                              activeAnchor: KF,
                              onNavigate: sF
                            } = FF;
                            return 0 === IF.length ? null : (0, YF.jsxs)(YF.Fragment, {
                              children: [(0, YF.jsx)("div", {
                                className: "DocsTocTitle",
                                children: cF ? "Updates" : "On this page"
                              }), cF ? (0, YF.jsx)(LA, {
                                toc: IF,
                                activeAnchor: KF,
                                onNavigate: sF
                              }) : (0, YF.jsx)("ul", {
                                children: IF.map((FF => (0, YF.jsx)("li", {
                                  children: (0, YF.jsx)(DA, {
                                    entry: FF,
                                    isActive: FF.anchor === KF,
                                    onNavigate: sF,
                                    children: FF.text.replace(/`/g, "")
                                  })
                                }, FF.anchor)))
                              })]
                            })
                          }
                          const xA = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            aA = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            qA = 20,
                            PA = 10,
                            TA = 40,
                            dA = 120;
                          let XA;

                          function yA(FF) {
                            const cF = FF.gallery;
                            if (!cF) return [];
                            if (BI(cF)) return function(FF) {
                              return SI(FF).entries.map((FF => FF.name))
                            }(cF).map((IF => ({
                              page: FF,
                              anchor: qI(cF, IF),
                              title: IF,
                              kind: aA[cF],
                              text: "",
                              listedUnder: FF.title
                            })));
                            const IF = OF(FF);
                            return (0, MF.u)(IF).flatMap((KF => {
                              const sF = KF.heading ? `${FF.title} \u203a ${KF.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : FF.title;
                              return TI(cF, IF, KF.blocks).flatMap((IF => "names" !== IF.kind ? [] : IF.names.map((KF => {
                                const AF = IF.isSongs ? "Song" : aA[cF];
                                return {
                                  page: FF,
                                  anchor: KF.anchor,
                                  title: KF.name,
                                  kind: AF,
                                  text: "",
                                  listedUnder: sF
                                }
                              }))))
                            }))
                          }

                          function lA(FF, cF, IF) {
                            const KF = FF.title.toLowerCase();
                            let sF = 0;
                            if (KF === cF) sF = 100;
                            else if (KF.startsWith(cF)) sF = 80;
                            else if (KF.includes(cF)) sF = 60;
                            else if (IF.every((FF => KF.includes(FF)))) sF = 45;
                            else {
                              if (!FF.text.toLowerCase().includes(cF)) return 0;
                              sF = 20
                            }
                            return sF - Math.min(KF.length / 10, 9) + ("Page" === FF.kind ? 8 : "Method" === FF.kind ? 3 : 0) - (FF.listedUnder ? qA : 0)
                          }

                          function HA(FF, cF) {
                            const IF = FF.toLowerCase().indexOf(cF),
                              KF = Math.max(0, IF - dA / 3);
                            return `${KF>0?"\u2026":""}${FF.slice(KF,KF+dA)}${KF+dA<FF.length?"\u2026":""}`
                          }

                          function OA(FF) {
                            let {
                              text: cF,
                              query: IF
                            } = FF;
                            const KF = IF ? cF.toLowerCase().indexOf(IF) : -1;
                            return -1 === KF ? (0, YF.jsx)(YF.Fragment, {
                              children: cF
                            }) : (0, YF.jsxs)(YF.Fragment, {
                              children: [cF.slice(0, KF), (0, YF.jsx)("mark", {
                                children: cF.slice(KF, KF + IF.length)
                              }), cF.slice(KF + IF.length)]
                            })
                          }

                          function UA(FF) {
                            let {
                              basePath: cF,
                              onClose: IF
                            } = FF;
                            const sF = (0, iF.x)(),
                              [uF, bF] = (0, KF.useState)(""),
                              [oF, rF] = (0, KF.useState)(0),
                              GF = (0, KF.useRef)(null),
                              kF = (0, KF.useRef)(null),
                              QF = uF.trim().toLowerCase(),
                              zF = (0, KF.useMemo)((() => {
                                const FF = (XA || (XA = XF.flatMap((FF => {
                                  const cF = OF(FF);
                                  return [{
                                    page: FF,
                                    anchor: "",
                                    title: FF.title,
                                    kind: "Page",
                                    text: FF.summary
                                  }, ...cF.sections.flatMap((cF => {
                                    const IF = cF.blocks.filter((FF => "paragraph" === FF.kind)).map(MF.h).join(" ").replace(/[`*]/g, ""),
                                      KF = {
                                        page: FF,
                                        anchor: cF.heading.anchor,
                                        title: cF.heading.text.replace(/`/g, ""),
                                        kind: xA[FF.layout],
                                        text: IF
                                      },
                                      sF = cF.blocks.flatMap((cF => "article" === FF.layout && "heading" === cF.kind && 3 === cF.level ? [{
                                        page: FF,
                                        anchor: cF.anchor,
                                        title: cF.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: KF.title
                                      }] : []));
                                    return [KF, ...sF]
                                  })), ...yA(FF)]
                                }))), XA);
                                if (!QF) return FF.filter((FF => "Page" === FF.kind));
                                const cF = QF.split(/\s+/);
                                let IF = 0;
                                return FF.map((FF => ({
                                  entry: FF,
                                  score: lA(FF, QF, cF)
                                }))).filter((FF => FF.score > 0)).sort(((FF, cF) => cF.score - FF.score)).filter((FF => !FF.entry.listedUnder || (IF++, IF <= PA))).slice(0, TA).map((FF => FF.entry))
                              }), [QF]);
                            (0, KF.useEffect)((() => {
                              rF(0)
                            }), [QF]), (0, KF.useEffect)((() => {
                              const FF = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === FF || void 0 === FF || FF.focus()
                              }
                            }), []), (0, KF.useEffect)((() => {
                              var FF, cF;
                              null === (FF = GF.current) || void 0 === FF || null === (cF = FF.querySelector(".Active")) || void 0 === cF || cF.scrollIntoView({
                                block: "nearest"
                              })
                            }), [oF]);
                            const JF = FF => {
                              sF(nF(cF, FF.page, FF.anchor)), IF()
                            };
                            return (0, YF.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: FF => {
                                FF.target === FF.currentTarget && IF()
                              },
                              children: (0, YF.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: FF => {
                                  FF.target !== kF.current && FF.preventDefault()
                                },
                                onKeyDown: FF => {
                                  if ("Escape" === FF.key) IF();
                                  else if ("Tab" === FF.key) {
                                    var cF;
                                    FF.preventDefault(), null === (cF = kF.current) || void 0 === cF || cF.focus()
                                  }
                                },
                                children: [(0, YF.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, YF.jsx)(BF, {
                                    name: "magnifying-glass"
                                  }), (0, YF.jsx)("input", {
                                    ref: kF,
                                    autoFocus: !0,
                                    value: uF,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": zF.length > 0 ? `DocsSearchResult-${oF}` : void 0,
                                    onChange: FF => {
                                      bF(FF.target.value)
                                    },
                                    onKeyDown: FF => {
                                      if ("ArrowDown" === FF.key || "ArrowUp" === FF.key) {
                                        FF.preventDefault();
                                        const cF = "ArrowDown" === FF.key ? 1 : -1;
                                        rF((oF + cF + zF.length) % Math.max(zF.length, 1))
                                      } else "Enter" === FF.key && zF[oF] && JF(zF[oF])
                                    }
                                  }), (0, YF.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, YF.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: GF,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!QF && (0, YF.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), zF.map(((FF, cF) => {
                                    var IF;
                                    return (0, YF.jsxs)("li", {
                                      id: `DocsSearchResult-${cF}`,
                                      role: "option",
                                      "aria-selected": cF === oF,
                                      className: AF()("DocsSearchResult", {
                                        Active: cF === oF
                                      }),
                                      onMouseMove: () => {
                                        rF(cF)
                                      },
                                      onClick: () => {
                                        JF(FF)
                                      },
                                      children: [(0, YF.jsx)(BF, {
                                        name: FF.page.icon
                                      }), (0, YF.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, YF.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, YF.jsx)(OA, {
                                            text: FF.title,
                                            query: QF
                                          })
                                        }), FF.text && (0, YF.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, YF.jsx)(OA, {
                                            text: HA(FF.text, QF),
                                            query: QF
                                          })
                                        })]
                                      }), (0, YF.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === FF.kind ? "Page" : null !== (IF = FF.listedUnder) && void 0 !== IF ? IF : `${FF.kind} \xb7 ${FF.page.title}`
                                      })]
                                    }, `${FF.page.id}#${FF.anchor}`)
                                  })), QF && 0 === zF.length && (0, YF.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", uF, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function hA(FF, cF) {
                            if (cF < 10) return `${FF.toFixed(1)}s`;
                            const IF = Math.floor(FF);
                            return `${Math.floor(IF/60)}:${String(IF%60).padStart(2,"0")}`
                          }

                          function mA() {
                            const FF = rK((FF => FF.track)),
                              cF = rK((FF => FF.volume)),
                              [IF, sF] = (0, KF.useState)(0),
                              uF = (0, KF.useRef)(cK);
                            if ((0, KF.useEffect)((() => {
                                if (!FF) return;
                                if (sF(YK()), "playing" !== FF.status) return;
                                let cF = 0;
                                const IF = () => {
                                  sF(YK()), cF = requestAnimationFrame(IF)
                                };
                                return cF = requestAnimationFrame(IF), () => {
                                  cancelAnimationFrame(cF)
                                }
                              }), [FF]), !FF) return null;
                            const iF = "paused" !== FF.status,
                              bF = Math.min(IF, FF.duration);
                            return (0, YF.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, YF.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, YF.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": iF ? `Pause ${FF.name}` : `Play ${FF.name}`,
                                  onClick: QK,
                                  children: (0, YF.jsx)(BF, {
                                    name: iF ? "pause" : "play"
                                  })
                                }), (0, YF.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, YF.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, YF.jsx)("code", {
                                      children: FF.name
                                    }), (0, YF.jsx)("span", {
                                      children: FF.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, YF.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, YF.jsx)("span", {
                                      children: hA(bF, FF.duration)
                                    }), (0, YF.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: FF.duration || 1,
                                      step: .01,
                                      value: bF,
                                      disabled: 0 === FF.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${hA(bF,FF.duration)} of ${hA(FF.duration,FF.duration)}`,
                                      onChange: FF => {
                                        const cF = Number(FF.target.value);
                                        ! function(FF) {
                                          var cF;
                                          uK = FF, null === (cF = sK) || void 0 === cF || cF.seek(FF)
                                        }(cF), sF(cF)
                                      }
                                    }), (0, YF.jsx)("span", {
                                      children: FF.duration > 0 ? hA(FF.duration, FF.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, YF.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, YF.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === cF ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === cF ? zK(uF.current) : (uF.current = cF, zK(0))
                                    },
                                    children: (0, YF.jsx)(BF, {
                                      name: "volume",
                                      className: AF()({
                                        Muted: 0 === cF
                                      })
                                    })
                                  }), (0, YF.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: cF,
                                    "aria-label": "Volume",
                                    onChange: FF => {
                                      zK(Number(FF.target.value))
                                    }
                                  })]
                                }), (0, YF.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var cF;
                                    null === (cF = document.querySelector(`[data-docs-track="${CSS.escape(IK(FF.name,FF.isSong))}"]`)) || void 0 === cF || cF.focus(), BK()
                                  },
                                  children: (0, YF.jsx)(BF, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var nA = IF(49);
                          const ZA = "docsTheme",
                            jA = window.matchMedia("(prefers-color-scheme: light)");

                          function NA(FF) {
                            let {
                              theme: cF,
                              onChange: IF
                            } = FF;
                            const KF = "dark" === cF ? "light" : "dark";
                            return (0, YF.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${KF} theme`,
                              title: `Switch to ${KF} theme`,
                              onClick: () => {
                                IF(KF)
                              },
                              children: (0, YF.jsx)(BF, {
                                name: "dark" === cF ? "moon" : "sun"
                              })
                            })
                          }
                          const wA = "https://github.com/Bloxdy/code-api",
                            EA = "https://discord.gg/playbloxd",
                            gA = 180,
                            WA = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function vA(FF) {
                            let {
                              basePath: cF,
                              activePageId: IF,
                              onNavigate: KF
                            } = FF;
                            return (0, YF.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: yF.map((FF => (0, YF.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, YF.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: FF.title
                                }), FF.pageIds.map((FF => {
                                  var sF;
                                  const iF = lF(FF);
                                  return (0, YF.jsxs)(uF.d, {
                                    to: nF(cF, iF),
                                    className: AF()("DocsNavLink", {
                                      Active: iF.id === IF
                                    }),
                                    "aria-current": iF.id === IF ? "page" : void 0,
                                    onClick: KF,
                                    children: [(0, YF.jsx)(BF, {
                                      name: iF.icon
                                    }), (0, YF.jsx)("span", {
                                      children: null !== (sF = iF.navTitle) && void 0 !== sF ? sF : iF.title
                                    })]
                                  }, iF.id)
                                }))]
                              }, FF.title)))
                            })
                          }

                          function Fu(FF) {
                            let {
                              basePath: cF,
                              pageId: IF
                            } = FF;
                            const KF = yF.flatMap((FF => FF.pageIds)),
                              sF = KF.indexOf(IF),
                              AF = sF > 0 ? lF(KF[sF - 1]) : null,
                              iF = sF < KF.length - 1 ? lF(KF[sF + 1]) : null;
                            return (0, YF.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [AF ? (0, YF.jsxs)(uF.d, {
                                className: "DocsPagerLink Previous",
                                to: nF(cF, AF),
                                children: [(0, YF.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, YF.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: AF.title
                                })]
                              }) : (0, YF.jsx)("span", {}), iF && (0, YF.jsxs)(uF.d, {
                                className: "DocsPagerLink Next",
                                to: nF(cF, iF),
                                children: [(0, YF.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, YF.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: iF.title
                                })]
                              })]
                            })
                          }

                          function cu(FF) {
                            let {
                              basePath: cF,
                              embedded: IF = !1
                            } = FF;
                            const {
                              pageSlug: sF = ""
                            } = (0, iF.E)(), oF = (0, iF.w)(), rF = (0, iF.x)(), GF = (kF = sF, XF.find((FF => FF.slug === kF)));
                            var kF;
                            const [QF, zF] = function() {
                              const [FF, cF] = (0, KF.useState)((() => {
                                const FF = nA.g.getItem(ZA);
                                return "dark" === FF || "light" === FF ? FF : null
                              })), [IF, sF] = (0, KF.useState)(jA.matches ? "light" : "dark");
                              return (0, KF.useEffect)((() => {
                                const FF = () => {
                                  sF(jA.matches ? "light" : "dark")
                                };
                                return jA.addEventListener("change", FF), () => {
                                  jA.removeEventListener("change", FF)
                                }
                              }), []), [null !== FF && void 0 !== FF ? FF : IF, FF => {
                                nA.g.setItem(ZA, FF), cF(FF)
                              }]
                            }(), [JF, SF] = (0, KF.useState)(null), [VF, tF] = (0, KF.useState)(!1), [RF, pF] = (0, KF.useState)(!1), [fF, eF] = (0, KF.useState)([]), DF = function(FF, cF) {
                              const [IF, sF] = (0, KF.useState)("");
                              return (0, KF.useEffect)((() => {
                                if (!cF) return;
                                let IF = 0;
                                const KF = () => {
                                    var KF, AF;
                                    IF = 0;
                                    const uF = cF.getBoundingClientRect().top + gA;
                                    let iF = null !== (KF = null === (AF = FF[0]) || void 0 === AF ? void 0 : AF.anchor) && void 0 !== KF ? KF : "";
                                    for (const cF of FF) {
                                      const FF = document.getElementById(cF.anchor);
                                      FF && FF.getBoundingClientRect().top <= uF && (iF = cF.anchor)
                                    }
                                    cF.scrollTop + cF.clientHeight >= cF.scrollHeight - 2 && cF.scrollTop > 0 && FF.length > 0 && (iF = FF[FF.length - 1].anchor), sF(iF)
                                  },
                                  AF = () => {
                                    IF || (IF = requestAnimationFrame(KF))
                                  };
                                return KF(), cF.addEventListener("scroll", AF, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(IF), cF.removeEventListener("scroll", AF)
                                }
                              }), [FF, cF]), IF
                            }(fF, JF), LF = "" === sF && oF.hash ? function(FF) {
                              const cF = (0, MF.m)(FF);
                              if (UF(lF("welcome"), cF)) return null;
                              const IF = Object.hasOwn(mF, cF) ? mF[cF] : null;
                              if (IF) return {
                                page: lF(IF.pageId),
                                anchor: IF.anchor
                              };
                              const KF = lF("readme");
                              return UF(KF, cF) ? {
                                page: KF,
                                anchor: cF
                              } : hF(`#${cF}`)
                            }(oF.hash) : null;
                            (0, KF.useEffect)((() => (bF.c.set({
                              musicOnFromPage: !1
                            }), () => {
                              bF.c.set({
                                musicOnFromPage: !0
                              }), BK()
                            })), []), (0, KF.useEffect)((() => {
                              const FF = FF => {
                                const cF = FF.target;
                                if (cF.closest(".DocsTextDialog")) return;
                                const IF = cF.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(cF.tagName);
                                "k" === FF.key && (FF.metaKey || FF.ctrlKey) || "/" === FF.key && !IF ? (FF.preventDefault(), pF(!0)) : "Escape" === FF.key && tF(!1)
                              };
                              return window.addEventListener("keydown", FF), () => {
                                window.removeEventListener("keydown", FF)
                              }
                            }), []);
                            const CF = (0, KF.useRef)(null);
                            (0, KF.useLayoutEffect)((() => {
                              var FF, cF;
                              if (!JF) return;
                              const IF = CF.current === oF.pathname;
                              CF.current = oF.pathname;
                              const KF = (0, MF.m)(oF.hash),
                                sF = KF ? document.getElementById(KF) : null;
                              if (null === (FF = JF.querySelector(".DocsTargeted")) || void 0 === FF || FF.classList.remove("DocsTargeted"), null === sF || void 0 === sF || null === (cF = sF.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === cF || cF.classList.add("DocsTargeted"), sF) {
                                var AF;
                                const FF = sF.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (AF = sF.closest(".DocsChangelogEntry")) && void 0 !== AF ? AF : sF).scrollIntoView({
                                  block: FF ? "center" : "start",
                                  behavior: IF ? "smooth" : "auto"
                                })
                              } else IF || JF.scrollTo({
                                top: 0
                              })
                            }), [JF, oF.pathname, oF.hash, oF.key]);
                            const xF = (0, KF.useCallback)((() => {
                                tF(!1)
                              }), []),
                              aF = (0, KF.useCallback)((FF => {
                                rF({
                                  hash: FF
                                })
                              }), [rF]);
                            if (LF) return (0, YF.jsx)(iF.d, {
                              replace: !0,
                              to: nF(cF, LF.page, LF.anchor)
                            });
                            if (!GF) return (0, YF.jsx)(iF.d, {
                              replace: !0,
                              to: cF
                            });
                            const qF = IF ? "div" : "main";
                            return (0, YF.jsx)(Yc.Provider, {
                              value: cF,
                              children: (0, YF.jsx)(zc.Provider, {
                                value: JF,
                                children: (0, YF.jsxs)("div", {
                                  ref: SF,
                                  className: AF()("DocsSite", {
                                    Embedded: IF,
                                    NavOpen: VF
                                  }),
                                  "data-theme": QF,
                                  children: [(0, YF.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, YF.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": VF ? "Close menu" : "Open menu",
                                      "aria-expanded": VF,
                                      onClick: () => {
                                        tF(!VF)
                                      },
                                      children: (0, YF.jsx)(BF, {
                                        name: VF ? "cross" : "menu"
                                      })
                                    }), (0, YF.jsxs)(uF.d, {
                                      to: cF,
                                      className: "DocsBrand",
                                      children: [(0, YF.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, YF.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, YF.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, YF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        pF(!0)
                                      },
                                      children: [(0, YF.jsx)(BF, {
                                        name: "magnifying-glass"
                                      }), (0, YF.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, YF.jsxs)("kbd", {
                                        children: [WA ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, YF.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, YF.jsxs)("a", {
                                        href: EA,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, YF.jsx)(BF, {
                                          name: "discord"
                                        }), (0, YF.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, YF.jsxs)("a", {
                                        href: wA,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, YF.jsx)(BF, {
                                          name: "external-link"
                                        }), (0, YF.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !IF && (0, YF.jsxs)(uF.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, YF.jsx)(BF, {
                                          name: "play"
                                        }), (0, YF.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, YF.jsx)(NA, {
                                        theme: QF,
                                        onChange: zF
                                      })]
                                    })]
                                  }), (0, YF.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, YF.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, YF.jsx)(vA, {
                                        basePath: cF,
                                        activePageId: GF.id,
                                        onNavigate: xF
                                      })
                                    }), (0, YF.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: xF
                                    }), (0, YF.jsxs)(qF, {
                                      className: "DocsMain",
                                      children: [(0, YF.jsx)(MA, {
                                        page: GF,
                                        onTocChange: eF
                                      }, GF.id), (0, YF.jsx)(Fu, {
                                        basePath: cF,
                                        pageId: GF.id
                                      })]
                                    }), (0, YF.jsx)("aside", {
                                      className: AF()("DocsToc", {
                                        Timeline: "changelog" === GF.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, YF.jsx)(CA, {
                                        isChangelog: "changelog" === GF.layout,
                                        toc: fF,
                                        activeAnchor: DF,
                                        onNavigate: aF
                                      })
                                    })]
                                  }), (0, YF.jsx)(mA, {}), RF && (0, YF.jsx)(UA, {
                                    basePath: cF,
                                    onClose: () => {
                                      pF(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6544: (FF, cF, IF) => {
                          IF.d(cF, {
                            e: () => iF
                          });
                          var KF = IF(83),
                            sF = IF(440),
                            AF = IF(2441),
                            uF = IF(1490);

                          function iF(FF) {
                            let {
                              text: cF
                            } = FF;
                            const IF = [];
                            let iF = "";
                            return (0, sF.oc)(cF).forEach(((FF, cF) => {
                              if ("string" === typeof FF || !(0, AF.e)(FF.icon)) return void(iF += "string" === typeof FF ? FF : FF.icon);
                              const sF = Math.max(0, iF.trimEnd().search(/\S{1,12}$/));
                              IF.push((0, uF.jsxs)(KF.Fragment, {
                                children: [iF.slice(0, sF), (0, uF.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [iF.slice(sF), (0, uF.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": FF.icon,
                                    children: (0, uF.jsx)(AF.c, {
                                      itemName: FF.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, cF)), iF = ""
                            })), IF.push(iF), (0, uF.jsx)(uF.Fragment, {
                              children: IF
                            })
                          }
                        }, 6473: (FF, cF, IF) => {
                          IF.d(cF, {
                            f: () => SF,
                            c: () => JF
                          });
                          var KF = IF(83),
                            sF = IF(1710),
                            AF = IF(2249),
                            uF = IF(6482),
                            iF = IF(1490);
                          const bF = (0, KF.memo)((function(FF) {
                            let {
                              initialParameters: cF
                            } = FF;
                            const IF = (0, KF.useRef)(null),
                              sF = (0, KF.useRef)(null),
                              bF = (0, KF.useRef)(0),
                              oF = (0, KF.useRef)(null),
                              rF = cF.description,
                              GF = cF.JI,
                              {
                                scale: kF,
                                rotation: QF
                              } = null !== cF && void 0 !== cF ? cF : {},
                              YF = (0, uF.c)();
                            return (0, KF.useEffect)((() => {
                              const FF = YF.onFrame((() => {
                                const FF = YF.getState();
                                if (!FF.isActive || !IF.current || !sF.current) return;
                                const cF = FF.state;
                                if (IF.current.value = cF.progress, cF.clickCount > bF.current) {
                                  bF.current = cF.clickCount;
                                  const FF = sF.current;
                                  FF.classList.add("pulse"), oF.current = setTimeout((() => {
                                    FF.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(oF.current), FF()
                              }
                            }), [YF]), (0, iF.jsx)(iF.Fragment, {
                              children: (0, iF.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== kF && {
                                    "--scale": kF
                                  },
                                  ...null !== QF && {
                                    "--rotation": `${QF}deg`
                                  }
                                },
                                children: [(0, iF.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: IF
                                }), (0, iF.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: sF,
                                  children: (0, iF.jsx)(AF.d, {
                                    text: [{
                                      icon: GF
                                    }]
                                  })
                                }), (0, iF.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, iF.jsx)(AF.d, {
                                    text: rF
                                  })
                                })]
                              })
                            })
                          }));
                          var oF = IF(1294),
                            rF = IF.n(oF);
                          const GF = 2 * Math.PI * 90,
                            kF = (0, KF.memo)((function(FF) {
                              let {
                                initialParameters: cF
                              } = FF;
                              const IF = (0, KF.useRef)(null),
                                sF = (0, KF.useRef)(null),
                                bF = (0, KF.useRef)(null),
                                oF = cF.label,
                                kF = cF.icon,
                                QF = cF.tI,
                                {
                                  scale: YF,
                                  rotation: zF,
                                  RI: BF
                                } = null !== cF && void 0 !== cF ? cF : {},
                                JF = (0, uF.c)();
                              return (0, KF.useEffect)((() => {
                                const FF = JF.onFrame((() => {
                                  var FF, cF;
                                  const KF = JF.getState();
                                  if (!KF.isActive || !sF.current) return;
                                  const AF = KF.state,
                                    uF = null !== (FF = AF.timeRemaining) && void 0 !== FF ? FF : 0,
                                    iF = null !== (cF = AF.VI) && void 0 !== cF ? cF : 1,
                                    oF = GF * (1 - uF / iF);
                                  sF.current.style.strokeDashoffset = `${oF}`, IF.current && (IF.current.style.opacity = uF > 0 ? "1" : "0"), bF.current && QF && (bF.current.textContent = `${(uF/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  FF()
                                }
                              }), [JF, QF]), (0, iF.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: IF,
                                style: {
                                  ...null !== YF && {
                                    "--scale": YF
                                  },
                                  ...null !== zF && {
                                    "--rotation": `${zF}deg`
                                  }
                                },
                                children: [(0, iF.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, iF.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, iF.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, iF.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: GF,
                                      ref: sF
                                    })]
                                  }), (0, iF.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, iF.jsx)(AF.d, {
                                      text: [{
                                        icon: kF
                                      }],
                                      className: rF()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: BF
                                      })
                                    })
                                  })]
                                }), (0, iF.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, iF.jsx)(AF.d, {
                                    text: oF,
                                    className: "QTETimedClickLabelText"
                                  }), QF && (0, iF.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: bF
                                  })]
                                })]
                              })
                            })),
                            QF = (0, KF.memo)((function(FF) {
                              let {
                                initialParameters: cF
                              } = FF;
                              const IF = (0, KF.useRef)(null),
                                sF = (0, KF.useRef)(null),
                                bF = (0, KF.useRef)(null),
                                oF = (0, KF.useRef)(!1),
                                rF = cF.description,
                                GF = null === cF || void 0 === cF ? void 0 : cF.icon,
                                kF = (0, uF.c)();
                              return (0, KF.useEffect)((() => {
                                const FF = kF.onFrame((() => {
                                  const FF = kF.getState();
                                  if (!FF.isActive) return;
                                  const cF = FF.state;
                                  if (IF.current) {
                                    const FF = 100 * (cF.catchZonePosition - cF.fI / 2);
                                    IF.current.style.left = `${FF}%`, IF.current.style.width = 100 * cF.fI + "%", cF.isCatching !== oF.current && (oF.current = cF.isCatching, cF.isCatching ? IF.current.classList.add("catching") : IF.current.classList.remove("catching"))
                                  }
                                  sF.current && (sF.current.style.left = 100 * cF.moverPosition + "%"), bF.current && (bF.current.value = cF.progress)
                                }));
                                return () => {
                                  FF()
                                }
                              }), [kF]), (0, iF.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, iF.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, iF.jsx)(AF.d, {
                                    text: rF
                                  })
                                }), (0, iF.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: bF
                                }), (0, iF.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, iF.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: IF
                                  }), (0, iF.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: sF,
                                    children: (0, iF.jsx)("span", {
                                      children: GF && (0, iF.jsx)(AF.d, {
                                        text: [{
                                          icon: GF,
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
                          var YF = IF(741);
                          const zF = (0, KF.memo)((function(FF) {
                              let {
                                initialParameters: cF
                              } = FF;
                              const IF = (0, KF.useRef)(null),
                                sF = cF.label,
                                bF = cF.aI,
                                {
                                  icon: oF,
                                  scale: rF,
                                  rotation: GF
                                } = null !== cF && void 0 !== cF ? cF : {},
                                kF = 100 * (.5 - bF / 2),
                                QF = 100 * bF,
                                zF = (0, uF.c)();
                              return (0, KF.useEffect)((() => {
                                const FF = zF.onFrame((() => {
                                  const FF = zF.getState();
                                  if (!FF.isActive || !IF.current) return;
                                  const cF = FF.state;
                                  IF.current.style.left = 100 * cF.markerPosition + "%"
                                }));
                                return () => {
                                  FF()
                                }
                              }), [zF]), (0, iF.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, YF.y)(rF) && {
                                    "--scale": rF
                                  },
                                  ...!(0, YF.y)(GF) && {
                                    "--rotation": `${GF}deg`
                                  }
                                },
                                children: [oF && (0, iF.jsx)(AF.d, {
                                  text: [{
                                    icon: oF
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, iF.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, iF.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${kF}%`,
                                      width: `${QF}%`
                                    }
                                  }), (0, iF.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: IF
                                  })]
                                }), (0, iF.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, iF.jsx)(AF.d, {
                                    text: sF
                                  })
                                })]
                              })
                            })),
                            BF = (0, KF.memo)((function(FF) {
                              let {
                                initialParameters: cF
                              } = FF;
                              const IF = (0, KF.useRef)(null),
                                [sF, bF] = (0, KF.useState)((() => new Array(cF.TI).fill("pending"))),
                                [oF, rF] = (0, KF.useState)((() => {
                                  const FF = cF.yI;
                                  return (0, YF.y)(FF) || FF <= 0 ? [] : new Array(FF).fill("pending")
                                })),
                                GF = cF.label,
                                {
                                  icon: kF
                                } = cF,
                                QF = (0, KF.useRef)(0),
                                zF = (0, KF.useRef)(0),
                                BF = (0, KF.useRef)([]),
                                JF = (0, uF.c)();
                              return (0, KF.useEffect)((() => {
                                const FF = JF.onFrame((() => {
                                  const FF = JF.getState();
                                  if (!FF.isActive || !IF.current) return;
                                  const cF = FF.state,
                                    KF = 30 + 60 * cF.outerCircleProgress;
                                  if (IF.current.setAttribute("r", String(KF)), !0 === cF.lastClickResult && cF.successes > QF.current) {
                                    IF.current.classList.remove("QTERhythmClickOuterCircle--miss"), IF.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const FF = setTimeout((() => {
                                      var FF;
                                      null === (FF = IF.current) || void 0 === FF || FF.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    BF.current.push(FF)
                                  } else if (!1 === cF.lastClickResult && cF.misses > zF.current) {
                                    IF.current.classList.remove("QTERhythmClickOuterCircle--hit"), IF.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const FF = setTimeout((() => {
                                      var FF;
                                      null === (FF = IF.current) || void 0 === FF || FF.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    BF.current.push(FF)
                                  }
                                  cF.successes === QF.current && cF.misses === zF.current || (QF.current = cF.successes, zF.current = cF.misses, bF((FF => {
                                    const IF = [...FF];
                                    for (let KF = 0; KF < cF.TI; KF++) IF[KF] = KF < cF.successes ? "success" : "pending";
                                    return IF
                                  })), rF((FF => {
                                    if (0 === FF.length) return FF;
                                    const IF = [...FF];
                                    for (let KF = 0; KF < IF.length; KF++) IF[KF] = KF < cF.misses ? "miss" : "pending";
                                    return IF
                                  })))
                                }));
                                return () => {
                                  FF();
                                  for (const FF of BF.current) clearTimeout(FF);
                                  BF.current = []
                                }
                              }), [JF]), (0, iF.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, iF.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: sF.map(((FF, cF) => (0, iF.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === FF ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, cF)))
                                }), (0, iF.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, iF.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, iF.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, iF.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: IF
                                    })]
                                  }), kF && (0, iF.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, iF.jsx)(AF.d, {
                                      text: [{
                                        icon: kF
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), oF.length > 0 && (0, iF.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: oF.map(((FF, cF) => (0, iF.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === FF ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, cF)))
                                }), (0, iF.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, iF.jsx)(AF.d, {
                                    text: GF
                                  })
                                })]
                              })
                            }));

                          function JF(FF) {
                            let {
                              qte: cF
                            } = FF;
                            switch (cF.type) {
                              case "progressBar":
                                return (0, iF.jsx)(bF, {
                                  initialParameters: cF.parameters
                                });
                              case "timedClick":
                                return (0, iF.jsx)(kF, {
                                  initialParameters: cF.parameters
                                });
                              case "gravityBar":
                                return (0, iF.jsx)(QF, {
                                  initialParameters: cF.parameters
                                });
                              case "precisionBar":
                                return (0, iF.jsx)(zF, {
                                  initialParameters: cF.parameters
                                });
                              case "rhythmClick":
                                return (0, iF.jsx)(BF, {
                                  initialParameters: cF.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const SF = (0, KF.memo)((function() {
                            const [FF, cF] = (0, KF.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, sF.e)("qteStateUpdated", (FF => {
                              cF(FF)
                            })), FF.isActive && FF.type ? (0, iF.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, iF.jsx)(JF, {
                                qte: FF
                              })
                            }) : null
                          }))
                        }, 6482: (FF, cF, IF) => {
                          IF.d(cF, {
                            b: () => iF,
                            c: () => bF
                          });
                          var KF = IF(83),
                            sF = IF(1509),
                            AF = IF(6491);
                          const uF = {
                              getState: () => AF.c.getCurrentState(),
                              onFrame: sF.H
                            },
                            iF = (0, KF.createContext)(uF);

                          function bF() {
                            return (0, KF.useContext)(iF)
                          }
                        }, 6549: (FF, cF, IF) => {
                          IF.d(cF, {
                            d: () => TF,
                            h: () => PF
                          });
                          var KF = IF(6555),
                            sF = IF(440);
                          const AF = 120,
                            uF = 260,
                            iF = 1.15,
                            bF = 1.2,
                            oF = 2,
                            rF = 1.08,
                            GF = .8,
                            kF = .95,
                            QF = 8,
                            YF = "[\"')\\]\u300d\u300f\uff09]*",
                            zF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${YF}$`),
                            BF = new RegExp(`[?\uff1f]${YF}$`),
                            JF = new RegExp(`[!\uff01]${YF}$`),
                            SF = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            VF = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            tF = new RegExp(`[${VF}]`),
                            RF = new RegExp(`[${VF}]|[^${VF}]+`, "g"),
                            pF = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function fF(FF) {
                            let cF = 2166136261;
                            for (let IF = 0; IF < FF.length; IF++) cF ^= FF.charCodeAt(IF), cF = Math.imul(cF, 16777619);
                            return (cF >>> 0) / 4294967295 * 2 - 1
                          }

                          function MF(FF) {
                            var cF;
                            if (tF.test(FF)) return 1;
                            const IF = FF.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              KF = IF.replace(/[^0-9]/g, "");
                            if (KF.length > 0 && !/\p{L}/u.test(IF)) return Math.min(KF.length, 4);
                            const sF = null !== (cF = IF.match(pF)) && void 0 !== cF ? cF : [];
                            if (0 === sF.length) {
                              var AF, uF;
                              const FF = null !== (AF = null === (uF = IF.match(/\p{L}/gu)) || void 0 === uF ? void 0 : uF.length) && void 0 !== AF ? AF : 0;
                              return 0 === FF ? 0 : Math.min(Math.max(1, Math.round(FF / 2.5)), QF)
                            }
                            const iF = IF.replace(/[^\p{L}]/gu, ""),
                              bF = sF.length > 1 && "e" === sF.at(-1) && iF.endsWith("e") && !iF.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(FF.replace(/[^\p{L}]/gu, ""));
                            return Math.min(sF.length - (bF ? 1 : 0), QF)
                          }

                          function eF(FF) {
                            return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function DF(FF) {
                            const cF = FF.replace(/[^\p{L}]/gu, "");
                            return cF.length >= 2 && cF === cF.toUpperCase() && cF !== cF.toLowerCase()
                          }

                          function LF(FF, cF) {
                            var IF;
                            const QF = cF && (0, KF.k)(cF),
                              YF = null !== (IF = null === QF || void 0 === QF ? void 0 : QF.syllableMs) && void 0 !== IF ? IF : KF.b,
                              VF = function(FF) {
                                const cF = [];
                                for (const KF of (0, sF.oc)(FF))
                                  if ("string" === typeof KF)
                                    for (const FF of KF.split(/(\s+)/)) {
                                      if ("" === FF) continue;
                                      if (/^\s+$/.test(FF)) {
                                        cF.push({
                                          kind: "space",
                                          text: FF
                                        });
                                        continue
                                      }
                                      if (!tF.test(FF)) {
                                        cF.push({
                                          kind: "word",
                                          text: FF,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let KF = !0;
                                      for (const sF of null !== (IF = FF.match(RF)) && void 0 !== IF ? IF : []) {
                                        var IF;
                                        const FF = cF.at(-1);
                                        KF || "word" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || tF.test(sF) || /[\p{L}\p{N}]/u.test(sF) ? (KF || cF.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), cF.push({
                                          kind: "word",
                                          text: sF,
                                          delayMs: 0
                                        }), KF = !1) : FF.text += sF
                                      }
                                    } else cF.push({
                                      kind: "icon",
                                      text: KF.icon,
                                      delayMs: 0
                                    });
                                return cF
                              }(FF),
                              pF = [];
                            let LF = [];
                            for (const KF of VF) "space" !== KF.kind && (LF.push(KF), zF.test(KF.text) && (pF.push(LF), LF = []));
                            pF.push(LF);
                            const CF = [];
                            let xF = 0;
                            for (const KF of pF) {
                              var aF, qF;
                              const FF = null !== (aF = null === (qF = KF.at(-1)) || void 0 === qF ? void 0 : qF.text) && void 0 !== aF ? aF : "",
                                cF = BF.test(FF),
                                IF = JF.test(FF),
                                sF = KF.map((FF => "word" === FF.kind ? MF(FF.text) : 1)),
                                VF = sF.findLastIndex((FF => FF > 0));
                              for (const [BF, JF] of KF.entries()) {
                                const FF = "word" === JF.kind,
                                  KF = sF[BF];
                                JF.delayMs = xF;
                                for (let sF = 0; QF && sF < KF; sF++) {
                                  const {
                                    intonation: AF
                                  } = QF;
                                  let uF = VF > 0 ? -AF.declineSemitones * (BF / VF) : 0;
                                  uF += fF(`${eF(JF.text)}|${sF}`) * AF.variationSemitones;
                                  const zF = Math.min(1, AF.variationSemitones);
                                  let SF = QF.glideSemitones,
                                    tF = 1;
                                  IF && (uF += AF.exclaimLiftSemitones, tF *= iF), cF && BF === VF && (uF += AF.questionRiseSemitones * (KF > 1 ? .5 + .5 * sF / (KF - 1) : 1), sF === KF - 1 && (SF = Math.abs(SF) + AF.questionRiseSemitones / 2)), FF && DF(JF.text) && (uF += oF * zF, tF *= bF), KF > 1 && 0 === sF && (uF += GF * zF, tF *= rF), CF.push({
                                    atMs: xF + sF * YF,
                                    semitones: uF,
                                    glideSemitones: SF,
                                    durationMs: sF < KF - 1 ? Math.min(QF.durationMs, YF * kF) : QF.durationMs,
                                    level: tF
                                  })
                                }
                                xF += KF * YF + (zF.test(JF.text) ? uF : SF.test(JF.text) ? AF : 0)
                              }
                            }
                            return {
                              pieces: VF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
                                kind: "icon",
                                icon: FF.text,
                                delayMs: FF.delayMs
                              } : {
                                kind: "word",
                                text: FF.text,
                                delayMs: FF.delayMs
                              })),
                              blips: CF
                            }
                          }
                          var CF = IF(1393),
                            xF = IF(1442),
                            aF = IF(2306);

                          function qF(FF) {
                            if ("string" === typeof FF) return FF;
                            const cF = xF.h.get().getCurrentLanguageCode();
                            return (0, CF.s)(cF, FF.translationKey, (0, CF.q)(FF.params, aF.c.shown))
                          }

                          function PF(FF) {
                            const cF = void 0 === FF.voice ? null : (0, KF.m)(FF.voice),
                              IF = cF && (0, KF.k)(cF);
                            return {
                              plan: LF(qF(FF.line), IF),
                              synth: IF
                            }
                          }

                          function TF(FF) {
                            const cF = [];
                            let IF = [];
                            for (const [sF, AF] of FF.entries()) {
                              var KF;
                              "space" === AF.kind && (" " !== AF.text || "icon" !== (null === (KF = FF[sF + 1]) || void 0 === KF ? void 0 : KF.kind)) ? (IF.length > 0 && cF.push(IF), cF.push([AF]), IF = []) : IF.push(AF)
                            }
                            return IF.length > 0 && cF.push(IF), cF
                          }
                        }, 6560: (FF, cF, IF) => {
                          IF.d(cF, {
                            d: () => rF,
                            f: () => GF
                          });
                          var KF = IF(6568),
                            sF = IF(26);
                          const AF = .25,
                            uF = .85,
                            iF = .02,
                            bF = .01;

                          function oF(FF, cF, IF, KF, sF, AF, iF) {
                            const {
                              waveform: bF,
                              pitchHz: oF,
                              attackMs: rF,
                              releaseMs: GF,
                              lowpassHz: kF
                            } = IF, QF = sF + KF.durationMs / 1e3, YF = oF * 2 ** (KF.semitones / 12), zF = FF.createOscillator();
                            zF.type = bF, zF.frequency.setValueAtTime(YF, sF), zF.frequency.exponentialRampToValueAtTime(YF * 2 ** (KF.glideSemitones / 12), QF);
                            const BF = sF + Math.min(rF, KF.durationMs) / 1e3,
                              JF = FF.createGain();
                            JF.gain.setValueAtTime(0, sF), JF.gain.linearRampToValueAtTime(AF, BF), JF.gain.linearRampToValueAtTime(AF * uF, Math.max(BF, QF - GF / 1e3)), JF.gain.linearRampToValueAtTime(0, QF);
                            const SF = [zF];
                            if (null !== kF) {
                              const cF = FF.createBiquadFilter();
                              cF.type = "lowpass", cF.frequency.value = kF, SF.push(cF)
                            }
                            SF.push(JF, cF);
                            for (let uF = 1; uF < SF.length; uF++) SF[uF - 1].connect(SF[uF]);
                            return zF.onended = () => {
                              for (const FF of SF.slice(0, -1)) FF.disconnect();
                              iF()
                            }, zF.start(sF), zF.stop(QF), zF
                          }

                          function rF(FF, cF, IF, KF, sF, uF) {
                            if (0 === KF.length) return uF(), () => {};
                            const rF = AF * IF.volume * sF,
                              GF = FF.createGain();
                            GF.connect(cF);
                            const kF = FF.currentTime + iF,
                              QF = new Set;
                            for (const AF of KF) {
                              const cF = oF(FF, GF, IF, AF, kF + AF.atMs / 1e3, rF * AF.level, (() => {
                                QF.delete(cF), 0 === QF.size && (GF.disconnect(), uF())
                              }));
                              QF.add(cF)
                            }
                            return () => {
                              const cF = FF.currentTime;
                              GF.gain.setTargetAtTime(0, cF, bF);
                              for (const FF of QF) try {
                                FF.stop(cF + 5 * bF)
                              } catch {}
                            }
                          }

                          function GF(FF, cF) {
                            var IF;
                            const AF = KF.Howler.ctx,
                              uF = KF.Howler.masterGain;
                            if (!AF || !uF || !sF.c.get("soundOnFromAd")) return () => {};
                            const iF = KF.Howler;
                            return null === (IF = iF._autoResume) || void 0 === IF || IF.call(iF), rF(AF, uF, FF, cF, sF.c.get("soundVolume"), (() => {
                              var FF;
                              null === (FF = iF._autoSuspend) || void 0 === FF || FF.call(iF)
                            }))
                          }
                        }, 6531: (FF, cF, IF) => {
                          IF.d(cF, {
                            e: () => iF,
                            h: () => sF,
                            k: () => bF,
                            o: () => uF,
                            p: () => AF
                          });
                          var KF = IF(6529);
                          const sF = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            AF = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            uF = `${KF.i} lists every page of the Bloxd Code API docs.`;

                          function iF(FF, cF) {
                            return `${FF.url}${encodeURIComponent(cF.toWellFormed())}`
                          }

                          function bF(FF) {
                            const cF = iF(sF, FF);
                            return cF.length <= 3e4 ? {
                              url: cF,
                              sendsPrompt: !0
                            } : {
                              url: new URL(sF.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6568: (FF, cF, IF) => {
                          IF.r(cF), IF.d(cF, {
                            Howl: () => sF.Howl,
                            Howler: () => sF.Howler,
                            howlerOutput: () => bF,
                            musicOutput: () => tF,
                            readyAudioContext: () => RF,
                            whenAudioOutput: () => BF
                          });
                          var KF, sF = IF(6575),
                            AF = IF(5212),
                            uF = IF(6008);
                          const iF = sF.Howler,
                            bF = iF;

                          function oF() {
                            var FF, cF;
                            if (iF.ctx || !iF.usingWebAudio || "undefined" === typeof AudioContext || !(0, uF.g)()) return;
                            const IF = navigator.audioSession;
                            let KF;
                            "auto" === (null === IF || void 0 === IF ? void 0 : IF.type) && (IF.type = "ambient");
                            try {
                              KF = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const sF = KF.createGain();
                            sF.gain.setValueAtTime(iF._muted ? 0 : null !== (FF = iF._volume) && void 0 !== FF ? FF : 1, KF.currentTime), sF.connect(KF.destination), iF.ctx = KF, iF.masterGain = sF, null === (cF = iF._setup) || void 0 === cF || cF.call(iF)
                          }
                          iF._mobileUnloaded = !0;
                          const rF = iF.volume.bind(sF.Howler);
                          iF.volume = function() {
                            return oF(), rF(...arguments)
                          };
                          const GF = iF.mute.bind(sF.Howler);
                          iF.mute = FF => (oF(), GF(FF));
                          const kF = sF.Howl.prototype,
                            QF = kF.init;
                          kF.init = function(FF) {
                            return oF(), QF.call(this, FF)
                          };
                          let YF = [];
                          const zF = iF._setup;

                          function BF(FF) {
                            iF.ctx && iF.masterGain ? FF() : YF.push(FF)
                          }

                          function JF() {
                            for (; iF._html5AudioPool.length < iF.html5PoolSize;) {
                              const FF = new Audio;
                              FF._unlocked = !0, iF._releaseHtml5Audio(FF)
                            }
                            for (const cF of iF._howls)
                              if (!cF._webAudio)
                                for (const IF of cF._getSoundIds()) {
                                  var FF;
                                  const KF = null === (FF = cF._soundById(IF)) || void 0 === FF ? void 0 : FF._node;
                                  KF && !KF._unlocked && (KF._unlocked = !0, KF.load())
                                }
                          }
                          iF._setup = function() {
                            if (null === zF || void 0 === zF || zF.call(this), iF.ctx && iF.masterGain && YF.length > 0) {
                              const cF = YF;
                              YF = [];
                              for (const IF of cF) try {
                                IF()
                              } catch (FF) {
                                console.error("Audio output waiter failed", FF)
                              }
                            }
                          }, (0, uF.g)() && (iF._unlockAudio = () => {
                            const FF = iF.ctx;
                            if (iF._audioUnlocked || !FF) return;
                            iF.autoUnlock = !1;
                            const cF = FF.createBuffer(1, 1, 22050);
                            iF._scratchBuffer = cF;
                            const IF = new AbortController;
                            let KF = "afterPaint";
                            const sF = () => {
                                var KF;
                                if (iF._audioUnlocked) return;
                                null === (KF = iF._autoResume) || void 0 === KF || KF.call(iF);
                                const sF = FF.createBufferSource();
                                sF.buffer = cF, sF.connect(FF.destination), sF.start(0), FF.resume().catch((() => {})), sF.onended = () => {
                                  sF.disconnect(0), iF._audioUnlocked = !0, IF.abort();
                                  for (const FF of iF._howls) FF._emit("unlock")
                                }
                              },
                              bF = () => {
                                JF(), sF()
                              },
                              oF = cF => {
                                if (JF(), "inTap" === KF) {
                                  if ("running" === FF.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sF()
                                } else "afterPaint" === KF && (KF = "queued", (0, AF.d)(cF.timeStamp, (() => {
                                  KF = "inTap", sF()
                                })))
                              };
                            for (const AF of ["touchstart", "touchend"]) document.addEventListener(AF, bF, {
                              capture: !0,
                              signal: IF.signal
                            });
                            for (const AF of uF.c) document.addEventListener(AF, oF, {
                              capture: !0,
                              signal: IF.signal
                            })
                          });
                          let SF = 0;
                          const VF = null === (KF = iF._autoSuspend) || void 0 === KF ? void 0 : KF.bind(sF.Howler);

                          function tF() {
                            RF();
                            const {
                              ctx: FF,
                              masterGain: cF
                            } = iF;
                            return FF && cF ? {
                              ctx: FF,
                              destination: cF,
                              holdAwake: FF => {
                                var cF, IF;
                                (SF += FF ? 1 : -1, FF) ? null === (cF = iF._autoResume) || void 0 === cF || cF.call(iF): null === (IF = iF._autoSuspend) || void 0 === IF || IF.call(iF)
                              },
                              sleep: () => {
                                var cF;
                                if (SF > 0 || "suspending" === iF.state || "running" !== FF.state) return;
                                iF._suspendTimer && (clearTimeout(iF._suspendTimer), iF._suspendTimer = null), null === (cF = iF._autoSuspend) || void 0 === cF || cF.call(iF);
                                const IF = iF._suspendTimer;
                                if (null === IF || void 0 === IF) return;
                                clearTimeout(IF), iF._suspendTimer = null, iF.state = "suspending";
                                const KF = () => {
                                  var FF, cF;
                                  (iF.state = "suspended", iF._resumeAfterSuspend) && (delete iF._resumeAfterSuspend, null === (FF = iF._autoResume) || void 0 === FF || FF.call(iF), null === (cF = iF._autoSuspend) || void 0 === cF || cF.call(iF))
                                };
                                FF.suspend().then(KF, KF)
                              },
                              wake: () => {
                                var cF;
                                "running" !== FF.state && (null === (cF = iF._autoResume) || void 0 === cF || cF.call(iF), FF.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function RF() {
                            var FF;
                            (iF.volume(), iF.ctx && iF.autoUnlock) && (null === (FF = iF._unlockAudio) || void 0 === FF || FF.call(iF))
                          }
                          VF && (iF._autoSuspend = () => SF > 0 ? sF.Howler : VF())
                        }, 6467: (FF, cF, IF) => {
                          IF.d(cF, {
                            b: () => KF,
                            e: () => uF,
                            h: () => BF,
                            j: () => zF,
                            k: () => iF,
                            m: () => sF,
                            q: () => AF,
                            u: () => YF,
                            w: () => QF,
                            y: () => kF
                          });
                          const KF = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function sF(FF) {
                            try {
                              return decodeURIComponent(FF.slice(1))
                            } catch {
                              return FF.slice(1)
                            }
                          }

                          function AF(FF) {
                            return FF.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const uF = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${KF.source}`, "g");

                          function iF(FF, cF) {
                            return 2 === FF.length ? cF.replace(/^ (.*) $/, "$1") : cF
                          }

                          function bF(FF) {
                            return "" === FF.trim()
                          }

                          function oF(FF) {
                            const cF = [];
                            for (const IF of FF.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) cF.length > 0 && cF[cF.length - 1].endsWith("\\") ? cF[cF.length - 1] += `|${IF}` : cF.push(IF);
                            return cF.map((FF => FF.trim().replaceAll("\\|", "|")))
                          }
                          const rF = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function GF(FF) {
                            const cF = [],
                              IF = [{
                                indent: -1,
                                items: cF
                              }];
                            let KF = null;
                            for (const sF of FF) {
                              const FF = sF.match(rF);
                              if (!FF) {
                                KF && (KF.text += ` ${sF.trim()}`);
                                continue
                              }
                              const cF = FF[1].replace(/\t/g, "  ").length;
                              for (; cF <= IF[IF.length - 1].indent;) IF.pop();
                              KF = {
                                text: FF[3].trim(),
                                children: []
                              }, IF[IF.length - 1].items.push(KF), IF.push({
                                indent: cF,
                                items: KF.children
                              })
                            }
                            return cF
                          }

                          function kF(FF) {
                            const cF = FF.replace(/\r\n/g, "\n").split("\n"),
                              IF = [];
                            let KF = 0;
                            for (; KF < cF.length;) {
                              const FF = cF[KF];
                              if (bF(FF)) {
                                KF++;
                                continue
                              }
                              const sF = FF.match(/^\s*```\s*(\w*)\s*$/);
                              if (sF) {
                                const FF = [];
                                for (KF++; KF < cF.length && !/^\s*```\s*$/.test(cF[KF]);) FF.push(cF[KF]), KF++;
                                KF++, IF.push({
                                  kind: "code",
                                  lang: sF[1] || "text",
                                  code: FF.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const uF = FF.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (uF) {
                                const FF = uF[2].trim();
                                IF.push({
                                  kind: "heading",
                                  level: uF[1].length,
                                  text: FF,
                                  anchor: AF(FF)
                                }), KF++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(FF)) {
                                IF.push({
                                  kind: "rule"
                                }), KF++;
                                continue
                              }
                              if (FF.trim().startsWith("|") && KF + 1 < cF.length && /^\s*\|[\s:|-]+\|\s*$/.test(cF[KF + 1])) {
                                const sF = oF(FF),
                                  AF = [];
                                for (KF += 2; KF < cF.length && cF[KF].trim().startsWith("|");) AF.push(oF(cF[KF])), KF++;
                                IF.push({
                                  kind: "table",
                                  header: sF,
                                  rows: AF
                                });
                                continue
                              }
                              if (FF.startsWith(">")) {
                                const FF = [];
                                for (; KF < cF.length && cF[KF].startsWith(">");) FF.push(cF[KF].replace(/^>\s?/, "")), KF++;
                                IF.push({
                                  kind: "quote",
                                  blocks: kF(FF.join("\n"))
                                });
                                continue
                              }
                              if (rF.test(FF)) {
                                const sF = [],
                                  AF = /^\s*\d+\./.test(FF);
                                for (; KF < cF.length && !bF(cF[KF]) && (rF.test(cF[KF]) || /^\s+\S/.test(cF[KF]));) sF.push(cF[KF]), KF++;
                                IF.push({
                                  kind: "list",
                                  ordered: AF,
                                  items: GF(sF)
                                });
                                continue
                              }
                              const iF = [];
                              for (; KF < cF.length && !bF(cF[KF]) && !/^\s*```/.test(cF[KF]) && !/^#{1,6}\s/.test(cF[KF]) && !cF[KF].startsWith(">") && !rF.test(cF[KF]) && (!cF[KF].trim().startsWith("|") || 0 !== iF.length);) iF.push(cF[KF].trim()), KF++;
                              0 === iF.length && (iF.push(cF[KF].trim()), KF++), IF.push({
                                kind: "paragraph",
                                text: iF.join(" ")
                              })
                            }
                            return IF
                          }

                          function QF(FF) {
                            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const IF = kF(FF);
                            let KF = "";
                            const sF = [],
                              AF = [],
                              uF = new Map;
                            for (const oF of IF) {
                              if ("heading" === oF.kind) {
                                var iF;
                                const FF = (null !== (iF = uF.get(oF.anchor)) && void 0 !== iF ? iF : 0) + 1;
                                uF.set(oF.anchor, FF), FF > 1 && (oF.anchor = `${oF.anchor}-${FF}`)
                              }
                              if ("heading" === oF.kind && 1 === oF.level && !KF) {
                                KF = oF.text;
                                continue
                              }
                              if ("heading" === oF.kind && oF.level <= cF) {
                                AF.push({
                                  heading: oF,
                                  blocks: []
                                });
                                continue
                              }
                              const FF = AF.at(-1);
                              FF ? FF.blocks.push(oF) : sF.push(oF)
                            }
                            const bF = FF => {
                              for (;
                                "rule" === (null === (cF = FF.at(-1)) || void 0 === cF ? void 0 : cF.kind);) {
                                var cF;
                                FF.pop()
                              }
                            };
                            bF(sF);
                            for (const oF of AF) bF(oF.blocks);
                            return {
                              title: KF,
                              intro: sF,
                              sections: AF
                            }
                          }

                          function YF(FF) {
                            return [{
                              heading: null,
                              blocks: FF.intro
                            }, ...FF.sections.map((FF => ({
                              heading: FF.heading,
                              blocks: FF.blocks
                            })))]
                          }

                          function zF(FF) {
                            return FF.flatMap((FF => "code" === FF.kind ? [FF] : "quote" === FF.kind ? zF(FF.blocks) : []))
                          }

                          function BF(FF) {
                            switch (FF.kind) {
                              case "heading":
                              case "paragraph":
                                return FF.text;
                              case "code":
                                return FF.code;
                              case "table":
                                return [FF.header, ...FF.rows].map((FF => FF.join(" "))).join(" ");
                              case "list": {
                                const cF = FF => FF.map((FF => `${FF.text} ${cF(FF.children)}`)).join(" ");
                                return cF(FF.items)
                              }
                              case "quote":
                                return FF.blocks.map(BF).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6529: (FF, cF, IF) => {
                          IF.d(cF, {
                            A: () => QF,
                            b: () => sF,
                            d: () => bF,
                            g: () => AF,
                            i: () => uF,
                            m: () => iF,
                            p: () => BF,
                            r: () => rF,
                            t: () => GF,
                            x: () => zF
                          });
                          var KF = IF(776);
                          const sF = 24e3,
                            AF = "/docs/llms.txt",
                            uF = `${KF.e}${AF}`,
                            iF = "/llms.txt",
                            bF = "/docs/llms-full.txt";

                          function oF(FF) {
                            return FF || "index"
                          }

                          function rF(FF) {
                            return `/docs/${oF(FF)}.md`
                          }

                          function GF(FF, cF) {
                            return `/docs/${oF(FF)}/${cF+1}.md`
                          }
                          const kF = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function QF(FF) {
                            const cF = kF.exec(FF);
                            return null === cF ? null : {
                              name: cF[1],
                              part: void 0 === cF[2] ? null : Number(cF[2])
                            }
                          }
                          const YF = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function zF(FF) {
                            const cF = YF.exec(FF);
                            if (null === cF) return null;
                            const [, IF = "", KF] = cF;
                            return void 0 === KF ? rF(IF) : GF(IF, Number(KF) - 1)
                          }

                          function BF(FF) {
                            return `/docsHtml/${oF(FF)}.html`
                          }
                        }, 6581: (FF, cF, IF) => {
                          function KF(FF) {
                            return {
                              notAfter: FF
                            }
                          }
                          IF.d(cF, {
                            d: () => bF,
                            g: () => oF,
                            i: () => iF,
                            k: () => KF,
                            l: () => sF,
                            n: () => AF,
                            r: () => uF,
                            t: () => rF,
                            u: () => GF
                          });
                          const sF = KF("\\w$."),
                            AF = KF("\\w.,");

                          function uF(FF) {
                            return cF => bF(cF, FF)
                          }

                          function iF(FF) {
                            return cF => !FF.test(cF.input.slice(0, cF.index))
                          }

                          function bF(FF, cF) {
                            return FF.index > 0 && new RegExp(`[${cF}]`).test(FF.input[FF.index - 1])
                          }

                          function oF(FF, cF, IF) {
                            return function(FF) {
                              return void 0 !== FF && "function" !== typeof FF
                            }(IF) ? function(FF, cF, IF) {
                              const KF = cF.flags.replace(/[gy]/g, ""),
                                sF = new RegExp(`[^${IF}](?:${cF.source})`, `${KF}g`),
                                AF = [],
                                uF = IF => {
                                  const KF = IF.index + IF[0].length;
                                  return ("" === IF[0] ? kF(FF, cF, KF) : KF) - 1
                                },
                                iF = new RegExp(`(?:${cF.source})`, `${KF}y`).exec(FF);
                              if (iF) {
                                if (AF.push(iF), !cF.global) return AF;
                                sF.lastIndex = uF(iF)
                              }
                              for (let bF = sF.exec(FF); bF; bF = sF.exec(FF)) {
                                const IF = kF(FF, cF, bF.index) - bF.index;
                                if (bF[0] = bF[0].slice(IF), bF.index += IF, AF.push(bF), !cF.global) break;
                                sF.lastIndex = uF(bF)
                              }
                              return AF
                            }(FF, cF, IF.notAfter) : function(FF, cF, IF) {
                              const KF = new RegExp(cF.source, `${cF.flags.replace(/[gy]/g,"")}g`),
                                sF = [];
                              for (let AF = KF.exec(FF); AF; AF = KF.exec(FF))
                                if (!IF || IF(AF)) {
                                  if (sF.push(AF), !cF.global) break;
                                  "" === AF[0] && (KF.lastIndex = kF(FF, cF, KF.lastIndex))
                                } else KF.lastIndex = kF(FF, cF, AF.index);
                              return sF
                            }(FF, cF, IF)
                          }

                          function rF(FF, cF, IF, KF) {
                            let sF = "",
                              AF = 0;
                            for (const uF of oF(FF, cF, IF)) sF += FF.slice(AF, uF.index) + KF(uF), AF = uF.index + uF[0].length;
                            return sF + FF.slice(AF)
                          }

                          function GF(FF, cF, IF) {
                            const KF = [];
                            let sF = 0;
                            for (const AF of oF(FF, cF, IF)) KF.push(FF.slice(sF, AF.index)), sF = AF.index + AF[0].length;
                            return [...KF, FF.slice(sF)]
                          }

                          function kF(FF, cF, IF) {
                            var KF;
                            return IF + (cF.unicode && (null !== (KF = FF.codePointAt(IF)) && void 0 !== KF ? KF : 0) > 65535 ? 2 : 1)
                          }
                        }, 6555: (FF, cF, IF) => {
                          IF.d(cF, {
                            b: () => sF,
                            f: () => KF,
                            j: () => AF,
                            k: () => bF,
                            m: () => uF
                          });
                          const KF = ["sine", "triangle", "square", "sawtooth"],
                            sF = 55,
                            AF = {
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

                          function uF(FF) {
                            return "string" !== typeof FF ? FF : Object.hasOwn(AF, FF) ? AF[FF] : null
                          }

                          function iF(FF, cF, IF) {
                            return Math.min(IF, Math.max(cF, FF))
                          }

                          function bF(FF) {
                            const cF = iF(FF.durationMs, 10, 500),
                              IF = iF(FF.attackMs, 0, cF),
                              {
                                intonation: sF
                              } = FF;
                            return {
                              waveform: KF.includes(FF.waveform) ? FF.waveform : "sine",
                              pitchHz: iF(FF.pitchHz, 20, 4e3),
                              glideSemitones: iF(FF.glideSemitones, -24, 24),
                              durationMs: cF,
                              attackMs: IF,
                              releaseMs: iF(FF.releaseMs, 0, cF - IF),
                              lowpassHz: null === FF.lowpassHz ? null : iF(FF.lowpassHz, 20, 2e4),
                              volume: iF(FF.volume, 0, 2),
                              intonation: {
                                variationSemitones: iF(sF.variationSemitones, 0, 6),
                                declineSemitones: iF(sF.declineSemitones, 0, 12),
                                questionRiseSemitones: iF(sF.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: iF(sF.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: iF(FF.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const FF in modules) Object.freeze(modules[FF]);