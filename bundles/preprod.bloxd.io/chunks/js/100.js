export const id = 100;
export const ids = [100, 116];
export const modules = {
    6104: (FF, jF, pF) => {
      pF.d(jF, {
        c: () => ZF,
        f: () => yF
      });
      var HF = pF(1233),
        oF = pF.n(HF),
        vF = pF(51),
        WF = pF(1314),
        tF = pF(6110),
        KF = pF(2200),
        zF = pF(3549),
        CF = pF(6115),
        qF = pF(1429);
      const gF = new WeakMap;
      let iF = 0;

      function lF(FF) {
        let jF = gF.get(FF);
        return void 0 === jF && (jF = iF++, gF.set(FF, jF)), jF
      }

      function sF(FF) {
        let {
          piece: jF
        } = FF;
        return "space" === jF.kind ? (0, qF.jsx)(qF.Fragment, {
          children: jF.text
        }) : (0, qF.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${jF.delayMs}ms`
          },
          children: (0, qF.jsx)(tF.e, {
            text: "icon" === jF.kind ? `[[${jF.icon}]]` : jF.text
          })
        })
      }

      function ZF(FF) {
        let {
          display: jF
        } = FF;
        const {
          selectedLanguage: pF
        } = (0, WF.C)(), HF = (0, vF.useMemo)((() => (0, CF.e)((0, CF.h)(jF).plan.pieces)), [jF, pF.code]);
        return (0, qF.jsxs)("div", {
          className: oF()("Dialogue", {
            DialogueAnimateIn: !1 !== jF.animateIn
          }),
          children: [jF.speakerName && (0, qF.jsx)(KF.d, {
            text: jF.speakerName,
            className: "DialogueSpeaker"
          }), (0, qF.jsx)("p", {
            className: "DialogueLine",
            children: HF.map(((FF, jF) => 1 === FF.length && "space" === FF[0].kind ? FF[0].text : (0, qF.jsx)("span", {
              className: "DialogueGlue",
              children: FF.map(((FF, jF) => (0, qF.jsx)(sF, {
                piece: FF
              }, jF)))
            }, jF)))
          })]
        })
      }
      const yF = (0, vF.memo)((function() {
        const FF = (0, zF.h)("dialogue");
        return (0, qF.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: FF && (0, qF.jsx)(ZF, {
            display: FF
          }, lF(FF))
        })
      }))
    },
    5992: (FF, jF, pF) => {
        pF.r(jF), pF.d(jF, {
          default: () => pW
        });
        var HF = pF(51),
          oF = pF(1233),
          vF = pF.n(oF),
          WF = pF(1739),
          tF = pF(1742),
          KF = pF(20),
          zF = pF(68),
          CF = pF(5996),
          qF = pF(6004),
          gF = pF(6012),
          iF = pF(5460),
          lF = pF(1429);
        const sF = "/textures/docs/icons";

        function ZF(FF) {
          let {
            name: jF,
            isTinted: pF,
            className: HF,
            style: oF
          } = FF;
          const WF = `${sF}/${jF}.png`;
          return pF ? (0, lF.jsxs)("span", {
            className: vF()("DocsPixelIcon", "Tinted", HF),
            "aria-hidden": "true",
            style: oF,
            children: [(0, lF.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${WF}")`,
                WebkitMaskImage: `url("${WF}")`
              }
            }), (0, lF.jsx)("img", {
              src: WF,
              alt: ""
            })]
          }) : (0, lF.jsx)("img", {
            className: vF()("DocsPixelIcon", HF),
            src: WF,
            alt: "",
            "aria-hidden": "true",
            style: oF
          })
        }
        const yF = 1500;

        function JF() {
          const [FF, jF] = (0, HF.useState)(null);
          (0, HF.useEffect)((() => {
            if (null === FF) return;
            const pF = setTimeout((() => {
              jF(null)
            }), yF);
            return () => {
              clearTimeout(pF)
            }
          }), [FF]);
          return [FF, FF => {
            (0, iF.d)(FF).then((() => {
              jF({
                text: FF,
                failed: !1
              })
            }), (pF => {
              console.error("Could not copy to the clipboard", pF), jF({
                text: FF,
                failed: !0
              })
            }))
          }]
        }

        function RF(FF) {
          let {
            text: jF,
            label: pF,
            className: HF
          } = FF;
          const [oF, WF] = JF(), tF = !1 === (null === oF || void 0 === oF ? void 0 : oF.failed);
          return (0, lF.jsxs)("button", {
            type: "button",
            className: vF()("DocsCopyButton", HF, {
              Copied: tF
            }),
            title: "Copy to clipboard",
            "aria-label": pF ? void 0 : `Copy ${jF}`,
            onClick: FF => {
              FF.stopPropagation(), WF(jF)
            },
            children: [(0, lF.jsx)(ZF, {
              name: tF ? "check" : "copy"
            }), pF && (0, lF.jsx)("span", {
              children: tF ? "Copied" : null !== oF && void 0 !== oF && oF.failed ? "Copy failed" : pF
            })]
          })
        }
        CF.e.registerLanguage("javascript", qF.e), CF.e.registerLanguage("typescript", gF.d);
        const DF = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          hF = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          bF = 24;

        function OF(FF) {
          let {
            code: jF,
            lang: pF,
            compact: oF = !1
          } = FF;
          const WF = (0, HF.useMemo)((() => function(FF, jF) {
              const pF = DF[jF];
              return pF ? CF.e.highlight(FF, {
                language: pF
              }).value : FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(jF, pF)), [jF, pF]),
            tF = jF.split("\n").length,
            KF = !oF && tF > bF + 6,
            [zF, qF] = (0, HF.useState)(!1),
            gF = DF[pF];
          return (0, lF.jsxs)("div", {
            className: vF()("DocsCodeBlock", {
              Compact: oF,
              Collapsed: KF && !zF
            }),
            children: [!oF && (0, lF.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, lF.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: gF ? hF[gF] : "Text"
              }), (0, lF.jsx)(RF, {
                text: jF,
                label: "Copy"
              })]
            }), (0, lF.jsx)("pre", {
              children: (0, lF.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: WF
                }
              })
            }), KF && (0, lF.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": zF,
              onClick: () => {
                qF(!zF)
              },
              children: [(0, lF.jsx)(ZF, {
                name: zF ? "chevron-up" : "chevron-down"
              }), zF ? "Show less" : `Show all ${tF} lines`]
            })]
          })
        }
        var YF = pF(6033);
        var XF = pF(6014);
        const QF = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function mF(FF) {
          const jF = new Map;
          let pF, HF = [],
            oF = !1;
          const vF = () => {
            pF && jF.set(pF.name, pF.lines.join("\n").trimEnd())
          };
          for (const WF of FF.split("\n")) {
            const FF = WF.match(QF);
            oF || WF.startsWith("/*") ? (oF || (vF(), pF = void 0), HF.push(WF), oF = !WF.includes("*/")) : FF ? (vF(), pF = {
              name: FF[1],
              lines: [...HF, WF]
            }, HF = []) : pF && (WF.startsWith(" ") || WF.startsWith("\t") || /^[}\])|]/.test(WF)) ? pF.lines.push(WF) : pF && "" !== WF.trim() && (vF(), pF = void 0)
          }
          return vF(), jF
        }

        function IF(FF) {
          return "methods" === FF || "callbacks" === FF || "settings" === FF
        }
        const MF = {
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
              setterSnippet: (FF, jF) => `api.setClientOption(playerId, "${FF}", ${jF})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (FF, jF) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${FF}", ${jF})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (FF, jF) => `api.setMobSetting(mobId, "${FF}", ${jF})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (FF, jF) => `api.setVehicleSetting(vehicleId, "${FF}", ${jF})`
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
          TF = {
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

        function LF(FF) {
          return FF.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function xF(FF) {
          let jF = !1;
          return FF.split("\n").map((FF => (FF.startsWith("```") && (jF = !jF), !jF && /^#{3,} /.test(FF) ? FF.slice(1) : FF))).join("\n")
        }

        function fF(FF) {
          return "readme" === FF ? "getting-started" : LF(FF)
        }
        const aF = "## Glossary of Referenced Types";
        const VF = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...XF.d.flatMap((FF => {
            const jF = {
              id: FF.id,
              slug: fF(FF.id),
              title: FF.title,
              markdown: FF.content,
              ...MF[FF.id]
            };
            if ("readme" === FF.id) return function(FF) {
              const jF = FF.markdown.indexOf(aF),
                pF = FF.markdown.indexOf("\n```", jF),
                HF = FF.markdown.indexOf("\n```", pF + 1);
              if (-1 === jF || -1 === pF || -1 === HF) throw new Error(`Getting started has no "${aF}" section with a code block`);
              const oF = FF.markdown.slice(jF + 31, pF).trim(),
                vF = [...mF(FF.markdown.slice(FF.markdown.indexOf("\n", pF + 1) + 1, HF))].map((FF => {
                  let [jF, pF] = FF;
                  return `## ${jF}\n\n\`\`\`ts\n${pF}\n\`\`\`\n`
                })),
                WF = FF.markdown.slice(FF.markdown.indexOf("\n", HF + 1) + 1);
              return [{
                ...FF,
                markdown: `${FF.markdown.slice(0,jF)}${WF}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${oF}\n\n${vF.join("\n")}`
              }]
            }(jF);
            if ("howTo" === FF.id) {
              const {
                parent: FF,
                guides: pF
              } = function(FF) {
                const [jF, ...pF] = FF.markdown.split(/^(?=## )/m), HF = [jF], oF = [];
                for (const WF of pF) {
                  var vF;
                  const jF = WF.indexOf("\n"),
                    pF = WF.slice(3, jF).trim(),
                    tF = WF.slice(jF + 1);
                  if (!tF.includes("```")) {
                    HF.push(WF);
                    continue
                  }
                  const KF = null !== (vF = TF[pF]) && void 0 !== vF ? vF : {
                    icon: "lightbulb",
                    summary: `How to use ${pF.toLowerCase()} in World Code.`
                  };
                  oF.push({
                    id: `${FF.id}${pF.split(/[^A-Za-z0-9]+/).map((FF=>FF.charAt(0).toUpperCase()+FF.slice(1))).join("")}`,
                    slug: `${FF.slug}-${LF(pF)}`,
                    title: pF,
                    layout: "article",
                    sourceAnchor: (0, YF.q)(pF),
                    markdown: `# ${pF}\n\n${xF(tF)}`,
                    ...KF
                  })
                }
                return {
                  parent: {
                    ...FF,
                    markdown: HF.join(""),
                    childPageIds: oF.map((FF => FF.id))
                  },
                  guides: oF
                }
              }(jF);
              return [FF, ...pF]
            }
            return [jF]
          }))],
          EF = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...VF.filter((FF => void 0 !== FF.sourceAnchor)).map((FF => FF.id))]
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

        function dF(FF) {
          return VF.find((jF => jF.id === FF))
        }
        const nF = new Map;

        function BF(FF) {
          let jF = nF.get(FF.id);
          return jF || (jF = (0, YF.t)(FF.markdown, "changelog" === FF.layout ? 3 : 2), nF.set(FF.id, jF)), jF
        }

        function AF(FF, jF) {
          return BF(FF).sections.some((FF => FF.heading.anchor === jF || FF.blocks.some((FF => "heading" === FF.kind && FF.anchor === jF))))
        }

        function UF(FF) {
          const [jF, ...pF] = FF.replace(/^#/, "").split("-"), HF = VF.find((FF => FF.id === jF));
          if (!HF) return null;
          const oF = pF.length > 0 ? (0, YF.q)(pF.join("-")) : "";
          for (const WF of null !== (vF = HF.childPageIds) && void 0 !== vF ? vF : []) {
            var vF;
            const FF = dF(WF);
            if (FF.sourceAnchor === oF) return {
              page: FF,
              anchor: ""
            };
            if (AF(FF, oF)) return {
              page: FF,
              anchor: oF
            }
          }
          return {
            page: HF,
            anchor: oF
          }
        }
        const eF = {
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

        function GF(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const HF = jF.slug ? `${FF}/${jF.slug}` : FF;
          return pF ? `${HF}#${pF}` : HF
        }
        var SF = pF(6037);
        const wF = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          cF = new Set(["GameApi", "Console", "_TypeOf"]),
          uF = 4;

        function rF(FF) {
          let jF = FF.length;
          for (; jF > 0 && "" === FF[jF - 1].trim();) jF--;
          return FF.slice(0, jF)
        }

        function kF(FF) {
          var jF;
          const pF = rF(FF);
          if (null === (jF = pF.at(-1)) || void 0 === jF || !jF.trimEnd().endsWith("*/")) return {
            lines: pF,
            doc: ""
          };
          const HF = pF.findLastIndex((FF => FF.startsWith("/**")));
          return -1 === HF ? {
            lines: pF,
            doc: ""
          } : {
            lines: rF(pF.slice(0, HF)),
            doc: pF.slice(HF).join("\n")
          }
        }

        function PF(FF) {
          var jF;
          const pF = FF.split("\n"),
            HF = pF.flatMap(((FF, jF) => wF.test(FF) ? [jF] : []));
          let oF = kF(pF.slice(0, null !== (jF = HF[0]) && void 0 !== jF ? jF : pF.length)).doc;
          return HF.map(((FF, jF) => {
            var vF;
            const WF = kF(pF.slice(FF, null !== (vF = HF[jF + 1]) && void 0 !== vF ? vF : pF.length)),
              tF = {
                name: pF[FF].match(wF)[1],
                doc: oF,
                lines: WF.lines
              };
            return oF = WF.doc, tF
          }))
        }

        function NF(FF) {
          var jF;
          const pF = FF.match(/^readonly \[([\s\S]*)\]$/);
          return pF ? null !== (jF = pF[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== jF ? jF : [] : null
        }

        function Fj(FF) {
          if (!FF.startsWith("{") || !FF.endsWith("}")) return null;
          const jF = {
              keys: [],
              values: []
            },
            pF = FF => {
              const pF = FF.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              pF && (jF.keys.push(pF[1].startsWith('"') ? pF[1] : `"${pF[1]}"`), jF.values.push(pF[2].trim()))
            };
          let HF = 0,
            oF = "";
          for (const vF of FF.slice(1, -1)) "{[(".includes(vF) ? HF++ : "}])".includes(vF) && HF--, ";" === vF && 0 === HF ? (pF(oF), oF = "") : oF += vF;
          return pF(oF), jF
        }

        function jj(FF) {
          return FF.length > uF ? `\n\t| ${FF.join("\n\t| ")}` : FF.join(" | ")
        }

        function pj(FF, jF) {
          const pF = function(FF, jF) {
            return FF.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((FF, pF) => {
              var HF;
              const oF = null === (HF = jF.get(pF)) || void 0 === HF ? void 0 : HF.object;
              return oF ? jj(oF.values) : FF
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((FF, pF) => {
              var HF, oF;
              const vF = null === (HF = jF.get(pF)) || void 0 === HF || null === (oF = HF.object) || void 0 === oF ? void 0 : oF.values.map(NF);
              return null !== vF && void 0 !== vF && vF.every((FF => null !== FF)) ? jj([...new Set(vF.flat())]) : FF
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((FF, pF) => {
              var HF;
              const oF = null === (HF = jF.get(pF)) || void 0 === HF ? void 0 : HF.members;
              return oF ? jj(oF) : FF
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((FF, pF) => {
              var HF;
              const oF = null === (HF = jF.get(pF)) || void 0 === HF ? void 0 : HF.object;
              return oF ? jj(oF.keys) : FF
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((FF, pF) => {
              var HF, oF;
              return null !== (HF = null === (oF = jF.get(pF)) || void 0 === oF ? void 0 : oF.text) && void 0 !== HF ? HF : FF
            }))
          }(FF.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), jF);
          return [FF.doc, pF].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Hj(FF) {
          const jF = PF(FF),
            pF = function(FF) {
              const jF = new Map,
                pF = FF.find((FF => "_TypeOf" === FF.name));
              let HF = null;
              const oF = () => {
                if (HF) {
                  const FF = HF.lines.join("\n");
                  jF.set(HF.name, {
                    text: FF,
                    members: NF(FF),
                    object: Fj(FF)
                  })
                }
              };
              for (const vF of pF.lines.slice(1, -1)) {
                const FF = vF.match(/^\t([\w$]+): (.+)$/);
                FF ? (oF(), HF = {
                  name: FF[1],
                  lines: [FF[2]]
                }) : HF && HF.lines.push(vF.replace(/^\t/, ""))
              }
              return oF(), jF
            }(jF),
            HF = new Map;
          for (const oF of jF) cF.has(oF.name) || HF.has(oF.name) || HF.set(oF.name, pj(oF, pF));
          return HF
        }
        let oj, vj, Wj;

        function tj() {
          return vj ??= function(FF) {
            const jF = PF(FF).find((FF => "GameApi" === FF.name)),
              pF = new Map,
              HF = jF.lines;
            for (let vF = 0; vF < HF.length; vF++) {
              var oF;
              if (!HF[vF].trimStart().startsWith("/**")) continue;
              const FF = vF;
              for (; vF < HF.length && !HF[vF].includes("*/");) vF++;
              const jF = null === (oF = HF[vF + 1]) || void 0 === oF ? void 0 : oF.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!jF) continue;
              let WF = null;
              const tF = [];
              let KF = "description",
                zF = !1;
              for (const pF of HF.slice(FF, vF + 1).join("\n").split("\n").map((FF => FF.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const FF = pF.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                FF ? (WF = FF[1].trim(), KF = "deprecation") : pF.startsWith("@") ? (KF = "otherTag", zF = !0) : "" === pF.trim() ? zF || (KF = "description", tF.push(pF)) : "deprecation" !== KF || /^[A-Z]/.test(pF.trim()) ? "otherTag" !== KF && (KF = "description", tF.push(pF)) : WF = `${WF} ${pF.trim()}`.trim()
              }
              pF.set(jF[1], {
                deprecation: WF,
                description: tF.join("\n").trim()
              })
            }
            return pF
          }(SF.default), vj
        }

        function Kj() {
          if (!Wj) {
            Wj = new Map;
            for (const FF of VF) {
              const jF = (0, YF.r)(BF(FF)).flatMap((FF => FF.blocks));
              for (const FF of (0, YF.k)(jF))
                if ("ts" === FF.lang || "typescript" === FF.lang)
                  for (const [jF, pF] of mF(FF.code)) Wj.set(jF, pF)
            }
            for (const [FF, jF] of(oj ??= Hj(SF.default), oj)) Wj.has(FF) || Wj.set(FF, jF)
          }
          return Wj
        }
        const zj = {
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
        let Cj;

        function qj() {
          if (!Cj) {
            Cj = new Map;
            for (const FF of VF)
              if (IF(FF.layout))
                for (const jF of BF(FF).sections) Cj.has(jF.heading.text) || Cj.set(jF.heading.text, {
                  pageId: FF.id,
                  anchor: jF.heading.anchor
                })
          }
          return Cj
        }

        function gj(FF) {
          const jF = FF.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return jF ? qj().get(jF[1]) : void 0
        }
        var ij = pF(1424);
        const lj = (0, HF.createContext)("/docs"),
          sj = (0, HF.createContext)(null),
          Zj = (0, HF.createContext)(!1),
          yj = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Jj(FF) {
          const jF = FF.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return jF ? jF[1] : null
        }

        function Rj(FF) {
          let {
            colour: jF
          } = FF;
          return (0, lF.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: jF
            },
            "aria-hidden": "true"
          })
        }

        function Dj(FF) {
          const jF = [];
          let pF = 0;
          for (const HF of FF.matchAll(yj)) jF.push(FF.slice(pF, HF.index), (0, lF.jsx)(Rj, {
            colour: HF[0]
          }), HF[0]), pF = HF.index + HF[0].length;
          return jF.push(FF.slice(pF)), jF
        }

        function hj(FF) {
          let {
            href: jF,
            children: pF
          } = FF;
          const oF = (0, HF.useContext)(lj);
          if (jF.startsWith("#")) {
            const FF = UF(jF);
            if (FF) return (0, lF.jsx)(WF.d, {
              to: GF(oF, FF.page, FF.anchor),
              children: (0, lF.jsx)(Zj.Provider, {
                value: !0,
                children: pF
              })
            })
          }
          return (0, lF.jsx)("a", {
            href: jF,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, lF.jsx)(Zj.Provider, {
              value: !0,
              children: pF
            })
          })
        }

        function bj(FF) {
          let {
            code: jF
          } = FF;
          const pF = (0, HF.useContext)(lj);
          if ((0, HF.useContext)(Zj)) return (0, lF.jsx)("code", {
            className: "DocsInlineCode",
            children: jF
          });
          if (Kj().has(jF)) return (0, lF.jsx)(Qj, {
            type: jF
          });
          const oF = gj(jF);
          if (oF) return (0, lF.jsx)(WF.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: GF(pF, dF(oF.pageId), oF.anchor),
            children: jF
          });
          const vF = Jj(jF);
          return (0, lF.jsxs)("code", {
            className: "DocsInlineCode",
            children: [vF && (0, lF.jsx)(Rj, {
              colour: vF
            }), jF]
          })
        }

        function Oj(FF) {
          let {
            text: jF
          } = FF;
          const pF = [];
          let oF = 0;
          for (const HF of jF.matchAll(YF.d)) {
            HF.index > oF && pF.push(...Dj(jF.slice(oF, HF.index)));
            const [, FF, vF, WF, tF, KF] = HF;
            FF ? pF.push((0, lF.jsx)(bj, {
              code: (0, YF.l)(FF, vF)
            })) : WF ? pF.push((0, lF.jsx)("strong", {
              children: (0, lF.jsx)(Oj, {
                text: WF
              })
            })) : pF.push((0, lF.jsx)(hj, {
              href: KF,
              children: (0, lF.jsx)(Oj, {
                text: tF
              })
            })), oF = HF.index + HF[0].length
          }
          return oF < jF.length && pF.push(...Dj(jF.slice(oF))), (0, lF.jsx)(lF.Fragment, {
            children: pF.map(((FF, jF) => (0, lF.jsx)(HF.Fragment, {
              children: FF
            }, jF)))
          })
        }
        const Yj = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Xj = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Qj(FF) {
          let {
            type: jF
          } = FF;
          const pF = Kj(),
            oF = [];
          for (const HF of jF.trim().matchAll(Yj)) {
            const [FF, jF, vF, WF, tF] = HF;
            jF ? oF.push((0, lF.jsx)("span", {
              className: "DocsTypeString",
              children: FF
            })) : vF && pF.has(vF) ? oF.push((0, lF.jsx)(Tj, {
              name: vF,
              definition: pF.get(vF)
            })) : vF ? oF.push((0, lF.jsx)("span", {
              className: Xj.has(vF) ? "DocsTypeKeyword" : "DocsTypeName",
              children: FF
            })) : WF ? oF.push((0, lF.jsx)("span", {
              className: "DocsTypeNumber",
              children: FF
            })) : tF ? oF.push(" ") : oF.push((0, lF.jsx)("span", {
              className: "DocsTypePunctuation",
              children: FF
            }))
          }
          return (0, lF.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: oF.map(((FF, jF) => (0, lF.jsx)(HF.Fragment, {
              children: FF
            }, jF)))
          })
        }
        const mj = 480,
          Ij = 6;
        let Mj = 0;

        function Tj(FF) {
          let {
            name: jF,
            definition: pF
          } = FF;
          const oF = (0, HF.useContext)(lj),
            vF = zj[jF],
            tF = (0, HF.useRef)(null),
            KF = (0, HF.useRef)(null),
            CF = (0, HF.useRef)(null),
            [qF, gF] = (0, HF.useState)(!1),
            [iF, sF] = (0, HF.useState)(null),
            yF = (0, HF.useRef)(),
            JF = (0, HF.useContext)(sj),
            [RF] = (0, HF.useState)((() => "DocsTypePopover-" + Mj++)),
            DF = () => {
              clearTimeout(yF.current), gF(!0)
            },
            hF = () => {
              clearTimeout(yF.current), yF.current = setTimeout((() => {
                gF(!1)
              }), 120)
            };
          return (0, HF.useEffect)((() => {
            if (!qF) return;
            const FF = FF => {
              if ("Escape" === FF.key) {
                var jF, pF;
                if (null !== (jF = KF.current) && void 0 !== jF && jF.contains(document.activeElement)) null === (pF = tF.current) || void 0 === pF || pF.focus();
                gF(!1)
              }
            };
            return document.addEventListener("keydown", FF), () => {
              document.removeEventListener("keydown", FF)
            }
          }), [qF]), (0, HF.useEffect)((() => () => {
            clearTimeout(yF.current)
          }), []), (0, HF.useLayoutEffect)((() => {
            if (!qF || !tF.current || !KF.current) return void sF(null);
            const FF = tF.current.getBoundingClientRect(),
              jF = KF.current.offsetHeight,
              pF = Math.min(mj, window.innerWidth - 32),
              HF = Math.min(Math.max(16, FF.left), window.innerWidth - pF - 16),
              oF = FF.bottom + Ij + jF < window.innerHeight;
            sF({
              left: HF,
              top: oF ? FF.bottom + Ij : Math.max(16, FF.top - Ij - jF)
            })
          }), [qF]), (0, lF.jsxs)(lF.Fragment, {
            children: [(0, lF.jsx)("button", {
              type: "button",
              ref: tF,
              className: "DocsTypeLink",
              "aria-expanded": qF,
              "aria-describedby": qF ? RF : void 0,
              onMouseEnter: DF,
              onMouseLeave: hF,
              onFocus: DF,
              onBlur: hF,
              onKeyDown: FF => {
                "Tab" === FF.key && !FF.shiftKey && CF.current && (FF.preventDefault(), CF.current.focus())
              },
              onClick: DF,
              children: jF
            }), qF && (0, zF.createPortal)((0, lF.jsxs)("span", {
              ref: KF,
              id: RF,
              className: "DocsTypePopover",
              role: "tooltip",
              style: iF ? {
                left: iF.left,
                top: iF.top,
                maxWidth: mj
              } : {
                visibility: "hidden"
              },
              onMouseEnter: DF,
              onMouseLeave: hF,
              onFocus: DF,
              onBlur: hF,
              children: [(0, lF.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, lF.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: jF
                }), vF && (0, lF.jsxs)(WF.d, {
                  ref: CF,
                  className: "DocsTypePopoverLink",
                  to: GF(oF, dF(vF)),
                  onClick: () => {
                    gF(!1)
                  },
                  onKeyDown: FF => {
                    if ("Tab" === FF.key) {
                      var jF;
                      if (FF.preventDefault(), FF.shiftKey || !tF.current || ! function(FF, jF) {
                          const pF = [...document.querySelectorAll(ij.c)],
                            HF = pF.slice(pF.indexOf(FF) + 1).find((FF => FF.getClientRects().length > 0 && !(null !== jF && void 0 !== jF && jF.contains(FF))));
                          return null === HF || void 0 === HF || HF.focus(), void 0 !== HF
                        }(tF.current, KF.current)) null === (jF = tF.current) || void 0 === jF || jF.focus();
                      FF.shiftKey || gF(!1)
                    }
                  },
                  children: [dF(vF).title, (0, lF.jsx)(ZF, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, lF.jsx)(OF, {
                lang: "ts",
                code: pF,
                compact: !0
              })]
            }), null !== JF && void 0 !== JF ? JF : document.body)]
          })
        }
        var Lj = pF(182),
          xj = pF(6043),
          fj = pF(6053),
          aj = pF(6055);
        const Vj = {
          progressBar: {
            ZH: 30,
            yH: .075,
            JH: 5,
            RH: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            DH: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            bH: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            OH: !0,
            scale: 3,
            rotation: 15,
            YH: !1
          },
          gravityBar: {
            ZH: 30,
            QH: .25,
            mH: 3,
            IH: .8,
            gravity: 1,
            TH: 1.5,
            xH: 8,
            fH: 4,
            RH: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            VH: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            dH: 5,
            nH: 1200,
            BH: .15,
            AH: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Ej = pF(344),
          dj = pF(2281);

        function nj(FF) {
          return FF.startsWith("fa-")
        }
        const Bj = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Aj = {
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

        function Uj(FF) {
          return "string" === typeof FF ? "text" : "entityName" in FF || "translationKey" in FF ? "other" : (0, Ej.zb)(FF) ? "progressBar" : (0, Ej.vb)(FF) ? "keyBinding" : "icon" in FF ? "icon" : "str" in FF && "string" === typeof FF.str ? "text" : "other"
        }
        const ej = [{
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
          Gj = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...ej],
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
                options: dj.n
              },
              isRequired: !0
            }, ...ej],
            other: []
          };

        function Sj(FF) {
          return "string" === typeof FF ? {
            str: FF
          } : FF
        }

        function wj(FF, jF) {
          let pF = Sj(FF);
          for (const HF of jF) pF = pF && "object" === typeof pF ? pF[HF] : void 0;
          return pF
        }

        function cj(FF, jF, pF) {
          const HF = (FF, oF) => {
            var vF;
            const WF = jF[oF],
              tF = {
                ...FF
              };
            if (oF === jF.length - 1) return void 0 === pF ? delete tF[WF] : tF[WF] = pF, tF;
            const KF = HF(null !== (vF = FF[WF]) && void 0 !== vF ? vF : {}, oF + 1);
            return 0 === Object.keys(KF).length ? delete tF[WF] : tF[WF] = KF, tF
          };
          return function(FF) {
            const jF = Object.keys(FF);
            return "string" === typeof FF.str && 1 === jF.length ? FF.str : FF
          }(HF(Sj(FF), 0))
        }

        function uj(FF, jF) {
          const pF = Uj(FF),
            HF = Gj[pF].find((FF => FF.path.join(".") === jF.join("."))),
            oF = null !== HF && void 0 !== HF && HF.isRequired && "other" !== pF ? wj(Aj[pF], jF) : void 0;
          return cj(FF, jF, oF)
        }

        function rj(FF) {
          switch (Uj(FF)) {
            case "text":
              return String(wj(FF, ["str"]));
            case "icon":
              return String(wj(FF, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(wj(FF,["progress"])))}%`;
            case "keyBinding":
              return String(wj(FF, ["action"]));
            case "other":
              return JSON.stringify(FF)
          }
        }
        const kj = /^[A-Za-z_$][\w$]*$/;

        function Pj(FF) {
          if (Array.isArray(FF)) return `[${FF.map(Pj).join(", ")}]`;
          if (FF && "object" === typeof FF) {
            const jF = Object.entries(FF).map((FF => {
              let [jF, pF] = FF;
              return `${kj.test(jF)?jF:JSON.stringify(jF)}: ${Pj(pF)}`
            }));
            return 0 === jF.length ? "{}" : `{ ${jF.join(", ")} }`
          }
          return JSON.stringify(FF)
        }

        function Nj(FF) {
          const jF = FF.map(Pj),
            pF = `[${jF.join(", ")}]`;
          return pF.length <= 60 ? pF : `[\n${jF.map((FF=>`    ${FF},`)).join("\n")}\n]`
        }
        const Fp = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function jp(FF) {
          let jF = "";
          for (let oF = 0; oF < FF.length; oF++) {
            const vF = FF[oF];
            if ("\\" === vF) {
              var pF;
              const HF = null !== (pF = FF[oF + 1]) && void 0 !== pF ? pF : "";
              jF += "'" === HF ? "'" : vF + HF, oF++
            } else if ('"' === vF) jF += '\\"';
            else {
              var HF;
              jF += null !== (HF = Fp[vF]) && void 0 !== HF ? HF : vF
            }
          }
          return `"${jF}"`
        }

        function pp(FF) {
          if ("string" === typeof FF) return !0;
          if (!FF || "object" !== typeof FF || Array.isArray(FF)) return !1;
          const jF = FF;
          return "ProgressBar" === jF.type ? "number" === typeof jF.progress : "StyledKeyBinding" === jF.type ? dj.n.includes(jF.action) : "string" === typeof jF.icon || "string" === typeof jF.str || "string" === typeof jF.entityName || "string" === typeof jF.translationKey
        }

        function Hp(FF) {
          let jF;
          try {
            jF = function(FF) {
              let jF = "",
                pF = "",
                HF = 0;
              const oF = () => {
                jF += pF.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), pF = ""
              };
              for (; HF < FF.length;) {
                const vF = FF.slice(HF).search(/["'`]|\/\//);
                if (-1 === vF) {
                  pF += FF.slice(HF);
                  break
                }
                pF += FF.slice(HF, HF + vF);
                const WF = HF + vF,
                  tF = FF[WF];
                if ("/" === tF) {
                  const jF = FF.indexOf("\n", WF);
                  HF = -1 === jF ? FF.length : jF;
                  continue
                }
                if (oF(), "`" === tF) throw new Error("Use quotes rather than template strings.");
                let KF = WF + 1;
                for (; KF < FF.length && FF[KF] !== tF;) KF += "\\" === FF[KF] ? 2 : 1;
                if (KF >= FF.length) throw new Error("A string is missing its closing quote.");
                const zF = FF.slice(WF + 1, KF);
                jF += jp(zF), HF = KF + 1
              }
              return oF(), JSON.parse(jF)
            }(FF.trim())
          } catch (HF) {
            return {
              parts: null,
              error: HF instanceof SyntaxError ? "This isn't a valid array yet." : HF.message
            }
          }
          if (!Array.isArray(jF)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const pF = jF.findIndex((FF => !pp(FF)));
          return -1 !== pF ? {
            parts: null,
            error: `Part ${pF+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: jF,
            error: null
          }
        }
        const op = 1 / Lj.i.clientTicksPerSecond,
          vp = 700,
          Wp = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          tp = {
            progressBar: Vj.progressBar.DH,
            timedClick: Vj.timedClick.icon,
            gravityBar: Vj.gravityBar.icon,
            precisionBar: Vj.precisionBar.icon,
            rhythmClick: Vj.rhythmClick.icon
          };

        function Kp(FF) {
          let {
            type: jF
          } = FF;
          const [pF, oF] = (0, HF.useState)("ready"), [WF, tF] = (0, HF.useState)(1), [KF, zF] = (0, HF.useState)(!0), CF = (0, HF.useRef)(null), qF = (0, HF.useRef)(null), gF = (0, HF.useRef)(null), iF = (0, HF.useRef)(new Set), sF = (0, HF.useRef)(!1), yF = tp[jF], JF = (0, HF.useMemo)((() => ({
            getState: () => {
              var FF, jF;
              return null !== (FF = null === (jF = gF.current) || void 0 === jF ? void 0 : jF.getState()) && void 0 !== FF ? FF : Wp
            },
            onFrame: FF => (iF.current.add(FF), () => {
              iF.current.delete(FF)
            })
          })), []);
          (0, HF.useEffect)((() => {
            const FF = CF.current,
              jF = qF.current;
            if (!FF || !jF) return;
            const pF = new ResizeObserver((() => {
              tF(FF.clientWidth / Math.max(1, jF.offsetWidth))
            }));
            return pF.observe(FF), () => {
              pF.disconnect()
            }
          }), []), (0, HF.useEffect)((() => {
            var FF;
            if ("playing" !== pF) return;
            let HF = !1;
            const vF = new aj.f[jF](Vj[jF], (FF => {
              HF = !0, zF(!1), oF(FF ? "succeeded" : "failed")
            }), (() => {}));
            gF.current = vF;
            let WF = 0,
              tF = performance.now(),
              KF = requestAnimationFrame((function FF(jF) {
                for (WF += Math.min(.25, (jF - tF) / 1e3), tF = jF; WF >= op && !HF;) WF -= op, vF.handleTick(op);
                for (const pF of iF.current) pF();
                HF || (KF = requestAnimationFrame(FF))
              }));
            return null === (FF = CF.current) || void 0 === FF || FF.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(KF), vF.tearDown(), gF.current = null, sF.current = !1
            }
          }), [pF, jF]), (0, HF.useEffect)((() => {
            if (KF) return;
            const FF = setTimeout((() => {
              zF(!0)
            }), vp);
            return () => {
              clearTimeout(FF)
            }
          }), [KF]);
          const RF = FF => {
            var jF;
            "playing" === pF && sF.current !== FF && (sF.current = FF, null === (jF = gF.current) || void 0 === jF || jF.handleMouseInput(FF))
          };
          return (0, lF.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, lF.jsxs)("div", {
              ref: CF,
              className: vF()("DocsQteStage", {
                Playing: "playing" === pF
              }),
              tabIndex: "playing" === pF ? 0 : -1,
              role: "playing" === pF ? "button" : void 0,
              "aria-label": "playing" === pF ? `${jF} quick time event: click or press Space` : void 0,
              onPointerDown: FF => {
                0 === FF.button && RF(!0)
              },
              onPointerUp: () => {
                RF(!1)
              },
              onPointerLeave: () => {
                RF(!1)
              },
              onPointerCancel: () => {
                RF(!1)
              },
              onKeyDown: FF => {
                "playing" !== pF || " " !== FF.key && "Enter" !== FF.key || (FF.preventDefault(), RF(!0))
              },
              onKeyUp: FF => {
                "playing" !== pF || " " !== FF.key && "Enter" !== FF.key || RF(!1)
              },
              children: [(0, lF.jsx)("div", {
                ref: qF,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${WF})`
                },
                children: "playing" === pF && (0, lF.jsx)(fj.b.Provider, {
                  value: JF,
                  children: (0, lF.jsx)(xj.d, {
                    qte: {
                      type: jF,
                      parameters: Vj[jF]
                    }
                  })
                })
              }), "playing" !== pF && (0, lF.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== pF && (0, lF.jsxs)("div", {
                  className: vF()("DocsQteResult", "succeeded" === pF ? "Succeeded" : "Failed"),
                  children: [(0, lF.jsx)(ZF, {
                    name: "succeeded" === pF ? "check" : "cross",
                    isTinted: !0
                  }), (0, lF.jsx)("span", {
                    children: "succeeded" === pF ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, lF.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !KF,
                  onClick: () => {
                    oF("playing")
                  },
                  children: [(0, lF.jsx)(ZF, {
                    name: "ready" === pF ? "play" : "replay"
                  }), (0, lF.jsx)("span", {
                    children: "ready" === pF ? `Try ${jF}` : "Play again"
                  })]
                })]
              })]
            }), yF && !nj(yF) && (0, lF.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, lF.jsx)("code", {
                children: yF
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function zp(FF) {
          let {
            level: jF,
            text: pF,
            anchor: HF,
            className: oF
          } = FF;
          const WF = `h${Math.min(jF,6)}`;
          return (0, lF.jsxs)(WF, {
                id: HF,
                className: vF()("DocsHeading", oF),
                children: [(0, lF.jsx)(Oj, {
                      text: pF
                    }), (0, lF.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${HF}`,
                        "aria-label": `Link to ${pF.replace(/`/g,"")}`,children:"#"})]})}function Cp(FF){let{items:jF,ordered:pF}=FF;const HF=pF?"ol":"ul";return(0,lF.jsx)(HF,{className:"DocsList",children:jF.map(((FF,jF)=>(0,lF.jsxs)("li",{children:[(0,lF.jsx)(Oj,{text:FF.text}),FF.children.length>0&&(0,lF.jsx)(Cp,{items:FF.children,ordered:pF})]},jF)))})}function qp(FF){const jF=FF[0],pF="paragraph"===(null===jF||void 0===jF?void 0:jF.kind)?jF.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(pF)?"warning":/^\*\*(tip|prefer)/.test(pF)?"tip":"note"}function gp(FF){let{block:jF}=FF;switch(jF.kind){case"heading":return(0,lF.jsx)(zp,{level:jF.level,text:jF.text,anchor:jF.anchor});case"paragraph":return(0,lF.jsx)("p",{children:(0,lF.jsx)(Oj,{text:jF.text})});case"code":{const FF="ts"===jF.lang?function(FF){const jF=FF.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return jF&&Object.hasOwn(Vj,jF[1])?jF[1]:null}(jF.code):null;return(0,lF.jsxs)(lF.Fragment,{children:[(0,lF.jsx)(OF,{code:jF.code,lang:jF.lang}),FF&&(0,lF.jsx)(Kp,{type:FF})]})}case"table":return(0,lF.jsx)("div",{className:"DocsTableScroll",children:(0,lF.jsxs)("table",{className:"DocsTable",children:[(0,lF.jsx)("thead",{children:(0,lF.jsx)("tr",{children:jF.header.map(((FF,jF)=>(0,lF.jsx)("th",{children:(0,lF.jsx)(Oj,{text:FF})},jF)))})}),(0,lF.jsx)("tbody",{children:jF.rows.map(((FF,jF)=>(0,lF.jsx)("tr",{children:FF.map(((FF,jF)=>(0,lF.jsx)("td",{children:(0,lF.jsx)(Oj,{text:FF})},jF)))},jF)))})]})});case"list":return(0,lF.jsx)(Cp,{items:jF.items,ordered:jF.ordered});case"quote":return(0,lF.jsx)("aside",{className:vF()("DocsCallout",qp(jF.blocks)),children:(0,lF.jsx)(ip,{blocks:jF.blocks})});case"rule":return(0,lF.jsx)("hr",{className:"DocsRule"})}}function ip(FF){let{blocks:jF}=FF;return(0,lF.jsx)(lF.Fragment,{children:jF.map(((FF,jF)=>(0,lF.jsx)(gp,{block:FF},jF)))})}var lp=pF(6022),sp=pF(6030);function Zp(FF){return"blocks"===FF||"items"===FF}const yp=new Map;function Jp(FF){let jF=yp.get(FF);return jF||(jF=function(FF){const jF={entries:[],legend:[],notes:[],examples:[]};let pF=!1;for(const vF of FF.split(/\r?\n/).slice(1)){if(vF.startsWith("#")){const FF=vF.replace(/^# ?/,""),HF=FF.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);HF?jF.legend.push({code:HF[1],meaning:HF[2],usage:HF[3].trim()}):/^Examples:/.test(FF.trim())?pF=!0:pF&&FF.trim()?jF.examples.push(FF.trim()):FF.trim()&&!/^\s/.test(FF)&&jF.notes.push(FF.trim());continue}const FF=vF.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var HF,oF;FF&&jF.entries.push({name:FF[1],variants:null!==(HF=null===(oF=FF[2])||void 0===oF?void 0:oF.split(","))&&void 0!==HF?HF:[]})}return jF}("blocks"===FF?lp:sp),yp.set(FF,jF)),jF}function Rp(FF){let{className:jF,value:pF,placeholder:HF,label:oF,onChange:vF,count:WF,children:tF}=FF;return(0,lF.jsxs)("div",{className:jF,children:[(0,lF.jsx)(ZF,{name:"magnifying-glass"}),(0,lF.jsx)("input",{type:"search",value:pF,placeholder:HF,"aria-label":oF,onChange:FF=>{vF(FF.target.value)}}),tF,WF&&(0,lF.jsxs)("span",{className:"DocsFilterCount",children:[WF.visible," of ",WF.total]})]})}var Dp=pF(1550);function hp(FF){const jF=FF.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return jF?jF[2]:null}function bp(FF){return"paragraph"===FF.kind&&""===FF.text.trim()}function Op(FF){const jF={name:FF.heading.text,description:[],params:[],returns:null};let pF="description";for(const oF of FF.blocks)if(!bp(oF))if("heading"===oF.kind&&/^Parameters:?$/.test(oF.text))pF="params";else if("heading"===oF.kind&&/^Returns:?$/.test(oF.text))pF="returns",jF.returns={type:"",description:[]};else if("params"!==pF||"table"!==oF.kind){if("returns"===pF&&"paragraph"===oF.kind&&""===jF.returns.type){const FF=hp(oF.text);if(null!==FF){jF.returns.type=FF.replaceAll("\\|","|");continue}}"returns"===pF?jF.returns.description.push(oF):jF.description.push(oF)}else for(const[FF,pF,vF]of oF.rows){var HF;jF.params.push({name:FF,type:null!==(HF=hp(pF))&&void 0!==HF?HF:pF,description:null!==vF&&void 0!==vF?vF:""})}return jF}const Yp=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Xp(FF){return FF.filter((FF=>!bp(FF)))}const Qp=/^[\w][\w .'&!:()-]*$/,mp=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Ip(FF){var jF;if("code"===FF.kind&&"text"===FF.lang){const jF=FF.code.split("\n").map((FF=>FF.trim())).filter(Boolean);return jF.length>0&&jF.every((FF=>Qp.test(FF)))?jF.map((FF=>({name:FF}))):null}return"paragraph"===FF.kind&&mp.test(FF.text.trim())?[...FF.text.matchAll(/`([ ^ `]+)` / g)].flatMap((FF => FF[1].split(/,\s*/).map((FF => ({
                              name: FF.trim()
                            }))))): "table" === FF.kind && null !== (jF = FF.header[0]) && void 0 !== jF && jF.startsWith("Song") ? FF.rows.map((FF => {
                              let [jF, pF] = FF;
                              return {
                                name: jF.replace(/`/g, ""),
                                caption: pF
                              }
                            })) : null
                          }

                          function Mp(FF) {
                            const jF = [];
                            for (const pF of FF) {
                              const FF = Ip(pF),
                                HF = jF.at(-1),
                                oF = "table" === pF.kind;
                              FF ? "names" === (null === HF || void 0 === HF ? void 0 : HF.kind) && HF.isSongs === oF ? HF.names.push(...FF) : jF.push({
                                kind: "names",
                                names: FF,
                                isSongs: oF
                              }) : jF.push({
                                kind: "block",
                                block: pF
                              })
                            }
                            return jF
                          }
                          const Tp = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Lp(FF, jF) {
                            return `${Tp[FF]}-${(0,YF.q)(jF)}`
                          }
                          const xp = new WeakMap;

                          function fp(FF, jF, pF) {
                            let HF = xp.get(jF);
                            if (!HF) {
                              HF = new Map;
                              const pF = new Set;
                              for (const oF of (0, YF.r)(jF)) {
                                const jF = Mp(Xp(oF.blocks)).map((jF => {
                                  if ("block" === jF.kind) return jF;
                                  return {
                                    kind: "names",
                                    names: jF.names.map((jF => {
                                      var HF, vF;
                                      const WF = Lp(FF, jF.name);
                                      let tF = WF;
                                      for (let FF = 2; pF.has(tF); FF++) tF = `${WF}-${FF}`;
                                      return pF.add(tF), {
                                        ...jF,
                                        anchor: tF,
                                        heading: null !== (HF = null === (vF = oF.heading) || void 0 === vF ? void 0 : vF.text) && void 0 !== HF ? HF : ""
                                      }
                                    })),
                                    isSongs: jF.isSongs
                                  }
                                }));
                                HF.set(oF.blocks, jF)
                              }
                              xp.set(jF, HF)
                            }
                            const oF = HF.get(pF);
                            if (!oF) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return oF
                          }
                          const ap = "/textures/docs/skinPreviews",
                            Vp = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Ep = pF(3106),
                            dp = pF(3120);

                          function np(FF) {
                            return Object.hasOwn(Ep.h, FF) ? Ep.h[FF] : null
                          }
                          const Bp = {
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
                            blendMode: dp.g.Standard
                          };

                          function Ap(FF, jF, pF) {
                            return jF + (pF - jF) * FF()
                          }

                          function Up(FF, jF, pF) {
                            return FF + (jF - FF) * pF
                          }

                          function ep(FF) {
                            return FF.length > 0 && "timeFraction" in FF[0]
                          }

                          function Gp(FF, jF) {
                            if (0 === FF.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!ep(FF.colorGradients)) {
                              const pF = FF.colorGradients,
                                {
                                  color: HF
                                } = pF[Math.floor(jF() * pF.length) % pF.length];
                              return [{
                                at: 0,
                                colour: [HF[0] / 255, HF[1] / 255, HF[2] / 255, 1]
                              }]
                            }
                            return [...FF.colorGradients].sort(((FF, jF) => FF.timeFraction - jF.timeFraction)).map((FF => {
                              var pF, HF, oF;
                              const vF = FF.minColor,
                                WF = null !== (pF = FF.maxColor) && void 0 !== pF ? pF : vF,
                                tF = jF(),
                                KF = [Up(vF[0], WF[0], tF) / 255, Up(vF[1], WF[1], tF) / 255, Up(vF[2], WF[2], tF) / 255, Up(null !== (HF = vF[3]) && void 0 !== HF ? HF : 1, null !== (oF = WF[3]) && void 0 !== oF ? oF : 1, tF)];
                              return {
                                at: FF.timeFraction,
                                colour: KF
                              }
                            }))
                          }

                          function Sp(FF, jF, pF, HF) {
                            const oF = Ap(HF, FF.minEmitPower, FF.maxEmitPower),
                              vF = jF => Ap(HF, Math.min(FF.dir1[jF], FF.dir2[jF]), Math.max(FF.dir1[jF], FF.dir2[jF])) * oF,
                              WF = [...FF.velocityGradients].sort(((FF, jF) => FF.timeFraction - jF.timeFraction)).map((FF => ({
                                at: FF.timeFraction,
                                factor: Ap(HF, FF.factor, FF.factor2)
                              })));
                            return {
                              pos: [Ap(HF, jF[0], pF[0]), Ap(HF, jF[1], pF[1]), Ap(HF, jF[2], pF[2])],
                              dir: [vF(0), vF(1), vF(2)],
                              age: 0,
                              life: Ap(HF, FF.minLifeTime, FF.maxLifeTime),
                              size: Ap(HF, FF.minSize, FF.maxSize),
                              colours: Gp(FF, HF),
                              velocityFactors: WF
                            }
                          }

                          function wp(FF, jF, pF, HF) {
                            if (jF < FF[0].at) return pF(Math.min(1, FF.length - 1));
                            for (let oF = 0; oF < FF.length - 1; oF++)
                              if (jF <= FF[oF + 1].at) {
                                const vF = FF[oF + 1].at - FF[oF].at;
                                return HF(pF(oF), pF(oF + 1), vF > 0 ? (jF - FF[oF].at) / vF : 1)
                              } return pF(FF.length - 1)
                          }

                          function cp(FF) {
                            return wp(FF.colours, FF.age / FF.life, (jF => FF.colours[jF].colour), ((FF, jF, pF) => [Up(FF[0], jF[0], pF), Up(FF[1], jF[1], pF), Up(FF[2], jF[2], pF), Up(FF[3], jF[3], pF)]))
                          }

                          function rp(FF, jF, pF) {
                            if (FF.age += pF, FF.age >= FF.life) return !1;
                            const HF = function(FF) {
                              return 0 === FF.velocityFactors.length ? 1 : wp(FF.velocityFactors, FF.age / FF.life, (jF => FF.velocityFactors[jF].factor), Up)
                            }(FF) * pF;
                            for (let vF = 0; vF < 3; vF++) {
                              var oF;
                              FF.pos[vF] += FF.dir[vF] * HF, FF.dir[vF] += (null !== (oF = jF[vF]) && void 0 !== oF ? oF : 0) * pF
                            }
                            return !0
                          }

                          function kp(FF) {
                            return String(Math.round(1e6 * FF) / 1e6)
                          }

                          function Pp(FF) {
                            return `[${FF.map(kp).join(", ")}]`
                          }

                          function Np(FF, jF) {
                            const pF = `${jF}    `;
                            return `[\n${(ep(FF)?FF.map((FF=>{const jF=[`${pF}    timeFraction: ${kp(FF.timeFraction)},`,`${pF}    minColor: ${Pp(FF.minColor)},`];return FF.maxColor&&jF.push(`${pF}    maxColor: ${Pp(FF.maxColor)},`),`${pF}{\n${jF.join("\n")}\n${pF}},`})):FF.map((FF=>`
                            $ {
                              pF
                            } {
                              color: $ {
                                Pp(FF.color)
                              }
                            }, `))).join("\n")}\n${jF}]`
                          }
                          const FH = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            jH = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const pH = .6;

                          function HH(FF, jF) {
                            return `${jF?"song":"sound"}:${FF}`
                          }
                          let oH = {
                              track: null,
                              volume: pH
                            },
                            vH = null,
                            WH = 0,
                            tH = 0;
                          const KH = new Set;

                          function zH(FF) {
                            oH = {
                              ...oH,
                              ...FF
                            }, KH.forEach((FF => {
                              FF()
                            }))
                          }

                          function CH(FF) {
                            oH.track && zH({
                              track: {
                                ...oH.track,
                                ...FF
                              }
                            })
                          }

                          function qH(FF) {
                            const [jF, pF] = (0, HF.useState)((() => FF(oH))), oF = (0, HF.useRef)(FF);
                            return oF.current = FF, (0, HF.useEffect)((() => {
                              const FF = () => {
                                pF((() => oF.current(oH)))
                              };
                              return KH.add(FF), FF(), () => {
                                KH.delete(FF)
                              }
                            }), []), jF
                          }

                          function gH() {
                            WH++;
                            const FF = vH;
                            vH = null, null === FF || void 0 === FF || FF.stop()
                          }

                          function iH(FF, jF) {
                            let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            gH();
                            const oF = WH,
                              {
                                track: vF
                              } = oH,
                              WF = vF && vF.name === FF && vF.isSong === jF ? vF.duration : 0;
                            tH = HF, zH({
                              track: {
                                name: FF,
                                isSong: jF,
                                status: "loading",
                                duration: WF
                              }
                            }), Promise.all([pF.e(267), pF.e(297)]).then((() => pF(42604))).then((pF => {
                              let {
                                playDocsSound: vF
                              } = pF;
                              oF === WH && (vH = vF(FF, jF, oH.volume, HF, {
                                onPlay: FF => {
                                  oF === WH && CH({
                                    status: "playing",
                                    duration: FF
                                  })
                                },
                                onEnd: FF => {
                                  var jF, pF;
                                  oF === WH && (vH = null, FF ? zH({
                                    track: null
                                  }) : (tH = null !== (jF = null === (pF = oH.track) || void 0 === pF ? void 0 : pF.duration) && void 0 !== jF ? jF : 0, CH({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((jF => {
                              console.error(`Could not play docs sound ${FF}`, jF), oF === WH && zH({
                                track: null
                              })
                            }))
                          }

                          function lH() {
                            const {
                              track: FF
                            } = oH;
                            if (!FF) return;
                            if ("playing" === FF.status && vH) return tH = vH.LJ(), vH.pause(), void CH({
                              status: "paused"
                            });
                            if ("loading" === FF.status) return gH(), void CH({
                              status: "paused"
                            });
                            if (vH) return void vH.resume();
                            const jF = FF.duration > 0 && tH >= FF.duration - .05;
                            iH(FF.name, FF.isSong, jF ? 0 : tH)
                          }

                          function sH() {
                            var FF;
                            return vH && "playing" === (null === (FF = oH.track) || void 0 === FF ? void 0 : FF.status) ? vH.LJ() : tH
                          }

                          function ZH(FF) {
                            var jF;
                            null === (jF = vH) || void 0 === jF || jF.setVolume(FF), zH({
                              volume: FF
                            })
                          }

                          function yH() {
                            gH(), tH = 0, zH({
                              track: null
                            })
                          }
                          const JH = (0, HF.createContext)(null);
                          let RH = null;

                          function DH() {
                            const [FF, jF] = (0, HF.useState)(null);
                            return (0, HF.useEffect)((() => {
                              let FF = !1;
                              return RH ??= Promise.all([pF.e(89), pF.e(93), pF.e(90), pF.e(91), pF.e(92), pF.e(219), pF.e(38), pF.e(272)]).then((() => pF(42602))), RH.then((pF => {
                                FF || jF(pF)
                              }), (FF => {
                                console.error("Could not load the docs gallery's textures", FF), RH = null
                              })), () => {
                                FF = !0
                              }
                            }), []), FF
                          }
                          const hH = 24,
                            bH = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function OH(FF, jF) {
                            const pF = "skins" === FF ? function(FF, jF) {
                              const pF = Vp.find((jF => FF.startsWith(jF.heading)));
                              return pF ? function(FF, jF) {
                                return `${FF}-${jF}`
                              }(pF.prefix, jF) : null
                            }(jF.heading, jF.name) : null;
                            return null === pF ? null : `${ap}/${pF}.webp`
                          }

                          function YH(FF) {
                            let {
                              kind: jF,
                              entry: pF,
                              assets: oF,
                              renderedUrl: WF
                            } = FF;
                            const {
                              name: tF
                            } = pF, [KF, zF] = (0, HF.useState)(!1);
                            if ("icons" === jF && nj(tF)) return (0, lF.jsx)(Dp.e, {
                              className: "DocsTileIcon",
                              name: tF
                            });
                            let CF = null;
                            var qF;
                            if ("icons" === jF) CF = null !== (qF = null === oF || void 0 === oF ? void 0 : oF.getIngameIconUrl(tF)) && void 0 !== qF ? qF : null;
                            else if ("particles" === jF) {
                              var gF, iF, sF;
                              CF = null !== (gF = null === oF || void 0 === oF ? void 0 : oF.getParticleTextureUrl(null !== (iF = null === (sF = np(tF)) || void 0 === sF ? void 0 : sF.texture) && void 0 !== iF ? iF : tF)) && void 0 !== gF ? gF : null
                            } else "skins" === jF && (CF = null !== WF && void 0 !== WF ? WF : bH.test(tF) ? `/textures/charSkins/previews/${tF}_preview.png` : null);
                            return !CF || KF ? (0, lF.jsx)(ZF, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === jF ? "person" : "image"
                            }) : (0, lF.jsx)("img", {
                              className: vF()("DocsTileImage", {
                                Pixelated: "skins" !== jF
                              }),
                              src: CF,
                              srcSet: CF === WF ? `${CF} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${CF}`), zF(!0)
                              }
                            })
                          }

                          function XH(FF) {
                            let {
                              entry: jF,
                              isSong: pF
                            } = FF;
                            const HF = qH((FF => {
                                let {
                                  track: HF
                                } = FF;
                                return (null === HF || void 0 === HF ? void 0 : HF.name) === jF.name && HF.isSong === pF ? HF.status : null
                              })),
                              oF = null !== HF && "paused" !== HF;
                            return (0, lF.jsxs)("button", {
                              type: "button",
                              id: jF.anchor,
                              className: vF()("DocsSoundTile", {
                                Playing: oF
                              }),
                              "data-docs-track": HH(jF.name, pF),
                              "aria-label": oF ? `Pause ${jF.name}` : `Play ${jF.name}`,
                              onClick: () => {
                                null !== HF ? lH() : iH(jF.name, pF)
                              },
                              children: [(0, lF.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, lF.jsx)(ZF, {
                                  name: oF ? "pause" : "play"
                                })
                              }), (0, lF.jsx)("code", {
                                className: "DocsSoundName",
                                children: jF.name
                              }), jF.caption && (0, lF.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: jF.caption
                              })]
                            })
                          }

                          function QH(FF) {
                            let {
                              kind: jF,
                              names: pF,
                              isSongs: oF
                            } = FF;
                            const WF = DH(),
                              [tF, KF] = JF(),
                              zF = !1 === (null === tF || void 0 === tF ? void 0 : tF.failed) ? tF.text : null,
                              CF = (0, HF.useContext)(JH),
                              [qF, gF] = (0, HF.useState)(""),
                              iF = qF.trim().toLowerCase(),
                              sF = iF ? pF.filter((FF => FF.name.toLowerCase().includes(iF))) : pF;
                            return (0, lF.jsxs)("div", {
                              className: "DocsGallery",
                              children: [pF.length > hH && (0, lF.jsx)(Rp, {
                                className: "DocsGalleryFilter",
                                value: qF,
                                placeholder: `Filter ${pF.length} names\u2026`,
                                label: "Filter names",
                                onChange: gF,
                                count: iF ? {
                                  visible: sF.length,
                                  total: pF.length
                                } : null
                              }), (0, lF.jsx)("div", {
                                className: vF()("DocsGalleryGrid", `Kind-${jF}`, {
                                  Songs: oF
                                }),
                                children: sF.map((FF => {
                                  if ("sounds" === jF) return (0, lF.jsx)(XH, {
                                    entry: FF,
                                    isSong: oF
                                  }, FF.anchor);
                                  if (CF && "particles" === jF && np(FF.name)) return (0, lF.jsxs)("button", {
                                    type: "button",
                                    id: FF.anchor,
                                    className: vF()("DocsTile Previewable", {
                                      Copied: zF === FF.name
                                    }),
                                    title: `Play "${FF.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      CF(FF.name), KF(FF.name)
                                    },
                                    children: [(0, lF.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, lF.jsx)(YH, {
                                        kind: jF,
                                        entry: FF,
                                        assets: WF,
                                        renderedUrl: null
                                      }), (0, lF.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, lF.jsx)(ZF, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, lF.jsx)("span", {
                                      className: "DocsTileName",
                                      children: zF === FF.name ? "Copied!" : FF.name
                                    })]
                                  }, FF.anchor);
                                  const pF = OH(jF, FF);
                                  return (0, lF.jsxs)("button", {
                                    type: "button",
                                    id: FF.anchor,
                                    className: vF()("DocsTile", {
                                      Copied: zF === FF.name
                                    }),
                                    title: `Copy "${FF.name}"`,
                                    onClick: () => {
                                      KF(FF.name)
                                    },
                                    children: [(0, lF.jsx)("span", {
                                      className: vF()("DocsTilePreview", {
                                        Rendered: null !== pF
                                      }),
                                      children: (0, lF.jsx)(YH, {
                                        kind: jF,
                                        entry: FF,
                                        assets: WF,
                                        renderedUrl: pF
                                      })
                                    }), (0, lF.jsx)("span", {
                                      className: "DocsTileName",
                                      children: zF === FF.name ? "Copied!" : FF.name
                                    })]
                                  }, FF.anchor)
                                }))
                              })]
                            })
                          }

                          function mH(FF) {
                            let {
                              kind: jF,
                              content: pF,
                              blocks: HF
                            } = FF;
                            return (0, lF.jsx)(lF.Fragment, {
                              children: fp(jF, pF, HF).map(((FF, pF) => "block" === FF.kind ? (0, lF.jsx)(gp, {
                                block: FF.block
                              }, pF) : (0, lF.jsx)(QH, {
                                kind: jF,
                                names: FF.names,
                                isSongs: FF.isSongs
                              }, pF)))
                            })
                          }
                          const IH = [{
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

                          function MH(FF) {
                            let {
                              cards: jF = IH,
                              label: pF = "Start here"
                            } = FF;
                            const oF = (0, HF.useContext)(lj);
                            return (0, lF.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": pF,
                              children: jF.map((FF => {
                                let {
                                  pageId: jF,
                                  countNoun: pF
                                } = FF;
                                const HF = dF(jF);
                                return (0, lF.jsxs)(WF.d, {
                                  to: GF(oF, HF),
                                  className: "DocsLandingCard",
                                  children: [(0, lF.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, lF.jsx)(ZF, {
                                      name: HF.icon
                                    })
                                  }), (0, lF.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: HF.title
                                  }), (0, lF.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: HF.summary
                                  }), pF && (0, lF.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [BF(HF).sections.length, " ", pF]
                                  })]
                                }, jF)
                              }))
                            })
                          }
                          const TH = 240;

                          function LH(FF) {
                            let {
                              faces: jF
                            } = FF;
                            return (0, lF.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, lF.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${jF.top}")`
                                }
                              }), (0, lF.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${jF.left}")`
                                }
                              }), (0, lF.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${jF.right}")`
                                }
                              })]
                            })
                          }

                          function xH(FF) {
                            let {
                              src: jF
                            } = FF;
                            const [pF, oF] = (0, HF.useState)(!1);
                            return pF ? null : (0, lF.jsx)("img", {
                              src: jF,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${jF}`), oF(!0)
                              }
                            })
                          }

                          function fH(FF) {
                            let {
                              kind: jF
                            } = FF;
                            const pF = Jp(jF),
                              oF = DH(),
                              WF = (0, tF.q)(),
                              [KF, zF] = (0, HF.useState)(""),
                              [CF, qF] = (0, HF.useState)(null),
                              [gF, iF] = (0, HF.useState)(TH),
                              [sF, yF] = (0, HF.useState)(null),
                              JF = (0, HF.useRef)(null),
                              DF = KF.trim().toLowerCase();
                            (0, HF.useEffect)((() => {
                              const FF = (0, YF.o)(WF.hash),
                                HF = pF.entries.find((pF => Lp(jF, pF.name) === FF));
                              if (HF) JF.current = HF.name, zF(HF.name), qF(null), yF(HF.name);
                              else if (null !== JF.current) {
                                const FF = JF.current;
                                JF.current = null, zF((jF => jF === FF ? "" : jF)), yF(null)
                              }
                            }), [pF, jF, WF.hash, WF.key]), (0, HF.useEffect)((() => {
                              var FF;
                              null !== sF && (null === (FF = document.getElementById(Lp(jF, sF))) || void 0 === FF || FF.scrollIntoView({
                                block: "center"
                              }))
                            }), [jF, sF]);
                            const hF = pF.entries.filter((FF => (!DF || FF.name.toLowerCase().includes(DF)) && (!CF || FF.variants.includes(CF))));
                            return (0, lF.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [pF.notes.length > 0 && (0, lF.jsx)("div", {
                                className: "DocsProse",
                                children: pF.notes.map((FF => (0, lF.jsx)("p", {
                                  children: FF
                                }, FF)))
                              }), pF.legend.length > 0 && (0, lF.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, lF.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, lF.jsx)("thead", {
                                    children: (0, lF.jsxs)("tr", {
                                      children: [(0, lF.jsx)("th", {
                                        children: "Code"
                                      }), (0, lF.jsx)("th", {
                                        children: "Variant"
                                      }), (0, lF.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, lF.jsx)("tbody", {
                                    children: pF.legend.map((FF => (0, lF.jsxs)("tr", {
                                      children: [(0, lF.jsx)("td", {
                                        children: (0, lF.jsx)("button", {
                                          type: "button",
                                          className: vF()("DocsVariantChip", {
                                            Active: CF === FF.code
                                          }),
                                          "aria-pressed": CF === FF.code,
                                          title: `Show only ${jF} with ${FF.meaning} variants`,
                                          onClick: () => {
                                            qF(CF === FF.code ? null : FF.code)
                                          },
                                          children: FF.code
                                        })
                                      }), (0, lF.jsx)("td", {
                                        children: FF.meaning
                                      }), (0, lF.jsx)("td", {
                                        children: (0, lF.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: FF.usage
                                        })
                                      })]
                                    }, FF.code)))
                                  })]
                                })
                              }), pF.examples.length > 0 && (0, lF.jsx)(OF, {
                                lang: "text",
                                code: pF.examples.join("\n")
                              }), (0, lF.jsx)(Rp, {
                                className: "DocsFilterBar",
                                value: KF,
                                placeholder: `Search ${pF.entries.length} ${jF}\u2026`,
                                label: `Search ${jF}`,
                                onChange: FF => {
                                  zF(FF), iF(TH)
                                },
                                count: DF || CF ? {
                                  visible: hF.length,
                                  total: pF.entries.length
                                } : null,
                                children: CF && (0, lF.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    qF(null)
                                  },
                                  children: [CF, " ", (0, lF.jsx)(ZF, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, lF.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: hF.slice(0, gF).map((FF => {
                                  const pF = "blocks" === jF ? null === oF || void 0 === oF ? void 0 : oF.getBlockFaces(FF.name) : null,
                                    HF = oF && !pF ? oF.getItemTextureUrl(FF.name) : null;
                                  return (0, lF.jsxs)("div", {
                                    id: Lp(jF, FF.name),
                                    className: vF()("DocsCatalogueTile", {
                                      Linked: FF.name === sF
                                    }),
                                    children: [(0, lF.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [pF && (0, lF.jsx)(LH, {
                                        faces: pF
                                      }), HF && (0, lF.jsx)(xH, {
                                        src: HF
                                      })]
                                    }), (0, lF.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: FF.name
                                    }), FF.variants.length > 0 && (0, lF.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: FF.variants.map((FF => (0, lF.jsx)("span", {
                                        children: FF
                                      }, FF)))
                                    }), (0, lF.jsx)(RF, {
                                      text: FF.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, FF.name)
                                }))
                              }), hF.length > gF && (0, lF.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  iF(hF.length)
                                },
                                children: ["Show all ", hF.length]
                              }), 0 === hF.length && (0, lF.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", jF, " match."]
                              })]
                            })
                          }
                          var aH = pF(6092),
                            VH = pF(1811);
                          const EH = .95 * aH.c;

                          function dH(FF) {
                            return /^\s*```/.test(FF)
                          }

                          function nH(FF, jF) {
                            const pF = [
                              []
                            ];
                            let HF = !1;
                            for (const oF of FF.split("\n")) !HF && jF(oF) && pF.at(-1).length > 0 && pF.push([]), dH(oF) && (HF = !HF), pF.at(-1).push(oF);
                            return pF.map((FF => FF.join("\n").trim())).filter(Boolean)
                          }

                          function BH(FF, jF) {
                            const pF = `${"#".repeat(jF)} `,
                              HF = [];
                            let oF = !1;
                            for (const vF of FF.split("\n")) dH(vF) ? oF = !oF : !oF && vF.startsWith(pF) && HF.push(vF.slice(pF.length).trim());
                            return HF
                          }

                          function AH(FF) {
                            return FF.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class UH {
                            constructor(FF, jF) {
                              this.origin = jF, this.pages = void 0, this.partPaths = new Map;
                              const pF = FF.map((FF => {
                                const jF = jF => this.resolveLinks(FF, jF).length,
                                  pF = function(FF, jF) {
                                    const pF = FF.map((FF => jF(FF.markdown) + 2)),
                                      HF = pF.reduce(((FF, jF) => FF + jF), 0),
                                      oF = HF / Math.ceil(HF / EH),
                                      vF = [];
                                    let WF = 0;
                                    return FF.forEach(((FF, jF) => {
                                      const HF = pF[jF];
                                      (0 === vF.length || WF + HF > EH || WF + HF / 2 > oF) && (vF.push([]), WF = 0), vF.at(-1).push(FF), WF += HF
                                    })), vF
                                  }(function(FF, jF) {
                                    return nH(FF, (FF => FF.startsWith("## "))).flatMap((FF => {
                                      var pF;
                                      const HF = null !== (pF = BH(FF, 2)[0]) && void 0 !== pF ? pF : "";
                                      if (jF(FF) <= EH) return [{
                                        markdown: FF,
                                        section: HF
                                      }];
                                      let oF = !1,
                                        vF = "";
                                      return nH(FF, (FF => {
                                        const jF = oF && "" !== FF.trim();
                                        return oF = "" === FF.trim(), jF
                                      })).map((FF => {
                                        var jF;
                                        const pF = BH(FF, 3),
                                          oF = FF.startsWith("### ") ? pF[0] : vF;
                                        return vF = null !== (jF = pF.at(-1)) && void 0 !== jF ? jF : vF, {
                                          markdown: FF,
                                          section: HF || oF
                                        }
                                      }))
                                    }))
                                  }(AH(FF), jF), jF);
                                return {
                                  page: FF,
                                  groups: pF.length > 1 ? pF : []
                                }
                              }));
                              for (const {
                                  page: HF,
                                  groups: oF
                                }
                                of pF) oF.forEach(((FF, jF) => {
                                const pF = (0, aH.v)(HF.slug, jF);
                                for (const oF of FF.flatMap((FF => [...BH(FF.markdown, 2), ...BH(FF.markdown, 3)]))) {
                                  const FF = `${HF.id}#${(0,YF.q)(oF)}`;
                                  this.partPaths.has(FF) || this.partPaths.set(FF, pF)
                                }
                              }));
                              this.pages = pF.map((FF => {
                                let {
                                  page: jF,
                                  groups: pF
                                } = FF;
                                return {
                                  page: jF,
                                  path: (0, aH.u)(jF.slug),
                                  markdown: `# ${jF.title}\n\n${this.resolveLinks(jF,AH(jF))}\n`,
                                  parts: pF.map(((FF, HF) => this.renderPart(jF, FF, HF, pF.length)))
                                }
                              }))
                            }
                            url(FF) {
                              return `${this.origin}${FF}`
                            }
                            getPage(FF) {
                              return this.pages.find((jF => jF.page.id === FF))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((FF => (FF.parts.length > 0 ? FF.parts : [{
                                path: FF.path,
                                label: "",
                                markdown: FF.markdown
                              }]).filter((FF => FF.markdown.length > aH.c))))
                            }
                            markdownUrl(FF, jF) {
                              const pF = jF && this.partPaths.get(`${FF.id}#${jF}`) || (0, aH.u)(FF.slug);
                              return this.url(jF ? `${pF}#${jF}` : pF)
                            }
                            resolveLinks(FF, jF) {
                              return jF.replace(/\]\((#[^)]+)\)/g, ((jF, pF) => {
                                var HF;
                                const oF = null !== (HF = UF(pF)) && void 0 !== HF ? HF : this.samePageTarget(FF, pF);
                                return oF ? `](${this.markdownUrl(oF.page,oF.anchor)})` : jF
                              }))
                            }
                            samePageTarget(FF, jF) {
                              const pF = (0, YF.q)(jF.slice(1));
                              return AF(FF, pF) ? {
                                page: FF,
                                anchor: pF
                              } : null
                            }
                            renderPart(FF, jF, pF, HF) {
                              const oF = function(FF) {
                                  const jF = FF.map((FF => FF.section)).filter(Boolean);
                                  if (0 === jF.length) return "";
                                  const pF = jF[0],
                                    HF = jF.at(-1);
                                  return pF === HF ? pF : `${pF} to ${HF}`
                                }(jF),
                                vF = jF.map((FF => FF.markdown)).join("\n\n"),
                                WF = oF ? `It covers ${oF}. ` : "",
                                tF = `Part ${pF+1} of ${HF} of [${FF.title}](${this.url((0,aH.u)(FF.slug))}). ${WF}[llms.txt](${this.url(aH.j)}) lists every part.`;
                              return {
                                path: (0, aH.v)(FF.slug, pF),
                                label: oF,
                                markdown: `# ${FF.title}, part ${pF+1} of ${HF}\n\n${tF}\n\n${this.resolveLinks(FF,vF)}\n`
                              }
                            }
                            llmsTxt(FF) {
                              const jF = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${eH(aH.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const pF of EF) {
                                jF.push("", `## ${pF.title}`, "");
                                for (const FF of pF.pageIds) {
                                  const pF = this.getPage(FF),
                                    {
                                      page: HF,
                                      parts: oF
                                    } = pF,
                                    vF = `About ${eH(pF.markdown.length)} tokens${oF.length>0?`, in ${oF.length} parts:`:"."}`;
                                  jF.push(`- [${HF.title}](${this.url(pF.path)}): ${HF.summary} ${vF}`), oF.forEach(((FF, pF) => {
                                    jF.push(`  - [Part ${pF+1}${FF.label?`: ${FF.label}`:""}](${this.url(FF.path)})`)
                                  }))
                                }
                              }
                              return jF.push("", "## Optional", "", `- [Every page in one file](${this.url(aH.g)}): About ${eH(FF.length)} tokens, for a model with a large context window.`, ""), jF.join("\n")
                            }
                            llmsFullTxt() {
                              return EF.flatMap((FF => FF.pageIds.map((FF => this.getPage(FF).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const FF = this.llmsFullTxt(),
                                jF = this.llmsTxt(FF),
                                pF = new Map([
                                  [aH.n, jF],
                                  [aH.j, jF],
                                  [aH.g, FF]
                                ]);
                              for (const HF of this.pages) {
                                pF.set(HF.path, HF.markdown);
                                for (const FF of HF.parts) pF.set(FF.path, FF.markdown)
                              }
                              return pF
                            }
                          }

                          function eH(FF) {
                            return `${Math.max(1,Math.round(FF/4e3))}K`
                          }
                          let GH = null;

                          function SH() {
                            return GH ??= new UH(VF, VH.b), GH
                          }
                          var wH = pF(6101);
                          const cH = [wH.i, wH.s];

                          function uH(FF) {
                            return SH().getPage(FF.id).parts.length > 0 ? `Read ${aH.m}, then the parts of the Bloxd Code API's ${FF.title} page it lists, so I can ask questions about it.` : `Read ${VH.b}${(0,aH.u)(FF.slug)} so I can ask questions about it. ${wH.q}`
                          }

                          function rH(FF) {
                            let {
                              page: jF
                            } = FF;
                            const [pF, HF] = JF();
                            return (0, lF.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, lF.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  HF(SH().getPage(jF.id).markdown)
                                },
                                children: [(0, lF.jsx)(ZF, {
                                  name: !1 === (null === pF || void 0 === pF ? void 0 : pF.failed) ? "check" : "copy"
                                }), (0, lF.jsx)("span", {
                                  children: pF ? pF.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), cH.map((FF => (0, lF.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, wH.e)(FF, uH(jF)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, lF.jsx)(ZF, {
                                  name: "external-link"
                                }), (0, lF.jsxs)("span", {
                                  children: ["Open in ", FF.name]
                                })]
                              }, FF.name)))]
                            })
                          }

                          function kH(FF) {
                            return `#${[0,1,2].map((jF=>Math.round(Math.min(255,Math.max(0,FF[jF]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function PH(FF) {
                            return [parseInt(FF.slice(1, 3), 16), parseInt(FF.slice(3, 5), 16), parseInt(FF.slice(5, 7), 16)]
                          }

                          function NH(FF) {
                            let {
                              label: jF,
                              min: pF,
                              max: HF,
                              step: oF,
                              low: vF,
                              high: WF,
                              onChange: tF
                            } = FF;
                            return (0, lF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, lF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, lF.jsx)("span", {
                                  children: jF
                                }), (0, lF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: vF === WF ? vF : `${vF}\u2013${WF}`
                                })]
                              }), (0, lF.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, lF.jsx)("input", {
                                  type: "range",
                                  min: pF,
                                  max: HF,
                                  step: oF,
                                  value: Math.min(HF, vF),
                                  "aria-label": `Minimum ${jF.toLowerCase()}`,
                                  onChange: FF => {
                                    const jF = Number(FF.target.value);
                                    tF(jF, Math.max(jF, WF))
                                  }
                                }), (0, lF.jsx)("input", {
                                  type: "range",
                                  min: pF,
                                  max: HF,
                                  step: oF,
                                  value: Math.min(HF, WF),
                                  "aria-label": `Maximum ${jF.toLowerCase()}`,
                                  onChange: FF => {
                                    const jF = Number(FF.target.value);
                                    tF(Math.min(jF, vF), jF)
                                  }
                                })]
                              })]
                            })
                          }

                          function Fo(FF) {
                            let {
                              label: jF,
                              min: pF,
                              max: HF,
                              step: oF,
                              value: vF,
                              onChange: WF,
                              format: tF = String
                            } = FF;
                            return (0, lF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, lF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, lF.jsx)("span", {
                                  children: jF
                                }), (0, lF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: tF(vF)
                                })]
                              }), (0, lF.jsx)("input", {
                                type: "range",
                                min: pF,
                                max: HF,
                                step: oF,
                                value: Math.min(HF, Math.max(pF, vF)),
                                "aria-label": jF,
                                onChange: FF => {
                                  WF(Number(FF.target.value))
                                }
                              })]
                            })
                          }

                          function jo(FF) {
                            let {
                              opts: jF,
                              onChange: pF
                            } = FF;
                            const HF = jF.colorGradients;
                            if (!ep(HF)) return (0, lF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, lF.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, lF.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, lF.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: HF.map(((FF, jF) => (0, lF.jsx)("input", {
                                  type: "color",
                                  value: kH(FF.color),
                                  "aria-label": `Colour ${jF+1}`,
                                  onChange: FF => {
                                    const oF = [...HF];
                                    oF[jF] = {
                                      color: PH(FF.target.value)
                                    }, pF(oF)
                                  }
                                }, jF)))
                              })]
                            });
                            const oF = (FF, jF) => {
                              const oF = [...HF];
                              oF[FF] = jF, pF(oF)
                            };
                            return (0, lF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, lF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, lF.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, lF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), HF.map(((FF, jF) => {
                                var pF;
                                const HF = null !== (pF = FF.maxColor) && void 0 !== pF ? pF : FF.minColor;
                                return (0, lF.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, lF.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * FF.timeFraction), "%"]
                                  }), (0, lF.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${kH(FF.minColor)}, ${kH(HF)})`
                                    }
                                  }), (0, lF.jsx)("input", {
                                    type: "color",
                                    value: kH(FF.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*FF.timeFraction)}%`,
                                    onChange: pF => {
                                      oF(jF, {
                                        ...FF,
                                        minColor: [...PH(pF.target.value), FF.minColor[3]]
                                      })
                                    }
                                  }), (0, lF.jsx)("input", {
                                    type: "color",
                                    value: kH(HF),
                                    "aria-label": `Maximum colour at ${Math.round(100*FF.timeFraction)}%`,
                                    onChange: pF => {
                                      oF(jF, {
                                        ...FF,
                                        maxColor: [...PH(pF.target.value), HF[3]]
                                      })
                                    }
                                  })]
                                }, jF)
                              }))]
                            })
                          }
                          const po = [-.5, -.5, -.5],
                            Ho = [.5, .5, .5],
                            oo = [0, 1, 2, 3, 4, 5, 6, 7].map((FF => [1 & FF ? Ho[0] : po[0], 2 & FF ? Ho[1] : po[1], 4 & FF ? Ho[2] : po[2]]));class vo {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(FF, jF, pF, HF) {
                              const oF = Math.round(31 * jF),
                                vF = Math.round(31 * pF),
                                WF = Math.round(31 * HF),
                                tF = `${oF}|${vF}|${WF}`;
                              let KF = this.tints.get(FF);
                              (!KF || KF.size > 2e3) && (KF = new Map, this.tints.set(FF, KF));
                              let zF = KF.get(tF);
                              if (zF) return zF;
                              zF = document.createElement("canvas"), zF.width = FF.naturalWidth || 16, zF.height = FF.naturalHeight || 16;
                              const CF = zF.getContext("2d");
                              return CF ? (CF.imageSmoothingEnabled = !1, CF.drawImage(FF, 0, 0, zF.width, zF.height), CF.globalCompositeOperation = "multiply", CF.fillStyle = `rgb(${oF/31*255}, ${vF/31*255}, ${WF/31*255})`, CF.fillRect(0, 0, zF.width, zF.height), CF.globalCompositeOperation = "destination-in", CF.drawImage(FF, 0, 0, zF.width, zF.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), KF.set(tF, zF), zF
                            }
                          }

                          function Wo(FF) {
                            let {
                              opts: jF,
                              textureUrl: pF,
                              burst: oF,
                              paused: vF
                            } = FF;
                            const WF = (0, HF.useRef)(null),
                              tF = (0, HF.useRef)(jF);
                            tF.current = jF;
                            const KF = (0, HF.useRef)(vF);
                            KF.current = vF;
                            const zF = (0, HF.useRef)(null),
                              CF = (0, HF.useRef)(null),
                              qF = (0, HF.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(FF) {
                                let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const pF = [-.5, -.5, -.5],
                                  HF = [.5, .5, .5];
                                let oF = .5;
                                for (let vF = 0; vF < 40; vF++) {
                                  const vF = Sp(FF, pF, HF, jF),
                                    WF = Math.max(vF.life / 30, .001);
                                  for (; rp(vF, FF.gravity, WF);) oF = Math.max(oF, Math.hypot(vF.pos[0], vF.pos[1], vF.pos[2]) + vF.size / 2)
                                }
                                return oF
                              }(jF)))), [jF]),
                              gF = (0, HF.useRef)(qF);
                            return gF.current = qF, (0, HF.useEffect)((() => {
                              if (zF.current = null, !pF) return;
                              const FF = new Image;
                              let jF = !1;
                              return FF.onload = () => {
                                jF || (zF.current = FF)
                              }, FF.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${pF}`)
                              }, FF.src = pF, () => {
                                jF = !0
                              }
                            }), [pF]), (0, HF.useEffect)((() => {
                              var FF;
                              null === (FF = CF.current) || void 0 === FF || FF.call(CF)
                            }), [jF, oF]), (0, HF.useEffect)((() => {
                              const FF = WF.current,
                                jF = null === FF || void 0 === FF ? void 0 : FF.getContext("2d");
                              if (!FF || !jF) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const pF = new vo;
                              let HF = [],
                                oF = 0,
                                vF = -.7,
                                qF = gF.current,
                                iF = performance.now(),
                                lF = 0,
                                sF = !0,
                                ZF = null;
                              const yF = () => {
                                const FF = tF.current,
                                  jF = Math.min(400, Math.max(0, Math.ceil(FF.manualEmitCount)));
                                HF = [];
                                for (let pF = 0; pF < jF; pF++) HF.push(Sp(FF, po, Ho, Math.random));
                                oF = 0
                              };
                              CF.current = yF, yF();
                              const JF = WF => {
                                lF = requestAnimationFrame(JF);
                                const CF = Math.min(.05, (WF - iF) / 1e3);
                                if (iF = WF, !sF) return;
                                const RF = window.devicePixelRatio || 1,
                                  DF = Math.round(FF.clientWidth * RF),
                                  hF = Math.round(FF.clientHeight * RF);
                                if (0 === DF || 0 === hF) return;
                                FF.width === DF && FF.height === hF || (FF.width = DF, FF.height = hF);
                                const bF = tF.current;
                                null === ZF && (vF += .18 * CF), qF += (gF.current - qF) * Math.min(1, 4 * CF);
                                const OF = .6 * CF;
                                HF = HF.filter((FF => rp(FF, bF.gravity, OF))), 0 !== HF.length || KF.current || (oF += CF, oF > .6 && yF());
                                const YF = function(FF, jF, pF, HF) {
                                  const oF = 3.2 * HF,
                                    vF = .44 * Math.min(FF, jF) * oF / HF,
                                    WF = Math.cos(pF),
                                    tF = Math.sin(pF),
                                    KF = Math.cos(.42),
                                    zF = Math.sin(.42);
                                  return (pF, HF, CF) => {
                                    const qF = pF * tF + CF * WF,
                                      gF = oF - (HF * zF + qF * KF);
                                    if (gF < .05) return null;
                                    const iF = vF / gF;
                                    return {
                                      x: FF / 2 + (pF * WF - CF * tF) * iF,
                                      y: jF / 2 - (HF * KF - qF * zF) * iF,
                                      scale: iF,
                                      depth: gF
                                    }
                                  }
                                }(DF, hF, vF, qF);
                                ! function(FF, jF, pF, HF, oF) {
                                  const vF = FF.createLinearGradient(0, 0, 0, pF);
                                  vF.addColorStop(0, "#23262d"), vF.addColorStop(1, "#16181c"), FF.globalCompositeOperation = "source-over", FF.globalAlpha = 1, FF.fillStyle = vF, FF.fillRect(0, 0, jF, pF);
                                  const WF = (jF, pF) => {
                                      const oF = HF(jF[0], jF[1], jF[2]),
                                        vF = HF(pF[0], pF[1], pF[2]);
                                      oF && vF && (FF.beginPath(), FF.moveTo(oF.x, oF.y), FF.lineTo(vF.x, vF.y), FF.stroke())
                                    },
                                    tF = Math.ceil(oF) + 1,
                                    KF = po[1];
                                  FF.lineWidth = 1, FF.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let zF = -tF; zF <= tF; zF++) WF([zF + .5, KF, .5 - tF], [zF + .5, KF, tF + .5]), WF([.5 - tF, KF, zF + .5], [tF + .5, KF, zF + .5]);
                                  FF.strokeStyle = "rgba(255, 255, 255, 0.28)", FF.setLineDash([4, 4]);
                                  for (const zF of oo)
                                    for (const FF of oo) {
                                      const jF = [0, 1, 2].filter((jF => zF[jF] !== FF[jF]));
                                      1 === jF.length && zF[jF[0]] < FF[jF[0]] && WF(zF, FF)
                                    }
                                  FF.setLineDash([])
                                }(jF, DF, hF, YF, qF);
                                const XF = zF.current,
                                  QF = HF.map((FF => ({
                                    particle: FF,
                                    at: YF(FF.pos[0], FF.pos[1], FF.pos[2])
                                  }))).filter((FF => null !== FF.at)).sort(((FF, jF) => jF.at.depth - FF.at.depth));
                                jF.imageSmoothingEnabled = !1;
                                for (const FF of function(FF) {
                                    switch (FF) {
                                      case dp.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case dp.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case dp.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case dp.g.MultiplyAdd:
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
                                  }(bF.blendMode)) {
                                  jF.globalCompositeOperation = FF.operation;
                                  for (const {
                                      particle: HF,
                                      at: oF
                                    }
                                    of QF) {
                                    const [vF, WF, tF, KF] = cp(HF), zF = Math.max(1, HF.size * oF.scale);
                                    jF.globalAlpha = FF.usesAlpha ? Math.min(1, Math.max(0, KF)) : 1, XF ? jF.drawImage(pF.get(XF, vF, WF, tF), oF.x - zF / 2, oF.y - zF / 2, zF, zF) : (jF.fillStyle = `rgb(${255*vF}, ${255*WF}, ${255*tF})`, jF.fillRect(oF.x - zF / 2, oF.y - zF / 2, zF, zF))
                                  }
                                }
                                jF.globalCompositeOperation = "source-over", jF.globalAlpha = 1
                              };
                              lF = requestAnimationFrame(JF);
                              const RF = new IntersectionObserver((FF => {
                                let [jF] = FF;
                                sF = jF.isIntersecting
                              }));
                              RF.observe(FF);
                              const DF = jF => {
                                  ZF = jF.clientX, FF.setPointerCapture(jF.pointerId)
                                },
                                hF = FF => {
                                  null !== ZF && (vF += .01 * (FF.clientX - ZF), ZF = FF.clientX)
                                },
                                bF = () => {
                                  ZF = null
                                };
                              return FF.addEventListener("pointerdown", DF), FF.addEventListener("pointermove", hF), FF.addEventListener("pointerup", bF), FF.addEventListener("pointercancel", bF), () => {
                                cancelAnimationFrame(lF), RF.disconnect(), CF.current = null, FF.removeEventListener("pointerdown", DF), FF.removeEventListener("pointermove", hF), FF.removeEventListener("pointerup", bF), FF.removeEventListener("pointercancel", bF)
                              }
                            }), []), (0, lF.jsx)("canvas", {
                              ref: WF,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${jF.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const to = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Ko = [{
                              mode: dp.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: dp.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: dp.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: dp.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: dp.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            zo = (0, HF.forwardRef)((function(FF, jF) {
                              var pF, oF;
                              let {
                                textures: WF
                              } = FF;
                              const tF = DH(),
                                KF = (0, HF.useRef)(null),
                                [zF, CF] = (0, HF.useState)(Bp),
                                [qF, gF] = (0, HF.useState)("example"),
                                [iF, sF] = (0, HF.useState)(0),
                                [yF, JF] = (0, HF.useState)(!1),
                                DF = FF => {
                                  const jF = "example" === FF ? Bp : np(FF);
                                  jF && (CF(jF), gF(FF))
                                };
                              (0, HF.useImperativeHandle)(jF, (() => ({
                                preview: FF => {
                                  var jF;
                                  DF(FF), null === (jF = KF.current) || void 0 === jF || jF.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const hF = FF => {
                                  CF({
                                    ...zF,
                                    ...FF
                                  }), gF(null)
                                },
                                bF = function(FF, jF) {
                                  if (null !== jF) return `${FH}    presetId: "${jF}",\n${jH}\n})`;
                                  const pF = FF.velocityGradients.map((FF => `        {\n            timeFraction: ${kp(FF.timeFraction)},\n            factor: ${kp(FF.factor)},\n            factor2: ${kp(FF.factor2)},\n        },`)),
                                    HF = [`    dir1: ${Pp(FF.dir1)},`, `    dir2: ${Pp(FF.dir2)},`, jH, `    texture: "${FF.texture}",`, `    minLifeTime: ${kp(FF.minLifeTime)},`, `    maxLifeTime: ${kp(FF.maxLifeTime)},`, `    minEmitPower: ${kp(FF.minEmitPower)},`, `    maxEmitPower: ${kp(FF.maxEmitPower)},`, `    minSize: ${kp(FF.minSize)},`, `    maxSize: ${kp(FF.maxSize)},`, `    manualEmitCount: ${kp(FF.manualEmitCount)},`, `    gravity: ${Pp(FF.gravity)},`, `    colorGradients: ${Np(FF.colorGradients,"    ")},`, `    velocityGradients: ${pF.length>0?`[\n${pF.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${kp(FF.blendMode)},`];
                                  return void 0 !== FF.hideDist && HF.push(`    hideDist: ${kp(FF.hideDist)},`), `${FH}${HF.join("\n")}\n})`
                                }(zF, null === qF || "example" === qF ? null : qF),
                                YF = WF.includes(zF.texture) ? WF : [...WF, zF.texture];
                              return (0, lF.jsxs)("section", {
                                ref: KF,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, lF.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, lF.jsxs)("div", {
                                    children: [(0, lF.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, lF.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, lF.jsx)(RF, {
                                    text: bF,
                                    label: "Copy code"
                                  })]
                                }), (0, lF.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, lF.jsx)("button", {
                                    type: "button",
                                    className: vF()("DocsVariantChip", {
                                      Active: "example" === qF
                                    }),
                                    onClick: () => {
                                      DF("example")
                                    },
                                    children: "Example"
                                  }), to.filter((FF => null !== np(FF))).map((FF => (0, lF.jsx)("button", {
                                    type: "button",
                                    className: vF()("DocsVariantChip", {
                                      Active: qF === FF
                                    }),
                                    onClick: () => {
                                      DF(FF)
                                    },
                                    children: FF
                                  }, FF))), (0, lF.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== qF && void 0 !== qF ? qF : "custom",
                                    "aria-label": "Preset",
                                    onChange: FF => {
                                      DF(FF.target.value)
                                    },
                                    children: [(0, lF.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === qF && (0, lF.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Ep.d.map((FF => (0, lF.jsx)("option", {
                                      value: FF,
                                      children: FF
                                    }, FF)))]
                                  })]
                                }), (0, lF.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, lF.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, lF.jsx)(Wo, {
                                      opts: zF,
                                      textureUrl: null !== (pF = null === tF || void 0 === tF ? void 0 : tF.getParticleTextureUrl(zF.texture)) && void 0 !== pF ? pF : null,
                                      burst: iF,
                                      paused: yF
                                    }), (0, lF.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, lF.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          sF(iF + 1)
                                        },
                                        children: [(0, lF.jsx)(ZF, {
                                          name: "replay"
                                        }), (0, lF.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, lF.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": yF,
                                        onClick: () => {
                                          JF(!yF)
                                        },
                                        children: [(0, lF.jsx)(ZF, {
                                          name: yF ? "play" : "pause"
                                        }), (0, lF.jsx)("span", {
                                          children: yF ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, lF.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, lF.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, lF.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, lF.jsx)("span", {
                                          children: "Texture"
                                        }), (0, lF.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: zF.texture
                                        })]
                                      }), (0, lF.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: YF.map((FF => {
                                          var jF;
                                          const pF = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.getParticleTextureUrl(FF)) && void 0 !== jF ? jF : null;
                                          return (0, lF.jsx)("button", {
                                            type: "button",
                                            className: vF()("DocsParticleTexture", {
                                              Active: zF.texture === FF
                                            }),
                                            title: FF,
                                            "aria-label": FF,
                                            "aria-pressed": zF.texture === FF,
                                            onClick: () => {
                                              hF({
                                                texture: FF
                                              })
                                            },
                                            children: pF ? (0, lF.jsx)("img", {
                                              src: pF,
                                              alt: ""
                                            }) : (0, lF.jsx)(ZF, {
                                              name: "image"
                                            })
                                          }, FF)
                                        }))
                                      })]
                                    }), (0, lF.jsx)(Fo, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: zF.manualEmitCount,
                                      onChange: FF => {
                                        hF({
                                          manualEmitCount: FF
                                        })
                                      }
                                    }), (0, lF.jsx)(NH, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: zF.minLifeTime,
                                      high: zF.maxLifeTime,
                                      onChange: (FF, jF) => {
                                        hF({
                                          minLifeTime: FF,
                                          maxLifeTime: jF
                                        })
                                      }
                                    }), (0, lF.jsx)(NH, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: zF.minEmitPower,
                                      high: zF.maxEmitPower,
                                      onChange: (FF, jF) => {
                                        hF({
                                          minEmitPower: FF,
                                          maxEmitPower: jF
                                        })
                                      }
                                    }), (0, lF.jsx)(NH, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: zF.minSize,
                                      high: zF.maxSize,
                                      onChange: (FF, jF) => {
                                        hF({
                                          minSize: FF,
                                          maxSize: jF
                                        })
                                      }
                                    }), (0, lF.jsx)(Fo, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (oF = zF.gravity[1]) && void 0 !== oF ? oF : 0,
                                      onChange: FF => {
                                        var jF, pF;
                                        hF({
                                          gravity: [null !== (jF = zF.gravity[0]) && void 0 !== jF ? jF : 0, FF, null !== (pF = zF.gravity[2]) && void 0 !== pF ? pF : 0]
                                        })
                                      }
                                    }), (0, lF.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, lF.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, lF.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, lF.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: zF.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: FF => {
                                          hF({
                                            blendMode: Number(FF.target.value)
                                          })
                                        },
                                        children: Ko.map((FF => {
                                          let {
                                            mode: jF,
                                            label: pF
                                          } = FF;
                                          return (0, lF.jsx)("option", {
                                            value: jF,
                                            children: pF
                                          }, jF)
                                        }))
                                      })]
                                    }), (0, lF.jsx)(jo, {
                                      opts: zF,
                                      onChange: FF => {
                                        hF({
                                          colorGradients: FF
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, lF.jsx)(OF, {
                                  code: bF,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Co = pF(5631),
                            qo = pF(2200);

                          function go(FF, jF) {
                            return FF ? Co.c.includes(jF) ? FF.getIngameIconUrl(jF) : FF.getItemIconUrl(jF) : null
                          }

                          function io(FF) {
                            var jF, pF, HF;
                            let {
                              part: oF,
                              assets: WF
                            } = FF;
                            const tF = go(WF, oF.icon),
                              KF = null !== (jF = null === (pF = oF.style) || void 0 === pF ? void 0 : pF.fontSize) && void 0 !== jF ? jF : "1.8em",
                              zF = (0, Ej.$b)(oF.style);
                            return (0, lF.jsxs)("span", {
                              className: vF()("DocsBloxdTextIcon", {
                                Missing: !tF
                              }),
                              style: {
                                width: KF,
                                height: KF,
                                opacity: null === (HF = oF.style) || void 0 === HF ? void 0 : HF.opacity
                              },
                              title: tF ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [tF && zF && (0, lF.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: zF,
                                  maskImage: `url("${tF}")`,
                                  WebkitMaskImage: `url("${tF}")`
                                }
                              }), tF ? (0, lF.jsx)("img", {
                                src: tF,
                                alt: "",
                                className: vF()({
                                  Tinted: zF
                                })
                              }) : (0, lF.jsx)(ZF, {
                                name: "image"
                              })]
                            })
                          }

                          function so(FF) {
                            let {
                              parts: jF,
                              className: pF
                            } = FF;
                            const HF = DH(),
                              oF = [];
                            let WF = [];
                            const tF = FF => {
                              WF.length > 0 && (oF.push((0, lF.jsx)(qo.d, {
                                text: WF
                              }, `run-${FF}`)), WF = [])
                            };
                            return jF.forEach(((FF, jF) => {
                              "icon" !== Uj(FF) || nj(FF.icon) ? WF.push(FF) : (tF(jF), oF.push((0, lF.jsx)(io, {
                                part: FF,
                                assets: HF
                              }, `icon-${jF}`)))
                            })), tF(jF.length), (0, lF.jsx)("div", {
                              className: vF()("DocsStyledTextPreview", pF),
                              children: oF
                            })
                          }
                          const Zo = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let yo = null;

                          function Jo(FF) {
                            if (yo ??= document.createElement("canvas").getContext("2d"), !yo) return "#000000";
                            yo.fillStyle = "#000000", yo.fillStyle = FF;
                            const jF = yo.fillStyle;
                            return jF.startsWith("#") ? jF : "#000000"
                          }

                          function Ro(FF) {
                            let {
                              value: jF,
                              label: pF,
                              onChange: HF
                            } = FF;
                            return (0, lF.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, lF.jsx)("input", {
                                type: "color",
                                value: Jo(jF),
                                "aria-label": `${pF} picker`,
                                onChange: FF => {
                                  HF(FF.target.value)
                                }
                              }), (0, lF.jsx)("input", {
                                type: "text",
                                value: jF,
                                placeholder: "#ffb914 or gold",
                                "aria-label": pF,
                                spellCheck: !1,
                                onChange: FF => {
                                  HF(FF.target.value)
                                }
                              })]
                            })
                          }

                          function Do(FF) {
                            let {
                              value: jF,
                              fontAwesomeIcons: pF,
                              onChange: oF
                            } = FF;
                            const WF = DH(),
                              [tF, KF] = (0, HF.useState)(nj(jF) ? "fontAwesome" : "bloxd"),
                              [zF, CF] = (0, HF.useState)(""),
                              qF = zF.trim().toLowerCase(),
                              gF = "bloxd" === tF ? Co.c : pF,
                              iF = qF ? gF.filter((FF => FF.toLowerCase().includes(qF))) : gF;
                            return (0, lF.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, lF.jsx)("input", {
                                type: "text",
                                value: jF,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: FF => {
                                  oF(FF.target.value)
                                }
                              }), (0, lF.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, lF.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((FF => (0, lF.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": tF === FF,
                                    className: vF()("DocsVariantChip", {
                                      Active: tF === FF
                                    }),
                                    onClick: () => {
                                      KF(FF)
                                    },
                                    children: "bloxd" === FF ? `Bloxd icons (${Co.c.length})` : `Font Awesome (${pF.length})`
                                  }, FF))), (0, lF.jsx)("input", {
                                    type: "search",
                                    value: zF,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: FF => {
                                      CF(FF.target.value)
                                    }
                                  })
                                ]
                              }), (0, lF.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [iF.map((FF => {
                                  const pF = "bloxd" === tF ? go(WF, FF) : null;
                                  return (0, lF.jsx)("button", {
                                    type: "button",
                                    title: FF,
                                    "aria-label": FF,
                                    "aria-pressed": FF === jF,
                                    className: vF()("DocsIconPickerOption", {
                                      Active: FF === jF
                                    }),
                                    onClick: () => {
                                      oF(FF)
                                    },
                                    children: "fontAwesome" === tF ? (0, lF.jsx)(Dp.e, {
                                      name: FF
                                    }) : pF ? (0, lF.jsx)("img", {
                                      src: pF,
                                      alt: ""
                                    }) : (0, lF.jsx)(ZF, {
                                      name: "image"
                                    })
                                  }, FF)
                                })), 0 === iF.length && (0, lF.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", zF, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function ho(FF) {
                            let {
                              property: jF,
                              value: pF,
                              fontAwesomeIcons: HF,
                              onChange: oF
                            } = FF;
                            const {
                              field: vF,
                              label: WF
                            } = jF, tF = FF => "" !== FF || jF.isRequired ? FF : void 0;
                            switch (vF.kind) {
                              case "text":
                                return vF.multiline ? (0, lF.jsx)("textarea", {
                                  value: String(null !== pF && void 0 !== pF ? pF : ""),
                                  rows: 2,
                                  "aria-label": WF,
                                  onChange: FF => {
                                    oF(FF.target.value)
                                  }
                                }) : (0, lF.jsx)("input", {
                                  type: "text",
                                  value: String(null !== pF && void 0 !== pF ? pF : ""),
                                  "aria-label": WF,
                                  onChange: FF => {
                                    oF(tF(FF.target.value))
                                  }
                                });
                              case "size":
                                return (0, lF.jsx)("input", {
                                  type: "text",
                                  value: String(null !== pF && void 0 !== pF ? pF : ""),
                                  placeholder: jF.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": WF,
                                  spellCheck: !1,
                                  onChange: FF => {
                                    oF(tF(FF.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, lF.jsx)(Ro, {
                                  value: String(null !== pF && void 0 !== pF ? pF : ""),
                                  label: WF,
                                  onChange: FF => {
                                    oF(tF(FF))
                                  }
                                });
                              case "colours": {
                                const FF = Array.isArray(pF) ? pF : [],
                                  jF = FF => {
                                    oF(FF.length > 0 ? FF : void 0)
                                  };
                                return (0, lF.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [FF.map(((pF, HF) => (0, lF.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, lF.jsx)(Ro, {
                                      value: pF,
                                      label: `${WF} ${HF+1}`,
                                      onChange: pF => {
                                        jF(FF.map(((FF, jF) => jF === HF ? pF : FF)))
                                      }
                                    }), (0, lF.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${HF+1}`,
                                      onClick: () => {
                                        jF(FF.filter(((FF, jF) => jF !== HF)))
                                      },
                                      children: (0, lF.jsx)(ZF, {
                                        name: "cross"
                                      })
                                    })]
                                  }, HF))), (0, lF.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var pF;
                                      jF([...FF, null !== (pF = FF.at(-1)) && void 0 !== pF ? pF : "#ffffff"])
                                    },
                                    children: [(0, lF.jsx)(ZF, {
                                      name: "plus"
                                    }), 0 === FF.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var KF;
                                const FF = "number" === typeof pF ? pF : Number(null !== (KF = jF.defaultText) && void 0 !== KF ? KF : 0);
                                return (0, lF.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, lF.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: FF,
                                    "aria-label": WF,
                                    onChange: FF => {
                                      oF(Number(FF.target.value))
                                    }
                                  }), (0, lF.jsx)("output", {
                                    children: FF.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, lF.jsxs)("select", {
                                  value: String(null !== pF && void 0 !== pF ? pF : ""),
                                  "aria-label": WF,
                                  onChange: FF => {
                                    oF(tF(FF.target.value))
                                  },
                                  children: [!jF.isRequired && (0, lF.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", jF.defaultText, ")"]
                                  }), vF.options.map((FF => (0, lF.jsx)("option", {
                                    value: FF,
                                    children: FF
                                  }, FF)))]
                                });
                              case "icon":
                                return (0, lF.jsx)(Do, {
                                  value: String(null !== pF && void 0 !== pF ? pF : ""),
                                  fontAwesomeIcons: HF,
                                  onChange: oF
                                })
                            }
                          }

                          function bo(FF) {
                            let jF;
                            try {
                              jF = JSON.parse(FF)
                            } catch (pF) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${pF.message}`
                              }
                            }
                            return pp(jF) ? {
                              part: jF,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Oo(FF) {
                            let {
                              parts: jF,
                              index: pF,
                              fontAwesomeIcons: oF,
                              onChange: vF,
                              tV: WF,
                              onClose: tF
                            } = FF;
                            const KF = (0, HF.useContext)(sj),
                              CF = (0, HF.useRef)(null),
                              qF = jF[pF],
                              gF = Uj(qF),
                              [iF, sF] = (0, HF.useState)((() => JSON.stringify(qF, null, 2))),
                              yF = (0, HF.useMemo)((() => "other" === gF ? bo(iF).error : null), [gF, iF]);
                            (0, HF.useEffect)((() => {
                              var FF;
                              null === (FF = CF.current) || void 0 === FF || FF.focus()
                            }), []);
                            const JF = (0, lF.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: FF => {
                                FF.target === FF.currentTarget && tF()
                              },
                              children: (0, lF.jsxs)("div", {
                                ref: CF,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${pF+1}: ${Bj[gF]}`,
                                tabIndex: -1,
                                onKeyDown: FF => {
                                  "Escape" === FF.key ? (FF.stopPropagation(), tF()) : "Tab" === FF.key && CF.current && function(FF, jF) {
                                    const pF = Array.from(FF.querySelectorAll(ij.c)),
                                      HF = pF[0],
                                      oF = pF.at(-1);
                                    if (!HF || !oF) return;
                                    const vF = document.activeElement;
                                    !jF.shiftKey || vF !== HF && vF !== FF ? jF.shiftKey || vF !== oF || (jF.preventDefault(), HF.focus()) : (jF.preventDefault(), oF.focus())
                                  }(CF.current, FF)
                                },
                                children: [(0, lF.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, lF.jsxs)("div", {
                                    children: [(0, lF.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", pF + 1]
                                    }), (0, lF.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Bj[gF]
                                    })]
                                  }), (0, lF.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: tF,
                                    children: (0, lF.jsx)(ZF, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, lF.jsx)(so, {
                                  parts: jF,
                                  className: "DocsTextDialogPreview"
                                }), (0, lF.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === gF ? (0, lF.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, lF.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, lF.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: iF,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: FF => {
                                        sF(FF.target.value);
                                        const jF = bo(FF.target.value);
                                        null !== jF.part && vF(jF.part)
                                      }
                                    }), yF && (0, lF.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: yF
                                    })]
                                  }) : Gj[gF].map((FF => {
                                    const jF = wj(qF, FF.path),
                                      pF = FF.isRequired ? JSON.stringify(uj(qF, FF.path)) === JSON.stringify(qF) : void 0 === jF;
                                    return (0, lF.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, lF.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, lF.jsx)("span", {
                                          children: FF.label
                                        }), (0, lF.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: pF,
                                          "aria-label": `Reset ${FF.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            vF(uj(qF, FF.path))
                                          },
                                          children: [(0, lF.jsx)(ZF, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, lF.jsx)(ho, {
                                        property: FF,
                                        value: jF,
                                        fontAwesomeIcons: oF,
                                        onChange: jF => {
                                          vF(cj(qF, FF.path, jF))
                                        }
                                      }), !FF.isRequired && (0, lF.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", FF.defaultText]
                                      })]
                                    }, FF.path.join("."))
                                  }))
                                }), (0, lF.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, lF.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: WF,
                                    children: [(0, lF.jsx)(ZF, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, lF.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: tF,
                                    children: "Done"
                                  })]
                                }), (0, lF.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Zo.map((FF => (0, lF.jsx)("option", {
                                    value: FF
                                  }, FF)))
                                })]
                              })
                            });
                            return KF ? (0, zF.createPortal)(JF, KF) : JF
                          }
                          const Yo = [{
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
                            Xo = Object.keys(Aj);

                          function Qo(FF) {
                            let {
                              fontAwesomeIcons: jF
                            } = FF;
                            const [pF, oF] = (0, HF.useState)(Yo[0].parts), [WF, tF] = (0, HF.useState)((() => Nj(Yo[0].parts))), [KF, zF] = (0, HF.useState)(null), [CF, qF] = (0, HF.useState)(!1), [gF, iF] = (0, HF.useState)(null), [sF, yF] = (0, HF.useState)(!1), [JF, RF] = (0, HF.useState)(null), DF = (0, HF.useRef)(null), hF = Nj(pF);
                            (0, HF.useLayoutEffect)((() => {
                              var FF;
                              if (!JF) return;
                              const jF = FF => {
                                  var jF;
                                  return null === (jF = DF.current) || void 0 === jF ? void 0 : jF.querySelector(`[data-focus-key="${FF}"]`)
                                },
                                pF = jF(JF.key);
                              null === (FF = pF && !pF.disabled ? pF : jF(JF.fallback)) || void 0 === FF || FF.focus(), RF(null)
                            }), [JF]);
                            const bF = FF => {
                                oF(FF), tF(Nj(FF)), zF(null)
                              },
                              YF = FF => {
                                bF(pF.filter(((jF, pF) => pF !== FF))), RF({
                                  key: `edit-${Math.min(FF,pF.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              XF = (FF, jF) => {
                                const HF = [...pF],
                                  [oF] = HF.splice(FF, 1);
                                HF.splice(FF + jF, 0, oF), bF(HF);
                                RF({
                                  key: `${jF<0?"up":"down"}-${FF+jF}`,
                                  fallback: `edit-${FF+jF}`
                                })
                              };
                            return (0, lF.jsxs)("section", {
                              ref: DF,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, lF.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, lF.jsxs)("div", {
                                  children: [(0, lF.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, lF.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, lF.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Yo.map((FF => (0, lF.jsx)("button", {
                                  type: "button",
                                  className: vF()("DocsVariantChip", {
                                    Active: hF === Nj(FF.parts)
                                  }),
                                  onClick: () => {
                                    bF(FF.parts)
                                  },
                                  children: FF.label
                                }, FF.label)))
                              }), (0, lF.jsx)(so, {
                                parts: pF,
                                className: "DocsTextEditorPreview"
                              }), (0, lF.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, lF.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, lF.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, lF.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [pF.map(((FF, jF) => {
                                      const HF = Uj(FF);
                                      return (0, lF.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, lF.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${jF}`,
                                          "aria-label": `Edit part ${jF+1}, ${Bj[HF]}`,
                                          onClick: () => {
                                            iF(jF)
                                          },
                                          children: [(0, lF.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Bj[HF]
                                          }), (0, lF.jsx)(so, {
                                            parts: [FF],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== HF && (0, lF.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: rj(FF)
                                          })]
                                        }), (0, lF.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, lF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${jF+1} up`,
                                            "data-focus-key": `up-${jF}`,
                                            disabled: 0 === jF,
                                            onClick: () => {
                                              XF(jF, -1)
                                            },
                                            children: (0, lF.jsx)(ZF, {
                                              name: "chevron-up"
                                            })
                                          }), (0, lF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${jF+1} down`,
                                            "data-focus-key": `down-${jF}`,
                                            disabled: jF === pF.length - 1,
                                            onClick: () => {
                                              XF(jF, 1)
                                            },
                                            children: (0, lF.jsx)(ZF, {
                                              name: "chevron-down"
                                            })
                                          }), (0, lF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${jF+1}`,
                                            onClick: () => {
                                              YF(jF)
                                            },
                                            children: (0, lF.jsx)(ZF, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, jF)
                                    })), 0 === pF.length && (0, lF.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, lF.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: FF => {
                                      "Escape" === FF.key && sF && (FF.stopPropagation(), yF(!1), RF({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, lF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": sF,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        yF(!sF)
                                      },
                                      children: [(0, lF.jsx)(ZF, {
                                        name: "plus"
                                      }), "Add a part", (0, lF.jsx)(ZF, {
                                        name: sF ? "chevron-up" : "chevron-down"
                                      })]
                                    }), sF && (0, lF.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Xo.map((FF => (0, lF.jsx)("li", {
                                        children: (0, lF.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (FF => {
                                              bF([...pF, Aj[FF]]), yF(!1), iF(pF.length)
                                            })(FF)
                                          },
                                          children: Bj[FF]
                                        })
                                      }, FF)))
                                    })]
                                  })]
                                }), (0, lF.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, lF.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, lF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": CF,
                                      onClick: () => {
                                        qF(!CF)
                                      },
                                      children: [(0, lF.jsx)(ZF, {
                                        name: CF ? "check" : "pencil"
                                      }), CF ? "Done" : "Edit"]
                                    })]
                                  }), CF ? (0, lF.jsxs)(lF.Fragment, {
                                    children: [(0, lF.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: WF,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: FF => {
                                        tF(FF.target.value);
                                        const jF = Hp(FF.target.value);
                                        zF(jF.error), jF.parts && oF(jF.parts)
                                      }
                                    }), KF && (0, lF.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: KF
                                    })]
                                  }) : (0, lF.jsx)(OF, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${hF})`
                                  })]
                                })]
                              }), null !== gF && gF < pF.length && (0, lF.jsx)(Oo, {
                                parts: pF,
                                index: gF,
                                fontAwesomeIcons: jF,
                                onChange: FF => {
                                  ((FF, jF) => {
                                    bF(pF.map(((pF, HF) => HF === FF ? jF : pF)))
                                  })(gF, FF)
                                },
                                tV: () => {
                                  YF(gF), iF(null)
                                },
                                onClose: () => {
                                  iF(null), RF({
                                    key: `edit-${gF}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var mo = pF(6121),
                            Io = pF(6104),
                            Mo = pF(6115),
                            To = pF(6124);
                          const Lo = 40,
                            xo = 800,
                            fo = 150,
                            ao = 8e3,
                            Vo = 2e3;

                          function Eo(FF, jF) {
                            return 12 * Math.log2(jF / FF)
                          }

                          function no(FF, jF) {
                            return Math.round(FF * 2 ** (jF / 12) * 10) / 10
                          }

                          function Bo(FF) {
                            return `${FF} ms`
                          }

                          function Ao(FF) {
                            return `${FF} st`
                          }
                          const Uo = [{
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

                          function eo(FF) {
                            let {
                              synth: jF,
                              onChange: pF
                            } = FF;
                            const HF = (0, mo.l)(jF);
                            return (0, lF.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, lF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, lF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, lF.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, lF.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, lF.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, lF.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: mo.h.map((FF => (0, lF.jsx)("button", {
                                      type: "button",
                                      className: vF()("DocsVariantChip", {
                                        Active: jF.waveform === FF
                                      }),
                                      "aria-pressed": jF.waveform === FF,
                                      onClick: () => {
                                        pF({
                                          waveform: FF
                                        })
                                      },
                                      children: FF
                                    }, FF)))
                                  })]
                                }), (0, lF.jsx)(Fo, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Eo(Lo, xo),
                                  step: .1,
                                  value: Eo(Lo, jF.pitchHz),
                                  format: () => `${jF.pitchHz} Hz`,
                                  onChange: FF => {
                                    pF({
                                      pitchHz: no(Lo, FF)
                                    })
                                  }
                                }), (0, lF.jsx)(Fo, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: jF.syllableMs,
                                  format: Bo,
                                  onChange: FF => {
                                    pF({
                                      syllableMs: FF
                                    })
                                  }
                                }), (0, lF.jsx)(Fo, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: jF.volume,
                                  onChange: FF => {
                                    pF({
                                      volume: FF
                                    })
                                  }
                                })]
                              }), (0, lF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, lF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, lF.jsx)(Fo, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: jF.durationMs,
                                  format: Bo,
                                  onChange: FF => {
                                    pF({
                                      durationMs: FF
                                    })
                                  }
                                }), (0, lF.jsx)(Fo, {
                                  label: "Fade in",
                                  min: 0,
                                  max: HF.durationMs,
                                  step: 1,
                                  value: HF.attackMs,
                                  format: Bo,
                                  onChange: FF => {
                                    pF({
                                      attackMs: FF
                                    })
                                  }
                                }), (0, lF.jsx)(Fo, {
                                  label: "Fade out",
                                  min: 0,
                                  max: HF.durationMs - HF.attackMs,
                                  step: 1,
                                  value: HF.releaseMs,
                                  format: Bo,
                                  onChange: FF => {
                                    pF({
                                      releaseMs: FF
                                    })
                                  }
                                }), (0, lF.jsx)(Fo, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: jF.glideSemitones,
                                  format: Ao,
                                  onChange: FF => {
                                    pF({
                                      glideSemitones: FF
                                    })
                                  }
                                }), (0, lF.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, lF.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== jF.lowpassHz,
                                    onChange: FF => {
                                      pF({
                                        lowpassHz: FF.target.checked ? Vo : null
                                      })
                                    }
                                  }), (0, lF.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== jF.lowpassHz && (0, lF.jsx)(Fo, {
                                  label: "Filter",
                                  min: 0,
                                  max: Eo(fo, ao),
                                  step: .1,
                                  value: Eo(fo, jF.lowpassHz),
                                  format: () => `${jF.lowpassHz} Hz`,
                                  onChange: FF => {
                                    pF({
                                      lowpassHz: no(fo, FF)
                                    })
                                  }
                                })]
                              }), (0, lF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, lF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Uo.map((FF => {
                                  let {
                                    key: HF,
                                    label: oF,
                                    max: vF
                                  } = FF;
                                  return (0, lF.jsx)(Fo, {
                                    label: oF,
                                    min: 0,
                                    max: vF,
                                    step: .1,
                                    value: jF.intonation[HF],
                                    format: Ao,
                                    onChange: FF => {
                                      pF({
                                        intonation: {
                                          ...jF.intonation,
                                          [HF]: FF
                                        }
                                      })
                                    }
                                  }, HF)
                                }))]
                              })]
                            })
                          }
                          const Go = Object.keys(mo.i),
                            So = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function wo(FF) {
                            var jF;
                            const pF = JSON.stringify((0, mo.l)(FF));
                            return null !== (jF = Go.find((FF => JSON.stringify((0, mo.l)(mo.i[FF])) === pF))) && void 0 !== jF ? jF : null
                          }

                          function co(FF) {
                            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof FF || null === FF) return JSON.stringify(FF);
                            return `{\n${Object.entries(FF).map((FF=>{let[pF,HF]=FF;return`${jF}    ${pF}: ${co(HF,`${jF}    `)},`})).join("\n")}\n${jF}}`
                          }

                          function uo(FF, jF, pF) {
                            const HF = wo(FF),
                              oF = [`    line: ${JSON.stringify(jF)},`];
                            return pF && oF.push(`    speakerName: ${JSON.stringify(pF)},`), oF.push("    voice,"), `const voice = ${HF?JSON.stringify(HF):co((0,mo.l)(FF))}\n\napi.setClientOption(playerId, "dialogue", {\n${oF.join("\n")}\n})`
                          }
                          const ro = 400,
                            ko = 90;
                          let Po = null;

                          function No(FF, jF, pF) {
                            return Po ??= new AudioContext, Po.resume(), (0, To.c)(Po, Po.destination, FF, jF, pF, (() => {}))
                          }

                          function Fv() {
                            const [FF, jF] = (0, HF.useState)(mo.i.regular), [pF, oF] = (0, HF.useState)(So[0]), [WF, tF] = (0, HF.useState)("Innkeeper"), [KF, zF] = (0, HF.useState)(0), CF = qH((FF => FF.volume)), qF = (0, HF.useRef)(null), gF = (0, HF.useRef)(0), iF = (0, HF.useRef)(0), sF = () => {
                              var FF;
                              null === (FF = qF.current) || void 0 === FF || FF.call(qF), qF.current = null
                            };
                            (0, HF.useEffect)((() => () => {
                              var FF;
                              null === (FF = qF.current) || void 0 === FF || FF.call(qF), window.clearTimeout(gF.current)
                            }), []);
                            const yF = (0, HF.useMemo)((() => ({
                                line: pF,
                                speakerName: WF || void 0,
                                voice: FF
                              })), [pF, WF, FF]),
                              JF = (0, HF.useRef)(yF);
                            JF.current = yF;
                            const DF = wo(FF),
                              hF = FF => {
                                window.clearTimeout(gF.current), sF();
                                const {
                                  plan: jF,
                                  synth: pF
                                } = (0, Mo.h)(FF);
                                pF && (qF.current = No(pF, jF.blips, CF)), zF((FF => FF + 1))
                              },
                              bF = uo(FF, pF, WF);
                            return (0, lF.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, lF.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, lF.jsxs)("div", {
                                  children: [(0, lF.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, lF.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, lF.jsx)(RF, {
                                  text: bF,
                                  label: "Copy code"
                                })]
                              }), (0, lF.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Go.map((FF => (0, lF.jsx)("button", {
                                  type: "button",
                                  className: vF()("DocsVariantChip", {
                                    Active: DF === FF
                                  }),
                                  "aria-pressed": DF === FF,
                                  onClick: () => {
                                    (FF => {
                                      const pF = mo.i[FF];
                                      jF(pF), hF({
                                        ...yF,
                                        voice: pF
                                      })
                                    })(FF)
                                  },
                                  children: FF
                                }, FF))), !DF && (0, lF.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, lF.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, lF.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, lF.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, lF.jsx)(Io.c, {
                                      display: yF
                                    }, KF)
                                  }), (0, lF.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: FF => {
                                      FF.preventDefault(), hF(yF)
                                    },
                                    children: [(0, lF.jsx)("input", {
                                      value: pF,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: FF => {
                                        oF(FF.target.value)
                                      }
                                    }), (0, lF.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, lF.jsx)(ZF, {
                                        name: "play"
                                      }), (0, lF.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, lF.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: So.map((FF => (0, lF.jsx)("button", {
                                      type: "button",
                                      className: vF()("DocsVariantChip", {
                                        Active: pF === FF
                                      }),
                                      onClick: () => {
                                        var jF;
                                        oF(jF = FF), hF({
                                          ...yF,
                                          line: jF
                                        })
                                      },
                                      children: FF
                                    }, FF)))
                                  }), (0, lF.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, lF.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, lF.jsx)("input", {
                                      value: WF,
                                      placeholder: "No name",
                                      onChange: FF => {
                                        tF(FF.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, lF.jsx)(eo, {
                                  synth: FF,
                                  onChange: pF => {
                                    const HF = {
                                      ...FF,
                                      ...pF
                                    };
                                    jF(HF);
                                    const oF = {
                                        ...yF,
                                        voice: HF
                                      },
                                      vF = performance.now();
                                    if (vF - iF.current >= ko) {
                                      iF.current = vF, sF();
                                      const FF = (0, Mo.h)(oF).plan.blips[0];
                                      FF && (qF.current = No((0, mo.l)(HF), [{
                                        ...FF,
                                        atMs: 0
                                      }], CF))
                                    }
                                    window.clearTimeout(gF.current), gF.current = window.setTimeout((() => {
                                      hF(JF.current)
                                    }), ro)
                                  }
                                })]
                              }), (0, lF.jsx)(OF, {
                                code: bF,
                                lang: "ts"
                              })]
                            })
                          }
                          var jv = pF(6149);
                          const pv = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Hv = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            ov = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Hv}`, "g"), jv.i],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, jv.i]
                            ];

                          function vv(FF) {
                            return `${FF.pageId}#${FF.anchor}`
                          }
                          let Wv, tv, Kv;

                          function zv(FF) {
                            const jF = (0, YF.g)(FF),
                              pF = new Set;
                            for (const [, , HF] of jF.matchAll(YF.b)) {
                              const FF = HF.startsWith("#") ? UF(HF) : null,
                                jF = FF ? vv({
                                  pageId: FF.page.id,
                                  anchor: FF.anchor
                                }) : null;
                              null !== jF && (Wv || (Wv = new Set(VF.flatMap((FF => IF(FF.layout) ? BF(FF).sections.map((jF => vv({
                                pageId: FF.id,
                                anchor: jF.heading.anchor
                              }))) : [])))), Wv).has(jF) && pF.add(jF)
                            }
                            for (const [, , HF] of jF.matchAll(pv)) {
                              const FF = gj(HF);
                              FF && pF.add(vv(FF))
                            }
                            return pF
                          }

                          function Cv(FF, jF) {
                            const pF = new Set,
                              HF = function(FF) {
                                return FF.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(FF);
                            for (const [, oF] of HF.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) pF.add(oF);
                            for (const [oF, vF] of ov)
                              for (const [, FF] of(0, jv.e)(HF, oF, vF)) jF.has(FF) && pF.add(FF);
                            return pF
                          }

                          function qv(FF, jF, pF, HF) {
                            const oF = FF.get(jF);
                            oF ? !HF && oF.some((FF => FF.pageId === pF.pageId)) || oF.push(pF) : FF.set(jF, [pF])
                          }
                          const gv = /^[A-Za-z_$][\w$]*$/;

                          function iv(FF) {
                            return gv.test(FF.name) ? FF.name : "options"
                          }

                          function lv(FF, jF) {
                            const pF = FF.params.map(iv).join(", ");
                            return jF ? `${FF.name} = (${pF}) => {\n\t\n}` : `api.${FF.name}(${pF})`
                          }

                          function sv(FF) {
                            let {
                              method: jF,
                              isCallback: pF
                            } = FF;
                            return (0, lF.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, lF.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [pF ? (0, lF.jsxs)(lF.Fragment, {
                                  children: [(0, lF.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: jF.name
                                  }), (0, lF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, lF.jsxs)(lF.Fragment, {
                                  children: [(0, lF.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, lF.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: jF.name
                                  }), (0, lF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), jF.params.map(((FF, pF) => (0, lF.jsxs)(HF.Fragment, {
                                  children: [pF > 0 && (0, lF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, lF.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${jF.name}-${iv(FF)}`,
                                    children: FF.name
                                  })]
                                }, FF.name))), (0, lF.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: pF ? ") => " : ")"
                                }), pF && !jF.returns && (0, lF.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), jF.returns && jF.returns.type && (0, lF.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!pF && (0, lF.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, lF.jsx)(Qj, {
                                  type: jF.returns.type
                                })]
                              })]
                            })
                          }

                          function Zv(FF) {
                            let {
                              title: jF,
                              references: pF
                            } = FF;
                            const oF = (0, HF.useContext)(lj);
                            return (0, lF.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, lF.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: jF
                              }), pF.map((FF => (0, lF.jsx)(WF.d, {
                                to: GF(oF, dF(FF.pageId), FF.anchor),
                                children: FF.label
                              }, `${FF.pageId}#${FF.anchor}`)))]
                            })
                          }

                          function yv(FF) {
                            var jF, pF;
                            let {
                              pageId: HF,
                              anchor: oF
                            } = FF;
                            const vF = vv({
                                pageId: HF,
                                anchor: oF
                              }),
                              WF = null !== (jF = function() {
                                if (!Kv) {
                                  Kv = new Map;
                                  const HF = new Set(VF.filter((FF => "callbacks" === FF.layout)).flatMap((FF => BF(FF).sections.map((FF => FF.heading.text)))));
                                  for (const oF of VF)
                                    if ("article" === oF.layout || "snippets" === oF.layout)
                                      for (const vF of (0, YF.r)(BF(oF)))
                                        for (const {
                                            code: WF
                                          }
                                          of(0, YF.k)(vF.blocks))
                                          for (const tF of Cv(WF, HF)) {
                                            const HF = qj().get(tF);
                                            if (HF) {
                                              var FF, jF, pF;
                                              const WF = {
                                                pageId: oF.id,
                                                anchor: null !== (FF = null === (jF = vF.heading) || void 0 === jF ? void 0 : jF.anchor) && void 0 !== FF ? FF : "",
                                                label: null !== (pF = oF.navTitle) && void 0 !== pF ? pF : oF.title
                                              };
                                              qv(Kv, vv(HF), WF, !1)
                                            }
                                          }
                                }
                                return Kv
                              }().get(vF)) && void 0 !== jF ? jF : [],
                              tF = null !== (pF = function() {
                                if (!tv) {
                                  tv = new Map;
                                  const FF = dF("changelog");
                                  for (const jF of BF(FF).sections) {
                                    const pF = new Set(jF.blocks.flatMap((FF => [...zv(FF)])));
                                    for (const HF of pF) {
                                      const pF = {
                                        pageId: FF.id,
                                        anchor: jF.heading.anchor,
                                        label: jF.heading.text
                                      };
                                      qv(tv, HF, pF, !0)
                                    }
                                  }
                                }
                                return tv
                              }().get(vF)) && void 0 !== pF ? pF : [];
                            return 0 === WF.length && 0 === tF.length ? null : (0, lF.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [WF.length > 0 && (0, lF.jsx)(Zv, {
                                title: "Used in",
                                references: WF
                              }), tF.length > 0 && (0, lF.jsx)(Zv, {
                                title: "Changelog",
                                references: tF
                              })]
                            })
                          }

                          function Jv(FF) {
                            let {
                              method: jF,
                              pageId: pF,
                              anchor: HF,
                              isCallback: oF
                            } = FF;
                            const vF = oF ? void 0 : tj().get(jF.name),
                              WF = jF.description.length > 0 || null === vF || void 0 === vF || !vF.description ? jF.description : (0, YF.x)(vF.description);
                            return (0, lF.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, lF.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, lF.jsx)(zp, {
                                  level: 2,
                                  text: jF.name,
                                  anchor: HF,
                                  className: "DocsCardTitle"
                                }), (0, lF.jsx)(RF, {
                                  text: lv(jF, oF),
                                  label: oF ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, lF.jsx)(sv, {
                                method: jF,
                                isCallback: oF
                              }), vF && null !== vF.deprecation && (0, lF.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, lF.jsx)("strong", {
                                  children: "Deprecated"
                                }), vF.deprecation && (0, lF.jsxs)(lF.Fragment, {
                                  children: [": ", (0, lF.jsx)(Oj, {
                                    text: (tF = vF.deprecation, (0, jv.r)(tF, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, jv.g)("`\\w"), (FF => {
                                      let [jF] = FF;
                                      return qj().has(jF) ? `\`${jF}\`` : jF
                                    })))
                                  })]
                                })]
                              }), WF.length > 0 && (0, lF.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, lF.jsx)(ip, {
                                  blocks: WF
                                })
                              }), jF.params.length > 0 && (0, lF.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, lF.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, lF.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: jF.params.map((FF => (0, lF.jsxs)("div", {
                                    id: `${jF.name}-${iv(FF)}`,
                                    className: "DocsParam",
                                    children: [(0, lF.jsxs)("dt", {
                                      children: [(0, lF.jsx)("code", {
                                        className: "DocsParamName",
                                        children: FF.name
                                      }), (0, lF.jsx)(Qj, {
                                        type: FF.type
                                      })]
                                    }), FF.description && (0, lF.jsx)("dd", {
                                      children: (0, lF.jsx)(Oj, {
                                        text: FF.description
                                      })
                                    })]
                                  }, FF.name)))
                                })]
                              }), jF.returns && (jF.returns.type || jF.returns.description.length > 0) && (0, lF.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, lF.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, lF.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [jF.returns.type && (0, lF.jsx)(Qj, {
                                    type: jF.returns.type
                                  }), jF.returns.description.length > 0 && (0, lF.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, lF.jsx)(ip, {
                                      blocks: jF.returns.description
                                    })
                                  })]
                                })]
                              }), (0, lF.jsx)(yv, {
                                pageId: pF,
                                anchor: HF
                              })]
                            });
                            var tF
                          }

                          function Rv(FF) {
                            var jF;
                            return null !== FF.defaultValue && "undefined" !== FF.defaultValue ? FF.defaultValue : null !== (jF = FF.example) && void 0 !== jF ? jF : "value"
                          }

                          function Dv(FF) {
                            let {
                              setting: jF,
                              pageId: pF,
                              anchor: HF,
                              setterSnippet: oF
                            } = FF;
                            const vF = null === jF.defaultValue ? null : Jj(jF.defaultValue);
                            return (0, lF.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, lF.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, lF.jsx)(zp, {
                                  level: 2,
                                  text: jF.name,
                                  anchor: HF,
                                  className: "DocsCardTitle"
                                }), (0, lF.jsx)(RF, {
                                  text: oF(jF.name, Rv(jF)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, lF.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, lF.jsxs)("div", {
                                  children: [(0, lF.jsx)("dt", {
                                    children: "Type"
                                  }), (0, lF.jsx)("dd", {
                                    children: (0, lF.jsx)(Qj, {
                                      type: jF.type
                                    })
                                  })]
                                }), null !== jF.defaultValue && (0, lF.jsxs)("div", {
                                  children: [(0, lF.jsx)("dt", {
                                    children: "Default"
                                  }), (0, lF.jsx)("dd", {
                                    children: (0, lF.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [vF && (0, lF.jsx)(Rj, {
                                        colour: vF
                                      }), jF.defaultValue]
                                    })
                                  })]
                                }), null !== jF.example && (0, lF.jsxs)("div", {
                                  children: [(0, lF.jsx)("dt", {
                                    children: "Example"
                                  }), (0, lF.jsx)("dd", {
                                    children: (0, lF.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: jF.example
                                    })
                                  })]
                                })]
                              }), jF.description.length > 0 && (0, lF.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, lF.jsx)(ip, {
                                  blocks: jF.description
                                })
                              }), (0, lF.jsx)(yv, {
                                pageId: pF,
                                anchor: HF
                              })]
                            })
                          }

                          function hv(FF) {
                            let {
                              section: jF
                            } = FF;
                            return (0, lF.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, lF.jsx)(zp, {
                                level: 2,
                                text: jF.heading.text,
                                anchor: jF.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, lF.jsx)("div", {
                                className: "DocsProse",
                                children: (0, lF.jsx)(ip, {
                                  blocks: jF.blocks
                                })
                              })]
                            })
                          }

                          function bv(FF) {
                            let {
                              section: jF
                            } = FF;
                            return (0, lF.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, lF.jsx)(zp, {
                                level: jF.heading.level,
                                text: jF.heading.text,
                                anchor: jF.heading.anchor
                              }), (0, lF.jsx)(ip, {
                                blocks: jF.blocks
                              })]
                            })
                          }
                          const Ov = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function Yv(FF) {
                            let {
                              page: jF,
                              section: pF
                            } = FF;
                            if ("methods" === jF.layout || "callbacks" === jF.layout) return (0, lF.jsx)(Jv, {
                              method: Op(pF),
                              pageId: jF.id,
                              anchor: pF.heading.anchor,
                              isCallback: "callbacks" === jF.layout
                            });
                            if ("settings" === jF.layout) {
                              const FF = function(FF) {
                                const jF = {
                                  name: FF.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const HF of FF.blocks) {
                                  var pF;
                                  if (bp(HF)) continue;
                                  const FF = "paragraph" === HF.kind ? HF.text.match(Yp) : null;
                                  if (!FF) {
                                    jF.description.push(HF);
                                    continue
                                  }
                                  const oF = null !== (pF = hp(FF[2])) && void 0 !== pF ? pF : FF[2];
                                  "Type" === FF[1] ? jF.type = oF : "Default" === FF[1] ? jF.defaultValue = oF : "" !== oF && (jF.example = oF)
                                }
                                return jF.type ? jF : null
                              }(pF);
                              if (FF) return (0, lF.jsx)(Dv, {
                                setting: FF,
                                pageId: jF.id,
                                anchor: pF.heading.anchor,
                                setterSnippet: jF.setterSnippet
                              })
                            }
                            return "snippets" === jF.layout ? (0, lF.jsx)(hv, {
                              section: pF
                            }) : "changelog" === jF.layout ? (0, lF.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, lF.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, lF.jsx)(zp, {
                                  level: 2,
                                  text: pF.heading.text,
                                  anchor: pF.heading.anchor
                                })
                              }), (0, lF.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, lF.jsx)(ip, {
                                  blocks: Xp(pF.blocks)
                                })
                              })]
                            }) : jF.gallery ? (0, lF.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, lF.jsx)(zp, {
                                level: pF.heading.level,
                                text: pF.heading.text,
                                anchor: pF.heading.anchor
                              }), (0, lF.jsx)(mH, {
                                kind: jF.gallery,
                                content: BF(jF),
                                blocks: pF.blocks
                              })]
                            }) : (0, lF.jsx)(bv, {
                              section: pF
                            })
                          }

                          function Xv(FF) {
                            let {
                              page: jF,
                              onTocChange: pF
                            } = FF;
                            const oF = BF(jF),
                              [vF, WF] = (0, HF.useState)(""),
                              tF = "article" !== jF.layout,
                              KF = Zp(jF.gallery) ? jF.gallery : null,
                              zF = null !== KF,
                              CF = vF.trim().toLowerCase(),
                              qF = (0, HF.useRef)(null),
                              gF = (0, HF.useCallback)((FF => {
                                var jF;
                                null === (jF = qF.current) || void 0 === jF || jF.preview(FF)
                              }), []),
                              iF = (0, HF.useMemo)((() => {
                                if (!jF.hasParticlePlayground) return [];
                                const FF = Mp(oF.intro).find((FF => "names" === FF.kind && !FF.names.some((FF => null !== np(FF.name)))));
                                return "names" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.names.map((FF => FF.name)) : []
                              }), [jF, oF]),
                              sF = (0, HF.useMemo)((() => {
                                if (!jF.hasTextPlayground) return [];
                                const FF = oF.sections.flatMap((FF => FF.blocks.flatMap((FF => {
                                  var jF;
                                  return (null !== (jF = Ip(FF)) && void 0 !== jF ? jF : []).flatMap((FF => nj(FF.name) ? [FF.name] : []))
                                }))));
                                return [...new Set(FF)]
                              }), [jF, oF]),
                              ZF = (0, HF.useMemo)((() => CF ? oF.sections.filter((FF => function(FF, jF) {
                                return !!FF.heading.text.toLowerCase().includes(jF) || FF.blocks.some((FF => (0, YF.g)(FF).toLowerCase().includes(jF)))
                              }(FF, CF))) : oF.sections), [oF, CF]),
                              yF = (0, HF.useMemo)((() => function(FF, jF) {
                                return "article" !== FF.layout ? jF.map((FF => ({
                                  anchor: FF.heading.anchor,
                                  text: FF.heading.text,
                                  level: 2
                                }))) : jF.flatMap((FF => {
                                  const jF = FF.blocks.flatMap((FF => "heading" === FF.kind && 3 === FF.level ? [{
                                    anchor: FF.anchor,
                                    text: FF.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: FF.heading.anchor,
                                    text: FF.heading.text,
                                    level: 2
                                  }, ...jF]
                                }))
                              }(jF, ZF)), [jF, ZF]);
                            return (0, HF.useEffect)((() => {
                              pF(yF)
                            }), [yF, pF]), (0, lF.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, lF.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, lF.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: oF.title || jF.title
                                }), (0, lF.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: jF.summary
                                }), (0, lF.jsx)(rH, {
                                  page: jF
                                }), tF && (0, lF.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, lF.jsxs)("span", {
                                    children: [(0, lF.jsx)("strong", {
                                      children: oF.sections.length
                                    }), " ", Ov[jF.layout]]
                                  })
                                })]
                              }), "" === jF.slug && (0, lF.jsx)(MH, {}), KF && (0, lF.jsx)(fH, {
                                kind: KF
                              }, KF), jF.hasParticlePlayground && (0, lF.jsx)(zo, {
                                ref: qF,
                                textures: iF
                              }), !zF && oF.intro.length > 0 && (0, lF.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: jF.gallery ? (0, lF.jsx)(JH.Provider, {
                                  value: jF.hasParticlePlayground ? gF : null,
                                  children: (0, lF.jsx)(mH, {
                                    kind: jF.gallery,
                                    content: oF,
                                    blocks: oF.intro
                                  })
                                }) : (0, lF.jsx)(ip, {
                                  blocks: Xp(oF.intro)
                                })
                              }), jF.hasTextPlayground && (0, lF.jsx)(Qo, {
                                fontAwesomeIcons: sF
                              }), jF.hasVoicePlayground && (0, lF.jsx)(Fv, {}), jF.childPageIds && (0, lF.jsx)(MH, {
                                cards: jF.childPageIds.map((FF => ({
                                  pageId: FF
                                }))),
                                label: jF.title
                              }), tF && (0, lF.jsx)(Rp, {
                                className: "DocsFilterBar",
                                value: vF,
                                placeholder: `Filter ${oF.sections.length} ${Ov[jF.layout]}\u2026`,
                                label: `Filter ${Ov[jF.layout]}`,
                                onChange: WF,
                                count: CF ? {
                                  visible: ZF.length,
                                  total: oF.sections.length
                                } : null
                              }), !zF && (0, lF.jsxs)("div", {
                                className: `DocsSections Layout-${jF.layout}`,
                                children: [ZF.map((FF => (0, lF.jsx)(Yv, {
                                  page: jF,
                                  section: FF
                                }, FF.heading.anchor))), 0 === ZF.length && (0, lF.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Ov[jF.layout], " match \u201c", vF, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Qv = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function mv(FF) {
                            let {
                              entry: jF,
                              isActive: pF,
                              onNavigate: HF,
                              label: oF,
                              children: WF
                            } = FF;
                            return (0, lF.jsx)("a", {
                              href: `#${jF.anchor}`,
                              "aria-label": oF,
                              className: vF()(`Level${jF.level}`, {
                                Active: pF
                              }),
                              "aria-current": pF ? "location" : void 0,
                              onClick: FF => {
                                FF.preventDefault(), HF(jF.anchor)
                              },
                              children: WF
                            })
                          }

                          function Iv(FF) {
                            let {
                              toc: jF,
                              activeAnchor: pF,
                              onNavigate: oF
                            } = FF;
                            const WF = Math.max(0, jF.findIndex((FF => FF.anchor === pF))),
                              tF = (0, HF.useRef)(null),
                              KF = (0, HF.useRef)(!1);
                            (0, HF.useEffect)((() => {
                              var FF, pF;
                              const HF = null === (FF = tF.current) || void 0 === FF ? void 0 : FF.closest(".DocsToc"),
                                oF = null === (pF = tF.current) || void 0 === pF ? void 0 : pF.querySelector(".DocsTimelineNotch.Active");
                              if (!HF || !oF) return;
                              let vF = 0;
                              if (WF === jF.length - 1) vF = HF.scrollHeight;
                              else if (WF > 0) {
                                const FF = HF.getBoundingClientRect(),
                                  jF = oF.getBoundingClientRect();
                                vF = HF.scrollTop + jF.top + jF.height / 2 - (FF.top + HF.clientHeight / 2)
                              }
                              HF.scrollTo({
                                top: vF,
                                behavior: KF.current ? "smooth" : "auto"
                              }), KF.current = !0
                            }), [WF, jF.length]);
                            const zF = [];
                            return jF.forEach(((FF, jF) => {
                              var pF, HF, oF;
                              const vF = function(FF) {
                                  const jF = FF.trim().match(Qv);
                                  return jF ? {
                                    day: jF[1],
                                    month: `${jF[2]} ${jF[3]}`
                                  } : null
                                }(FF.text),
                                WF = null !== (pF = null === vF || void 0 === vF ? void 0 : vF.month) && void 0 !== pF ? pF : null;
                              null !== WF && (null === (HF = zF.at(-1)) || void 0 === HF ? void 0 : HF.month) === WF || zF.push({
                                month: WF,
                                entries: []
                              }), zF.at(-1).entries.push({
                                entry: FF,
                                day: null !== (oF = null === vF || void 0 === vF ? void 0 : vF.day) && void 0 !== oF ? oF : null,
                                index: jF
                              })
                            })), (0, lF.jsx)("ol", {
                              ref: tF,
                              className: "DocsTimeline",
                              children: zF.map((FF => {
                                let {
                                  month: jF,
                                  entries: pF
                                } = FF;
                                return (0, lF.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [jF && (0, lF.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: jF
                                  }), (0, lF.jsx)("ol", {
                                    children: pF.map((FF => {
                                      let {
                                        entry: jF,
                                        day: pF,
                                        index: HF
                                      } = FF;
                                      return (0, lF.jsx)("li", {
                                        className: vF()("DocsTimelineNotch", {
                                          Passed: HF < WF,
                                          Active: HF === WF
                                        }),
                                        children: (0, lF.jsx)(mv, {
                                          entry: jF,
                                          isActive: HF === WF,
                                          onNavigate: oF,
                                          label: jF.text,
                                          children: (0, lF.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== pF && void 0 !== pF ? pF : jF.text
                                          })
                                        })
                                      }, jF.anchor)
                                    }))
                                  })]
                                }, pF[0].entry.anchor)
                              }))
                            })
                          }

                          function Mv(FF) {
                            let {
                              isChangelog: jF,
                              toc: pF,
                              activeAnchor: HF,
                              onNavigate: oF
                            } = FF;
                            return 0 === pF.length ? null : (0, lF.jsxs)(lF.Fragment, {
                              children: [(0, lF.jsx)("div", {
                                className: "DocsTocTitle",
                                children: jF ? "Updates" : "On this page"
                              }), jF ? (0, lF.jsx)(Iv, {
                                toc: pF,
                                activeAnchor: HF,
                                onNavigate: oF
                              }) : (0, lF.jsx)("ul", {
                                children: pF.map((FF => (0, lF.jsx)("li", {
                                  children: (0, lF.jsx)(mv, {
                                    entry: FF,
                                    isActive: FF.anchor === HF,
                                    onNavigate: oF,
                                    children: FF.text.replace(/`/g, "")
                                  })
                                }, FF.anchor)))
                              })]
                            })
                          }
                          const Tv = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            Lv = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            xv = 20,
                            fv = 10,
                            av = 40,
                            Vv = 120;
                          let Ev;

                          function dv(FF) {
                            const jF = FF.gallery;
                            if (!jF) return [];
                            if (Zp(jF)) return function(FF) {
                              return Jp(FF).entries.map((FF => FF.name))
                            }(jF).map((pF => ({
                              page: FF,
                              anchor: Lp(jF, pF),
                              title: pF,
                              kind: Lv[jF],
                              text: "",
                              listedUnder: FF.title
                            })));
                            const pF = BF(FF);
                            return (0, YF.r)(pF).flatMap((HF => {
                              const oF = HF.heading ? `${FF.title} \u203a ${HF.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : FF.title;
                              return fp(jF, pF, HF.blocks).flatMap((pF => "names" !== pF.kind ? [] : pF.names.map((HF => {
                                const vF = pF.isSongs ? "Song" : Lv[jF];
                                return {
                                  page: FF,
                                  anchor: HF.anchor,
                                  title: HF.name,
                                  kind: vF,
                                  text: "",
                                  listedUnder: oF
                                }
                              }))))
                            }))
                          }

                          function nv(FF, jF, pF) {
                            const HF = FF.title.toLowerCase();
                            let oF = 0;
                            if (HF === jF) oF = 100;
                            else if (HF.startsWith(jF)) oF = 80;
                            else if (HF.includes(jF)) oF = 60;
                            else if (pF.every((FF => HF.includes(FF)))) oF = 45;
                            else {
                              if (!FF.text.toLowerCase().includes(jF)) return 0;
                              oF = 20
                            }
                            return oF - Math.min(HF.length / 10, 9) + ("Page" === FF.kind ? 8 : "Method" === FF.kind ? 3 : 0) - (FF.listedUnder ? xv : 0)
                          }

                          function Bv(FF, jF) {
                            const pF = FF.toLowerCase().indexOf(jF),
                              HF = Math.max(0, pF - Vv / 3);
                            return `${HF>0?"\u2026":""}${FF.slice(HF,HF+Vv)}${HF+Vv<FF.length?"\u2026":""}`
                          }

                          function Av(FF) {
                            let {
                              text: jF,
                              query: pF
                            } = FF;
                            const HF = pF ? jF.toLowerCase().indexOf(pF) : -1;
                            return -1 === HF ? (0, lF.jsx)(lF.Fragment, {
                              children: jF
                            }) : (0, lF.jsxs)(lF.Fragment, {
                              children: [jF.slice(0, HF), (0, lF.jsx)("mark", {
                                children: jF.slice(HF, HF + pF.length)
                              }), jF.slice(HF + pF.length)]
                            })
                          }

                          function Uv(FF) {
                            let {
                              basePath: jF,
                              onClose: pF
                            } = FF;
                            const oF = (0, tF.s)(),
                              [WF, KF] = (0, HF.useState)(""),
                              [zF, CF] = (0, HF.useState)(0),
                              qF = (0, HF.useRef)(null),
                              gF = (0, HF.useRef)(null),
                              iF = WF.trim().toLowerCase(),
                              sF = (0, HF.useMemo)((() => {
                                const FF = (Ev || (Ev = VF.flatMap((FF => {
                                  const jF = BF(FF);
                                  return [{
                                    page: FF,
                                    anchor: "",
                                    title: FF.title,
                                    kind: "Page",
                                    text: FF.summary
                                  }, ...jF.sections.flatMap((jF => {
                                    const pF = jF.blocks.filter((FF => "paragraph" === FF.kind)).map(YF.g).join(" ").replace(/[`*]/g, ""),
                                      HF = {
                                        page: FF,
                                        anchor: jF.heading.anchor,
                                        title: jF.heading.text.replace(/`/g, ""),
                                        kind: Tv[FF.layout],
                                        text: pF
                                      },
                                      oF = jF.blocks.flatMap((jF => "article" === FF.layout && "heading" === jF.kind && 3 === jF.level ? [{
                                        page: FF,
                                        anchor: jF.anchor,
                                        title: jF.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: HF.title
                                      }] : []));
                                    return [HF, ...oF]
                                  })), ...dv(FF)]
                                }))), Ev);
                                if (!iF) return FF.filter((FF => "Page" === FF.kind));
                                const jF = iF.split(/\s+/);
                                let pF = 0;
                                return FF.map((FF => ({
                                  entry: FF,
                                  score: nv(FF, iF, jF)
                                }))).filter((FF => FF.score > 0)).sort(((FF, jF) => jF.score - FF.score)).filter((FF => !FF.entry.listedUnder || (pF++, pF <= fv))).slice(0, av).map((FF => FF.entry))
                              }), [iF]);
                            (0, HF.useEffect)((() => {
                              CF(0)
                            }), [iF]), (0, HF.useEffect)((() => {
                              const FF = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === FF || void 0 === FF || FF.focus()
                              }
                            }), []), (0, HF.useEffect)((() => {
                              var FF, jF;
                              null === (FF = qF.current) || void 0 === FF || null === (jF = FF.querySelector(".Active")) || void 0 === jF || jF.scrollIntoView({
                                block: "nearest"
                              })
                            }), [zF]);
                            const yF = FF => {
                              oF(GF(jF, FF.page, FF.anchor)), pF()
                            };
                            return (0, lF.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: FF => {
                                FF.target === FF.currentTarget && pF()
                              },
                              children: (0, lF.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: FF => {
                                  FF.target !== gF.current && FF.preventDefault()
                                },
                                onKeyDown: FF => {
                                  if ("Escape" === FF.key) pF();
                                  else if ("Tab" === FF.key) {
                                    var jF;
                                    FF.preventDefault(), null === (jF = gF.current) || void 0 === jF || jF.focus()
                                  }
                                },
                                children: [(0, lF.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, lF.jsx)(ZF, {
                                    name: "magnifying-glass"
                                  }), (0, lF.jsx)("input", {
                                    ref: gF,
                                    autoFocus: !0,
                                    value: WF,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": sF.length > 0 ? `DocsSearchResult-${zF}` : void 0,
                                    onChange: FF => {
                                      KF(FF.target.value)
                                    },
                                    onKeyDown: FF => {
                                      if ("ArrowDown" === FF.key || "ArrowUp" === FF.key) {
                                        FF.preventDefault();
                                        const jF = "ArrowDown" === FF.key ? 1 : -1;
                                        CF((zF + jF + sF.length) % Math.max(sF.length, 1))
                                      } else "Enter" === FF.key && sF[zF] && yF(sF[zF])
                                    }
                                  }), (0, lF.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, lF.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: qF,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!iF && (0, lF.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), sF.map(((FF, jF) => {
                                    var pF;
                                    return (0, lF.jsxs)("li", {
                                      id: `DocsSearchResult-${jF}`,
                                      role: "option",
                                      "aria-selected": jF === zF,
                                      className: vF()("DocsSearchResult", {
                                        Active: jF === zF
                                      }),
                                      onMouseMove: () => {
                                        CF(jF)
                                      },
                                      onClick: () => {
                                        yF(FF)
                                      },
                                      children: [(0, lF.jsx)(ZF, {
                                        name: FF.page.icon
                                      }), (0, lF.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, lF.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, lF.jsx)(Av, {
                                            text: FF.title,
                                            query: iF
                                          })
                                        }), FF.text && (0, lF.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, lF.jsx)(Av, {
                                            text: Bv(FF.text, iF),
                                            query: iF
                                          })
                                        })]
                                      }), (0, lF.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === FF.kind ? "Page" : null !== (pF = FF.listedUnder) && void 0 !== pF ? pF : `${FF.kind} \xb7 ${FF.page.title}`
                                      })]
                                    }, `${FF.page.id}#${FF.anchor}`)
                                  })), iF && 0 === sF.length && (0, lF.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", WF, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function ev(FF, jF) {
                            if (jF < 10) return `${FF.toFixed(1)}s`;
                            const pF = Math.floor(FF);
                            return `${Math.floor(pF/60)}:${String(pF%60).padStart(2,"0")}`
                          }

                          function Gv() {
                            const FF = qH((FF => FF.track)),
                              jF = qH((FF => FF.volume)),
                              [pF, oF] = (0, HF.useState)(0),
                              WF = (0, HF.useRef)(pH);
                            if ((0, HF.useEffect)((() => {
                                if (!FF) return;
                                if (oF(sH()), "playing" !== FF.status) return;
                                let jF = 0;
                                const pF = () => {
                                  oF(sH()), jF = requestAnimationFrame(pF)
                                };
                                return jF = requestAnimationFrame(pF), () => {
                                  cancelAnimationFrame(jF)
                                }
                              }), [FF]), !FF) return null;
                            const tF = "paused" !== FF.status,
                              KF = Math.min(pF, FF.duration);
                            return (0, lF.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, lF.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, lF.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": tF ? `Pause ${FF.name}` : `Play ${FF.name}`,
                                  onClick: lH,
                                  children: (0, lF.jsx)(ZF, {
                                    name: tF ? "pause" : "play"
                                  })
                                }), (0, lF.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, lF.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, lF.jsx)("code", {
                                      children: FF.name
                                    }), (0, lF.jsx)("span", {
                                      children: FF.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, lF.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, lF.jsx)("span", {
                                      children: ev(KF, FF.duration)
                                    }), (0, lF.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: FF.duration || 1,
                                      step: .01,
                                      value: KF,
                                      disabled: 0 === FF.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${ev(KF,FF.duration)} of ${ev(FF.duration,FF.duration)}`,
                                      onChange: FF => {
                                        const jF = Number(FF.target.value);
                                        ! function(FF) {
                                          var jF;
                                          tH = FF, null === (jF = vH) || void 0 === jF || jF.seek(FF)
                                        }(jF), oF(jF)
                                      }
                                    }), (0, lF.jsx)("span", {
                                      children: FF.duration > 0 ? ev(FF.duration, FF.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, lF.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, lF.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === jF ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === jF ? ZH(WF.current) : (WF.current = jF, ZH(0))
                                    },
                                    children: (0, lF.jsx)(ZF, {
                                      name: "volume",
                                      className: vF()({
                                        Muted: 0 === jF
                                      })
                                    })
                                  }), (0, lF.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: jF,
                                    "aria-label": "Volume",
                                    onChange: FF => {
                                      ZH(Number(FF.target.value))
                                    }
                                  })]
                                }), (0, lF.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var jF;
                                    null === (jF = document.querySelector(`[data-docs-track="${CSS.escape(HH(FF.name,FF.isSong))}"]`)) || void 0 === jF || jF.focus(), yH()
                                  },
                                  children: (0, lF.jsx)(ZF, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Sv = pF(29);
                          const wv = "docsTheme",
                            cv = window.matchMedia("(prefers-color-scheme: light)");

                          function uv(FF) {
                            let {
                              theme: jF,
                              onChange: pF
                            } = FF;
                            const HF = "dark" === jF ? "light" : "dark";
                            return (0, lF.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${HF} theme`,
                              title: `Switch to ${HF} theme`,
                              onClick: () => {
                                pF(HF)
                              },
                              children: (0, lF.jsx)(ZF, {
                                name: "dark" === jF ? "moon" : "sun"
                              })
                            })
                          }
                          const rv = "https://github.com/Bloxdy/code-api",
                            kv = "https://discord.gg/playbloxd",
                            Pv = 180,
                            Nv = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function FW(FF) {
                            let {
                              basePath: jF,
                              activePageId: pF,
                              onNavigate: HF
                            } = FF;
                            return (0, lF.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: EF.map((FF => (0, lF.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, lF.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: FF.title
                                }), FF.pageIds.map((FF => {
                                  var oF;
                                  const tF = dF(FF);
                                  return (0, lF.jsxs)(WF.d, {
                                    to: GF(jF, tF),
                                    className: vF()("DocsNavLink", {
                                      Active: tF.id === pF
                                    }),
                                    "aria-current": tF.id === pF ? "page" : void 0,
                                    onClick: HF,
                                    children: [(0, lF.jsx)(ZF, {
                                      name: tF.icon
                                    }), (0, lF.jsx)("span", {
                                      children: null !== (oF = tF.navTitle) && void 0 !== oF ? oF : tF.title
                                    })]
                                  }, tF.id)
                                }))]
                              }, FF.title)))
                            })
                          }

                          function jW(FF) {
                            let {
                              basePath: jF,
                              pageId: pF
                            } = FF;
                            const HF = EF.flatMap((FF => FF.pageIds)),
                              oF = HF.indexOf(pF),
                              vF = oF > 0 ? dF(HF[oF - 1]) : null,
                              tF = oF < HF.length - 1 ? dF(HF[oF + 1]) : null;
                            return (0, lF.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [vF ? (0, lF.jsxs)(WF.d, {
                                className: "DocsPagerLink Previous",
                                to: GF(jF, vF),
                                children: [(0, lF.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, lF.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: vF.title
                                })]
                              }) : (0, lF.jsx)("span", {}), tF && (0, lF.jsxs)(WF.d, {
                                className: "DocsPagerLink Next",
                                to: GF(jF, tF),
                                children: [(0, lF.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, lF.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: tF.title
                                })]
                              })]
                            })
                          }

                          function pW(FF) {
                            let {
                              basePath: jF,
                              embedded: pF = !1
                            } = FF;
                            const {
                              pageSlug: oF = ""
                            } = (0, tF.v)(), zF = (0, tF.q)(), CF = (0, tF.s)(), qF = (gF = oF, VF.find((FF => FF.slug === gF)));
                            var gF;
                            const [iF, sF] = function() {
                              const [FF, jF] = (0, HF.useState)((() => {
                                const FF = Sv.j.getItem(wv);
                                return "dark" === FF || "light" === FF ? FF : null
                              })), [pF, oF] = (0, HF.useState)(cv.matches ? "light" : "dark");
                              return (0, HF.useEffect)((() => {
                                const FF = () => {
                                  oF(cv.matches ? "light" : "dark")
                                };
                                return cv.addEventListener("change", FF), () => {
                                  cv.removeEventListener("change", FF)
                                }
                              }), []), [null !== FF && void 0 !== FF ? FF : pF, FF => {
                                Sv.j.setItem(wv, FF), jF(FF)
                              }]
                            }(), [yF, JF] = (0, HF.useState)(null), [RF, DF] = (0, HF.useState)(!1), [hF, bF] = (0, HF.useState)(!1), [OF, XF] = (0, HF.useState)([]), QF = function(FF, jF) {
                              const [pF, oF] = (0, HF.useState)("");
                              return (0, HF.useEffect)((() => {
                                if (!jF) return;
                                let pF = 0;
                                const HF = () => {
                                    var HF, vF;
                                    pF = 0;
                                    const WF = jF.getBoundingClientRect().top + Pv;
                                    let tF = null !== (HF = null === (vF = FF[0]) || void 0 === vF ? void 0 : vF.anchor) && void 0 !== HF ? HF : "";
                                    for (const jF of FF) {
                                      const FF = document.getElementById(jF.anchor);
                                      FF && FF.getBoundingClientRect().top <= WF && (tF = jF.anchor)
                                    }
                                    jF.scrollTop + jF.clientHeight >= jF.scrollHeight - 2 && jF.scrollTop > 0 && FF.length > 0 && (tF = FF[FF.length - 1].anchor), oF(tF)
                                  },
                                  vF = () => {
                                    pF || (pF = requestAnimationFrame(HF))
                                  };
                                return HF(), jF.addEventListener("scroll", vF, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(pF), jF.removeEventListener("scroll", vF)
                                }
                              }), [FF, jF]), pF
                            }(OF, yF), mF = "" === oF && zF.hash ? function(FF) {
                              const jF = (0, YF.o)(FF);
                              if (AF(dF("welcome"), jF)) return null;
                              const pF = Object.hasOwn(eF, jF) ? eF[jF] : null;
                              if (pF) return {
                                page: dF(pF.pageId),
                                anchor: pF.anchor
                              };
                              const HF = dF("readme");
                              return AF(HF, jF) ? {
                                page: HF,
                                anchor: jF
                              } : UF(`#${jF}`)
                            }(zF.hash) : null;
                            (0, HF.useEffect)((() => (KF.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              KF.e.set({
                                musicOnFromPage: !0
                              }), yH()
                            })), []), (0, HF.useEffect)((() => {
                              const FF = FF => {
                                const jF = FF.target;
                                if (jF.closest(".DocsTextDialog")) return;
                                const pF = jF.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(jF.tagName);
                                "k" === FF.key && (FF.metaKey || FF.ctrlKey) || "/" === FF.key && !pF ? (FF.preventDefault(), bF(!0)) : "Escape" === FF.key && DF(!1)
                              };
                              return window.addEventListener("keydown", FF), () => {
                                window.removeEventListener("keydown", FF)
                              }
                            }), []);
                            const IF = (0, HF.useRef)(null);
                            (0, HF.useLayoutEffect)((() => {
                              var FF, jF;
                              if (!yF) return;
                              const pF = IF.current === zF.pathname;
                              IF.current = zF.pathname;
                              const HF = (0, YF.o)(zF.hash),
                                oF = HF ? document.getElementById(HF) : null;
                              if (null === (FF = yF.querySelector(".DocsTargeted")) || void 0 === FF || FF.classList.remove("DocsTargeted"), null === oF || void 0 === oF || null === (jF = oF.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === jF || jF.classList.add("DocsTargeted"), oF) {
                                var vF;
                                const FF = oF.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (vF = oF.closest(".DocsChangelogEntry")) && void 0 !== vF ? vF : oF).scrollIntoView({
                                  block: FF ? "center" : "start",
                                  behavior: pF ? "smooth" : "auto"
                                })
                              } else pF || yF.scrollTo({
                                top: 0
                              })
                            }), [yF, zF.pathname, zF.hash, zF.key]);
                            const MF = (0, HF.useCallback)((() => {
                                DF(!1)
                              }), []),
                              TF = (0, HF.useCallback)((FF => {
                                CF({
                                  hash: FF
                                })
                              }), [CF]);
                            if (mF) return (0, lF.jsx)(tF.e, {
                              replace: !0,
                              to: GF(jF, mF.page, mF.anchor)
                            });
                            if (!qF) return (0, lF.jsx)(tF.e, {
                              replace: !0,
                              to: jF
                            });
                            const LF = pF ? "div" : "main";
                            return (0, lF.jsx)(lj.Provider, {
                              value: jF,
                              children: (0, lF.jsx)(sj.Provider, {
                                value: yF,
                                children: (0, lF.jsxs)("div", {
                                  ref: JF,
                                  className: vF()("DocsSite", {
                                    Embedded: pF,
                                    NavOpen: RF
                                  }),
                                  "data-theme": iF,
                                  children: [(0, lF.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, lF.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": RF ? "Close menu" : "Open menu",
                                      "aria-expanded": RF,
                                      onClick: () => {
                                        DF(!RF)
                                      },
                                      children: (0, lF.jsx)(ZF, {
                                        name: RF ? "cross" : "menu"
                                      })
                                    }), (0, lF.jsxs)(WF.d, {
                                      to: jF,
                                      className: "DocsBrand",
                                      children: [(0, lF.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, lF.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, lF.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, lF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        bF(!0)
                                      },
                                      children: [(0, lF.jsx)(ZF, {
                                        name: "magnifying-glass"
                                      }), (0, lF.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, lF.jsxs)("kbd", {
                                        children: [Nv ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, lF.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, lF.jsxs)("a", {
                                        href: kv,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, lF.jsx)(ZF, {
                                          name: "discord"
                                        }), (0, lF.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, lF.jsxs)("a", {
                                        href: rv,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, lF.jsx)(ZF, {
                                          name: "external-link"
                                        }), (0, lF.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !pF && (0, lF.jsxs)(WF.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, lF.jsx)(ZF, {
                                          name: "play"
                                        }), (0, lF.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, lF.jsx)(uv, {
                                        theme: iF,
                                        onChange: sF
                                      })]
                                    })]
                                  }), (0, lF.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, lF.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, lF.jsx)(FW, {
                                        basePath: jF,
                                        activePageId: qF.id,
                                        onNavigate: MF
                                      })
                                    }), (0, lF.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: MF
                                    }), (0, lF.jsxs)(LF, {
                                      className: "DocsMain",
                                      children: [(0, lF.jsx)(Xv, {
                                        page: qF,
                                        onTocChange: XF
                                      }, qF.id), (0, lF.jsx)(jW, {
                                        basePath: jF,
                                        pageId: qF.id
                                      })]
                                    }), (0, lF.jsx)("aside", {
                                      className: vF()("DocsToc", {
                                        Timeline: "changelog" === qF.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, lF.jsx)(Mv, {
                                        isChangelog: "changelog" === qF.layout,
                                        toc: OF,
                                        activeAnchor: QF,
                                        onNavigate: TF
                                      })
                                    })]
                                  }), (0, lF.jsx)(Gv, {}), hF && (0, lF.jsx)(Uv, {
                                    basePath: jF,
                                    onClose: () => {
                                      bF(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6110: (FF, jF, pF) => {
                          pF.d(jF, {
                            e: () => tF
                          });
                          var HF = pF(51),
                            oF = pF(344),
                            vF = pF(2211),
                            WF = pF(1429);

                          function tF(FF) {
                            let {
                              text: jF
                            } = FF;
                            const pF = [];
                            let tF = "";
                            return (0, oF.ec)(jF).forEach(((FF, jF) => {
                              if ("string" === typeof FF || !(0, vF.e)(FF.icon)) return void(tF += "string" === typeof FF ? FF : FF.icon);
                              const oF = Math.max(0, tF.trimEnd().search(/\S{1,12}$/));
                              pF.push((0, WF.jsxs)(HF.Fragment, {
                                children: [tF.slice(0, oF), (0, WF.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [tF.slice(oF), (0, WF.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": FF.icon,
                                    children: (0, WF.jsx)(vF.c, {
                                      itemName: FF.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, jF)), tF = ""
                            })), pF.push(tF), (0, WF.jsx)(WF.Fragment, {
                              children: pF
                            })
                          }
                        }, 6043: (FF, jF, pF) => {
                          pF.d(jF, {
                            h: () => RF,
                            d: () => JF
                          });
                          var HF = pF(51),
                            oF = pF(1659),
                            vF = pF(6045),
                            WF = pF(2200),
                            tF = pF(6053),
                            KF = pF(1429);
                          const zF = (0, HF.memo)((function(FF) {
                            let {
                              initialParameters: jF
                            } = FF;
                            const pF = (0, HF.useRef)(null),
                              oF = (0, HF.useRef)(null),
                              vF = (0, HF.useRef)(0),
                              zF = (0, HF.useRef)(null),
                              CF = jF.description,
                              qF = jF.DH,
                              {
                                scale: gF,
                                rotation: iF
                              } = null !== jF && void 0 !== jF ? jF : {},
                              lF = (0, tF.d)();
                            return (0, HF.useEffect)((() => {
                              const FF = lF.onFrame((() => {
                                const FF = lF.getState();
                                if (!FF.isActive || !pF.current || !oF.current) return;
                                const jF = FF.state;
                                if (pF.current.value = jF.progress, jF.clickCount > vF.current) {
                                  vF.current = jF.clickCount;
                                  const FF = oF.current;
                                  FF.classList.add("pulse"), zF.current = setTimeout((() => {
                                    FF.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(zF.current), FF()
                              }
                            }), [lF]), (0, KF.jsx)(KF.Fragment, {
                              children: (0, KF.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== gF && {
                                    "--scale": gF
                                  },
                                  ...null !== iF && {
                                    "--rotation": `${iF}deg`
                                  }
                                },
                                children: [(0, KF.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: pF
                                }), (0, KF.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: oF,
                                  children: (0, KF.jsx)(WF.d, {
                                    text: [{
                                      icon: qF
                                    }]
                                  })
                                }), (0, KF.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, KF.jsx)(WF.d, {
                                    text: CF
                                  })
                                })]
                              })
                            })
                          }));
                          var CF = pF(1233),
                            qF = pF.n(CF);
                          const gF = 2 * Math.PI * 90,
                            iF = (0, HF.memo)((function(FF) {
                              let {
                                initialParameters: jF
                              } = FF;
                              const pF = (0, HF.useRef)(null),
                                oF = (0, HF.useRef)(null),
                                vF = (0, HF.useRef)(null),
                                zF = jF.label,
                                CF = jF.icon,
                                iF = jF.OH,
                                {
                                  scale: lF,
                                  rotation: sF,
                                  YH: ZF
                                } = null !== jF && void 0 !== jF ? jF : {},
                                yF = (0, tF.d)();
                              return (0, HF.useEffect)((() => {
                                const FF = yF.onFrame((() => {
                                  var FF, jF;
                                  const HF = yF.getState();
                                  if (!HF.isActive || !oF.current) return;
                                  const WF = HF.state,
                                    tF = null !== (FF = WF.timeRemaining) && void 0 !== FF ? FF : 0,
                                    KF = null !== (jF = WF.bH) && void 0 !== jF ? jF : 1,
                                    zF = gF * (1 - tF / KF);
                                  oF.current.style.strokeDashoffset = `${zF}`, pF.current && (pF.current.style.opacity = tF > 0 ? "1" : "0"), vF.current && iF && (vF.current.textContent = `${(tF/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  FF()
                                }
                              }), [yF, iF]), (0, KF.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: pF,
                                style: {
                                  ...null !== lF && {
                                    "--scale": lF
                                  },
                                  ...null !== sF && {
                                    "--rotation": `${sF}deg`
                                  }
                                },
                                children: [(0, KF.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, KF.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, KF.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, KF.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: gF,
                                      ref: oF
                                    })]
                                  }), (0, KF.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, KF.jsx)(WF.d, {
                                      text: [{
                                        icon: CF
                                      }],
                                      className: qF()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: ZF
                                      })
                                    })
                                  })]
                                }), (0, KF.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, KF.jsx)(WF.d, {
                                    text: zF,
                                    className: "QTETimedClickLabelText"
                                  }), iF && (0, KF.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: vF
                                  })]
                                })]
                              })
                            })),
                            lF = (0, HF.memo)((function(FF) {
                              let {
                                initialParameters: jF
                              } = FF;
                              const pF = (0, HF.useRef)(null),
                                oF = (0, HF.useRef)(null),
                                vF = (0, HF.useRef)(null),
                                zF = (0, HF.useRef)(!1),
                                CF = jF.description,
                                qF = null === jF || void 0 === jF ? void 0 : jF.icon,
                                gF = (0, tF.d)();
                              return (0, HF.useEffect)((() => {
                                const FF = gF.onFrame((() => {
                                  const FF = gF.getState();
                                  if (!FF.isActive) return;
                                  const jF = FF.state;
                                  if (pF.current) {
                                    const FF = 100 * (jF.catchZonePosition - jF.QH / 2);
                                    pF.current.style.left = `${FF}%`, pF.current.style.width = 100 * jF.QH + "%", jF.isCatching !== zF.current && (zF.current = jF.isCatching, jF.isCatching ? pF.current.classList.add("catching") : pF.current.classList.remove("catching"))
                                  }
                                  oF.current && (oF.current.style.left = 100 * jF.moverPosition + "%"), vF.current && (vF.current.value = jF.progress)
                                }));
                                return () => {
                                  FF()
                                }
                              }), [gF]), (0, KF.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, KF.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, KF.jsx)(WF.d, {
                                    text: CF
                                  })
                                }), (0, KF.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: vF
                                }), (0, KF.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, KF.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: pF
                                  }), (0, KF.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: oF,
                                    children: (0, KF.jsx)("span", {
                                      children: qF && (0, KF.jsx)(WF.d, {
                                        text: [{
                                          icon: qF,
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
                          var sF = pF(654);
                          const ZF = (0, HF.memo)((function(FF) {
                              let {
                                initialParameters: jF
                              } = FF;
                              const pF = (0, HF.useRef)(null),
                                oF = jF.label,
                                vF = jF.VH,
                                {
                                  icon: zF,
                                  scale: CF,
                                  rotation: qF
                                } = null !== jF && void 0 !== jF ? jF : {},
                                gF = 100 * (.5 - vF / 2),
                                iF = 100 * vF,
                                lF = (0, tF.d)();
                              return (0, HF.useEffect)((() => {
                                const FF = lF.onFrame((() => {
                                  const FF = lF.getState();
                                  if (!FF.isActive || !pF.current) return;
                                  const jF = FF.state;
                                  pF.current.style.left = 100 * jF.markerPosition + "%"
                                }));
                                return () => {
                                  FF()
                                }
                              }), [lF]), (0, KF.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, sF.P)(CF) && {
                                    "--scale": CF
                                  },
                                  ...!(0, sF.P)(qF) && {
                                    "--rotation": `${qF}deg`
                                  }
                                },
                                children: [zF && (0, KF.jsx)(WF.d, {
                                  text: [{
                                    icon: zF
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, KF.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, KF.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${gF}%`,
                                      width: `${iF}%`
                                    }
                                  }), (0, KF.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: pF
                                  })]
                                }), (0, KF.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, KF.jsx)(WF.d, {
                                    text: oF
                                  })
                                })]
                              })
                            })),
                            yF = (0, HF.memo)((function(FF) {
                              let {
                                initialParameters: jF
                              } = FF;
                              const pF = (0, HF.useRef)(null),
                                [oF, vF] = (0, HF.useState)((() => new Array(jF.dH).fill("pending"))),
                                [zF, CF] = (0, HF.useState)((() => {
                                  const FF = jF.AH;
                                  return (0, sF.P)(FF) || FF <= 0 ? [] : new Array(FF).fill("pending")
                                })),
                                qF = jF.label,
                                {
                                  icon: gF
                                } = jF,
                                iF = (0, HF.useRef)(0),
                                lF = (0, HF.useRef)(0),
                                ZF = (0, HF.useRef)([]),
                                yF = (0, tF.d)();
                              return (0, HF.useEffect)((() => {
                                const FF = yF.onFrame((() => {
                                  const FF = yF.getState();
                                  if (!FF.isActive || !pF.current) return;
                                  const jF = FF.state,
                                    HF = 30 + 60 * jF.outerCircleProgress;
                                  if (pF.current.setAttribute("r", String(HF)), !0 === jF.lastClickResult && jF.successes > iF.current) {
                                    pF.current.classList.remove("QTERhythmClickOuterCircle--miss"), pF.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const FF = setTimeout((() => {
                                      var FF;
                                      null === (FF = pF.current) || void 0 === FF || FF.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    ZF.current.push(FF)
                                  } else if (!1 === jF.lastClickResult && jF.misses > lF.current) {
                                    pF.current.classList.remove("QTERhythmClickOuterCircle--hit"), pF.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const FF = setTimeout((() => {
                                      var FF;
                                      null === (FF = pF.current) || void 0 === FF || FF.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    ZF.current.push(FF)
                                  }
                                  jF.successes === iF.current && jF.misses === lF.current || (iF.current = jF.successes, lF.current = jF.misses, vF((FF => {
                                    const pF = [...FF];
                                    for (let HF = 0; HF < jF.dH; HF++) pF[HF] = HF < jF.successes ? "success" : "pending";
                                    return pF
                                  })), CF((FF => {
                                    if (0 === FF.length) return FF;
                                    const pF = [...FF];
                                    for (let HF = 0; HF < pF.length; HF++) pF[HF] = HF < jF.misses ? "miss" : "pending";
                                    return pF
                                  })))
                                }));
                                return () => {
                                  FF();
                                  for (const FF of ZF.current) clearTimeout(FF);
                                  ZF.current = []
                                }
                              }), [yF]), (0, KF.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, KF.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: oF.map(((FF, jF) => (0, KF.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === FF ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, jF)))
                                }), (0, KF.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, KF.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, KF.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, KF.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: pF
                                    })]
                                  }), gF && (0, KF.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, KF.jsx)(WF.d, {
                                      text: [{
                                        icon: gF
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), zF.length > 0 && (0, KF.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: zF.map(((FF, jF) => (0, KF.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === FF ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, jF)))
                                }), (0, KF.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, KF.jsx)(WF.d, {
                                    text: qF
                                  })
                                })]
                              })
                            }));

                          function JF(FF) {
                            let {
                              qte: jF
                            } = FF;
                            switch (jF.type) {
                              case "progressBar":
                                return (0, KF.jsx)(zF, {
                                  initialParameters: jF.parameters
                                });
                              case "timedClick":
                                return (0, KF.jsx)(iF, {
                                  initialParameters: jF.parameters
                                });
                              case "gravityBar":
                                return (0, KF.jsx)(lF, {
                                  initialParameters: jF.parameters
                                });
                              case "precisionBar":
                                return (0, KF.jsx)(ZF, {
                                  initialParameters: jF.parameters
                                });
                              case "rhythmClick":
                                return (0, KF.jsx)(yF, {
                                  initialParameters: jF.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const RF = (0, HF.memo)((function() {
                            const [FF, jF] = (0, HF.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, oF.h)("qteStateUpdated", (FF => {
                              jF(FF)
                            })), (0, vF.d)(FF.isActive && null !== FF.type), FF.isActive && FF.type ? (0, KF.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, KF.jsx)(JF, {
                                qte: FF
                              })
                            }) : null
                          }))
                        }, 6053: (FF, jF, pF) => {
                          pF.d(jF, {
                            b: () => tF,
                            d: () => KF
                          });
                          var HF = pF(51),
                            oF = pF(1446),
                            vF = pF(6055);
                          const WF = {
                              getState: () => vF.c.getCurrentState(),
                              onFrame: oF.J
                            },
                            tF = (0, HF.createContext)(WF);

                          function KF() {
                            return (0, HF.useContext)(tF)
                          }
                        }, 6045: (FF, jF, pF) => {
                          pF.d(jF, {
                            d: () => tF
                          });
                          var HF = pF(51);
                          const oF = {
                              open: 0,
                              interrupting: 0
                            },
                            vF = new Set;

                          function WF() {
                            for (const FF of vF) FF()
                          }

                          function tF(FF) {
                            let {
                              interrupts: jF = !1
                            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                            (0, HF.useLayoutEffect)((() => {
                              if (!FF) return;
                              const pF = jF ? "interrupting" : "open";
                              return oF[pF]++, WF(), () => {
                                oF[pF]--, WF()
                              }
                            }), [FF, jF])
                          }
                        }, 6115: (FF, jF, pF) => {
                          pF.d(jF, {
                            e: () => fF,
                            h: () => xF
                          });
                          var HF = pF(6121),
                            oF = pF(344);
                          const vF = 120,
                            WF = 260,
                            tF = 1.15,
                            KF = 1.2,
                            zF = 2,
                            CF = 1.08,
                            qF = .8,
                            gF = .95,
                            iF = 8,
                            lF = "[\"')\\]\u300d\u300f\uff09]*",
                            sF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${lF}$`),
                            ZF = new RegExp(`[?\uff1f]${lF}$`),
                            yF = new RegExp(`[!\uff01]${lF}$`),
                            JF = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            RF = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            DF = new RegExp(`[${RF}]`),
                            hF = new RegExp(`[${RF}]|[^${RF}]+`, "g"),
                            bF = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function OF(FF) {
                            let jF = 2166136261;
                            for (let pF = 0; pF < FF.length; pF++) jF ^= FF.charCodeAt(pF), jF = Math.imul(jF, 16777619);
                            return (jF >>> 0) / 4294967295 * 2 - 1
                          }

                          function YF(FF) {
                            var jF;
                            if (DF.test(FF)) return 1;
                            const pF = FF.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              HF = pF.replace(/[^0-9]/g, "");
                            if (HF.length > 0 && !/\p{L}/u.test(pF)) return Math.min(HF.length, 4);
                            const oF = null !== (jF = pF.match(bF)) && void 0 !== jF ? jF : [];
                            if (0 === oF.length) {
                              var vF, WF;
                              const FF = null !== (vF = null === (WF = pF.match(/\p{L}/gu)) || void 0 === WF ? void 0 : WF.length) && void 0 !== vF ? vF : 0;
                              return 0 === FF ? 0 : Math.min(Math.max(1, Math.round(FF / 2.5)), iF)
                            }
                            const tF = pF.replace(/[^\p{L}]/gu, ""),
                              KF = oF.length > 1 && "e" === oF.at(-1) && tF.endsWith("e") && !tF.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(FF.replace(/[^\p{L}]/gu, ""));
                            return Math.min(oF.length - (KF ? 1 : 0), iF)
                          }

                          function XF(FF) {
                            return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function QF(FF) {
                            const jF = FF.replace(/[^\p{L}]/gu, "");
                            return jF.length >= 2 && jF === jF.toUpperCase() && jF !== jF.toLowerCase()
                          }

                          function mF(FF, jF) {
                            var pF;
                            const iF = jF && (0, HF.l)(jF),
                              lF = null !== (pF = null === iF || void 0 === iF ? void 0 : iF.syllableMs) && void 0 !== pF ? pF : HF.d,
                              RF = function(FF) {
                                const jF = [];
                                for (const HF of (0, oF.ec)(FF))
                                  if ("string" === typeof HF)
                                    for (const FF of HF.split(/(\s+)/)) {
                                      if ("" === FF) continue;
                                      if (/^\s+$/.test(FF)) {
                                        jF.push({
                                          kind: "space",
                                          text: FF
                                        });
                                        continue
                                      }
                                      if (!DF.test(FF)) {
                                        jF.push({
                                          kind: "word",
                                          text: FF,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let HF = !0;
                                      for (const oF of null !== (pF = FF.match(hF)) && void 0 !== pF ? pF : []) {
                                        var pF;
                                        const FF = jF.at(-1);
                                        HF || "word" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || DF.test(oF) || /[\p{L}\p{N}]/u.test(oF) ? (HF || jF.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), jF.push({
                                          kind: "word",
                                          text: oF,
                                          delayMs: 0
                                        }), HF = !1) : FF.text += oF
                                      }
                                    } else jF.push({
                                      kind: "icon",
                                      text: HF.icon,
                                      delayMs: 0
                                    });
                                return jF
                              }(FF),
                              bF = [];
                            let mF = [];
                            for (const HF of RF) "space" !== HF.kind && (mF.push(HF), sF.test(HF.text) && (bF.push(mF), mF = []));
                            bF.push(mF);
                            const IF = [];
                            let MF = 0;
                            for (const HF of bF) {
                              var TF, LF;
                              const FF = null !== (TF = null === (LF = HF.at(-1)) || void 0 === LF ? void 0 : LF.text) && void 0 !== TF ? TF : "",
                                jF = ZF.test(FF),
                                pF = yF.test(FF),
                                oF = HF.map((FF => "word" === FF.kind ? YF(FF.text) : 1)),
                                RF = oF.findLastIndex((FF => FF > 0));
                              for (const [ZF, yF] of HF.entries()) {
                                const FF = "word" === yF.kind,
                                  HF = oF[ZF];
                                yF.delayMs = MF;
                                for (let oF = 0; iF && oF < HF; oF++) {
                                  const {
                                    intonation: vF
                                  } = iF;
                                  let WF = RF > 0 ? -vF.declineSemitones * (ZF / RF) : 0;
                                  WF += OF(`${XF(yF.text)}|${oF}`) * vF.variationSemitones;
                                  const sF = Math.min(1, vF.variationSemitones);
                                  let JF = iF.glideSemitones,
                                    DF = 1;
                                  pF && (WF += vF.exclaimLiftSemitones, DF *= tF), jF && ZF === RF && (WF += vF.questionRiseSemitones * (HF > 1 ? .5 + .5 * oF / (HF - 1) : 1), oF === HF - 1 && (JF = Math.abs(JF) + vF.questionRiseSemitones / 2)), FF && QF(yF.text) && (WF += zF * sF, DF *= KF), HF > 1 && 0 === oF && (WF += qF * sF, DF *= CF), IF.push({
                                    atMs: MF + oF * lF,
                                    semitones: WF,
                                    glideSemitones: JF,
                                    durationMs: oF < HF - 1 ? Math.min(iF.durationMs, lF * gF) : iF.durationMs,
                                    level: DF
                                  })
                                }
                                MF += HF * lF + (sF.test(yF.text) ? WF : JF.test(yF.text) ? vF : 0)
                              }
                            }
                            return {
                              pieces: RF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
                                kind: "icon",
                                icon: FF.text,
                                delayMs: FF.delayMs
                              } : {
                                kind: "word",
                                text: FF.text,
                                delayMs: FF.delayMs
                              })),
                              blips: IF
                            }
                          }
                          var IF = pF(1314),
                            MF = pF(1389),
                            TF = pF(2226);

                          function LF(FF) {
                            if ("string" === typeof FF) return FF;
                            const jF = MF.h.get().getCurrentLanguageCode();
                            return (0, IF.t)(jF, FF.translationKey, (0, IF.r)(FF.params, TF.e.shown))
                          }

                          function xF(FF) {
                            const jF = void 0 === FF.voice ? null : (0, HF.o)(FF.voice),
                              pF = jF && (0, HF.l)(jF);
                            return {
                              plan: mF(LF(FF.line), pF),
                              synth: pF
                            }
                          }

                          function fF(FF) {
                            const jF = [];
                            let pF = [];
                            for (const [oF, vF] of FF.entries()) {
                              var HF;
                              "space" === vF.kind && (" " !== vF.text || "icon" !== (null === (HF = FF[oF + 1]) || void 0 === HF ? void 0 : HF.kind)) ? (pF.length > 0 && jF.push(pF), jF.push([vF]), pF = []) : pF.push(vF)
                            }
                            return pF.length > 0 && jF.push(pF), jF
                          }
                        }, 6124: (FF, jF, pF) => {
                          pF.d(jF, {
                            c: () => CF,
                            f: () => qF
                          });
                          var HF = pF(6131),
                            oF = pF(20);
                          const vF = .25,
                            WF = .85,
                            tF = .02,
                            KF = .01;

                          function zF(FF, jF, pF, HF, oF, vF, tF) {
                            const {
                              waveform: KF,
                              pitchHz: zF,
                              attackMs: CF,
                              releaseMs: qF,
                              lowpassHz: gF
                            } = pF, iF = oF + HF.durationMs / 1e3, lF = zF * 2 ** (HF.semitones / 12), sF = FF.createOscillator();
                            sF.type = KF, sF.frequency.setValueAtTime(lF, oF), sF.frequency.exponentialRampToValueAtTime(lF * 2 ** (HF.glideSemitones / 12), iF);
                            const ZF = oF + Math.min(CF, HF.durationMs) / 1e3,
                              yF = FF.createGain();
                            yF.gain.setValueAtTime(0, oF), yF.gain.linearRampToValueAtTime(vF, ZF), yF.gain.linearRampToValueAtTime(vF * WF, Math.max(ZF, iF - qF / 1e3)), yF.gain.linearRampToValueAtTime(0, iF);
                            const JF = [sF];
                            if (null !== gF) {
                              const jF = FF.createBiquadFilter();
                              jF.type = "lowpass", jF.frequency.value = gF, JF.push(jF)
                            }
                            JF.push(yF, jF);
                            for (let WF = 1; WF < JF.length; WF++) JF[WF - 1].connect(JF[WF]);
                            return sF.onended = () => {
                              for (const FF of JF.slice(0, -1)) FF.disconnect();
                              tF()
                            }, sF.start(oF), sF.stop(iF), sF
                          }

                          function CF(FF, jF, pF, HF, oF, WF) {
                            if (0 === HF.length) return WF(), () => {};
                            const CF = vF * pF.volume * oF,
                              qF = FF.createGain();
                            qF.connect(jF);
                            const gF = FF.currentTime + tF,
                              iF = new Set;
                            for (const vF of HF) {
                              const jF = zF(FF, qF, pF, vF, gF + vF.atMs / 1e3, CF * vF.level, (() => {
                                iF.delete(jF), 0 === iF.size && (qF.disconnect(), WF())
                              }));
                              iF.add(jF)
                            }
                            return () => {
                              const jF = FF.currentTime;
                              qF.gain.setTargetAtTime(0, jF, KF);
                              for (const FF of iF) try {
                                FF.stop(jF + 5 * KF)
                              } catch {}
                            }
                          }

                          function qF(FF, jF) {
                            var pF;
                            const vF = HF.Howler.ctx,
                              WF = HF.Howler.masterGain;
                            if (!vF || !WF || !oF.e.get("soundOnFromAd")) return () => {};
                            const tF = HF.Howler;
                            return null === (pF = tF._autoResume) || void 0 === pF || pF.call(tF), CF(vF, WF, FF, jF, oF.e.get("soundVolume"), (() => {
                              var FF;
                              null === (FF = tF._autoSuspend) || void 0 === FF || FF.call(tF)
                            }))
                          }
                        }, 6101: (FF, jF, pF) => {
                          pF.d(jF, {
                            e: () => tF,
                            i: () => oF,
                            m: () => KF,
                            q: () => WF,
                            s: () => vF
                          });
                          var HF = pF(6092);
                          const oF = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            vF = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            WF = `${HF.m} lists every page of the Bloxd Code API docs.`;

                          function tF(FF, jF) {
                            return `${FF.url}${encodeURIComponent(jF.toWellFormed())}`
                          }

                          function KF(FF) {
                            const jF = tF(oF, FF);
                            return jF.length <= 3e4 ? {
                              url: jF,
                              sendsPrompt: !0
                            } : {
                              url: new URL(oF.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6131: (FF, jF, pF) => {
                          pF.r(jF), pF.d(jF, {
                            Howl: () => oF.Howl,
                            Howler: () => oF.Howler,
                            musicOutput: () => RF,
                            readyAudioContext: () => DF,
                            whenAudioOutput: () => sF
                          });
                          var HF, oF = pF(6140),
                            vF = pF(5023),
                            WF = pF(5835);
                          const tF = oF.Howler;

                          function KF() {
                            var FF, jF;
                            if (tF.ctx || !tF.usingWebAudio || "undefined" === typeof AudioContext || !(0, WF.f)()) return;
                            const pF = navigator.audioSession;
                            let HF;
                            "auto" === (null === pF || void 0 === pF ? void 0 : pF.type) && (pF.type = "ambient");
                            try {
                              HF = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const oF = HF.createGain();
                            oF.gain.setValueAtTime(tF._muted ? 0 : null !== (FF = tF._volume) && void 0 !== FF ? FF : 1, HF.currentTime), oF.connect(HF.destination), tF.ctx = HF, tF.masterGain = oF, null === (jF = tF._setup) || void 0 === jF || jF.call(tF)
                          }
                          tF._mobileUnloaded = !0;
                          const zF = tF.volume.bind(oF.Howler);
                          tF.volume = function() {
                            return KF(), zF(...arguments)
                          };
                          const CF = tF.mute.bind(oF.Howler);
                          tF.mute = FF => (KF(), CF(FF));
                          const qF = oF.Howl.prototype,
                            gF = qF.init;
                          qF.init = function(FF) {
                            return KF(), gF.call(this, FF)
                          };
                          let iF = [];
                          const lF = tF._setup;

                          function sF(FF) {
                            tF.ctx && tF.masterGain ? FF() : iF.push(FF)
                          }

                          function ZF() {
                            for (; tF._html5AudioPool.length < tF.html5PoolSize;) {
                              const FF = new Audio;
                              FF._unlocked = !0, tF._releaseHtml5Audio(FF)
                            }
                            for (const jF of tF._howls)
                              if (!jF._webAudio)
                                for (const pF of jF._getSoundIds()) {
                                  var FF;
                                  const HF = null === (FF = jF._soundById(pF)) || void 0 === FF ? void 0 : FF._node;
                                  HF && !HF._unlocked && (HF._unlocked = !0, HF.load())
                                }
                          }
                          tF._setup = function() {
                            if (null === lF || void 0 === lF || lF.call(this), tF.ctx && tF.masterGain && iF.length > 0) {
                              const jF = iF;
                              iF = [];
                              for (const pF of jF) try {
                                pF()
                              } catch (FF) {
                                console.error("Audio output waiter failed", FF)
                              }
                            }
                          }, (0, WF.f)() && (tF._unlockAudio = () => {
                            const FF = tF.ctx;
                            if (tF._audioUnlocked || !FF) return;
                            tF.autoUnlock = !1;
                            const jF = FF.createBuffer(1, 1, 22050);
                            tF._scratchBuffer = jF;
                            const pF = new AbortController;
                            let HF = "afterPaint";
                            const oF = () => {
                                var HF;
                                if (tF._audioUnlocked) return;
                                null === (HF = tF._autoResume) || void 0 === HF || HF.call(tF);
                                const oF = FF.createBufferSource();
                                oF.buffer = jF, oF.connect(FF.destination), oF.start(0), FF.resume().catch((() => {})), oF.onended = () => {
                                  oF.disconnect(0), tF._audioUnlocked = !0, pF.abort();
                                  for (const FF of tF._howls) FF._emit("unlock")
                                }
                              },
                              KF = () => {
                                ZF(), oF()
                              },
                              zF = jF => {
                                if (ZF(), "inTap" === HF) {
                                  if ("running" === FF.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), oF()
                                } else "afterPaint" === HF && (HF = "queued", (0, vF.b)(jF.timeStamp, (() => {
                                  HF = "inTap", oF()
                                })))
                              };
                            for (const vF of ["touchstart", "touchend"]) document.addEventListener(vF, KF, {
                              capture: !0,
                              signal: pF.signal
                            });
                            for (const vF of WF.c) document.addEventListener(vF, zF, {
                              capture: !0,
                              signal: pF.signal
                            })
                          });
                          let yF = 0;
                          const JF = null === (HF = tF._autoSuspend) || void 0 === HF ? void 0 : HF.bind(oF.Howler);

                          function RF() {
                            DF();
                            const {
                              ctx: FF,
                              masterGain: jF
                            } = tF;
                            return FF && jF ? {
                              ctx: FF,
                              destination: jF,
                              holdAwake: FF => {
                                var jF, pF;
                                (yF += FF ? 1 : -1, FF) ? null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF): null === (pF = tF._autoSuspend) || void 0 === pF || pF.call(tF)
                              },
                              wake: () => {
                                var jF;
                                "running" !== FF.state && (null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF), FF.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function DF() {
                            var FF;
                            (tF.volume(), tF.ctx && tF.autoUnlock) && (null === (FF = tF._unlockAudio) || void 0 === FF || FF.call(tF))
                          }
                          JF && (tF._autoSuspend = () => yF > 0 ? oF.Howler : JF())
                        }, 6033: (FF, jF, pF) => {
                          pF.d(jF, {
                            b: () => HF,
                            d: () => WF,
                            g: () => ZF,
                            k: () => sF,
                            l: () => tF,
                            o: () => oF,
                            q: () => vF,
                            r: () => lF,
                            t: () => iF,
                            x: () => gF
                          });
                          const HF = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function oF(FF) {
                            try {
                              return decodeURIComponent(FF.slice(1))
                            } catch {
                              return FF.slice(1)
                            }
                          }

                          function vF(FF) {
                            return FF.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const WF = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${HF.source}`, "g");

                          function tF(FF, jF) {
                            return 2 === FF.length ? jF.replace(/^ (.*) $/, "$1") : jF
                          }

                          function KF(FF) {
                            return "" === FF.trim()
                          }

                          function zF(FF) {
                            const jF = [];
                            for (const pF of FF.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) jF.length > 0 && jF[jF.length - 1].endsWith("\\") ? jF[jF.length - 1] += `|${pF}` : jF.push(pF);
                            return jF.map((FF => FF.trim().replaceAll("\\|", "|")))
                          }
                          const CF = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function qF(FF) {
                            const jF = [],
                              pF = [{
                                indent: -1,
                                items: jF
                              }];
                            let HF = null;
                            for (const oF of FF) {
                              const FF = oF.match(CF);
                              if (!FF) {
                                HF && (HF.text += ` ${oF.trim()}`);
                                continue
                              }
                              const jF = FF[1].replace(/\t/g, "  ").length;
                              for (; jF <= pF[pF.length - 1].indent;) pF.pop();
                              HF = {
                                text: FF[3].trim(),
                                children: []
                              }, pF[pF.length - 1].items.push(HF), pF.push({
                                indent: jF,
                                items: HF.children
                              })
                            }
                            return jF
                          }

                          function gF(FF) {
                            const jF = FF.replace(/\r\n/g, "\n").split("\n"),
                              pF = [];
                            let HF = 0;
                            for (; HF < jF.length;) {
                              const FF = jF[HF];
                              if (KF(FF)) {
                                HF++;
                                continue
                              }
                              const oF = FF.match(/^\s*```\s*(\w*)\s*$/);
                              if (oF) {
                                const FF = [];
                                for (HF++; HF < jF.length && !/^\s*```\s*$/.test(jF[HF]);) FF.push(jF[HF]), HF++;
                                HF++, pF.push({
                                  kind: "code",
                                  lang: oF[1] || "text",
                                  code: FF.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const WF = FF.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (WF) {
                                const FF = WF[2].trim();
                                pF.push({
                                  kind: "heading",
                                  level: WF[1].length,
                                  text: FF,
                                  anchor: vF(FF)
                                }), HF++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(FF)) {
                                pF.push({
                                  kind: "rule"
                                }), HF++;
                                continue
                              }
                              if (FF.trim().startsWith("|") && HF + 1 < jF.length && /^\s*\|[\s:|-]+\|\s*$/.test(jF[HF + 1])) {
                                const oF = zF(FF),
                                  vF = [];
                                for (HF += 2; HF < jF.length && jF[HF].trim().startsWith("|");) vF.push(zF(jF[HF])), HF++;
                                pF.push({
                                  kind: "table",
                                  header: oF,
                                  rows: vF
                                });
                                continue
                              }
                              if (FF.startsWith(">")) {
                                const FF = [];
                                for (; HF < jF.length && jF[HF].startsWith(">");) FF.push(jF[HF].replace(/^>\s?/, "")), HF++;
                                pF.push({
                                  kind: "quote",
                                  blocks: gF(FF.join("\n"))
                                });
                                continue
                              }
                              if (CF.test(FF)) {
                                const oF = [],
                                  vF = /^\s*\d+\./.test(FF);
                                for (; HF < jF.length && !KF(jF[HF]) && (CF.test(jF[HF]) || /^\s+\S/.test(jF[HF]));) oF.push(jF[HF]), HF++;
                                pF.push({
                                  kind: "list",
                                  ordered: vF,
                                  items: qF(oF)
                                });
                                continue
                              }
                              const tF = [];
                              for (; HF < jF.length && !KF(jF[HF]) && !/^\s*```/.test(jF[HF]) && !/^#{1,6}\s/.test(jF[HF]) && !jF[HF].startsWith(">") && !CF.test(jF[HF]) && (!jF[HF].trim().startsWith("|") || 0 !== tF.length);) tF.push(jF[HF].trim()), HF++;
                              0 === tF.length && (tF.push(jF[HF].trim()), HF++), pF.push({
                                kind: "paragraph",
                                text: tF.join(" ")
                              })
                            }
                            return pF
                          }

                          function iF(FF) {
                            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const pF = gF(FF);
                            let HF = "";
                            const oF = [],
                              vF = [],
                              WF = new Map;
                            for (const zF of pF) {
                              if ("heading" === zF.kind) {
                                var tF;
                                const FF = (null !== (tF = WF.get(zF.anchor)) && void 0 !== tF ? tF : 0) + 1;
                                WF.set(zF.anchor, FF), FF > 1 && (zF.anchor = `${zF.anchor}-${FF}`)
                              }
                              if ("heading" === zF.kind && 1 === zF.level && !HF) {
                                HF = zF.text;
                                continue
                              }
                              if ("heading" === zF.kind && zF.level <= jF) {
                                vF.push({
                                  heading: zF,
                                  blocks: []
                                });
                                continue
                              }
                              const FF = vF.at(-1);
                              FF ? FF.blocks.push(zF) : oF.push(zF)
                            }
                            const KF = FF => {
                              for (;
                                "rule" === (null === (jF = FF.at(-1)) || void 0 === jF ? void 0 : jF.kind);) {
                                var jF;
                                FF.pop()
                              }
                            };
                            KF(oF);
                            for (const zF of vF) KF(zF.blocks);
                            return {
                              title: HF,
                              intro: oF,
                              sections: vF
                            }
                          }

                          function lF(FF) {
                            return [{
                              heading: null,
                              blocks: FF.intro
                            }, ...FF.sections.map((FF => ({
                              heading: FF.heading,
                              blocks: FF.blocks
                            })))]
                          }

                          function sF(FF) {
                            return FF.flatMap((FF => "code" === FF.kind ? [FF] : "quote" === FF.kind ? sF(FF.blocks) : []))
                          }

                          function ZF(FF) {
                            switch (FF.kind) {
                              case "heading":
                              case "paragraph":
                                return FF.text;
                              case "code":
                                return FF.code;
                              case "table":
                                return [FF.header, ...FF.rows].map((FF => FF.join(" "))).join(" ");
                              case "list": {
                                const jF = FF => FF.map((FF => `${FF.text} ${jF(FF.children)}`)).join(" ");
                                return jF(FF.items)
                              }
                              case "quote":
                                return FF.blocks.map(ZF).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6092: (FF, jF, pF) => {
                          pF.d(jF, {
                            A: () => iF,
                            c: () => oF,
                            g: () => KF,
                            j: () => vF,
                            m: () => WF,
                            n: () => tF,
                            q: () => ZF,
                            u: () => CF,
                            v: () => qF,
                            y: () => sF
                          });
                          var HF = pF(1811);
                          const oF = 24e3,
                            vF = "/docs/llms.txt",
                            WF = `${HF.b}${vF}`,
                            tF = "/llms.txt",
                            KF = "/docs/llms-full.txt";

                          function zF(FF) {
                            return FF || "index"
                          }

                          function CF(FF) {
                            return `/docs/${zF(FF)}.md`
                          }

                          function qF(FF, jF) {
                            return `/docs/${zF(FF)}/${jF+1}.md`
                          }
                          const gF = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function iF(FF) {
                            const jF = gF.exec(FF);
                            return null === jF ? null : {
                              name: jF[1],
                              part: void 0 === jF[2] ? null : Number(jF[2])
                            }
                          }
                          const lF = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function sF(FF) {
                            const jF = lF.exec(FF);
                            if (null === jF) return null;
                            const [, pF = "", HF] = jF;
                            return void 0 === HF ? CF(pF) : qF(pF, Number(HF) - 1)
                          }

                          function ZF(FF) {
                            return `/docsHtml/${zF(FF)}.html`
                          }
                        }, 6149: (FF, jF, pF) => {
                          function HF(FF) {
                            return {
                              notAfter: FF
                            }
                          }
                          pF.d(jF, {
                            c: () => KF,
                            e: () => zF,
                            f: () => tF,
                            g: () => HF,
                            i: () => oF,
                            k: () => vF,
                            o: () => WF,
                            r: () => CF,
                            s: () => qF
                          });
                          const oF = HF("\\w$."),
                            vF = HF("\\w.,");

                          function WF(FF) {
                            return jF => KF(jF, FF)
                          }

                          function tF(FF) {
                            return jF => !FF.test(jF.input.slice(0, jF.index))
                          }

                          function KF(FF, jF) {
                            return FF.index > 0 && new RegExp(`[${jF}]`).test(FF.input[FF.index - 1])
                          }

                          function zF(FF, jF, pF) {
                            return function(FF) {
                              return void 0 !== FF && "function" !== typeof FF
                            }(pF) ? function(FF, jF, pF) {
                              const HF = jF.flags.replace(/[gy]/g, ""),
                                oF = new RegExp(`[^${pF}](?:${jF.source})`, `${HF}g`),
                                vF = [],
                                WF = pF => {
                                  const HF = pF.index + pF[0].length;
                                  return ("" === pF[0] ? gF(FF, jF, HF) : HF) - 1
                                },
                                tF = new RegExp(`(?:${jF.source})`, `${HF}y`).exec(FF);
                              if (tF) {
                                if (vF.push(tF), !jF.global) return vF;
                                oF.lastIndex = WF(tF)
                              }
                              for (let KF = oF.exec(FF); KF; KF = oF.exec(FF)) {
                                const pF = gF(FF, jF, KF.index) - KF.index;
                                if (KF[0] = KF[0].slice(pF), KF.index += pF, vF.push(KF), !jF.global) break;
                                oF.lastIndex = WF(KF)
                              }
                              return vF
                            }(FF, jF, pF.notAfter) : function(FF, jF, pF) {
                              const HF = new RegExp(jF.source, `${jF.flags.replace(/[gy]/g,"")}g`),
                                oF = [];
                              for (let vF = HF.exec(FF); vF; vF = HF.exec(FF))
                                if (!pF || pF(vF)) {
                                  if (oF.push(vF), !jF.global) break;
                                  "" === vF[0] && (HF.lastIndex = gF(FF, jF, HF.lastIndex))
                                } else HF.lastIndex = gF(FF, jF, vF.index);
                              return oF
                            }(FF, jF, pF)
                          }

                          function CF(FF, jF, pF, HF) {
                            let oF = "",
                              vF = 0;
                            for (const WF of zF(FF, jF, pF)) oF += FF.slice(vF, WF.index) + HF(WF), vF = WF.index + WF[0].length;
                            return oF + FF.slice(vF)
                          }

                          function qF(FF, jF, pF) {
                            const HF = [];
                            let oF = 0;
                            for (const vF of zF(FF, jF, pF)) HF.push(FF.slice(oF, vF.index)), oF = vF.index + vF[0].length;
                            return [...HF, FF.slice(oF)]
                          }

                          function gF(FF, jF, pF) {
                            var HF;
                            return pF + (jF.unicode && (null !== (HF = FF.codePointAt(pF)) && void 0 !== HF ? HF : 0) > 65535 ? 2 : 1)
                          }
                        }, 6121: (FF, jF, pF) => {
                          pF.d(jF, {
                            d: () => oF,
                            h: () => HF,
                            i: () => vF,
                            l: () => KF,
                            o: () => WF
                          });
                          const HF = ["sine", "triangle", "square", "sawtooth"],
                            oF = 55,
                            vF = {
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

                          function WF(FF) {
                            return "string" !== typeof FF ? FF : Object.hasOwn(vF, FF) ? vF[FF] : null
                          }

                          function tF(FF, jF, pF) {
                            return Math.min(pF, Math.max(jF, FF))
                          }

                          function KF(FF) {
                            const jF = tF(FF.durationMs, 10, 500),
                              pF = tF(FF.attackMs, 0, jF),
                              {
                                intonation: oF
                              } = FF;
                            return {
                              waveform: HF.includes(FF.waveform) ? FF.waveform : "sine",
                              pitchHz: tF(FF.pitchHz, 20, 4e3),
                              glideSemitones: tF(FF.glideSemitones, -24, 24),
                              durationMs: jF,
                              attackMs: pF,
                              releaseMs: tF(FF.releaseMs, 0, jF - pF),
                              lowpassHz: null === FF.lowpassHz ? null : tF(FF.lowpassHz, 20, 2e4),
                              volume: tF(FF.volume, 0, 2),
                              intonation: {
                                variationSemitones: tF(oF.variationSemitones, 0, 6),
                                declineSemitones: tF(oF.declineSemitones, 0, 12),
                                questionRiseSemitones: tF(oF.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: tF(oF.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: tF(FF.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const FF in modules) Object.freeze(modules[FF]);