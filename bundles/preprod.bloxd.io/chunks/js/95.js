export const id = 95;
export const ids = [95, 111];
export const modules = {
    5967: (CC, DC, lC) => {
      lC.d(DC, {
        b: () => yC,
        d: () => iC
      });
      var oC = lC(1214),
        aC = lC.n(oC),
        PC = lC(81),
        AC = lC(1312),
        KC = lC(5973),
        LC = lC(2186),
        vC = lC(3564),
        bC = lC(5975),
        cC = lC(1431);
      const hC = new WeakMap;
      let kC = 0;

      function QC(CC) {
        let DC = hC.get(CC);
        return void 0 === DC && (DC = kC++, hC.set(CC, DC)), DC
      }

      function rC(CC) {
        let {
          piece: DC
        } = CC;
        return "space" === DC.kind ? (0, cC.jsx)(cC.Fragment, {
          children: DC.text
        }) : (0, cC.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${DC.delayMs}ms`
          },
          children: (0, cC.jsx)(KC.c, {
            text: "icon" === DC.kind ? `[[${DC.icon}]]` : DC.text
          })
        })
      }

      function yC(CC) {
        let {
          display: DC
        } = CC;
        const {
          selectedLanguage: lC
        } = (0, AC.E)(), oC = (0, PC.useMemo)((() => (0, bC.c)((0, bC.g)(DC).plan.pieces)), [DC, lC.code]);
        return (0, cC.jsxs)("div", {
          className: aC()("Dialogue", {
            DialogueAnimateIn: !1 !== DC.animateIn
          }),
          children: [DC.speakerName && (0, cC.jsx)(LC.b, {
            text: DC.speakerName,
            className: "DialogueSpeaker"
          }), (0, cC.jsx)("p", {
            className: "DialogueLine",
            children: oC.map(((CC, DC) => 1 === CC.length && "space" === CC[0].kind ? CC[0].text : (0, cC.jsx)("span", {
              className: "DialogueGlue",
              children: CC.map(((CC, DC) => (0, cC.jsx)(rC, {
                piece: CC
              }, DC)))
            }, DC)))
          })]
        })
      }
      const iC = (0, PC.memo)((function() {
        const CC = (0, vC.h)("dialogue");
        return (0, cC.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: CC && (0, cC.jsx)(yC, {
            display: CC
          }, QC(CC))
        })
      }))
    },
    5838: (CC, DC, lC) => {
        lC.r(DC), lC.d(DC, {
          default: () => DA
        });
        var oC = lC(81),
          aC = lC(1214),
          PC = lC.n(aC),
          AC = lC(1765),
          KC = lC(1767),
          LC = lC(22),
          vC = lC(100),
          bC = lC(5845),
          cC = lC(5862),
          hC = lC(5865),
          kC = lC(5376),
          QC = lC(1431);
        const rC = "/textures/docs/icons";

        function yC(CC) {
          let {
            name: DC,
            isTinted: lC,
            className: oC,
            style: aC
          } = CC;
          const AC = `${rC}/${DC}.png`;
          return lC ? (0, QC.jsxs)("span", {
            className: PC()("DocsPixelIcon", "Tinted", oC),
            "aria-hidden": "true",
            style: aC,
            children: [(0, QC.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${AC}")`,
                WebkitMaskImage: `url("${AC}")`
              }
            }), (0, QC.jsx)("img", {
              src: AC,
              alt: ""
            })]
          }) : (0, QC.jsx)("img", {
            className: PC()("DocsPixelIcon", oC),
            src: AC,
            alt: "",
            "aria-hidden": "true",
            style: aC
          })
        }
        const iC = 1500;

        function XC() {
          const [CC, DC] = (0, oC.useState)(null);
          (0, oC.useEffect)((() => {
            if (null === CC) return;
            const lC = setTimeout((() => {
              DC(null)
            }), iC);
            return () => {
              clearTimeout(lC)
            }
          }), [CC]);
          return [CC, CC => {
            (0, kC.b)(CC).then((() => {
              DC({
                text: CC,
                failed: !1
              })
            }), (lC => {
              console.error("Could not copy to the clipboard", lC), DC({
                text: CC,
                failed: !0
              })
            }))
          }]
        }

        function RC(CC) {
          let {
            text: DC,
            label: lC,
            className: oC
          } = CC;
          const [aC, AC] = XC(), KC = !1 === (null === aC || void 0 === aC ? void 0 : aC.failed);
          return (0, QC.jsxs)("button", {
            type: "button",
            className: PC()("DocsCopyButton", oC, {
              Copied: KC
            }),
            title: "Copy to clipboard",
            "aria-label": lC ? void 0 : `Copy ${DC}`,
            onClick: CC => {
              CC.stopPropagation(), AC(DC)
            },
            children: [(0, QC.jsx)(yC, {
              name: KC ? "check" : "copy"
            }), lC && (0, QC.jsx)("span", {
              children: KC ? "Copied" : null !== aC && void 0 !== aC && aC.failed ? "Copy failed" : lC
            })]
          })
        }
        bC.d.registerLanguage("javascript", cC.d), bC.d.registerLanguage("typescript", hC.d);
        const EC = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          xC = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          nC = 24;

        function wC(CC) {
          let {
            code: DC,
            lang: lC,
            compact: aC = !1
          } = CC;
          const AC = (0, oC.useMemo)((() => function(CC, DC) {
              const lC = EC[DC];
              return lC ? bC.d.highlight(CC, {
                language: lC
              }).value : CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(DC, lC)), [DC, lC]),
            KC = DC.split("\n").length,
            LC = !aC && KC > nC + 6,
            [vC, cC] = (0, oC.useState)(!1),
            hC = EC[lC];
          return (0, QC.jsxs)("div", {
            className: PC()("DocsCodeBlock", {
              Compact: aC,
              Collapsed: LC && !vC
            }),
            children: [!aC && (0, QC.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, QC.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: hC ? xC[hC] : "Text"
              }), (0, QC.jsx)(RC, {
                text: DC,
                label: "Copy"
              })]
            }), (0, QC.jsx)("pre", {
              children: (0, QC.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: AC
                }
              })
            }), LC && (0, QC.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": vC,
              onClick: () => {
                cC(!vC)
              },
              children: [(0, QC.jsx)(yC, {
                name: vC ? "chevron-up" : "chevron-down"
              }), vC ? "Show less" : `Show all ${KC} lines`]
            })]
          })
        }
        var uC = lC(5872);
        var jC = lC(5878);
        const SC = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function BC(CC) {
          const DC = new Map;
          let lC, oC = [],
            aC = !1;
          const PC = () => {
            lC && DC.set(lC.name, lC.lines.join("\n").trimEnd())
          };
          for (const AC of CC.split("\n")) {
            const CC = AC.match(SC);
            aC || AC.startsWith("/*") ? (aC || (PC(), lC = void 0), oC.push(AC), aC = !AC.includes("*/")) : CC ? (PC(), lC = {
              name: CC[1],
              lines: [...oC, AC]
            }, oC = []) : lC && (AC.startsWith(" ") || AC.startsWith("\t") || /^[}\])|]/.test(AC)) ? lC.lines.push(AC) : lC && "" !== AC.trim() && (PC(), lC = void 0)
          }
          return PC(), DC
        }

        function sC(CC) {
          return "methods" === CC || "callbacks" === CC || "settings" === CC
        }
        const ZC = {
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
              setterSnippet: (CC, DC) => `api.setClientOption(playerId, "${CC}", ${DC})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (CC, DC) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${CC}", ${DC})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (CC, DC) => `api.setMobSetting(mobId, "${CC}", ${DC})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (CC, DC) => `api.setVehicleSetting(vehicleId, "${CC}", ${DC})`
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
          UC = {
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

        function TC(CC) {
          return CC.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function dC(CC) {
          let DC = !1;
          return CC.split("\n").map((CC => (CC.startsWith("```") && (DC = !DC), !DC && /^#{3,} /.test(CC) ? CC.slice(1) : CC))).join("\n")
        }

        function MC(CC) {
          return "readme" === CC ? "getting-started" : TC(CC)
        }
        const IC = "## Glossary of Referenced Types";
        const eC = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...jC.d.flatMap((CC => {
            const DC = {
              id: CC.id,
              slug: MC(CC.id),
              title: CC.title,
              markdown: CC.content,
              ...ZC[CC.id]
            };
            if ("readme" === CC.id) return function(CC) {
              const DC = CC.markdown.indexOf(IC),
                lC = CC.markdown.indexOf("\n```", DC),
                oC = CC.markdown.indexOf("\n```", lC + 1);
              if (-1 === DC || -1 === lC || -1 === oC) throw new Error(`Getting started has no "${IC}" section with a code block`);
              const aC = CC.markdown.slice(DC + 31, lC).trim(),
                PC = [...BC(CC.markdown.slice(CC.markdown.indexOf("\n", lC + 1) + 1, oC))].map((CC => {
                  let [DC, lC] = CC;
                  return `## ${DC}\n\n\`\`\`ts\n${lC}\n\`\`\`\n`
                })),
                AC = CC.markdown.slice(CC.markdown.indexOf("\n", oC + 1) + 1);
              return [{
                ...CC,
                markdown: `${CC.markdown.slice(0,DC)}${AC}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${aC}\n\n${PC.join("\n")}`
              }]
            }(DC);
            if ("howTo" === CC.id) {
              const {
                parent: CC,
                guides: lC
              } = function(CC) {
                const [DC, ...lC] = CC.markdown.split(/^(?=## )/m), oC = [DC], aC = [];
                for (const AC of lC) {
                  var PC;
                  const DC = AC.indexOf("\n"),
                    lC = AC.slice(3, DC).trim(),
                    KC = AC.slice(DC + 1);
                  if (!KC.includes("```")) {
                    oC.push(AC);
                    continue
                  }
                  const LC = null !== (PC = UC[lC]) && void 0 !== PC ? PC : {
                    icon: "lightbulb",
                    summary: `How to use ${lC.toLowerCase()} in World Code.`
                  };
                  aC.push({
                    id: `${CC.id}${lC.split(/[^A-Za-z0-9]+/).map((CC=>CC.charAt(0).toUpperCase()+CC.slice(1))).join("")}`,
                    slug: `${CC.slug}-${TC(lC)}`,
                    title: lC,
                    layout: "article",
                    sourceAnchor: (0, uC.v)(lC),
                    markdown: `# ${lC}\n\n${dC(KC)}`,
                    ...LC
                  })
                }
                return {
                  parent: {
                    ...CC,
                    markdown: oC.join(""),
                    childPageIds: aC.map((CC => CC.id))
                  },
                  guides: aC
                }
              }(DC);
              return [CC, ...lC]
            }
            return [DC]
          }))],
          qC = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...eC.filter((CC => void 0 !== CC.sourceAnchor)).map((CC => CC.id))]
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

        function tC(CC) {
          return eC.find((DC => DC.id === CC))
        }
        const FC = new Map;

        function JC(CC) {
          let DC = FC.get(CC.id);
          return DC || (DC = (0, uC.A)(CC.markdown, "changelog" === CC.layout ? 3 : 2), FC.set(CC.id, DC)), DC
        }

        function OC(CC, DC) {
          return JC(CC).sections.some((CC => CC.heading.anchor === DC || CC.blocks.some((CC => "heading" === CC.kind && CC.anchor === DC))))
        }

        function VC(CC) {
          const [DC, ...lC] = CC.replace(/^#/, "").split("-"), oC = eC.find((CC => CC.id === DC));
          if (!oC) return null;
          const aC = lC.length > 0 ? (0, uC.v)(lC.join("-")) : "";
          for (const AC of null !== (PC = oC.childPageIds) && void 0 !== PC ? PC : []) {
            var PC;
            const CC = tC(AC);
            if (CC.sourceAnchor === aC) return {
              page: CC,
              anchor: ""
            };
            if (OC(CC, aC)) return {
              page: CC,
              anchor: aC
            }
          }
          return {
            page: oC,
            anchor: aC
          }
        }
        const HC = {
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

        function WC(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const oC = DC.slug ? `${CC}/${DC.slug}` : CC;
          return lC ? `${oC}#${lC}` : oC
        }
        var mC = lC(5894);
        const fC = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          GC = new Set(["GameApi", "Console", "_TypeOf"]),
          gC = 4;

        function zC(CC) {
          let DC = CC.length;
          for (; DC > 0 && "" === CC[DC - 1].trim();) DC--;
          return CC.slice(0, DC)
        }

        function YC(CC) {
          var DC;
          const lC = zC(CC);
          if (null === (DC = lC.at(-1)) || void 0 === DC || !DC.trimEnd().endsWith("*/")) return {
            lines: lC,
            doc: ""
          };
          const oC = lC.findLastIndex((CC => CC.startsWith("/**")));
          return -1 === oC ? {
            lines: lC,
            doc: ""
          } : {
            lines: zC(lC.slice(0, oC)),
            doc: lC.slice(oC).join("\n")
          }
        }

        function NC(CC) {
          var DC;
          const lC = CC.split("\n"),
            oC = lC.flatMap(((CC, DC) => fC.test(CC) ? [DC] : []));
          let aC = YC(lC.slice(0, null !== (DC = oC[0]) && void 0 !== DC ? DC : lC.length)).doc;
          return oC.map(((CC, DC) => {
            var PC;
            const AC = YC(lC.slice(CC, null !== (PC = oC[DC + 1]) && void 0 !== PC ? PC : lC.length)),
              KC = {
                name: lC[CC].match(fC)[1],
                doc: aC,
                lines: AC.lines
              };
            return aC = AC.doc, KC
          }))
        }

        function pC(CC) {
          var DC;
          const lC = CC.match(/^readonly \[([\s\S]*)\]$/);
          return lC ? null !== (DC = lC[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== DC ? DC : [] : null
        }

        function CD(CC) {
          if (!CC.startsWith("{") || !CC.endsWith("}")) return null;
          const DC = {
              keys: [],
              values: []
            },
            lC = CC => {
              const lC = CC.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              lC && (DC.keys.push(lC[1].startsWith('"') ? lC[1] : `"${lC[1]}"`), DC.values.push(lC[2].trim()))
            };
          let oC = 0,
            aC = "";
          for (const PC of CC.slice(1, -1)) "{[(".includes(PC) ? oC++ : "}])".includes(PC) && oC--, ";" === PC && 0 === oC ? (lC(aC), aC = "") : aC += PC;
          return lC(aC), DC
        }

        function DD(CC) {
          return CC.length > gC ? `\n\t| ${CC.join("\n\t| ")}` : CC.join(" | ")
        }

        function lD(CC, DC) {
          const lC = function(CC, DC) {
            return CC.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((CC, lC) => {
              var oC;
              const aC = null === (oC = DC.get(lC)) || void 0 === oC ? void 0 : oC.object;
              return aC ? DD(aC.values) : CC
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((CC, lC) => {
              var oC, aC;
              const PC = null === (oC = DC.get(lC)) || void 0 === oC || null === (aC = oC.object) || void 0 === aC ? void 0 : aC.values.map(pC);
              return null !== PC && void 0 !== PC && PC.every((CC => null !== CC)) ? DD([...new Set(PC.flat())]) : CC
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((CC, lC) => {
              var oC;
              const aC = null === (oC = DC.get(lC)) || void 0 === oC ? void 0 : oC.members;
              return aC ? DD(aC) : CC
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((CC, lC) => {
              var oC;
              const aC = null === (oC = DC.get(lC)) || void 0 === oC ? void 0 : oC.object;
              return aC ? DD(aC.keys) : CC
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((CC, lC) => {
              var oC, aC;
              return null !== (oC = null === (aC = DC.get(lC)) || void 0 === aC ? void 0 : aC.text) && void 0 !== oC ? oC : CC
            }))
          }(CC.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), DC);
          return [CC.doc, lC].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function oD(CC) {
          const DC = NC(CC),
            lC = function(CC) {
              const DC = new Map,
                lC = CC.find((CC => "_TypeOf" === CC.name));
              let oC = null;
              const aC = () => {
                if (oC) {
                  const CC = oC.lines.join("\n");
                  DC.set(oC.name, {
                    text: CC,
                    members: pC(CC),
                    object: CD(CC)
                  })
                }
              };
              for (const PC of lC.lines.slice(1, -1)) {
                const CC = PC.match(/^\t([\w$]+): (.+)$/);
                CC ? (aC(), oC = {
                  name: CC[1],
                  lines: [CC[2]]
                }) : oC && oC.lines.push(PC.replace(/^\t/, ""))
              }
              return aC(), DC
            }(DC),
            oC = new Map;
          for (const aC of DC) GC.has(aC.name) || oC.has(aC.name) || oC.set(aC.name, lD(aC, lC));
          return oC
        }
        let aD, PD, AD;

        function KD() {
          return PD ??= function(CC) {
            const DC = NC(CC).find((CC => "GameApi" === CC.name)),
              lC = new Map,
              oC = DC.lines;
            for (let PC = 0; PC < oC.length; PC++) {
              var aC;
              if (!oC[PC].trimStart().startsWith("/**")) continue;
              const CC = PC;
              for (; PC < oC.length && !oC[PC].includes("*/");) PC++;
              const DC = null === (aC = oC[PC + 1]) || void 0 === aC ? void 0 : aC.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!DC) continue;
              let AC = null;
              const KC = [];
              let LC = "description",
                vC = !1;
              for (const lC of oC.slice(CC, PC + 1).join("\n").split("\n").map((CC => CC.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const CC = lC.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                CC ? (AC = CC[1].trim(), LC = "deprecation") : lC.startsWith("@") ? (LC = "otherTag", vC = !0) : "" === lC.trim() ? vC || (LC = "description", KC.push(lC)) : "deprecation" !== LC || /^[A-Z]/.test(lC.trim()) ? "otherTag" !== LC && (LC = "description", KC.push(lC)) : AC = `${AC} ${lC.trim()}`.trim()
              }
              lC.set(DC[1], {
                deprecation: AC,
                description: KC.join("\n").trim()
              })
            }
            return lC
          }(mC.default), PD
        }

        function LD() {
          if (!AD) {
            AD = new Map;
            for (const CC of eC) {
              const DC = (0, uC.y)(JC(CC)).flatMap((CC => CC.blocks));
              for (const CC of (0, uC.l)(DC))
                if ("ts" === CC.lang || "typescript" === CC.lang)
                  for (const [DC, lC] of BC(CC.code)) AD.set(DC, lC)
            }
            for (const [CC, DC] of(aD ??= oD(mC.default), aD)) AD.has(CC) || AD.set(CC, DC)
          }
          return AD
        }
        const vD = {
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
        let bD;

        function cD() {
          if (!bD) {
            bD = new Map;
            for (const CC of eC)
              if (sC(CC.layout))
                for (const DC of JC(CC).sections) bD.has(DC.heading.text) || bD.set(DC.heading.text, {
                  pageId: CC.id,
                  anchor: DC.heading.anchor
                })
          }
          return bD
        }

        function hD(CC) {
          const DC = CC.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return DC ? cD().get(DC[1]) : void 0
        }
        var kD = lC(1426);
        const QD = (0, oC.createContext)("/docs"),
          rD = (0, oC.createContext)(null),
          yD = (0, oC.createContext)(!1),
          iD = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function XD(CC) {
          const DC = CC.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return DC ? DC[1] : null
        }

        function RD(CC) {
          let {
            colour: DC
          } = CC;
          return (0, QC.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: DC
            },
            "aria-hidden": "true"
          })
        }

        function ED(CC) {
          const DC = [];
          let lC = 0;
          for (const oC of CC.matchAll(iD)) DC.push(CC.slice(lC, oC.index), (0, QC.jsx)(RD, {
            colour: oC[0]
          }), oC[0]), lC = oC.index + oC[0].length;
          return DC.push(CC.slice(lC)), DC
        }

        function xD(CC) {
          let {
            href: DC,
            children: lC
          } = CC;
          const aC = (0, oC.useContext)(QD);
          if (DC.startsWith("#")) {
            const CC = VC(DC);
            if (CC) return (0, QC.jsx)(AC.c, {
              to: WC(aC, CC.page, CC.anchor),
              children: (0, QC.jsx)(yD.Provider, {
                value: !0,
                children: lC
              })
            })
          }
          return (0, QC.jsx)("a", {
            href: DC,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, QC.jsx)(yD.Provider, {
              value: !0,
              children: lC
            })
          })
        }

        function nD(CC) {
          let {
            code: DC
          } = CC;
          const lC = (0, oC.useContext)(QD);
          if ((0, oC.useContext)(yD)) return (0, QC.jsx)("code", {
            className: "DocsInlineCode",
            children: DC
          });
          if (LD().has(DC)) return (0, QC.jsx)(SD, {
            type: DC
          });
          const aC = hD(DC);
          if (aC) return (0, QC.jsx)(AC.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: WC(lC, tC(aC.pageId), aC.anchor),
            children: DC
          });
          const PC = XD(DC);
          return (0, QC.jsxs)("code", {
            className: "DocsInlineCode",
            children: [PC && (0, QC.jsx)(RD, {
              colour: PC
            }), DC]
          })
        }

        function wD(CC) {
          let {
            text: DC
          } = CC;
          const lC = [];
          let aC = 0;
          for (const oC of DC.matchAll(uC.g)) {
            oC.index > aC && lC.push(...ED(DC.slice(aC, oC.index)));
            const [, CC, PC, AC, KC, LC] = oC;
            CC ? lC.push((0, QC.jsx)(nD, {
              code: (0, uC.n)(CC, PC)
            })) : AC ? lC.push((0, QC.jsx)("strong", {
              children: (0, QC.jsx)(wD, {
                text: AC
              })
            })) : lC.push((0, QC.jsx)(xD, {
              href: LC,
              children: (0, QC.jsx)(wD, {
                text: KC
              })
            })), aC = oC.index + oC[0].length
          }
          return aC < DC.length && lC.push(...ED(DC.slice(aC))), (0, QC.jsx)(QC.Fragment, {
            children: lC.map(((CC, DC) => (0, QC.jsx)(oC.Fragment, {
              children: CC
            }, DC)))
          })
        }
        const uD = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          jD = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function SD(CC) {
          let {
            type: DC
          } = CC;
          const lC = LD(),
            aC = [];
          for (const oC of DC.trim().matchAll(uD)) {
            const [CC, DC, PC, AC, KC] = oC;
            DC ? aC.push((0, QC.jsx)("span", {
              className: "DocsTypeString",
              children: CC
            })) : PC && lC.has(PC) ? aC.push((0, QC.jsx)(UD, {
              name: PC,
              definition: lC.get(PC)
            })) : PC ? aC.push((0, QC.jsx)("span", {
              className: jD.has(PC) ? "DocsTypeKeyword" : "DocsTypeName",
              children: CC
            })) : AC ? aC.push((0, QC.jsx)("span", {
              className: "DocsTypeNumber",
              children: CC
            })) : KC ? aC.push(" ") : aC.push((0, QC.jsx)("span", {
              className: "DocsTypePunctuation",
              children: CC
            }))
          }
          return (0, QC.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: aC.map(((CC, DC) => (0, QC.jsx)(oC.Fragment, {
              children: CC
            }, DC)))
          })
        }
        const BD = 480,
          sD = 6;
        let ZD = 0;

        function UD(CC) {
          let {
            name: DC,
            definition: lC
          } = CC;
          const aC = (0, oC.useContext)(QD),
            PC = vD[DC],
            KC = (0, oC.useRef)(null),
            LC = (0, oC.useRef)(null),
            bC = (0, oC.useRef)(null),
            [cC, hC] = (0, oC.useState)(!1),
            [kC, rC] = (0, oC.useState)(null),
            iC = (0, oC.useRef)(),
            XC = (0, oC.useContext)(rD),
            [RC] = (0, oC.useState)((() => "DocsTypePopover-" + ZD++)),
            EC = () => {
              clearTimeout(iC.current), hC(!0)
            },
            xC = () => {
              clearTimeout(iC.current), iC.current = setTimeout((() => {
                hC(!1)
              }), 120)
            };
          return (0, oC.useEffect)((() => {
            if (!cC) return;
            const CC = CC => {
              if ("Escape" === CC.key) {
                var DC, lC;
                if (null !== (DC = LC.current) && void 0 !== DC && DC.contains(document.activeElement)) null === (lC = KC.current) || void 0 === lC || lC.focus();
                hC(!1)
              }
            };
            return document.addEventListener("keydown", CC), () => {
              document.removeEventListener("keydown", CC)
            }
          }), [cC]), (0, oC.useEffect)((() => () => {
            clearTimeout(iC.current)
          }), []), (0, oC.useLayoutEffect)((() => {
            if (!cC || !KC.current || !LC.current) return void rC(null);
            const CC = KC.current.getBoundingClientRect(),
              DC = LC.current.offsetHeight,
              lC = Math.min(BD, window.innerWidth - 32),
              oC = Math.min(Math.max(16, CC.left), window.innerWidth - lC - 16),
              aC = CC.bottom + sD + DC < window.innerHeight;
            rC({
              left: oC,
              top: aC ? CC.bottom + sD : Math.max(16, CC.top - sD - DC)
            })
          }), [cC]), (0, QC.jsxs)(QC.Fragment, {
            children: [(0, QC.jsx)("button", {
              type: "button",
              ref: KC,
              className: "DocsTypeLink",
              "aria-expanded": cC,
              "aria-describedby": cC ? RC : void 0,
              onMouseEnter: EC,
              onMouseLeave: xC,
              onFocus: EC,
              onBlur: xC,
              onKeyDown: CC => {
                "Tab" === CC.key && !CC.shiftKey && bC.current && (CC.preventDefault(), bC.current.focus())
              },
              onClick: EC,
              children: DC
            }), cC && (0, vC.createPortal)((0, QC.jsxs)("span", {
              ref: LC,
              id: RC,
              className: "DocsTypePopover",
              role: "tooltip",
              style: kC ? {
                left: kC.left,
                top: kC.top,
                maxWidth: BD
              } : {
                visibility: "hidden"
              },
              onMouseEnter: EC,
              onMouseLeave: xC,
              onFocus: EC,
              onBlur: xC,
              children: [(0, QC.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, QC.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: DC
                }), PC && (0, QC.jsxs)(AC.c, {
                  ref: bC,
                  className: "DocsTypePopoverLink",
                  to: WC(aC, tC(PC)),
                  onClick: () => {
                    hC(!1)
                  },
                  onKeyDown: CC => {
                    if ("Tab" === CC.key) {
                      var DC;
                      if (CC.preventDefault(), CC.shiftKey || !KC.current || ! function(CC, DC) {
                          const lC = [...document.querySelectorAll(kD.e)],
                            oC = lC.slice(lC.indexOf(CC) + 1).find((CC => CC.getClientRects().length > 0 && !(null !== DC && void 0 !== DC && DC.contains(CC))));
                          return null === oC || void 0 === oC || oC.focus(), void 0 !== oC
                        }(KC.current, LC.current)) null === (DC = KC.current) || void 0 === DC || DC.focus();
                      CC.shiftKey || hC(!1)
                    }
                  },
                  children: [tC(PC).title, (0, QC.jsx)(yC, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, QC.jsx)(wC, {
                lang: "ts",
                code: lC,
                compact: !0
              })]
            }), null !== XC && void 0 !== XC ? XC : document.body)]
          })
        }
        var TD = lC(226),
          dD = lC(5899),
          MD = lC(5903),
          ID = lC(5907);
        const eD = {
          progressBar: {
            tl: 30,
            Fl: .075,
            Jl: 5,
            Ol: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Vl: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Wl: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            ml: !0,
            scale: 3,
            rotation: 15,
            fl: !1
          },
          gravityBar: {
            tl: 30,
            gl: .25,
            zl: 3,
            Yl: .8,
            gravity: 1,
            Nl: 1.5,
            pl: 8,
            Co: 4,
            Ol: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            ao: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Ao: 5,
            Ko: 1200,
            vo: .15,
            bo: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var qD = lC(368),
          tD = lC(2296);

        function FD(CC) {
          return CC.startsWith("fa-")
        }
        const JD = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          OD = {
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

        function VD(CC) {
          return "string" === typeof CC ? "text" : "entityName" in CC || "translationKey" in CC ? "other" : (0, qD.vb)(CC) ? "progressBar" : (0, qD.ub)(CC) ? "keyBinding" : "icon" in CC ? "icon" : "str" in CC && "string" === typeof CC.str ? "text" : "other"
        }
        const HD = [{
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
          WD = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...HD],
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
                options: tD.m
              },
              isRequired: !0
            }, ...HD],
            other: []
          };

        function mD(CC) {
          return "string" === typeof CC ? {
            str: CC
          } : CC
        }

        function fD(CC, DC) {
          let lC = mD(CC);
          for (const oC of DC) lC = lC && "object" === typeof lC ? lC[oC] : void 0;
          return lC
        }

        function GD(CC, DC, lC) {
          const oC = (CC, aC) => {
            var PC;
            const AC = DC[aC],
              KC = {
                ...CC
              };
            if (aC === DC.length - 1) return void 0 === lC ? delete KC[AC] : KC[AC] = lC, KC;
            const LC = oC(null !== (PC = CC[AC]) && void 0 !== PC ? PC : {}, aC + 1);
            return 0 === Object.keys(LC).length ? delete KC[AC] : KC[AC] = LC, KC
          };
          return function(CC) {
            const DC = Object.keys(CC);
            return "string" === typeof CC.str && 1 === DC.length ? CC.str : CC
          }(oC(mD(CC), 0))
        }

        function gD(CC, DC) {
          const lC = VD(CC),
            oC = WD[lC].find((CC => CC.path.join(".") === DC.join("."))),
            aC = null !== oC && void 0 !== oC && oC.isRequired && "other" !== lC ? fD(OD[lC], DC) : void 0;
          return GD(CC, DC, aC)
        }

        function zD(CC) {
          switch (VD(CC)) {
            case "text":
              return String(fD(CC, ["str"]));
            case "icon":
              return String(fD(CC, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(fD(CC,["progress"])))}%`;
            case "keyBinding":
              return String(fD(CC, ["action"]));
            case "other":
              return JSON.stringify(CC)
          }
        }
        const YD = /^[A-Za-z_$][\w$]*$/;

        function ND(CC) {
          if (Array.isArray(CC)) return `[${CC.map(ND).join(", ")}]`;
          if (CC && "object" === typeof CC) {
            const DC = Object.entries(CC).map((CC => {
              let [DC, lC] = CC;
              return `${YD.test(DC)?DC:JSON.stringify(DC)}: ${ND(lC)}`
            }));
            return 0 === DC.length ? "{}" : `{ ${DC.join(", ")} }`
          }
          return JSON.stringify(CC)
        }

        function pD(CC) {
          const DC = CC.map(ND),
            lC = `[${DC.join(", ")}]`;
          return lC.length <= 60 ? lC : `[\n${DC.map((CC=>`    ${CC},`)).join("\n")}\n]`
        }
        const Cl = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Dl(CC) {
          let DC = "";
          for (let aC = 0; aC < CC.length; aC++) {
            const PC = CC[aC];
            if ("\\" === PC) {
              var lC;
              const oC = null !== (lC = CC[aC + 1]) && void 0 !== lC ? lC : "";
              DC += "'" === oC ? "'" : PC + oC, aC++
            } else if ('"' === PC) DC += '\\"';
            else {
              var oC;
              DC += null !== (oC = Cl[PC]) && void 0 !== oC ? oC : PC
            }
          }
          return `"${DC}"`
        }

        function ll(CC) {
          if ("string" === typeof CC) return !0;
          if (!CC || "object" !== typeof CC || Array.isArray(CC)) return !1;
          const DC = CC;
          return "ProgressBar" === DC.type ? "number" === typeof DC.progress : "StyledKeyBinding" === DC.type ? tD.m.includes(DC.action) : "string" === typeof DC.icon || "string" === typeof DC.str || "string" === typeof DC.entityName || "string" === typeof DC.translationKey
        }

        function ol(CC) {
          let DC;
          try {
            DC = function(CC) {
              let DC = "",
                lC = "",
                oC = 0;
              const aC = () => {
                DC += lC.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), lC = ""
              };
              for (; oC < CC.length;) {
                const PC = CC.slice(oC).search(/["'`]|\/\//);
                if (-1 === PC) {
                  lC += CC.slice(oC);
                  break
                }
                lC += CC.slice(oC, oC + PC);
                const AC = oC + PC,
                  KC = CC[AC];
                if ("/" === KC) {
                  const DC = CC.indexOf("\n", AC);
                  oC = -1 === DC ? CC.length : DC;
                  continue
                }
                if (aC(), "`" === KC) throw new Error("Use quotes rather than template strings.");
                let LC = AC + 1;
                for (; LC < CC.length && CC[LC] !== KC;) LC += "\\" === CC[LC] ? 2 : 1;
                if (LC >= CC.length) throw new Error("A string is missing its closing quote.");
                const vC = CC.slice(AC + 1, LC);
                DC += Dl(vC), oC = LC + 1
              }
              return aC(), JSON.parse(DC)
            }(CC.trim())
          } catch (oC) {
            return {
              parts: null,
              error: oC instanceof SyntaxError ? "This isn't a valid array yet." : oC.message
            }
          }
          if (!Array.isArray(DC)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const lC = DC.findIndex((CC => !ll(CC)));
          return -1 !== lC ? {
            parts: null,
            error: `Part ${lC+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: DC,
            error: null
          }
        }
        const al = 1 / TD.c.clientTicksPerSecond,
          Pl = 700,
          Al = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Kl = {
            progressBar: eD.progressBar.Vl,
            timedClick: eD.timedClick.icon,
            gravityBar: eD.gravityBar.icon,
            precisionBar: eD.precisionBar.icon,
            rhythmClick: eD.rhythmClick.icon
          };

        function Ll(CC) {
          let {
            type: DC
          } = CC;
          const [lC, aC] = (0, oC.useState)("ready"), [AC, KC] = (0, oC.useState)(1), [LC, vC] = (0, oC.useState)(!0), bC = (0, oC.useRef)(null), cC = (0, oC.useRef)(null), hC = (0, oC.useRef)(null), kC = (0, oC.useRef)(new Set), rC = (0, oC.useRef)(!1), iC = Kl[DC], XC = (0, oC.useMemo)((() => ({
            getState: () => {
              var CC, DC;
              return null !== (CC = null === (DC = hC.current) || void 0 === DC ? void 0 : DC.getState()) && void 0 !== CC ? CC : Al
            },
            onFrame: CC => (kC.current.add(CC), () => {
              kC.current.delete(CC)
            })
          })), []);
          (0, oC.useEffect)((() => {
            const CC = bC.current,
              DC = cC.current;
            if (!CC || !DC) return;
            const lC = new ResizeObserver((() => {
              KC(CC.clientWidth / Math.max(1, DC.offsetWidth))
            }));
            return lC.observe(CC), () => {
              lC.disconnect()
            }
          }), []), (0, oC.useEffect)((() => {
            var CC;
            if ("playing" !== lC) return;
            let oC = !1;
            const PC = new ID.f[DC](eD[DC], (CC => {
              oC = !0, vC(!1), aC(CC ? "succeeded" : "failed")
            }), (() => {}));
            hC.current = PC;
            let AC = 0,
              KC = performance.now(),
              LC = requestAnimationFrame((function CC(DC) {
                for (AC += Math.min(.25, (DC - KC) / 1e3), KC = DC; AC >= al && !oC;) AC -= al, PC.handleTick(al);
                for (const lC of kC.current) lC();
                oC || (LC = requestAnimationFrame(CC))
              }));
            return null === (CC = bC.current) || void 0 === CC || CC.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(LC), PC.tearDown(), hC.current = null, rC.current = !1
            }
          }), [lC, DC]), (0, oC.useEffect)((() => {
            if (LC) return;
            const CC = setTimeout((() => {
              vC(!0)
            }), Pl);
            return () => {
              clearTimeout(CC)
            }
          }), [LC]);
          const RC = CC => {
            var DC;
            "playing" === lC && rC.current !== CC && (rC.current = CC, null === (DC = hC.current) || void 0 === DC || DC.handleMouseInput(CC))
          };
          return (0, QC.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, QC.jsxs)("div", {
              ref: bC,
              className: PC()("DocsQteStage", {
                Playing: "playing" === lC
              }),
              tabIndex: "playing" === lC ? 0 : -1,
              role: "playing" === lC ? "button" : void 0,
              "aria-label": "playing" === lC ? `${DC} quick time event: click or press Space` : void 0,
              onPointerDown: CC => {
                0 === CC.button && RC(!0)
              },
              onPointerUp: () => {
                RC(!1)
              },
              onPointerLeave: () => {
                RC(!1)
              },
              onPointerCancel: () => {
                RC(!1)
              },
              onKeyDown: CC => {
                "playing" !== lC || " " !== CC.key && "Enter" !== CC.key || (CC.preventDefault(), RC(!0))
              },
              onKeyUp: CC => {
                "playing" !== lC || " " !== CC.key && "Enter" !== CC.key || RC(!1)
              },
              children: [(0, QC.jsx)("div", {
                ref: cC,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${AC})`
                },
                children: "playing" === lC && (0, QC.jsx)(MD.b.Provider, {
                  value: XC,
                  children: (0, QC.jsx)(dD.c, {
                    qte: {
                      type: DC,
                      parameters: eD[DC]
                    }
                  })
                })
              }), "playing" !== lC && (0, QC.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== lC && (0, QC.jsxs)("div", {
                  className: PC()("DocsQteResult", "succeeded" === lC ? "Succeeded" : "Failed"),
                  children: [(0, QC.jsx)(yC, {
                    name: "succeeded" === lC ? "check" : "cross",
                    isTinted: !0
                  }), (0, QC.jsx)("span", {
                    children: "succeeded" === lC ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, QC.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !LC,
                  onClick: () => {
                    aC("playing")
                  },
                  children: [(0, QC.jsx)(yC, {
                    name: "ready" === lC ? "play" : "replay"
                  }), (0, QC.jsx)("span", {
                    children: "ready" === lC ? `Try ${DC}` : "Play again"
                  })]
                })]
              })]
            }), iC && !FD(iC) && (0, QC.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, QC.jsx)("code", {
                children: iC
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function vl(CC) {
          let {
            level: DC,
            text: lC,
            anchor: oC,
            className: aC
          } = CC;
          const AC = `h${Math.min(DC,6)}`;
          return (0, QC.jsxs)(AC, {
                id: oC,
                className: PC()("DocsHeading", aC),
                children: [(0, QC.jsx)(wD, {
                      text: lC
                    }), (0, QC.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${oC}`,
                        "aria-label": `Link to ${lC.replace(/`/g,"")}`,children:"#"})]})}function bl(CC){let{items:DC,ordered:lC}=CC;const oC=lC?"ol":"ul";return(0,QC.jsx)(oC,{className:"DocsList",children:DC.map(((CC,DC)=>(0,QC.jsxs)("li",{children:[(0,QC.jsx)(wD,{text:CC.text}),CC.children.length>0&&(0,QC.jsx)(bl,{items:CC.children,ordered:lC})]},DC)))})}function cl(CC){const DC=CC[0],lC="paragraph"===(null===DC||void 0===DC?void 0:DC.kind)?DC.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(lC)?"warning":/^\*\*(tip|prefer)/.test(lC)?"tip":"note"}function hl(CC){let{block:DC}=CC;switch(DC.kind){case"heading":return(0,QC.jsx)(vl,{level:DC.level,text:DC.text,anchor:DC.anchor});case"paragraph":return(0,QC.jsx)("p",{children:(0,QC.jsx)(wD,{text:DC.text})});case"code":{const CC="ts"===DC.lang?function(CC){const DC=CC.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return DC&&Object.hasOwn(eD,DC[1])?DC[1]:null}(DC.code):null;return(0,QC.jsxs)(QC.Fragment,{children:[(0,QC.jsx)(wC,{code:DC.code,lang:DC.lang}),CC&&(0,QC.jsx)(Ll,{type:CC})]})}case"table":return(0,QC.jsx)("div",{className:"DocsTableScroll",children:(0,QC.jsxs)("table",{className:"DocsTable",children:[(0,QC.jsx)("thead",{children:(0,QC.jsx)("tr",{children:DC.header.map(((CC,DC)=>(0,QC.jsx)("th",{children:(0,QC.jsx)(wD,{text:CC})},DC)))})}),(0,QC.jsx)("tbody",{children:DC.rows.map(((CC,DC)=>(0,QC.jsx)("tr",{children:CC.map(((CC,DC)=>(0,QC.jsx)("td",{children:(0,QC.jsx)(wD,{text:CC})},DC)))},DC)))})]})});case"list":return(0,QC.jsx)(bl,{items:DC.items,ordered:DC.ordered});case"quote":return(0,QC.jsx)("aside",{className:PC()("DocsCallout",cl(DC.blocks)),children:(0,QC.jsx)(kl,{blocks:DC.blocks})});case"rule":return(0,QC.jsx)("hr",{className:"DocsRule"})}}function kl(CC){let{blocks:DC}=CC;return(0,QC.jsx)(QC.Fragment,{children:DC.map(((CC,DC)=>(0,QC.jsx)(hl,{block:CC},DC)))})}var Ql=lC(5883),rl=lC(5888);function yl(CC){return"blocks"===CC||"items"===CC}const il=new Map;function Xl(CC){let DC=il.get(CC);return DC||(DC=function(CC){const DC={entries:[],legend:[],notes:[],examples:[]};let lC=!1;for(const PC of CC.split(/\r?\n/).slice(1)){if(PC.startsWith("#")){const CC=PC.replace(/^# ?/,""),oC=CC.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);oC?DC.legend.push({code:oC[1],meaning:oC[2],usage:oC[3].trim()}):/^Examples:/.test(CC.trim())?lC=!0:lC&&CC.trim()?DC.examples.push(CC.trim()):CC.trim()&&!/^\s/.test(CC)&&DC.notes.push(CC.trim());continue}const CC=PC.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var oC,aC;CC&&DC.entries.push({name:CC[1],variants:null!==(oC=null===(aC=CC[2])||void 0===aC?void 0:aC.split(","))&&void 0!==oC?oC:[]})}return DC}("blocks"===CC?Ql:rl),il.set(CC,DC)),DC}function Rl(CC){let{className:DC,value:lC,placeholder:oC,label:aC,onChange:PC,count:AC,children:KC}=CC;return(0,QC.jsxs)("div",{className:DC,children:[(0,QC.jsx)(yC,{name:"magnifying-glass"}),(0,QC.jsx)("input",{type:"search",value:lC,placeholder:oC,"aria-label":aC,onChange:CC=>{PC(CC.target.value)}}),KC,AC&&(0,QC.jsxs)("span",{className:"DocsFilterCount",children:[AC.visible," of ",AC.total]})]})}var El=lC(1581);function xl(CC){const DC=CC.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return DC?DC[2]:null}function nl(CC){return"paragraph"===CC.kind&&""===CC.text.trim()}function wl(CC){const DC={name:CC.heading.text,description:[],params:[],returns:null};let lC="description";for(const aC of CC.blocks)if(!nl(aC))if("heading"===aC.kind&&/^Parameters:?$/.test(aC.text))lC="params";else if("heading"===aC.kind&&/^Returns:?$/.test(aC.text))lC="returns",DC.returns={type:"",description:[]};else if("params"!==lC||"table"!==aC.kind){if("returns"===lC&&"paragraph"===aC.kind&&""===DC.returns.type){const CC=xl(aC.text);if(null!==CC){DC.returns.type=CC.replaceAll("\\|","|");continue}}"returns"===lC?DC.returns.description.push(aC):DC.description.push(aC)}else for(const[CC,lC,PC]of aC.rows){var oC;DC.params.push({name:CC,type:null!==(oC=xl(lC))&&void 0!==oC?oC:lC,description:null!==PC&&void 0!==PC?PC:""})}return DC}const ul=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function jl(CC){return CC.filter((CC=>!nl(CC)))}const Sl=/^[\w][\w .'&!:()-]*$/,Bl=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function sl(CC){var DC;if("code"===CC.kind&&"text"===CC.lang){const DC=CC.code.split("\n").map((CC=>CC.trim())).filter(Boolean);return DC.length>0&&DC.every((CC=>Sl.test(CC)))?DC.map((CC=>({name:CC}))):null}return"paragraph"===CC.kind&&Bl.test(CC.text.trim())?[...CC.text.matchAll(/`([ ^ `]+)` / g)].flatMap((CC => CC[1].split(/,\s*/).map((CC => ({
                              name: CC.trim()
                            }))))): "table" === CC.kind && null !== (DC = CC.header[0]) && void 0 !== DC && DC.startsWith("Song") ? CC.rows.map((CC => {
                              let [DC, lC] = CC;
                              return {
                                name: DC.replace(/`/g, ""),
                                caption: lC
                              }
                            })) : null
                          }

                          function Zl(CC) {
                            const DC = [];
                            for (const lC of CC) {
                              const CC = sl(lC),
                                oC = DC.at(-1),
                                aC = "table" === lC.kind;
                              CC ? "names" === (null === oC || void 0 === oC ? void 0 : oC.kind) && oC.isSongs === aC ? oC.names.push(...CC) : DC.push({
                                kind: "names",
                                names: CC,
                                isSongs: aC
                              }) : DC.push({
                                kind: "block",
                                block: lC
                              })
                            }
                            return DC
                          }
                          const Ul = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Tl(CC, DC) {
                            return `${Ul[CC]}-${(0,uC.v)(DC)}`
                          }
                          const dl = new WeakMap;

                          function Ml(CC, DC, lC) {
                            let oC = dl.get(DC);
                            if (!oC) {
                              oC = new Map;
                              const lC = new Set;
                              for (const aC of (0, uC.y)(DC)) {
                                const DC = Zl(jl(aC.blocks)).map((DC => {
                                  if ("block" === DC.kind) return DC;
                                  return {
                                    kind: "names",
                                    names: DC.names.map((DC => {
                                      var oC, PC;
                                      const AC = Tl(CC, DC.name);
                                      let KC = AC;
                                      for (let CC = 2; lC.has(KC); CC++) KC = `${AC}-${CC}`;
                                      return lC.add(KC), {
                                        ...DC,
                                        anchor: KC,
                                        heading: null !== (oC = null === (PC = aC.heading) || void 0 === PC ? void 0 : PC.text) && void 0 !== oC ? oC : ""
                                      }
                                    })),
                                    isSongs: DC.isSongs
                                  }
                                }));
                                oC.set(aC.blocks, DC)
                              }
                              dl.set(DC, oC)
                            }
                            const aC = oC.get(lC);
                            if (!aC) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return aC
                          }
                          const Il = "/textures/docs/skinPreviews",
                            el = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var ql = lC(3160),
                            tl = lC(3176);

                          function Fl(CC) {
                            return Object.hasOwn(ql.d, CC) ? ql.d[CC] : null
                          }
                          const Jl = {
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
                            blendMode: tl.g.Standard
                          };

                          function Ol(CC, DC, lC) {
                            return DC + (lC - DC) * CC()
                          }

                          function Vl(CC, DC, lC) {
                            return CC + (DC - CC) * lC
                          }

                          function Hl(CC) {
                            return CC.length > 0 && "timeFraction" in CC[0]
                          }

                          function Wl(CC, DC) {
                            if (0 === CC.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Hl(CC.colorGradients)) {
                              const lC = CC.colorGradients,
                                {
                                  color: oC
                                } = lC[Math.floor(DC() * lC.length) % lC.length];
                              return [{
                                at: 0,
                                colour: [oC[0] / 255, oC[1] / 255, oC[2] / 255, 1]
                              }]
                            }
                            return [...CC.colorGradients].sort(((CC, DC) => CC.timeFraction - DC.timeFraction)).map((CC => {
                              var lC, oC, aC;
                              const PC = CC.minColor,
                                AC = null !== (lC = CC.maxColor) && void 0 !== lC ? lC : PC,
                                KC = DC(),
                                LC = [Vl(PC[0], AC[0], KC) / 255, Vl(PC[1], AC[1], KC) / 255, Vl(PC[2], AC[2], KC) / 255, Vl(null !== (oC = PC[3]) && void 0 !== oC ? oC : 1, null !== (aC = AC[3]) && void 0 !== aC ? aC : 1, KC)];
                              return {
                                at: CC.timeFraction,
                                colour: LC
                              }
                            }))
                          }

                          function ml(CC, DC, lC, oC) {
                            const aC = Ol(oC, CC.minEmitPower, CC.maxEmitPower),
                              PC = DC => Ol(oC, Math.min(CC.dir1[DC], CC.dir2[DC]), Math.max(CC.dir1[DC], CC.dir2[DC])) * aC,
                              AC = [...CC.velocityGradients].sort(((CC, DC) => CC.timeFraction - DC.timeFraction)).map((CC => ({
                                at: CC.timeFraction,
                                factor: Ol(oC, CC.factor, CC.factor2)
                              })));
                            return {
                              pos: [Ol(oC, DC[0], lC[0]), Ol(oC, DC[1], lC[1]), Ol(oC, DC[2], lC[2])],
                              dir: [PC(0), PC(1), PC(2)],
                              age: 0,
                              life: Ol(oC, CC.minLifeTime, CC.maxLifeTime),
                              size: Ol(oC, CC.minSize, CC.maxSize),
                              colours: Wl(CC, oC),
                              velocityFactors: AC
                            }
                          }

                          function fl(CC, DC, lC, oC) {
                            if (DC < CC[0].at) return lC(Math.min(1, CC.length - 1));
                            for (let aC = 0; aC < CC.length - 1; aC++)
                              if (DC <= CC[aC + 1].at) {
                                const PC = CC[aC + 1].at - CC[aC].at;
                                return oC(lC(aC), lC(aC + 1), PC > 0 ? (DC - CC[aC].at) / PC : 1)
                              } return lC(CC.length - 1)
                          }

                          function Gl(CC) {
                            return fl(CC.colours, CC.age / CC.life, (DC => CC.colours[DC].colour), ((CC, DC, lC) => [Vl(CC[0], DC[0], lC), Vl(CC[1], DC[1], lC), Vl(CC[2], DC[2], lC), Vl(CC[3], DC[3], lC)]))
                          }

                          function gl(CC, DC, lC) {
                            if (CC.age += lC, CC.age >= CC.life) return !1;
                            const oC = function(CC) {
                              return 0 === CC.velocityFactors.length ? 1 : fl(CC.velocityFactors, CC.age / CC.life, (DC => CC.velocityFactors[DC].factor), Vl)
                            }(CC) * lC;
                            for (let PC = 0; PC < 3; PC++) {
                              var aC;
                              CC.pos[PC] += CC.dir[PC] * oC, CC.dir[PC] += (null !== (aC = DC[PC]) && void 0 !== aC ? aC : 0) * lC
                            }
                            return !0
                          }

                          function zl(CC) {
                            return String(Math.round(1e6 * CC) / 1e6)
                          }

                          function Yl(CC) {
                            return `[${CC.map(zl).join(", ")}]`
                          }

                          function Nl(CC, DC) {
                            const lC = `${DC}    `;
                            return `[\n${(Hl(CC)?CC.map((CC=>{const DC=[`${lC}    timeFraction: ${zl(CC.timeFraction)},`,`${lC}    minColor: ${Yl(CC.minColor)},`];return CC.maxColor&&DC.push(`${lC}    maxColor: ${Yl(CC.maxColor)},`),`${lC}{\n${DC.join("\n")}\n${lC}},`})):CC.map((CC=>`
                            $ {
                              lC
                            } {
                              color: $ {
                                Yl(CC.color)
                              }
                            }, `))).join("\n")}\n${DC}]`
                          }
                          const pl = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Co = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Do = .6;

                          function oo(CC, DC) {
                            return `${DC?"song":"sound"}:${CC}`
                          }
                          let ao = {
                              track: null,
                              volume: Do
                            },
                            Po = null,
                            Ao = 0,
                            Ko = 0;
                          const Lo = new Set;

                          function vo(CC) {
                            ao = {
                              ...ao,
                              ...CC
                            }, Lo.forEach((CC => {
                              CC()
                            }))
                          }

                          function bo(CC) {
                            ao.track && vo({
                              track: {
                                ...ao.track,
                                ...CC
                              }
                            })
                          }

                          function co(CC) {
                            const [DC, lC] = (0, oC.useState)((() => CC(ao))), aC = (0, oC.useRef)(CC);
                            return aC.current = CC, (0, oC.useEffect)((() => {
                              const CC = () => {
                                lC((() => aC.current(ao)))
                              };
                              return Lo.add(CC), CC(), () => {
                                Lo.delete(CC)
                              }
                            }), []), DC
                          }

                          function ho() {
                            Ao++;
                            const CC = Po;
                            Po = null, null === CC || void 0 === CC || CC.stop()
                          }

                          function ko(CC, DC) {
                            let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            ho();
                            const aC = Ao,
                              {
                                track: PC
                              } = ao,
                              AC = PC && PC.name === CC && PC.isSong === DC ? PC.duration : 0;
                            Ko = oC, vo({
                              track: {
                                name: CC,
                                isSong: DC,
                                status: "loading",
                                duration: AC
                              }
                            }), Promise.all([lC.e(261), lC.e(291)]).then((() => lC(42337))).then((lC => {
                              let {
                                playDocsSound: PC
                              } = lC;
                              aC === Ao && (Po = PC(CC, DC, ao.volume, oC, {
                                onPlay: CC => {
                                  aC === Ao && bo({
                                    status: "playing",
                                    duration: CC
                                  })
                                },
                                onEnd: CC => {
                                  var DC, lC;
                                  aC === Ao && (Po = null, CC ? vo({
                                    track: null
                                  }) : (Ko = null !== (DC = null === (lC = ao.track) || void 0 === lC ? void 0 : lC.duration) && void 0 !== DC ? DC : 0, bo({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((DC => {
                              console.error(`Could not play docs sound ${CC}`, DC), aC === Ao && vo({
                                track: null
                              })
                            }))
                          }

                          function Qo() {
                            const {
                              track: CC
                            } = ao;
                            if (!CC) return;
                            if ("playing" === CC.status && Po) return Ko = Po.ZE(), Po.pause(), void bo({
                              status: "paused"
                            });
                            if ("loading" === CC.status) return ho(), void bo({
                              status: "paused"
                            });
                            if (Po) return void Po.resume();
                            const DC = CC.duration > 0 && Ko >= CC.duration - .05;
                            ko(CC.name, CC.isSong, DC ? 0 : Ko)
                          }

                          function ro() {
                            var CC;
                            return Po && "playing" === (null === (CC = ao.track) || void 0 === CC ? void 0 : CC.status) ? Po.ZE() : Ko
                          }

                          function yo(CC) {
                            var DC;
                            null === (DC = Po) || void 0 === DC || DC.setVolume(CC), vo({
                              volume: CC
                            })
                          }

                          function io() {
                            ho(), Ko = 0, vo({
                              track: null
                            })
                          }
                          const Xo = (0, oC.createContext)(null);
                          let Ro = null;

                          function Eo() {
                            const [CC, DC] = (0, oC.useState)(null);
                            return (0, oC.useEffect)((() => {
                              let CC = !1;
                              return Ro ??= Promise.all([lC.e(86), lC.e(90), lC.e(87), lC.e(88), lC.e(89), lC.e(213), lC.e(36), lC.e(266)]).then((() => lC(42331))), Ro.then((lC => {
                                CC || DC(lC)
                              }), (CC => {
                                console.error("Could not load the docs gallery's textures", CC), Ro = null
                              })), () => {
                                CC = !0
                              }
                            }), []), CC
                          }
                          const xo = 24,
                            no = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function wo(CC, DC) {
                            const lC = "skins" === CC ? function(CC, DC) {
                              const lC = el.find((DC => CC.startsWith(DC.heading)));
                              return lC ? function(CC, DC) {
                                return `${CC}-${DC}`
                              }(lC.prefix, DC) : null
                            }(DC.heading, DC.name) : null;
                            return null === lC ? null : `${Il}/${lC}.webp`
                          }

                          function uo(CC) {
                            let {
                              kind: DC,
                              entry: lC,
                              assets: aC,
                              renderedUrl: AC
                            } = CC;
                            const {
                              name: KC
                            } = lC, [LC, vC] = (0, oC.useState)(!1);
                            if ("icons" === DC && FD(KC)) return (0, QC.jsx)(El.b, {
                              className: "DocsTileIcon",
                              name: KC
                            });
                            let bC = null;
                            var cC;
                            if ("icons" === DC) bC = null !== (cC = null === aC || void 0 === aC ? void 0 : aC.getIngameIconUrl(KC)) && void 0 !== cC ? cC : null;
                            else if ("particles" === DC) {
                              var hC, kC, rC;
                              bC = null !== (hC = null === aC || void 0 === aC ? void 0 : aC.getParticleTextureUrl(null !== (kC = null === (rC = Fl(KC)) || void 0 === rC ? void 0 : rC.texture) && void 0 !== kC ? kC : KC)) && void 0 !== hC ? hC : null
                            } else "skins" === DC && (bC = null !== AC && void 0 !== AC ? AC : no.test(KC) ? `/textures/charSkins/previews/${KC}_preview.png` : null);
                            return !bC || LC ? (0, QC.jsx)(yC, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === DC ? "person" : "image"
                            }) : (0, QC.jsx)("img", {
                              className: PC()("DocsTileImage", {
                                Pixelated: "skins" !== DC
                              }),
                              src: bC,
                              srcSet: bC === AC ? `${bC} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${bC}`), vC(!0)
                              }
                            })
                          }

                          function jo(CC) {
                            let {
                              entry: DC,
                              isSong: lC
                            } = CC;
                            const oC = co((CC => {
                                let {
                                  track: oC
                                } = CC;
                                return (null === oC || void 0 === oC ? void 0 : oC.name) === DC.name && oC.isSong === lC ? oC.status : null
                              })),
                              aC = null !== oC && "paused" !== oC;
                            return (0, QC.jsxs)("button", {
                              type: "button",
                              id: DC.anchor,
                              className: PC()("DocsSoundTile", {
                                Playing: aC
                              }),
                              "data-docs-track": oo(DC.name, lC),
                              "aria-label": aC ? `Pause ${DC.name}` : `Play ${DC.name}`,
                              onClick: () => {
                                null !== oC ? Qo() : ko(DC.name, lC)
                              },
                              children: [(0, QC.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, QC.jsx)(yC, {
                                  name: aC ? "pause" : "play"
                                })
                              }), (0, QC.jsx)("code", {
                                className: "DocsSoundName",
                                children: DC.name
                              }), DC.caption && (0, QC.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: DC.caption
                              })]
                            })
                          }

                          function So(CC) {
                            let {
                              kind: DC,
                              names: lC,
                              isSongs: aC
                            } = CC;
                            const AC = Eo(),
                              [KC, LC] = XC(),
                              vC = !1 === (null === KC || void 0 === KC ? void 0 : KC.failed) ? KC.text : null,
                              bC = (0, oC.useContext)(Xo),
                              [cC, hC] = (0, oC.useState)(""),
                              kC = cC.trim().toLowerCase(),
                              rC = kC ? lC.filter((CC => CC.name.toLowerCase().includes(kC))) : lC;
                            return (0, QC.jsxs)("div", {
                              className: "DocsGallery",
                              children: [lC.length > xo && (0, QC.jsx)(Rl, {
                                className: "DocsGalleryFilter",
                                value: cC,
                                placeholder: `Filter ${lC.length} names\u2026`,
                                label: "Filter names",
                                onChange: hC,
                                count: kC ? {
                                  visible: rC.length,
                                  total: lC.length
                                } : null
                              }), (0, QC.jsx)("div", {
                                className: PC()("DocsGalleryGrid", `Kind-${DC}`, {
                                  Songs: aC
                                }),
                                children: rC.map((CC => {
                                  if ("sounds" === DC) return (0, QC.jsx)(jo, {
                                    entry: CC,
                                    isSong: aC
                                  }, CC.anchor);
                                  if (bC && "particles" === DC && Fl(CC.name)) return (0, QC.jsxs)("button", {
                                    type: "button",
                                    id: CC.anchor,
                                    className: PC()("DocsTile Previewable", {
                                      Copied: vC === CC.name
                                    }),
                                    title: `Play "${CC.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      bC(CC.name), LC(CC.name)
                                    },
                                    children: [(0, QC.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, QC.jsx)(uo, {
                                        kind: DC,
                                        entry: CC,
                                        assets: AC,
                                        renderedUrl: null
                                      }), (0, QC.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, QC.jsx)(yC, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, QC.jsx)("span", {
                                      className: "DocsTileName",
                                      children: vC === CC.name ? "Copied!" : CC.name
                                    })]
                                  }, CC.anchor);
                                  const lC = wo(DC, CC);
                                  return (0, QC.jsxs)("button", {
                                    type: "button",
                                    id: CC.anchor,
                                    className: PC()("DocsTile", {
                                      Copied: vC === CC.name
                                    }),
                                    title: `Copy "${CC.name}"`,
                                    onClick: () => {
                                      LC(CC.name)
                                    },
                                    children: [(0, QC.jsx)("span", {
                                      className: PC()("DocsTilePreview", {
                                        Rendered: null !== lC
                                      }),
                                      children: (0, QC.jsx)(uo, {
                                        kind: DC,
                                        entry: CC,
                                        assets: AC,
                                        renderedUrl: lC
                                      })
                                    }), (0, QC.jsx)("span", {
                                      className: "DocsTileName",
                                      children: vC === CC.name ? "Copied!" : CC.name
                                    })]
                                  }, CC.anchor)
                                }))
                              })]
                            })
                          }

                          function Bo(CC) {
                            let {
                              kind: DC,
                              content: lC,
                              blocks: oC
                            } = CC;
                            return (0, QC.jsx)(QC.Fragment, {
                              children: Ml(DC, lC, oC).map(((CC, lC) => "block" === CC.kind ? (0, QC.jsx)(hl, {
                                block: CC.block
                              }, lC) : (0, QC.jsx)(So, {
                                kind: DC,
                                names: CC.names,
                                isSongs: CC.isSongs
                              }, lC)))
                            })
                          }
                          const so = [{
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

                          function Zo(CC) {
                            let {
                              cards: DC = so,
                              label: lC = "Start here"
                            } = CC;
                            const aC = (0, oC.useContext)(QD);
                            return (0, QC.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": lC,
                              children: DC.map((CC => {
                                let {
                                  pageId: DC,
                                  countNoun: lC
                                } = CC;
                                const oC = tC(DC);
                                return (0, QC.jsxs)(AC.c, {
                                  to: WC(aC, oC),
                                  className: "DocsLandingCard",
                                  children: [(0, QC.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, QC.jsx)(yC, {
                                      name: oC.icon
                                    })
                                  }), (0, QC.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: oC.title
                                  }), (0, QC.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: oC.summary
                                  }), lC && (0, QC.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [JC(oC).sections.length, " ", lC]
                                  })]
                                }, DC)
                              }))
                            })
                          }
                          const Uo = 240;

                          function To(CC) {
                            let {
                              faces: DC
                            } = CC;
                            return (0, QC.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, QC.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${DC.top}")`
                                }
                              }), (0, QC.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${DC.left}")`
                                }
                              }), (0, QC.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${DC.right}")`
                                }
                              })]
                            })
                          }

                          function Mo(CC) {
                            let {
                              src: DC
                            } = CC;
                            const [lC, aC] = (0, oC.useState)(!1);
                            return lC ? null : (0, QC.jsx)("img", {
                              src: DC,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${DC}`), aC(!0)
                              }
                            })
                          }

                          function Io(CC) {
                            let {
                              kind: DC
                            } = CC;
                            const lC = Xl(DC),
                              aC = Eo(),
                              AC = (0, KC.r)(),
                              [LC, vC] = (0, oC.useState)(""),
                              [bC, cC] = (0, oC.useState)(null),
                              [hC, kC] = (0, oC.useState)(Uo),
                              [rC, iC] = (0, oC.useState)(null),
                              XC = (0, oC.useRef)(null),
                              EC = LC.trim().toLowerCase();
                            (0, oC.useEffect)((() => {
                              const CC = (0, uC.r)(AC.hash),
                                oC = lC.entries.find((lC => Tl(DC, lC.name) === CC));
                              if (oC) XC.current = oC.name, vC(oC.name), cC(null), iC(oC.name);
                              else if (null !== XC.current) {
                                const CC = XC.current;
                                XC.current = null, vC((DC => DC === CC ? "" : DC)), iC(null)
                              }
                            }), [lC, DC, AC.hash, AC.key]), (0, oC.useEffect)((() => {
                              var CC;
                              null !== rC && (null === (CC = document.getElementById(Tl(DC, rC))) || void 0 === CC || CC.scrollIntoView({
                                block: "center"
                              }))
                            }), [DC, rC]);
                            const xC = lC.entries.filter((CC => (!EC || CC.name.toLowerCase().includes(EC)) && (!bC || CC.variants.includes(bC))));
                            return (0, QC.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [lC.notes.length > 0 && (0, QC.jsx)("div", {
                                className: "DocsProse",
                                children: lC.notes.map((CC => (0, QC.jsx)("p", {
                                  children: CC
                                }, CC)))
                              }), lC.legend.length > 0 && (0, QC.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, QC.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, QC.jsx)("thead", {
                                    children: (0, QC.jsxs)("tr", {
                                      children: [(0, QC.jsx)("th", {
                                        children: "Code"
                                      }), (0, QC.jsx)("th", {
                                        children: "Variant"
                                      }), (0, QC.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, QC.jsx)("tbody", {
                                    children: lC.legend.map((CC => (0, QC.jsxs)("tr", {
                                      children: [(0, QC.jsx)("td", {
                                        children: (0, QC.jsx)("button", {
                                          type: "button",
                                          className: PC()("DocsVariantChip", {
                                            Active: bC === CC.code
                                          }),
                                          "aria-pressed": bC === CC.code,
                                          title: `Show only ${DC} with ${CC.meaning} variants`,
                                          onClick: () => {
                                            cC(bC === CC.code ? null : CC.code)
                                          },
                                          children: CC.code
                                        })
                                      }), (0, QC.jsx)("td", {
                                        children: CC.meaning
                                      }), (0, QC.jsx)("td", {
                                        children: (0, QC.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: CC.usage
                                        })
                                      })]
                                    }, CC.code)))
                                  })]
                                })
                              }), lC.examples.length > 0 && (0, QC.jsx)(wC, {
                                lang: "text",
                                code: lC.examples.join("\n")
                              }), (0, QC.jsx)(Rl, {
                                className: "DocsFilterBar",
                                value: LC,
                                placeholder: `Search ${lC.entries.length} ${DC}\u2026`,
                                label: `Search ${DC}`,
                                onChange: CC => {
                                  vC(CC), kC(Uo)
                                },
                                count: EC || bC ? {
                                  visible: xC.length,
                                  total: lC.entries.length
                                } : null,
                                children: bC && (0, QC.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    cC(null)
                                  },
                                  children: [bC, " ", (0, QC.jsx)(yC, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, QC.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: xC.slice(0, hC).map((CC => {
                                  const lC = "blocks" === DC ? null === aC || void 0 === aC ? void 0 : aC.getBlockFaces(CC.name) : null,
                                    oC = aC && !lC ? aC.getItemTextureUrl(CC.name) : null;
                                  return (0, QC.jsxs)("div", {
                                    id: Tl(DC, CC.name),
                                    className: PC()("DocsCatalogueTile", {
                                      Linked: CC.name === rC
                                    }),
                                    children: [(0, QC.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [lC && (0, QC.jsx)(To, {
                                        faces: lC
                                      }), oC && (0, QC.jsx)(Mo, {
                                        src: oC
                                      })]
                                    }), (0, QC.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: CC.name
                                    }), CC.variants.length > 0 && (0, QC.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: CC.variants.map((CC => (0, QC.jsx)("span", {
                                        children: CC
                                      }, CC)))
                                    }), (0, QC.jsx)(RC, {
                                      text: CC.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, CC.name)
                                }))
                              }), xC.length > hC && (0, QC.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  kC(xC.length)
                                },
                                children: ["Show all ", xC.length]
                              }), 0 === xC.length && (0, QC.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", DC, " match."]
                              })]
                            })
                          }
                          var eo = lC(5956),
                            qo = lC(1844);
                          const to = .95 * eo.c;

                          function Fo(CC) {
                            return /^\s*```/.test(CC)
                          }

                          function Jo(CC, DC) {
                            const lC = [
                              []
                            ];
                            let oC = !1;
                            for (const aC of CC.split("\n")) !oC && DC(aC) && lC.at(-1).length > 0 && lC.push([]), Fo(aC) && (oC = !oC), lC.at(-1).push(aC);
                            return lC.map((CC => CC.join("\n").trim())).filter(Boolean)
                          }

                          function Oo(CC, DC) {
                            const lC = `${"#".repeat(DC)} `,
                              oC = [];
                            let aC = !1;
                            for (const PC of CC.split("\n")) Fo(PC) ? aC = !aC : !aC && PC.startsWith(lC) && oC.push(PC.slice(lC.length).trim());
                            return oC
                          }

                          function Vo(CC) {
                            return CC.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Ho {
                            constructor(CC, DC) {
                              this.origin = DC, this.pages = void 0, this.partPaths = new Map;
                              const lC = CC.map((CC => {
                                const DC = DC => this.resolveLinks(CC, DC).length,
                                  lC = function(CC, DC) {
                                    const lC = CC.map((CC => DC(CC.markdown) + 2)),
                                      oC = lC.reduce(((CC, DC) => CC + DC), 0),
                                      aC = oC / Math.ceil(oC / to),
                                      PC = [];
                                    let AC = 0;
                                    return CC.forEach(((CC, DC) => {
                                      const oC = lC[DC];
                                      (0 === PC.length || AC + oC > to || AC + oC / 2 > aC) && (PC.push([]), AC = 0), PC.at(-1).push(CC), AC += oC
                                    })), PC
                                  }(function(CC, DC) {
                                    return Jo(CC, (CC => CC.startsWith("## "))).flatMap((CC => {
                                      var lC;
                                      const oC = null !== (lC = Oo(CC, 2)[0]) && void 0 !== lC ? lC : "";
                                      if (DC(CC) <= to) return [{
                                        markdown: CC,
                                        section: oC
                                      }];
                                      let aC = !1,
                                        PC = "";
                                      return Jo(CC, (CC => {
                                        const DC = aC && "" !== CC.trim();
                                        return aC = "" === CC.trim(), DC
                                      })).map((CC => {
                                        var DC;
                                        const lC = Oo(CC, 3),
                                          aC = CC.startsWith("### ") ? lC[0] : PC;
                                        return PC = null !== (DC = lC.at(-1)) && void 0 !== DC ? DC : PC, {
                                          markdown: CC,
                                          section: oC || aC
                                        }
                                      }))
                                    }))
                                  }(Vo(CC), DC), DC);
                                return {
                                  page: CC,
                                  groups: lC.length > 1 ? lC : []
                                }
                              }));
                              for (const {
                                  page: oC,
                                  groups: aC
                                }
                                of lC) aC.forEach(((CC, DC) => {
                                const lC = (0, eo.w)(oC.slug, DC);
                                for (const aC of CC.flatMap((CC => [...Oo(CC.markdown, 2), ...Oo(CC.markdown, 3)]))) {
                                  const CC = `${oC.id}#${(0,uC.v)(aC)}`;
                                  this.partPaths.has(CC) || this.partPaths.set(CC, lC)
                                }
                              }));
                              this.pages = lC.map((CC => {
                                let {
                                  page: DC,
                                  groups: lC
                                } = CC;
                                return {
                                  page: DC,
                                  path: (0, eo.s)(DC.slug),
                                  markdown: `# ${DC.title}\n\n${this.resolveLinks(DC,Vo(DC))}\n`,
                                  parts: lC.map(((CC, oC) => this.renderPart(DC, CC, oC, lC.length)))
                                }
                              }))
                            }
                            url(CC) {
                              return `${this.origin}${CC}`
                            }
                            getPage(CC) {
                              return this.pages.find((DC => DC.page.id === CC))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((CC => (CC.parts.length > 0 ? CC.parts : [{
                                path: CC.path,
                                label: "",
                                markdown: CC.markdown
                              }]).filter((CC => CC.markdown.length > eo.c))))
                            }
                            markdownUrl(CC, DC) {
                              const lC = DC && this.partPaths.get(`${CC.id}#${DC}`) || (0, eo.s)(CC.slug);
                              return this.url(DC ? `${lC}#${DC}` : lC)
                            }
                            resolveLinks(CC, DC) {
                              return DC.replace(/\]\((#[^)]+)\)/g, ((DC, lC) => {
                                var oC;
                                const aC = null !== (oC = VC(lC)) && void 0 !== oC ? oC : this.samePageTarget(CC, lC);
                                return aC ? `](${this.markdownUrl(aC.page,aC.anchor)})` : DC
                              }))
                            }
                            samePageTarget(CC, DC) {
                              const lC = (0, uC.v)(DC.slice(1));
                              return OC(CC, lC) ? {
                                page: CC,
                                anchor: lC
                              } : null
                            }
                            renderPart(CC, DC, lC, oC) {
                              const aC = function(CC) {
                                  const DC = CC.map((CC => CC.section)).filter(Boolean);
                                  if (0 === DC.length) return "";
                                  const lC = DC[0],
                                    oC = DC.at(-1);
                                  return lC === oC ? lC : `${lC} to ${oC}`
                                }(DC),
                                PC = DC.map((CC => CC.markdown)).join("\n\n"),
                                AC = aC ? `It covers ${aC}. ` : "",
                                KC = `Part ${lC+1} of ${oC} of [${CC.title}](${this.url((0,eo.s)(CC.slug))}). ${AC}[llms.txt](${this.url(eo.g)}) lists every part.`;
                              return {
                                path: (0, eo.w)(CC.slug, lC),
                                label: aC,
                                markdown: `# ${CC.title}, part ${lC+1} of ${oC}\n\n${KC}\n\n${this.resolveLinks(CC,PC)}\n`
                              }
                            }
                            llmsTxt(CC) {
                              const DC = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Wo(eo.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const lC of qC) {
                                DC.push("", `## ${lC.title}`, "");
                                for (const CC of lC.pageIds) {
                                  const lC = this.getPage(CC),
                                    {
                                      page: oC,
                                      parts: aC
                                    } = lC,
                                    PC = `About ${Wo(lC.markdown.length)} tokens${aC.length>0?`, in ${aC.length} parts:`:"."}`;
                                  DC.push(`- [${oC.title}](${this.url(lC.path)}): ${oC.summary} ${PC}`), aC.forEach(((CC, lC) => {
                                    DC.push(`  - [Part ${lC+1}${CC.label?`: ${CC.label}`:""}](${this.url(CC.path)})`)
                                  }))
                                }
                              }
                              return DC.push("", "## Optional", "", `- [Every page in one file](${this.url(eo.f)}): About ${Wo(CC.length)} tokens, for a model with a large context window.`, ""), DC.join("\n")
                            }
                            llmsFullTxt() {
                              return qC.flatMap((CC => CC.pageIds.map((CC => this.getPage(CC).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const CC = this.llmsFullTxt(),
                                DC = this.llmsTxt(CC),
                                lC = new Map([
                                  [eo.n, DC],
                                  [eo.g, DC],
                                  [eo.f, CC]
                                ]);
                              for (const oC of this.pages) {
                                lC.set(oC.path, oC.markdown);
                                for (const CC of oC.parts) lC.set(CC.path, CC.markdown)
                              }
                              return lC
                            }
                          }

                          function Wo(CC) {
                            return `${Math.max(1,Math.round(CC/4e3))}K`
                          }
                          let mo = null;

                          function fo() {
                            return mo ??= new Ho(eC, qo.d), mo
                          }
                          var Go = lC(5962);
                          const go = [Go.f, Go.o];

                          function zo(CC) {
                            return fo().getPage(CC.id).parts.length > 0 ? `Read ${eo.j}, then the parts of the Bloxd Code API's ${CC.title} page it lists, so I can ask questions about it.` : `Read ${qo.d}${(0,eo.s)(CC.slug)} so I can ask questions about it. ${Go.l}`
                          }

                          function Yo(CC) {
                            let {
                              page: DC
                            } = CC;
                            const [lC, oC] = XC();
                            return (0, QC.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, QC.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  oC(fo().getPage(DC.id).markdown)
                                },
                                children: [(0, QC.jsx)(yC, {
                                  name: !1 === (null === lC || void 0 === lC ? void 0 : lC.failed) ? "check" : "copy"
                                }), (0, QC.jsx)("span", {
                                  children: lC ? lC.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), go.map((CC => (0, QC.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Go.d)(CC, zo(DC)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, QC.jsx)(yC, {
                                  name: "external-link"
                                }), (0, QC.jsxs)("span", {
                                  children: ["Open in ", CC.name]
                                })]
                              }, CC.name)))]
                            })
                          }

                          function No(CC) {
                            return `#${[0,1,2].map((DC=>Math.round(Math.min(255,Math.max(0,CC[DC]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function po(CC) {
                            return [parseInt(CC.slice(1, 3), 16), parseInt(CC.slice(3, 5), 16), parseInt(CC.slice(5, 7), 16)]
                          }

                          function Ca(CC) {
                            let {
                              label: DC,
                              min: lC,
                              max: oC,
                              step: aC,
                              low: PC,
                              high: AC,
                              onChange: KC
                            } = CC;
                            return (0, QC.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, QC.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, QC.jsx)("span", {
                                  children: DC
                                }), (0, QC.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: PC === AC ? PC : `${PC}\u2013${AC}`
                                })]
                              }), (0, QC.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, QC.jsx)("input", {
                                  type: "range",
                                  min: lC,
                                  max: oC,
                                  step: aC,
                                  value: Math.min(oC, PC),
                                  "aria-label": `Minimum ${DC.toLowerCase()}`,
                                  onChange: CC => {
                                    const DC = Number(CC.target.value);
                                    KC(DC, Math.max(DC, AC))
                                  }
                                }), (0, QC.jsx)("input", {
                                  type: "range",
                                  min: lC,
                                  max: oC,
                                  step: aC,
                                  value: Math.min(oC, AC),
                                  "aria-label": `Maximum ${DC.toLowerCase()}`,
                                  onChange: CC => {
                                    const DC = Number(CC.target.value);
                                    KC(Math.min(DC, PC), DC)
                                  }
                                })]
                              })]
                            })
                          }

                          function Da(CC) {
                            let {
                              label: DC,
                              min: lC,
                              max: oC,
                              step: aC,
                              value: PC,
                              onChange: AC,
                              format: KC = String
                            } = CC;
                            return (0, QC.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, QC.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, QC.jsx)("span", {
                                  children: DC
                                }), (0, QC.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: KC(PC)
                                })]
                              }), (0, QC.jsx)("input", {
                                type: "range",
                                min: lC,
                                max: oC,
                                step: aC,
                                value: Math.min(oC, Math.max(lC, PC)),
                                "aria-label": DC,
                                onChange: CC => {
                                  AC(Number(CC.target.value))
                                }
                              })]
                            })
                          }

                          function la(CC) {
                            let {
                              opts: DC,
                              onChange: lC
                            } = CC;
                            const oC = DC.colorGradients;
                            if (!Hl(oC)) return (0, QC.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, QC.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, QC.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, QC.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: oC.map(((CC, DC) => (0, QC.jsx)("input", {
                                  type: "color",
                                  value: No(CC.color),
                                  "aria-label": `Colour ${DC+1}`,
                                  onChange: CC => {
                                    const aC = [...oC];
                                    aC[DC] = {
                                      color: po(CC.target.value)
                                    }, lC(aC)
                                  }
                                }, DC)))
                              })]
                            });
                            const aC = (CC, DC) => {
                              const aC = [...oC];
                              aC[CC] = DC, lC(aC)
                            };
                            return (0, QC.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, QC.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, QC.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, QC.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), oC.map(((CC, DC) => {
                                var lC;
                                const oC = null !== (lC = CC.maxColor) && void 0 !== lC ? lC : CC.minColor;
                                return (0, QC.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, QC.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * CC.timeFraction), "%"]
                                  }), (0, QC.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${No(CC.minColor)}, ${No(oC)})`
                                    }
                                  }), (0, QC.jsx)("input", {
                                    type: "color",
                                    value: No(CC.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*CC.timeFraction)}%`,
                                    onChange: lC => {
                                      aC(DC, {
                                        ...CC,
                                        minColor: [...po(lC.target.value), CC.minColor[3]]
                                      })
                                    }
                                  }), (0, QC.jsx)("input", {
                                    type: "color",
                                    value: No(oC),
                                    "aria-label": `Maximum colour at ${Math.round(100*CC.timeFraction)}%`,
                                    onChange: lC => {
                                      aC(DC, {
                                        ...CC,
                                        maxColor: [...po(lC.target.value), oC[3]]
                                      })
                                    }
                                  })]
                                }, DC)
                              }))]
                            })
                          }
                          const oa = [-.5, -.5, -.5],
                            aa = [.5, .5, .5],
                            Pa = [0, 1, 2, 3, 4, 5, 6, 7].map((CC => [1 & CC ? aa[0] : oa[0], 2 & CC ? aa[1] : oa[1], 4 & CC ? aa[2] : oa[2]]));class Aa {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(CC, DC, lC, oC) {
                              const aC = Math.round(31 * DC),
                                PC = Math.round(31 * lC),
                                AC = Math.round(31 * oC),
                                KC = `${aC}|${PC}|${AC}`;
                              let LC = this.tints.get(CC);
                              (!LC || LC.size > 2e3) && (LC = new Map, this.tints.set(CC, LC));
                              let vC = LC.get(KC);
                              if (vC) return vC;
                              vC = document.createElement("canvas"), vC.width = CC.naturalWidth || 16, vC.height = CC.naturalHeight || 16;
                              const bC = vC.getContext("2d");
                              return bC ? (bC.imageSmoothingEnabled = !1, bC.drawImage(CC, 0, 0, vC.width, vC.height), bC.globalCompositeOperation = "multiply", bC.fillStyle = `rgb(${aC/31*255}, ${PC/31*255}, ${AC/31*255})`, bC.fillRect(0, 0, vC.width, vC.height), bC.globalCompositeOperation = "destination-in", bC.drawImage(CC, 0, 0, vC.width, vC.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), LC.set(KC, vC), vC
                            }
                          }

                          function Ka(CC) {
                            let {
                              opts: DC,
                              textureUrl: lC,
                              burst: aC,
                              paused: PC
                            } = CC;
                            const AC = (0, oC.useRef)(null),
                              KC = (0, oC.useRef)(DC);
                            KC.current = DC;
                            const LC = (0, oC.useRef)(PC);
                            LC.current = PC;
                            const vC = (0, oC.useRef)(null),
                              bC = (0, oC.useRef)(null),
                              cC = (0, oC.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(CC) {
                                let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const lC = [-.5, -.5, -.5],
                                  oC = [.5, .5, .5];
                                let aC = .5;
                                for (let PC = 0; PC < 40; PC++) {
                                  const PC = ml(CC, lC, oC, DC),
                                    AC = Math.max(PC.life / 30, .001);
                                  for (; gl(PC, CC.gravity, AC);) aC = Math.max(aC, Math.hypot(PC.pos[0], PC.pos[1], PC.pos[2]) + PC.size / 2)
                                }
                                return aC
                              }(DC)))), [DC]),
                              hC = (0, oC.useRef)(cC);
                            return hC.current = cC, (0, oC.useEffect)((() => {
                              if (vC.current = null, !lC) return;
                              const CC = new Image;
                              let DC = !1;
                              return CC.onload = () => {
                                DC || (vC.current = CC)
                              }, CC.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${lC}`)
                              }, CC.src = lC, () => {
                                DC = !0
                              }
                            }), [lC]), (0, oC.useEffect)((() => {
                              var CC;
                              null === (CC = bC.current) || void 0 === CC || CC.call(bC)
                            }), [DC, aC]), (0, oC.useEffect)((() => {
                              const CC = AC.current,
                                DC = null === CC || void 0 === CC ? void 0 : CC.getContext("2d");
                              if (!CC || !DC) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const lC = new Aa;
                              let oC = [],
                                aC = 0,
                                PC = -.7,
                                cC = hC.current,
                                kC = performance.now(),
                                QC = 0,
                                rC = !0,
                                yC = null;
                              const iC = () => {
                                const CC = KC.current,
                                  DC = Math.min(400, Math.max(0, Math.ceil(CC.manualEmitCount)));
                                oC = [];
                                for (let lC = 0; lC < DC; lC++) oC.push(ml(CC, oa, aa, Math.random));
                                aC = 0
                              };
                              bC.current = iC, iC();
                              const XC = AC => {
                                QC = requestAnimationFrame(XC);
                                const bC = Math.min(.05, (AC - kC) / 1e3);
                                if (kC = AC, !rC) return;
                                const RC = window.devicePixelRatio || 1,
                                  EC = Math.round(CC.clientWidth * RC),
                                  xC = Math.round(CC.clientHeight * RC);
                                if (0 === EC || 0 === xC) return;
                                CC.width === EC && CC.height === xC || (CC.width = EC, CC.height = xC);
                                const nC = KC.current;
                                null === yC && (PC += .18 * bC), cC += (hC.current - cC) * Math.min(1, 4 * bC);
                                const wC = .6 * bC;
                                oC = oC.filter((CC => gl(CC, nC.gravity, wC))), 0 !== oC.length || LC.current || (aC += bC, aC > .6 && iC());
                                const uC = function(CC, DC, lC, oC) {
                                  const aC = 3.2 * oC,
                                    PC = .44 * Math.min(CC, DC) * aC / oC,
                                    AC = Math.cos(lC),
                                    KC = Math.sin(lC),
                                    LC = Math.cos(.42),
                                    vC = Math.sin(.42);
                                  return (lC, oC, bC) => {
                                    const cC = lC * KC + bC * AC,
                                      hC = aC - (oC * vC + cC * LC);
                                    if (hC < .05) return null;
                                    const kC = PC / hC;
                                    return {
                                      x: CC / 2 + (lC * AC - bC * KC) * kC,
                                      y: DC / 2 - (oC * LC - cC * vC) * kC,
                                      scale: kC,
                                      depth: hC
                                    }
                                  }
                                }(EC, xC, PC, cC);
                                ! function(CC, DC, lC, oC, aC) {
                                  const PC = CC.createLinearGradient(0, 0, 0, lC);
                                  PC.addColorStop(0, "#23262d"), PC.addColorStop(1, "#16181c"), CC.globalCompositeOperation = "source-over", CC.globalAlpha = 1, CC.fillStyle = PC, CC.fillRect(0, 0, DC, lC);
                                  const AC = (DC, lC) => {
                                      const aC = oC(DC[0], DC[1], DC[2]),
                                        PC = oC(lC[0], lC[1], lC[2]);
                                      aC && PC && (CC.beginPath(), CC.moveTo(aC.x, aC.y), CC.lineTo(PC.x, PC.y), CC.stroke())
                                    },
                                    KC = Math.ceil(aC) + 1,
                                    LC = oa[1];
                                  CC.lineWidth = 1, CC.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let vC = -KC; vC <= KC; vC++) AC([vC + .5, LC, .5 - KC], [vC + .5, LC, KC + .5]), AC([.5 - KC, LC, vC + .5], [KC + .5, LC, vC + .5]);
                                  CC.strokeStyle = "rgba(255, 255, 255, 0.28)", CC.setLineDash([4, 4]);
                                  for (const vC of Pa)
                                    for (const CC of Pa) {
                                      const DC = [0, 1, 2].filter((DC => vC[DC] !== CC[DC]));
                                      1 === DC.length && vC[DC[0]] < CC[DC[0]] && AC(vC, CC)
                                    }
                                  CC.setLineDash([])
                                }(DC, EC, xC, uC, cC);
                                const jC = vC.current,
                                  SC = oC.map((CC => ({
                                    particle: CC,
                                    at: uC(CC.pos[0], CC.pos[1], CC.pos[2])
                                  }))).filter((CC => null !== CC.at)).sort(((CC, DC) => DC.at.depth - CC.at.depth));
                                DC.imageSmoothingEnabled = !1;
                                for (const CC of function(CC) {
                                    switch (CC) {
                                      case tl.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case tl.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case tl.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case tl.g.MultiplyAdd:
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
                                  }(nC.blendMode)) {
                                  DC.globalCompositeOperation = CC.operation;
                                  for (const {
                                      particle: oC,
                                      at: aC
                                    }
                                    of SC) {
                                    const [PC, AC, KC, LC] = Gl(oC), vC = Math.max(1, oC.size * aC.scale);
                                    DC.globalAlpha = CC.usesAlpha ? Math.min(1, Math.max(0, LC)) : 1, jC ? DC.drawImage(lC.get(jC, PC, AC, KC), aC.x - vC / 2, aC.y - vC / 2, vC, vC) : (DC.fillStyle = `rgb(${255*PC}, ${255*AC}, ${255*KC})`, DC.fillRect(aC.x - vC / 2, aC.y - vC / 2, vC, vC))
                                  }
                                }
                                DC.globalCompositeOperation = "source-over", DC.globalAlpha = 1
                              };
                              QC = requestAnimationFrame(XC);
                              const RC = new IntersectionObserver((CC => {
                                let [DC] = CC;
                                rC = DC.isIntersecting
                              }));
                              RC.observe(CC);
                              const EC = DC => {
                                  yC = DC.clientX, CC.setPointerCapture(DC.pointerId)
                                },
                                xC = CC => {
                                  null !== yC && (PC += .01 * (CC.clientX - yC), yC = CC.clientX)
                                },
                                nC = () => {
                                  yC = null
                                };
                              return CC.addEventListener("pointerdown", EC), CC.addEventListener("pointermove", xC), CC.addEventListener("pointerup", nC), CC.addEventListener("pointercancel", nC), () => {
                                cancelAnimationFrame(QC), RC.disconnect(), bC.current = null, CC.removeEventListener("pointerdown", EC), CC.removeEventListener("pointermove", xC), CC.removeEventListener("pointerup", nC), CC.removeEventListener("pointercancel", nC)
                              }
                            }), []), (0, QC.jsx)("canvas", {
                              ref: AC,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${DC.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const La = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            va = [{
                              mode: tl.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: tl.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: tl.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: tl.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: tl.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            ba = (0, oC.forwardRef)((function(CC, DC) {
                              var lC, aC;
                              let {
                                textures: AC
                              } = CC;
                              const KC = Eo(),
                                LC = (0, oC.useRef)(null),
                                [vC, bC] = (0, oC.useState)(Jl),
                                [cC, hC] = (0, oC.useState)("example"),
                                [kC, rC] = (0, oC.useState)(0),
                                [iC, XC] = (0, oC.useState)(!1),
                                EC = CC => {
                                  const DC = "example" === CC ? Jl : Fl(CC);
                                  DC && (bC(DC), hC(CC))
                                };
                              (0, oC.useImperativeHandle)(DC, (() => ({
                                preview: CC => {
                                  var DC;
                                  EC(CC), null === (DC = LC.current) || void 0 === DC || DC.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const xC = CC => {
                                  bC({
                                    ...vC,
                                    ...CC
                                  }), hC(null)
                                },
                                nC = function(CC, DC) {
                                  if (null !== DC) return `${pl}    presetId: "${DC}",\n${Co}\n})`;
                                  const lC = CC.velocityGradients.map((CC => `        {\n            timeFraction: ${zl(CC.timeFraction)},\n            factor: ${zl(CC.factor)},\n            factor2: ${zl(CC.factor2)},\n        },`)),
                                    oC = [`    dir1: ${Yl(CC.dir1)},`, `    dir2: ${Yl(CC.dir2)},`, Co, `    texture: "${CC.texture}",`, `    minLifeTime: ${zl(CC.minLifeTime)},`, `    maxLifeTime: ${zl(CC.maxLifeTime)},`, `    minEmitPower: ${zl(CC.minEmitPower)},`, `    maxEmitPower: ${zl(CC.maxEmitPower)},`, `    minSize: ${zl(CC.minSize)},`, `    maxSize: ${zl(CC.maxSize)},`, `    manualEmitCount: ${zl(CC.manualEmitCount)},`, `    gravity: ${Yl(CC.gravity)},`, `    colorGradients: ${Nl(CC.colorGradients,"    ")},`, `    velocityGradients: ${lC.length>0?`[\n${lC.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${zl(CC.blendMode)},`];
                                  return void 0 !== CC.hideDist && oC.push(`    hideDist: ${zl(CC.hideDist)},`), `${pl}${oC.join("\n")}\n})`
                                }(vC, null === cC || "example" === cC ? null : cC),
                                uC = AC.includes(vC.texture) ? AC : [...AC, vC.texture];
                              return (0, QC.jsxs)("section", {
                                ref: LC,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, QC.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, QC.jsxs)("div", {
                                    children: [(0, QC.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, QC.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, QC.jsx)(RC, {
                                    text: nC,
                                    label: "Copy code"
                                  })]
                                }), (0, QC.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, QC.jsx)("button", {
                                    type: "button",
                                    className: PC()("DocsVariantChip", {
                                      Active: "example" === cC
                                    }),
                                    onClick: () => {
                                      EC("example")
                                    },
                                    children: "Example"
                                  }), La.filter((CC => null !== Fl(CC))).map((CC => (0, QC.jsx)("button", {
                                    type: "button",
                                    className: PC()("DocsVariantChip", {
                                      Active: cC === CC
                                    }),
                                    onClick: () => {
                                      EC(CC)
                                    },
                                    children: CC
                                  }, CC))), (0, QC.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== cC && void 0 !== cC ? cC : "custom",
                                    "aria-label": "Preset",
                                    onChange: CC => {
                                      EC(CC.target.value)
                                    },
                                    children: [(0, QC.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === cC && (0, QC.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), ql.c.map((CC => (0, QC.jsx)("option", {
                                      value: CC,
                                      children: CC
                                    }, CC)))]
                                  })]
                                }), (0, QC.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, QC.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, QC.jsx)(Ka, {
                                      opts: vC,
                                      textureUrl: null !== (lC = null === KC || void 0 === KC ? void 0 : KC.getParticleTextureUrl(vC.texture)) && void 0 !== lC ? lC : null,
                                      burst: kC,
                                      paused: iC
                                    }), (0, QC.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, QC.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          rC(kC + 1)
                                        },
                                        children: [(0, QC.jsx)(yC, {
                                          name: "replay"
                                        }), (0, QC.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, QC.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": iC,
                                        onClick: () => {
                                          XC(!iC)
                                        },
                                        children: [(0, QC.jsx)(yC, {
                                          name: iC ? "play" : "pause"
                                        }), (0, QC.jsx)("span", {
                                          children: iC ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, QC.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, QC.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, QC.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, QC.jsx)("span", {
                                          children: "Texture"
                                        }), (0, QC.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: vC.texture
                                        })]
                                      }), (0, QC.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: uC.map((CC => {
                                          var DC;
                                          const lC = null !== (DC = null === KC || void 0 === KC ? void 0 : KC.getParticleTextureUrl(CC)) && void 0 !== DC ? DC : null;
                                          return (0, QC.jsx)("button", {
                                            type: "button",
                                            className: PC()("DocsParticleTexture", {
                                              Active: vC.texture === CC
                                            }),
                                            title: CC,
                                            "aria-label": CC,
                                            "aria-pressed": vC.texture === CC,
                                            onClick: () => {
                                              xC({
                                                texture: CC
                                              })
                                            },
                                            children: lC ? (0, QC.jsx)("img", {
                                              src: lC,
                                              alt: ""
                                            }) : (0, QC.jsx)(yC, {
                                              name: "image"
                                            })
                                          }, CC)
                                        }))
                                      })]
                                    }), (0, QC.jsx)(Da, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: vC.manualEmitCount,
                                      onChange: CC => {
                                        xC({
                                          manualEmitCount: CC
                                        })
                                      }
                                    }), (0, QC.jsx)(Ca, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: vC.minLifeTime,
                                      high: vC.maxLifeTime,
                                      onChange: (CC, DC) => {
                                        xC({
                                          minLifeTime: CC,
                                          maxLifeTime: DC
                                        })
                                      }
                                    }), (0, QC.jsx)(Ca, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: vC.minEmitPower,
                                      high: vC.maxEmitPower,
                                      onChange: (CC, DC) => {
                                        xC({
                                          minEmitPower: CC,
                                          maxEmitPower: DC
                                        })
                                      }
                                    }), (0, QC.jsx)(Ca, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: vC.minSize,
                                      high: vC.maxSize,
                                      onChange: (CC, DC) => {
                                        xC({
                                          minSize: CC,
                                          maxSize: DC
                                        })
                                      }
                                    }), (0, QC.jsx)(Da, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (aC = vC.gravity[1]) && void 0 !== aC ? aC : 0,
                                      onChange: CC => {
                                        var DC, lC;
                                        xC({
                                          gravity: [null !== (DC = vC.gravity[0]) && void 0 !== DC ? DC : 0, CC, null !== (lC = vC.gravity[2]) && void 0 !== lC ? lC : 0]
                                        })
                                      }
                                    }), (0, QC.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, QC.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, QC.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, QC.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: vC.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: CC => {
                                          xC({
                                            blendMode: Number(CC.target.value)
                                          })
                                        },
                                        children: va.map((CC => {
                                          let {
                                            mode: DC,
                                            label: lC
                                          } = CC;
                                          return (0, QC.jsx)("option", {
                                            value: DC,
                                            children: lC
                                          }, DC)
                                        }))
                                      })]
                                    }), (0, QC.jsx)(la, {
                                      opts: vC,
                                      onChange: CC => {
                                        xC({
                                          colorGradients: CC
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, QC.jsx)(wC, {
                                  code: nC,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var ca = lC(5516),
                            ha = lC(2186);

                          function ka(CC, DC) {
                            return CC ? ca.e.includes(DC) ? CC.getIngameIconUrl(DC) : CC.getItemIconUrl(DC) : null
                          }

                          function Qa(CC) {
                            var DC, lC, oC;
                            let {
                              part: aC,
                              assets: AC
                            } = CC;
                            const KC = ka(AC, aC.icon),
                              LC = null !== (DC = null === (lC = aC.style) || void 0 === lC ? void 0 : lC.fontSize) && void 0 !== DC ? DC : "1.8em",
                              vC = (0, qD.Zb)(aC.style);
                            return (0, QC.jsxs)("span", {
                              className: PC()("DocsBloxdTextIcon", {
                                Missing: !KC
                              }),
                              style: {
                                width: LC,
                                height: LC,
                                opacity: null === (oC = aC.style) || void 0 === oC ? void 0 : oC.opacity
                              },
                              title: KC ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [KC && vC && (0, QC.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: vC,
                                  maskImage: `url("${KC}")`,
                                  WebkitMaskImage: `url("${KC}")`
                                }
                              }), KC ? (0, QC.jsx)("img", {
                                src: KC,
                                alt: "",
                                className: PC()({
                                  Tinted: vC
                                })
                              }) : (0, QC.jsx)(yC, {
                                name: "image"
                              })]
                            })
                          }

                          function ra(CC) {
                            let {
                              parts: DC,
                              className: lC
                            } = CC;
                            const oC = Eo(),
                              aC = [];
                            let AC = [];
                            const KC = CC => {
                              AC.length > 0 && (aC.push((0, QC.jsx)(ha.b, {
                                text: AC
                              }, `run-${CC}`)), AC = [])
                            };
                            return DC.forEach(((CC, DC) => {
                              "icon" !== VD(CC) || FD(CC.icon) ? AC.push(CC) : (KC(DC), aC.push((0, QC.jsx)(Qa, {
                                part: CC,
                                assets: oC
                              }, `icon-${DC}`)))
                            })), KC(DC.length), (0, QC.jsx)("div", {
                              className: PC()("DocsStyledTextPreview", lC),
                              children: aC
                            })
                          }
                          const ya = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let ia = null;

                          function Xa(CC) {
                            if (ia ??= document.createElement("canvas").getContext("2d"), !ia) return "#000000";
                            ia.fillStyle = "#000000", ia.fillStyle = CC;
                            const DC = ia.fillStyle;
                            return DC.startsWith("#") ? DC : "#000000"
                          }

                          function Ra(CC) {
                            let {
                              value: DC,
                              label: lC,
                              onChange: oC
                            } = CC;
                            return (0, QC.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, QC.jsx)("input", {
                                type: "color",
                                value: Xa(DC),
                                "aria-label": `${lC} picker`,
                                onChange: CC => {
                                  oC(CC.target.value)
                                }
                              }), (0, QC.jsx)("input", {
                                type: "text",
                                value: DC,
                                placeholder: "#ffb914 or gold",
                                "aria-label": lC,
                                spellCheck: !1,
                                onChange: CC => {
                                  oC(CC.target.value)
                                }
                              })]
                            })
                          }

                          function Ea(CC) {
                            let {
                              value: DC,
                              fontAwesomeIcons: lC,
                              onChange: aC
                            } = CC;
                            const AC = Eo(),
                              [KC, LC] = (0, oC.useState)(FD(DC) ? "fontAwesome" : "bloxd"),
                              [vC, bC] = (0, oC.useState)(""),
                              cC = vC.trim().toLowerCase(),
                              hC = "bloxd" === KC ? ca.e : lC,
                              kC = cC ? hC.filter((CC => CC.toLowerCase().includes(cC))) : hC;
                            return (0, QC.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, QC.jsx)("input", {
                                type: "text",
                                value: DC,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: CC => {
                                  aC(CC.target.value)
                                }
                              }), (0, QC.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, QC.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((CC => (0, QC.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": KC === CC,
                                    className: PC()("DocsVariantChip", {
                                      Active: KC === CC
                                    }),
                                    onClick: () => {
                                      LC(CC)
                                    },
                                    children: "bloxd" === CC ? `Bloxd icons (${ca.e.length})` : `Font Awesome (${lC.length})`
                                  }, CC))), (0, QC.jsx)("input", {
                                    type: "search",
                                    value: vC,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: CC => {
                                      bC(CC.target.value)
                                    }
                                  })
                                ]
                              }), (0, QC.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [kC.map((CC => {
                                  const lC = "bloxd" === KC ? ka(AC, CC) : null;
                                  return (0, QC.jsx)("button", {
                                    type: "button",
                                    title: CC,
                                    "aria-label": CC,
                                    "aria-pressed": CC === DC,
                                    className: PC()("DocsIconPickerOption", {
                                      Active: CC === DC
                                    }),
                                    onClick: () => {
                                      aC(CC)
                                    },
                                    children: "fontAwesome" === KC ? (0, QC.jsx)(El.b, {
                                      name: CC
                                    }) : lC ? (0, QC.jsx)("img", {
                                      src: lC,
                                      alt: ""
                                    }) : (0, QC.jsx)(yC, {
                                      name: "image"
                                    })
                                  }, CC)
                                })), 0 === kC.length && (0, QC.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", vC, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function xa(CC) {
                            let {
                              property: DC,
                              value: lC,
                              fontAwesomeIcons: oC,
                              onChange: aC
                            } = CC;
                            const {
                              field: PC,
                              label: AC
                            } = DC, KC = CC => "" !== CC || DC.isRequired ? CC : void 0;
                            switch (PC.kind) {
                              case "text":
                                return PC.multiline ? (0, QC.jsx)("textarea", {
                                  value: String(null !== lC && void 0 !== lC ? lC : ""),
                                  rows: 2,
                                  "aria-label": AC,
                                  onChange: CC => {
                                    aC(CC.target.value)
                                  }
                                }) : (0, QC.jsx)("input", {
                                  type: "text",
                                  value: String(null !== lC && void 0 !== lC ? lC : ""),
                                  "aria-label": AC,
                                  onChange: CC => {
                                    aC(KC(CC.target.value))
                                  }
                                });
                              case "size":
                                return (0, QC.jsx)("input", {
                                  type: "text",
                                  value: String(null !== lC && void 0 !== lC ? lC : ""),
                                  placeholder: DC.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": AC,
                                  spellCheck: !1,
                                  onChange: CC => {
                                    aC(KC(CC.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, QC.jsx)(Ra, {
                                  value: String(null !== lC && void 0 !== lC ? lC : ""),
                                  label: AC,
                                  onChange: CC => {
                                    aC(KC(CC))
                                  }
                                });
                              case "colours": {
                                const CC = Array.isArray(lC) ? lC : [],
                                  DC = CC => {
                                    aC(CC.length > 0 ? CC : void 0)
                                  };
                                return (0, QC.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [CC.map(((lC, oC) => (0, QC.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, QC.jsx)(Ra, {
                                      value: lC,
                                      label: `${AC} ${oC+1}`,
                                      onChange: lC => {
                                        DC(CC.map(((CC, DC) => DC === oC ? lC : CC)))
                                      }
                                    }), (0, QC.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${oC+1}`,
                                      onClick: () => {
                                        DC(CC.filter(((CC, DC) => DC !== oC)))
                                      },
                                      children: (0, QC.jsx)(yC, {
                                        name: "cross"
                                      })
                                    })]
                                  }, oC))), (0, QC.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var lC;
                                      DC([...CC, null !== (lC = CC.at(-1)) && void 0 !== lC ? lC : "#ffffff"])
                                    },
                                    children: [(0, QC.jsx)(yC, {
                                      name: "plus"
                                    }), 0 === CC.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var LC;
                                const CC = "number" === typeof lC ? lC : Number(null !== (LC = DC.defaultText) && void 0 !== LC ? LC : 0);
                                return (0, QC.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, QC.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: CC,
                                    "aria-label": AC,
                                    onChange: CC => {
                                      aC(Number(CC.target.value))
                                    }
                                  }), (0, QC.jsx)("output", {
                                    children: CC.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, QC.jsxs)("select", {
                                  value: String(null !== lC && void 0 !== lC ? lC : ""),
                                  "aria-label": AC,
                                  onChange: CC => {
                                    aC(KC(CC.target.value))
                                  },
                                  children: [!DC.isRequired && (0, QC.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", DC.defaultText, ")"]
                                  }), PC.options.map((CC => (0, QC.jsx)("option", {
                                    value: CC,
                                    children: CC
                                  }, CC)))]
                                });
                              case "icon":
                                return (0, QC.jsx)(Ea, {
                                  value: String(null !== lC && void 0 !== lC ? lC : ""),
                                  fontAwesomeIcons: oC,
                                  onChange: aC
                                })
                            }
                          }

                          function na(CC) {
                            let DC;
                            try {
                              DC = JSON.parse(CC)
                            } catch (lC) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${lC.message}`
                              }
                            }
                            return ll(DC) ? {
                              part: DC,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function wa(CC) {
                            let {
                              parts: DC,
                              index: lC,
                              fontAwesomeIcons: aC,
                              onChange: PC,
                              VJ: AC,
                              onClose: KC
                            } = CC;
                            const LC = (0, oC.useContext)(rD),
                              bC = (0, oC.useRef)(null),
                              cC = DC[lC],
                              hC = VD(cC),
                              [kC, rC] = (0, oC.useState)((() => JSON.stringify(cC, null, 2))),
                              iC = (0, oC.useMemo)((() => "other" === hC ? na(kC).error : null), [hC, kC]);
                            (0, oC.useEffect)((() => {
                              var CC;
                              null === (CC = bC.current) || void 0 === CC || CC.focus()
                            }), []);
                            const XC = (0, QC.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: CC => {
                                CC.target === CC.currentTarget && KC()
                              },
                              children: (0, QC.jsxs)("div", {
                                ref: bC,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${lC+1}: ${JD[hC]}`,
                                tabIndex: -1,
                                onKeyDown: CC => {
                                  "Escape" === CC.key ? (CC.stopPropagation(), KC()) : "Tab" === CC.key && bC.current && function(CC, DC) {
                                    const lC = Array.from(CC.querySelectorAll(kD.e)),
                                      oC = lC[0],
                                      aC = lC.at(-1);
                                    if (!oC || !aC) return;
                                    const PC = document.activeElement;
                                    !DC.shiftKey || PC !== oC && PC !== CC ? DC.shiftKey || PC !== aC || (DC.preventDefault(), oC.focus()) : (DC.preventDefault(), aC.focus())
                                  }(bC.current, CC)
                                },
                                children: [(0, QC.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, QC.jsxs)("div", {
                                    children: [(0, QC.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", lC + 1]
                                    }), (0, QC.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: JD[hC]
                                    })]
                                  }), (0, QC.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: KC,
                                    children: (0, QC.jsx)(yC, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, QC.jsx)(ra, {
                                  parts: DC,
                                  className: "DocsTextDialogPreview"
                                }), (0, QC.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === hC ? (0, QC.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, QC.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, QC.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: kC,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: CC => {
                                        rC(CC.target.value);
                                        const DC = na(CC.target.value);
                                        null !== DC.part && PC(DC.part)
                                      }
                                    }), iC && (0, QC.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: iC
                                    })]
                                  }) : WD[hC].map((CC => {
                                    const DC = fD(cC, CC.path),
                                      lC = CC.isRequired ? JSON.stringify(gD(cC, CC.path)) === JSON.stringify(cC) : void 0 === DC;
                                    return (0, QC.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, QC.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, QC.jsx)("span", {
                                          children: CC.label
                                        }), (0, QC.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: lC,
                                          "aria-label": `Reset ${CC.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            PC(gD(cC, CC.path))
                                          },
                                          children: [(0, QC.jsx)(yC, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, QC.jsx)(xa, {
                                        property: CC,
                                        value: DC,
                                        fontAwesomeIcons: aC,
                                        onChange: DC => {
                                          PC(GD(cC, CC.path, DC))
                                        }
                                      }), !CC.isRequired && (0, QC.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", CC.defaultText]
                                      })]
                                    }, CC.path.join("."))
                                  }))
                                }), (0, QC.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, QC.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: AC,
                                    children: [(0, QC.jsx)(yC, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, QC.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: KC,
                                    children: "Done"
                                  })]
                                }), (0, QC.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: ya.map((CC => (0, QC.jsx)("option", {
                                    value: CC
                                  }, CC)))
                                })]
                              })
                            });
                            return LC ? (0, vC.createPortal)(XC, LC) : XC
                          }
                          const ua = [{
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
                            ja = Object.keys(OD);

                          function Sa(CC) {
                            let {
                              fontAwesomeIcons: DC
                            } = CC;
                            const [lC, aC] = (0, oC.useState)(ua[0].parts), [AC, KC] = (0, oC.useState)((() => pD(ua[0].parts))), [LC, vC] = (0, oC.useState)(null), [bC, cC] = (0, oC.useState)(!1), [hC, kC] = (0, oC.useState)(null), [rC, iC] = (0, oC.useState)(!1), [XC, RC] = (0, oC.useState)(null), EC = (0, oC.useRef)(null), xC = pD(lC);
                            (0, oC.useLayoutEffect)((() => {
                              var CC;
                              if (!XC) return;
                              const DC = CC => {
                                  var DC;
                                  return null === (DC = EC.current) || void 0 === DC ? void 0 : DC.querySelector(`[data-focus-key="${CC}"]`)
                                },
                                lC = DC(XC.key);
                              null === (CC = lC && !lC.disabled ? lC : DC(XC.fallback)) || void 0 === CC || CC.focus(), RC(null)
                            }), [XC]);
                            const nC = CC => {
                                aC(CC), KC(pD(CC)), vC(null)
                              },
                              uC = CC => {
                                nC(lC.filter(((DC, lC) => lC !== CC))), RC({
                                  key: `edit-${Math.min(CC,lC.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              jC = (CC, DC) => {
                                const oC = [...lC],
                                  [aC] = oC.splice(CC, 1);
                                oC.splice(CC + DC, 0, aC), nC(oC);
                                RC({
                                  key: `${DC<0?"up":"down"}-${CC+DC}`,
                                  fallback: `edit-${CC+DC}`
                                })
                              };
                            return (0, QC.jsxs)("section", {
                              ref: EC,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, QC.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, QC.jsxs)("div", {
                                  children: [(0, QC.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, QC.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, QC.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: ua.map((CC => (0, QC.jsx)("button", {
                                  type: "button",
                                  className: PC()("DocsVariantChip", {
                                    Active: xC === pD(CC.parts)
                                  }),
                                  onClick: () => {
                                    nC(CC.parts)
                                  },
                                  children: CC.label
                                }, CC.label)))
                              }), (0, QC.jsx)(ra, {
                                parts: lC,
                                className: "DocsTextEditorPreview"
                              }), (0, QC.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, QC.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, QC.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, QC.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [lC.map(((CC, DC) => {
                                      const oC = VD(CC);
                                      return (0, QC.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, QC.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${DC}`,
                                          "aria-label": `Edit part ${DC+1}, ${JD[oC]}`,
                                          onClick: () => {
                                            kC(DC)
                                          },
                                          children: [(0, QC.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: JD[oC]
                                          }), (0, QC.jsx)(ra, {
                                            parts: [CC],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== oC && (0, QC.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: zD(CC)
                                          })]
                                        }), (0, QC.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, QC.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${DC+1} up`,
                                            "data-focus-key": `up-${DC}`,
                                            disabled: 0 === DC,
                                            onClick: () => {
                                              jC(DC, -1)
                                            },
                                            children: (0, QC.jsx)(yC, {
                                              name: "chevron-up"
                                            })
                                          }), (0, QC.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${DC+1} down`,
                                            "data-focus-key": `down-${DC}`,
                                            disabled: DC === lC.length - 1,
                                            onClick: () => {
                                              jC(DC, 1)
                                            },
                                            children: (0, QC.jsx)(yC, {
                                              name: "chevron-down"
                                            })
                                          }), (0, QC.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${DC+1}`,
                                            onClick: () => {
                                              uC(DC)
                                            },
                                            children: (0, QC.jsx)(yC, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, DC)
                                    })), 0 === lC.length && (0, QC.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, QC.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: CC => {
                                      "Escape" === CC.key && rC && (CC.stopPropagation(), iC(!1), RC({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, QC.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": rC,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        iC(!rC)
                                      },
                                      children: [(0, QC.jsx)(yC, {
                                        name: "plus"
                                      }), "Add a part", (0, QC.jsx)(yC, {
                                        name: rC ? "chevron-up" : "chevron-down"
                                      })]
                                    }), rC && (0, QC.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: ja.map((CC => (0, QC.jsx)("li", {
                                        children: (0, QC.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (CC => {
                                              nC([...lC, OD[CC]]), iC(!1), kC(lC.length)
                                            })(CC)
                                          },
                                          children: JD[CC]
                                        })
                                      }, CC)))
                                    })]
                                  })]
                                }), (0, QC.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, QC.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, QC.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": bC,
                                      onClick: () => {
                                        cC(!bC)
                                      },
                                      children: [(0, QC.jsx)(yC, {
                                        name: bC ? "check" : "pencil"
                                      }), bC ? "Done" : "Edit"]
                                    })]
                                  }), bC ? (0, QC.jsxs)(QC.Fragment, {
                                    children: [(0, QC.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: AC,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: CC => {
                                        KC(CC.target.value);
                                        const DC = ol(CC.target.value);
                                        vC(DC.error), DC.parts && aC(DC.parts)
                                      }
                                    }), LC && (0, QC.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: LC
                                    })]
                                  }) : (0, QC.jsx)(wC, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${xC})`
                                  })]
                                })]
                              }), null !== hC && hC < lC.length && (0, QC.jsx)(wa, {
                                parts: lC,
                                index: hC,
                                fontAwesomeIcons: DC,
                                onChange: CC => {
                                  ((CC, DC) => {
                                    nC(lC.map(((lC, oC) => oC === CC ? DC : lC)))
                                  })(hC, CC)
                                },
                                VJ: () => {
                                  uC(hC), kC(null)
                                },
                                onClose: () => {
                                  kC(null), RC({
                                    key: `edit-${hC}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Ba = lC(5977),
                            sa = lC(5967),
                            Za = lC(5975),
                            Ua = lC(5982);
                          const Ta = 40,
                            da = 800,
                            Ma = 150,
                            Ia = 8e3,
                            ea = 2e3;

                          function qa(CC, DC) {
                            return 12 * Math.log2(DC / CC)
                          }

                          function ta(CC, DC) {
                            return Math.round(CC * 2 ** (DC / 12) * 10) / 10
                          }

                          function Fa(CC) {
                            return `${CC} ms`
                          }

                          function Ja(CC) {
                            return `${CC} st`
                          }
                          const Oa = [{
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

                          function Va(CC) {
                            let {
                              synth: DC,
                              onChange: lC
                            } = CC;
                            const oC = (0, Ba.h)(DC);
                            return (0, QC.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, QC.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, QC.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, QC.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, QC.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, QC.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, QC.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Ba.d.map((CC => (0, QC.jsx)("button", {
                                      type: "button",
                                      className: PC()("DocsVariantChip", {
                                        Active: DC.waveform === CC
                                      }),
                                      "aria-pressed": DC.waveform === CC,
                                      onClick: () => {
                                        lC({
                                          waveform: CC
                                        })
                                      },
                                      children: CC
                                    }, CC)))
                                  })]
                                }), (0, QC.jsx)(Da, {
                                  label: "Pitch",
                                  min: 0,
                                  max: qa(Ta, da),
                                  step: .1,
                                  value: qa(Ta, DC.pitchHz),
                                  format: () => `${DC.pitchHz} Hz`,
                                  onChange: CC => {
                                    lC({
                                      pitchHz: ta(Ta, CC)
                                    })
                                  }
                                }), (0, QC.jsx)(Da, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: DC.syllableMs,
                                  format: Fa,
                                  onChange: CC => {
                                    lC({
                                      syllableMs: CC
                                    })
                                  }
                                }), (0, QC.jsx)(Da, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: DC.volume,
                                  onChange: CC => {
                                    lC({
                                      volume: CC
                                    })
                                  }
                                })]
                              }), (0, QC.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, QC.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, QC.jsx)(Da, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: DC.durationMs,
                                  format: Fa,
                                  onChange: CC => {
                                    lC({
                                      durationMs: CC
                                    })
                                  }
                                }), (0, QC.jsx)(Da, {
                                  label: "Fade in",
                                  min: 0,
                                  max: oC.durationMs,
                                  step: 1,
                                  value: oC.attackMs,
                                  format: Fa,
                                  onChange: CC => {
                                    lC({
                                      attackMs: CC
                                    })
                                  }
                                }), (0, QC.jsx)(Da, {
                                  label: "Fade out",
                                  min: 0,
                                  max: oC.durationMs - oC.attackMs,
                                  step: 1,
                                  value: oC.releaseMs,
                                  format: Fa,
                                  onChange: CC => {
                                    lC({
                                      releaseMs: CC
                                    })
                                  }
                                }), (0, QC.jsx)(Da, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: DC.glideSemitones,
                                  format: Ja,
                                  onChange: CC => {
                                    lC({
                                      glideSemitones: CC
                                    })
                                  }
                                }), (0, QC.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, QC.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== DC.lowpassHz,
                                    onChange: CC => {
                                      lC({
                                        lowpassHz: CC.target.checked ? ea : null
                                      })
                                    }
                                  }), (0, QC.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== DC.lowpassHz && (0, QC.jsx)(Da, {
                                  label: "Filter",
                                  min: 0,
                                  max: qa(Ma, Ia),
                                  step: .1,
                                  value: qa(Ma, DC.lowpassHz),
                                  format: () => `${DC.lowpassHz} Hz`,
                                  onChange: CC => {
                                    lC({
                                      lowpassHz: ta(Ma, CC)
                                    })
                                  }
                                })]
                              }), (0, QC.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, QC.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Oa.map((CC => {
                                  let {
                                    key: oC,
                                    label: aC,
                                    max: PC
                                  } = CC;
                                  return (0, QC.jsx)(Da, {
                                    label: aC,
                                    min: 0,
                                    max: PC,
                                    step: .1,
                                    value: DC.intonation[oC],
                                    format: Ja,
                                    onChange: CC => {
                                      lC({
                                        intonation: {
                                          ...DC.intonation,
                                          [oC]: CC
                                        }
                                      })
                                    }
                                  }, oC)
                                }))]
                              })]
                            })
                          }
                          const Ha = Object.keys(Ba.g),
                            Wa = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function ma(CC) {
                            var DC;
                            const lC = JSON.stringify((0, Ba.h)(CC));
                            return null !== (DC = Ha.find((CC => JSON.stringify((0, Ba.h)(Ba.g[CC])) === lC))) && void 0 !== DC ? DC : null
                          }

                          function fa(CC) {
                            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof CC || null === CC) return JSON.stringify(CC);
                            return `{\n${Object.entries(CC).map((CC=>{let[lC,oC]=CC;return`${DC}    ${lC}: ${fa(oC,`${DC}    `)},`})).join("\n")}\n${DC}}`
                          }

                          function Ga(CC, DC, lC) {
                            const oC = ma(CC),
                              aC = [`    line: ${JSON.stringify(DC)},`];
                            return lC && aC.push(`    speakerName: ${JSON.stringify(lC)},`), aC.push("    voice,"), `const voice = ${oC?JSON.stringify(oC):fa((0,Ba.h)(CC))}\n\napi.setClientOption(playerId, "dialogue", {\n${aC.join("\n")}\n})`
                          }
                          const ga = 400,
                            za = 90;
                          let Ya = null;

                          function Na(CC, DC, lC) {
                            return Ya ??= new AudioContext, Ya.resume(), (0, Ua.c)(Ya, Ya.destination, CC, DC, lC, (() => {}))
                          }

                          function pa() {
                            const [CC, DC] = (0, oC.useState)(Ba.g.regular), [lC, aC] = (0, oC.useState)(Wa[0]), [AC, KC] = (0, oC.useState)("Innkeeper"), [LC, vC] = (0, oC.useState)(0), bC = co((CC => CC.volume)), cC = (0, oC.useRef)(null), hC = (0, oC.useRef)(0), kC = (0, oC.useRef)(0), rC = () => {
                              var CC;
                              null === (CC = cC.current) || void 0 === CC || CC.call(cC), cC.current = null
                            };
                            (0, oC.useEffect)((() => () => {
                              var CC;
                              null === (CC = cC.current) || void 0 === CC || CC.call(cC), window.clearTimeout(hC.current)
                            }), []);
                            const iC = (0, oC.useMemo)((() => ({
                                line: lC,
                                speakerName: AC || void 0,
                                voice: CC
                              })), [lC, AC, CC]),
                              XC = (0, oC.useRef)(iC);
                            XC.current = iC;
                            const EC = ma(CC),
                              xC = CC => {
                                window.clearTimeout(hC.current), rC();
                                const {
                                  plan: DC,
                                  synth: lC
                                } = (0, Za.g)(CC);
                                lC && (cC.current = Na(lC, DC.blips, bC)), vC((CC => CC + 1))
                              },
                              nC = Ga(CC, lC, AC);
                            return (0, QC.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, QC.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, QC.jsxs)("div", {
                                  children: [(0, QC.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, QC.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, QC.jsx)(RC, {
                                  text: nC,
                                  label: "Copy code"
                                })]
                              }), (0, QC.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ha.map((CC => (0, QC.jsx)("button", {
                                  type: "button",
                                  className: PC()("DocsVariantChip", {
                                    Active: EC === CC
                                  }),
                                  "aria-pressed": EC === CC,
                                  onClick: () => {
                                    (CC => {
                                      const lC = Ba.g[CC];
                                      DC(lC), xC({
                                        ...iC,
                                        voice: lC
                                      })
                                    })(CC)
                                  },
                                  children: CC
                                }, CC))), !EC && (0, QC.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, QC.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, QC.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, QC.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, QC.jsx)(sa.b, {
                                      display: iC
                                    }, LC)
                                  }), (0, QC.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: CC => {
                                      CC.preventDefault(), xC(iC)
                                    },
                                    children: [(0, QC.jsx)("input", {
                                      value: lC,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: CC => {
                                        aC(CC.target.value)
                                      }
                                    }), (0, QC.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, QC.jsx)(yC, {
                                        name: "play"
                                      }), (0, QC.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, QC.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Wa.map((CC => (0, QC.jsx)("button", {
                                      type: "button",
                                      className: PC()("DocsVariantChip", {
                                        Active: lC === CC
                                      }),
                                      onClick: () => {
                                        var DC;
                                        aC(DC = CC), xC({
                                          ...iC,
                                          line: DC
                                        })
                                      },
                                      children: CC
                                    }, CC)))
                                  }), (0, QC.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, QC.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, QC.jsx)("input", {
                                      value: AC,
                                      placeholder: "No name",
                                      onChange: CC => {
                                        KC(CC.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, QC.jsx)(Va, {
                                  synth: CC,
                                  onChange: lC => {
                                    const oC = {
                                      ...CC,
                                      ...lC
                                    };
                                    DC(oC);
                                    const aC = {
                                        ...iC,
                                        voice: oC
                                      },
                                      PC = performance.now();
                                    if (PC - kC.current >= za) {
                                      kC.current = PC, rC();
                                      const CC = (0, Za.g)(aC).plan.blips[0];
                                      CC && (cC.current = Na((0, Ba.h)(oC), [{
                                        ...CC,
                                        atMs: 0
                                      }], bC))
                                    }
                                    window.clearTimeout(hC.current), hC.current = window.setTimeout((() => {
                                      xC(XC.current)
                                    }), ga)
                                  }
                                })]
                              }), (0, QC.jsx)(wC, {
                                code: nC,
                                lang: "ts"
                              })]
                            })
                          }
                          var CP = lC(6006);
                          const DP = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            lP = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            oP = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${lP}`, "g"), CP.o],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, CP.o]
                            ];

                          function aP(CC) {
                            return `${CC.pageId}#${CC.anchor}`
                          }
                          let PP, AP, KP;

                          function LP(CC) {
                            const DC = (0, uC.k)(CC),
                              lC = new Set;
                            for (const [, , oC] of DC.matchAll(uC.e)) {
                              const CC = oC.startsWith("#") ? VC(oC) : null,
                                DC = CC ? aP({
                                  pageId: CC.page.id,
                                  anchor: CC.anchor
                                }) : null;
                              null !== DC && (PP || (PP = new Set(eC.flatMap((CC => sC(CC.layout) ? JC(CC).sections.map((DC => aP({
                                pageId: CC.id,
                                anchor: DC.heading.anchor
                              }))) : [])))), PP).has(DC) && lC.add(DC)
                            }
                            for (const [, , oC] of DC.matchAll(DP)) {
                              const CC = hD(oC);
                              CC && lC.add(aP(CC))
                            }
                            return lC
                          }

                          function vP(CC, DC) {
                            const lC = new Set,
                              oC = function(CC) {
                                return CC.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(CC);
                            for (const [, aC] of oC.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) lC.add(aC);
                            for (const [aC, PC] of oP)
                              for (const [, CC] of(0, CP.e)(oC, aC, PC)) DC.has(CC) && lC.add(CC);
                            return lC
                          }

                          function bP(CC, DC, lC, oC) {
                            const aC = CC.get(DC);
                            aC ? !oC && aC.some((CC => CC.pageId === lC.pageId)) || aC.push(lC) : CC.set(DC, [lC])
                          }
                          const cP = /^[A-Za-z_$][\w$]*$/;

                          function hP(CC) {
                            return cP.test(CC.name) ? CC.name : "options"
                          }

                          function kP(CC, DC) {
                            const lC = CC.params.map(hP).join(", ");
                            return DC ? `${CC.name} = (${lC}) => {\n\t\n}` : `api.${CC.name}(${lC})`
                          }

                          function QP(CC) {
                            let {
                              method: DC,
                              isCallback: lC
                            } = CC;
                            return (0, QC.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, QC.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [lC ? (0, QC.jsxs)(QC.Fragment, {
                                  children: [(0, QC.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: DC.name
                                  }), (0, QC.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, QC.jsxs)(QC.Fragment, {
                                  children: [(0, QC.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, QC.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: DC.name
                                  }), (0, QC.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), DC.params.map(((CC, lC) => (0, QC.jsxs)(oC.Fragment, {
                                  children: [lC > 0 && (0, QC.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, QC.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${DC.name}-${hP(CC)}`,
                                    children: CC.name
                                  })]
                                }, CC.name))), (0, QC.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: lC ? ") => " : ")"
                                }), lC && !DC.returns && (0, QC.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), DC.returns && DC.returns.type && (0, QC.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!lC && (0, QC.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, QC.jsx)(SD, {
                                  type: DC.returns.type
                                })]
                              })]
                            })
                          }

                          function rP(CC) {
                            let {
                              title: DC,
                              references: lC
                            } = CC;
                            const aC = (0, oC.useContext)(QD);
                            return (0, QC.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, QC.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: DC
                              }), lC.map((CC => (0, QC.jsx)(AC.c, {
                                to: WC(aC, tC(CC.pageId), CC.anchor),
                                children: CC.label
                              }, `${CC.pageId}#${CC.anchor}`)))]
                            })
                          }

                          function yP(CC) {
                            var DC, lC;
                            let {
                              pageId: oC,
                              anchor: aC
                            } = CC;
                            const PC = aP({
                                pageId: oC,
                                anchor: aC
                              }),
                              AC = null !== (DC = function() {
                                if (!KP) {
                                  KP = new Map;
                                  const oC = new Set(eC.filter((CC => "callbacks" === CC.layout)).flatMap((CC => JC(CC).sections.map((CC => CC.heading.text)))));
                                  for (const aC of eC)
                                    if ("article" === aC.layout || "snippets" === aC.layout)
                                      for (const PC of (0, uC.y)(JC(aC)))
                                        for (const {
                                            code: AC
                                          }
                                          of(0, uC.l)(PC.blocks))
                                          for (const KC of vP(AC, oC)) {
                                            const oC = cD().get(KC);
                                            if (oC) {
                                              var CC, DC, lC;
                                              const AC = {
                                                pageId: aC.id,
                                                anchor: null !== (CC = null === (DC = PC.heading) || void 0 === DC ? void 0 : DC.anchor) && void 0 !== CC ? CC : "",
                                                label: null !== (lC = aC.navTitle) && void 0 !== lC ? lC : aC.title
                                              };
                                              bP(KP, aP(oC), AC, !1)
                                            }
                                          }
                                }
                                return KP
                              }().get(PC)) && void 0 !== DC ? DC : [],
                              KC = null !== (lC = function() {
                                if (!AP) {
                                  AP = new Map;
                                  const CC = tC("changelog");
                                  for (const DC of JC(CC).sections) {
                                    const lC = new Set(DC.blocks.flatMap((CC => [...LP(CC)])));
                                    for (const oC of lC) {
                                      const lC = {
                                        pageId: CC.id,
                                        anchor: DC.heading.anchor,
                                        label: DC.heading.text
                                      };
                                      bP(AP, oC, lC, !0)
                                    }
                                  }
                                }
                                return AP
                              }().get(PC)) && void 0 !== lC ? lC : [];
                            return 0 === AC.length && 0 === KC.length ? null : (0, QC.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [AC.length > 0 && (0, QC.jsx)(rP, {
                                title: "Used in",
                                references: AC
                              }), KC.length > 0 && (0, QC.jsx)(rP, {
                                title: "Changelog",
                                references: KC
                              })]
                            })
                          }

                          function iP(CC) {
                            let {
                              method: DC,
                              pageId: lC,
                              anchor: oC,
                              isCallback: aC
                            } = CC;
                            const PC = aC ? void 0 : KD().get(DC.name),
                              AC = DC.description.length > 0 || null === PC || void 0 === PC || !PC.description ? DC.description : (0, uC.D)(PC.description);
                            return (0, QC.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, QC.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, QC.jsx)(vl, {
                                  level: 2,
                                  text: DC.name,
                                  anchor: oC,
                                  className: "DocsCardTitle"
                                }), (0, QC.jsx)(RC, {
                                  text: kP(DC, aC),
                                  label: aC ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, QC.jsx)(QP, {
                                method: DC,
                                isCallback: aC
                              }), PC && null !== PC.deprecation && (0, QC.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, QC.jsx)("strong", {
                                  children: "Deprecated"
                                }), PC.deprecation && (0, QC.jsxs)(QC.Fragment, {
                                  children: [": ", (0, QC.jsx)(wD, {
                                    text: (KC = PC.deprecation, (0, CP.y)(KC, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, CP.l)("`\\w"), (CC => {
                                      let [DC] = CC;
                                      return cD().has(DC) ? `\`${DC}\`` : DC
                                    })))
                                  })]
                                })]
                              }), AC.length > 0 && (0, QC.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, QC.jsx)(kl, {
                                  blocks: AC
                                })
                              }), DC.params.length > 0 && (0, QC.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, QC.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, QC.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: DC.params.map((CC => (0, QC.jsxs)("div", {
                                    id: `${DC.name}-${hP(CC)}`,
                                    className: "DocsParam",
                                    children: [(0, QC.jsxs)("dt", {
                                      children: [(0, QC.jsx)("code", {
                                        className: "DocsParamName",
                                        children: CC.name
                                      }), (0, QC.jsx)(SD, {
                                        type: CC.type
                                      })]
                                    }), CC.description && (0, QC.jsx)("dd", {
                                      children: (0, QC.jsx)(wD, {
                                        text: CC.description
                                      })
                                    })]
                                  }, CC.name)))
                                })]
                              }), DC.returns && (DC.returns.type || DC.returns.description.length > 0) && (0, QC.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, QC.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, QC.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [DC.returns.type && (0, QC.jsx)(SD, {
                                    type: DC.returns.type
                                  }), DC.returns.description.length > 0 && (0, QC.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, QC.jsx)(kl, {
                                      blocks: DC.returns.description
                                    })
                                  })]
                                })]
                              }), (0, QC.jsx)(yP, {
                                pageId: lC,
                                anchor: oC
                              })]
                            });
                            var KC
                          }

                          function XP(CC) {
                            var DC;
                            return null !== CC.defaultValue && "undefined" !== CC.defaultValue ? CC.defaultValue : null !== (DC = CC.example) && void 0 !== DC ? DC : "value"
                          }

                          function RP(CC) {
                            let {
                              setting: DC,
                              pageId: lC,
                              anchor: oC,
                              setterSnippet: aC
                            } = CC;
                            const PC = null === DC.defaultValue ? null : XD(DC.defaultValue);
                            return (0, QC.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, QC.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, QC.jsx)(vl, {
                                  level: 2,
                                  text: DC.name,
                                  anchor: oC,
                                  className: "DocsCardTitle"
                                }), (0, QC.jsx)(RC, {
                                  text: aC(DC.name, XP(DC)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, QC.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, QC.jsxs)("div", {
                                  children: [(0, QC.jsx)("dt", {
                                    children: "Type"
                                  }), (0, QC.jsx)("dd", {
                                    children: (0, QC.jsx)(SD, {
                                      type: DC.type
                                    })
                                  })]
                                }), null !== DC.defaultValue && (0, QC.jsxs)("div", {
                                  children: [(0, QC.jsx)("dt", {
                                    children: "Default"
                                  }), (0, QC.jsx)("dd", {
                                    children: (0, QC.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [PC && (0, QC.jsx)(RD, {
                                        colour: PC
                                      }), DC.defaultValue]
                                    })
                                  })]
                                }), null !== DC.example && (0, QC.jsxs)("div", {
                                  children: [(0, QC.jsx)("dt", {
                                    children: "Example"
                                  }), (0, QC.jsx)("dd", {
                                    children: (0, QC.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: DC.example
                                    })
                                  })]
                                })]
                              }), DC.description.length > 0 && (0, QC.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, QC.jsx)(kl, {
                                  blocks: DC.description
                                })
                              }), (0, QC.jsx)(yP, {
                                pageId: lC,
                                anchor: oC
                              })]
                            })
                          }

                          function EP(CC) {
                            let {
                              section: DC
                            } = CC;
                            return (0, QC.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, QC.jsx)(vl, {
                                level: 2,
                                text: DC.heading.text,
                                anchor: DC.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, QC.jsx)("div", {
                                className: "DocsProse",
                                children: (0, QC.jsx)(kl, {
                                  blocks: DC.blocks
                                })
                              })]
                            })
                          }

                          function xP(CC) {
                            let {
                              section: DC
                            } = CC;
                            return (0, QC.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, QC.jsx)(vl, {
                                level: DC.heading.level,
                                text: DC.heading.text,
                                anchor: DC.heading.anchor
                              }), (0, QC.jsx)(kl, {
                                blocks: DC.blocks
                              })]
                            })
                          }
                          const nP = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function wP(CC) {
                            let {
                              page: DC,
                              section: lC
                            } = CC;
                            if ("methods" === DC.layout || "callbacks" === DC.layout) return (0, QC.jsx)(iP, {
                              method: wl(lC),
                              pageId: DC.id,
                              anchor: lC.heading.anchor,
                              isCallback: "callbacks" === DC.layout
                            });
                            if ("settings" === DC.layout) {
                              const CC = function(CC) {
                                const DC = {
                                  name: CC.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const oC of CC.blocks) {
                                  var lC;
                                  if (nl(oC)) continue;
                                  const CC = "paragraph" === oC.kind ? oC.text.match(ul) : null;
                                  if (!CC) {
                                    DC.description.push(oC);
                                    continue
                                  }
                                  const aC = null !== (lC = xl(CC[2])) && void 0 !== lC ? lC : CC[2];
                                  "Type" === CC[1] ? DC.type = aC : "Default" === CC[1] ? DC.defaultValue = aC : "" !== aC && (DC.example = aC)
                                }
                                return DC.type ? DC : null
                              }(lC);
                              if (CC) return (0, QC.jsx)(RP, {
                                setting: CC,
                                pageId: DC.id,
                                anchor: lC.heading.anchor,
                                setterSnippet: DC.setterSnippet
                              })
                            }
                            return "snippets" === DC.layout ? (0, QC.jsx)(EP, {
                              section: lC
                            }) : "changelog" === DC.layout ? (0, QC.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, QC.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, QC.jsx)(vl, {
                                  level: 2,
                                  text: lC.heading.text,
                                  anchor: lC.heading.anchor
                                })
                              }), (0, QC.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, QC.jsx)(kl, {
                                  blocks: jl(lC.blocks)
                                })
                              })]
                            }) : DC.gallery ? (0, QC.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, QC.jsx)(vl, {
                                level: lC.heading.level,
                                text: lC.heading.text,
                                anchor: lC.heading.anchor
                              }), (0, QC.jsx)(Bo, {
                                kind: DC.gallery,
                                content: JC(DC),
                                blocks: lC.blocks
                              })]
                            }) : (0, QC.jsx)(xP, {
                              section: lC
                            })
                          }

                          function uP(CC) {
                            let {
                              page: DC,
                              onTocChange: lC
                            } = CC;
                            const aC = JC(DC),
                              [PC, AC] = (0, oC.useState)(""),
                              KC = "article" !== DC.layout,
                              LC = yl(DC.gallery) ? DC.gallery : null,
                              vC = null !== LC,
                              bC = PC.trim().toLowerCase(),
                              cC = (0, oC.useRef)(null),
                              hC = (0, oC.useCallback)((CC => {
                                var DC;
                                null === (DC = cC.current) || void 0 === DC || DC.preview(CC)
                              }), []),
                              kC = (0, oC.useMemo)((() => {
                                if (!DC.hasParticlePlayground) return [];
                                const CC = Zl(aC.intro).find((CC => "names" === CC.kind && !CC.names.some((CC => null !== Fl(CC.name)))));
                                return "names" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? CC.names.map((CC => CC.name)) : []
                              }), [DC, aC]),
                              rC = (0, oC.useMemo)((() => {
                                if (!DC.hasTextPlayground) return [];
                                const CC = aC.sections.flatMap((CC => CC.blocks.flatMap((CC => {
                                  var DC;
                                  return (null !== (DC = sl(CC)) && void 0 !== DC ? DC : []).flatMap((CC => FD(CC.name) ? [CC.name] : []))
                                }))));
                                return [...new Set(CC)]
                              }), [DC, aC]),
                              yC = (0, oC.useMemo)((() => bC ? aC.sections.filter((CC => function(CC, DC) {
                                return !!CC.heading.text.toLowerCase().includes(DC) || CC.blocks.some((CC => (0, uC.k)(CC).toLowerCase().includes(DC)))
                              }(CC, bC))) : aC.sections), [aC, bC]),
                              iC = (0, oC.useMemo)((() => function(CC, DC) {
                                return "article" !== CC.layout ? DC.map((CC => ({
                                  anchor: CC.heading.anchor,
                                  text: CC.heading.text,
                                  level: 2
                                }))) : DC.flatMap((CC => {
                                  const DC = CC.blocks.flatMap((CC => "heading" === CC.kind && 3 === CC.level ? [{
                                    anchor: CC.anchor,
                                    text: CC.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: CC.heading.anchor,
                                    text: CC.heading.text,
                                    level: 2
                                  }, ...DC]
                                }))
                              }(DC, yC)), [DC, yC]);
                            return (0, oC.useEffect)((() => {
                              lC(iC)
                            }), [iC, lC]), (0, QC.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, QC.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, QC.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: aC.title || DC.title
                                }), (0, QC.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: DC.summary
                                }), (0, QC.jsx)(Yo, {
                                  page: DC
                                }), KC && (0, QC.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, QC.jsxs)("span", {
                                    children: [(0, QC.jsx)("strong", {
                                      children: aC.sections.length
                                    }), " ", nP[DC.layout]]
                                  })
                                })]
                              }), "" === DC.slug && (0, QC.jsx)(Zo, {}), LC && (0, QC.jsx)(Io, {
                                kind: LC
                              }, LC), DC.hasParticlePlayground && (0, QC.jsx)(ba, {
                                ref: cC,
                                textures: kC
                              }), !vC && aC.intro.length > 0 && (0, QC.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: DC.gallery ? (0, QC.jsx)(Xo.Provider, {
                                  value: DC.hasParticlePlayground ? hC : null,
                                  children: (0, QC.jsx)(Bo, {
                                    kind: DC.gallery,
                                    content: aC,
                                    blocks: aC.intro
                                  })
                                }) : (0, QC.jsx)(kl, {
                                  blocks: jl(aC.intro)
                                })
                              }), DC.hasTextPlayground && (0, QC.jsx)(Sa, {
                                fontAwesomeIcons: rC
                              }), DC.hasVoicePlayground && (0, QC.jsx)(pa, {}), DC.childPageIds && (0, QC.jsx)(Zo, {
                                cards: DC.childPageIds.map((CC => ({
                                  pageId: CC
                                }))),
                                label: DC.title
                              }), KC && (0, QC.jsx)(Rl, {
                                className: "DocsFilterBar",
                                value: PC,
                                placeholder: `Filter ${aC.sections.length} ${nP[DC.layout]}\u2026`,
                                label: `Filter ${nP[DC.layout]}`,
                                onChange: AC,
                                count: bC ? {
                                  visible: yC.length,
                                  total: aC.sections.length
                                } : null
                              }), !vC && (0, QC.jsxs)("div", {
                                className: `DocsSections Layout-${DC.layout}`,
                                children: [yC.map((CC => (0, QC.jsx)(wP, {
                                  page: DC,
                                  section: CC
                                }, CC.heading.anchor))), 0 === yC.length && (0, QC.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", nP[DC.layout], " match \u201c", PC, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const jP = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function SP(CC) {
                            let {
                              entry: DC,
                              isActive: lC,
                              onNavigate: oC,
                              label: aC,
                              children: AC
                            } = CC;
                            return (0, QC.jsx)("a", {
                              href: `#${DC.anchor}`,
                              "aria-label": aC,
                              className: PC()(`Level${DC.level}`, {
                                Active: lC
                              }),
                              "aria-current": lC ? "location" : void 0,
                              onClick: CC => {
                                CC.preventDefault(), oC(DC.anchor)
                              },
                              children: AC
                            })
                          }

                          function BP(CC) {
                            let {
                              toc: DC,
                              activeAnchor: lC,
                              onNavigate: aC
                            } = CC;
                            const AC = Math.max(0, DC.findIndex((CC => CC.anchor === lC))),
                              KC = (0, oC.useRef)(null),
                              LC = (0, oC.useRef)(!1);
                            (0, oC.useEffect)((() => {
                              var CC, lC;
                              const oC = null === (CC = KC.current) || void 0 === CC ? void 0 : CC.closest(".DocsToc"),
                                aC = null === (lC = KC.current) || void 0 === lC ? void 0 : lC.querySelector(".DocsTimelineNotch.Active");
                              if (!oC || !aC) return;
                              let PC = 0;
                              if (AC === DC.length - 1) PC = oC.scrollHeight;
                              else if (AC > 0) {
                                const CC = oC.getBoundingClientRect(),
                                  DC = aC.getBoundingClientRect();
                                PC = oC.scrollTop + DC.top + DC.height / 2 - (CC.top + oC.clientHeight / 2)
                              }
                              oC.scrollTo({
                                top: PC,
                                behavior: LC.current ? "smooth" : "auto"
                              }), LC.current = !0
                            }), [AC, DC.length]);
                            const vC = [];
                            return DC.forEach(((CC, DC) => {
                              var lC, oC, aC;
                              const PC = function(CC) {
                                  const DC = CC.trim().match(jP);
                                  return DC ? {
                                    day: DC[1],
                                    month: `${DC[2]} ${DC[3]}`
                                  } : null
                                }(CC.text),
                                AC = null !== (lC = null === PC || void 0 === PC ? void 0 : PC.month) && void 0 !== lC ? lC : null;
                              null !== AC && (null === (oC = vC.at(-1)) || void 0 === oC ? void 0 : oC.month) === AC || vC.push({
                                month: AC,
                                entries: []
                              }), vC.at(-1).entries.push({
                                entry: CC,
                                day: null !== (aC = null === PC || void 0 === PC ? void 0 : PC.day) && void 0 !== aC ? aC : null,
                                index: DC
                              })
                            })), (0, QC.jsx)("ol", {
                              ref: KC,
                              className: "DocsTimeline",
                              children: vC.map((CC => {
                                let {
                                  month: DC,
                                  entries: lC
                                } = CC;
                                return (0, QC.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [DC && (0, QC.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: DC
                                  }), (0, QC.jsx)("ol", {
                                    children: lC.map((CC => {
                                      let {
                                        entry: DC,
                                        day: lC,
                                        index: oC
                                      } = CC;
                                      return (0, QC.jsx)("li", {
                                        className: PC()("DocsTimelineNotch", {
                                          Passed: oC < AC,
                                          Active: oC === AC
                                        }),
                                        children: (0, QC.jsx)(SP, {
                                          entry: DC,
                                          isActive: oC === AC,
                                          onNavigate: aC,
                                          label: DC.text,
                                          children: (0, QC.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== lC && void 0 !== lC ? lC : DC.text
                                          })
                                        })
                                      }, DC.anchor)
                                    }))
                                  })]
                                }, lC[0].entry.anchor)
                              }))
                            })
                          }

                          function sP(CC) {
                            let {
                              isChangelog: DC,
                              toc: lC,
                              activeAnchor: oC,
                              onNavigate: aC
                            } = CC;
                            return 0 === lC.length ? null : (0, QC.jsxs)(QC.Fragment, {
                              children: [(0, QC.jsx)("div", {
                                className: "DocsTocTitle",
                                children: DC ? "Updates" : "On this page"
                              }), DC ? (0, QC.jsx)(BP, {
                                toc: lC,
                                activeAnchor: oC,
                                onNavigate: aC
                              }) : (0, QC.jsx)("ul", {
                                children: lC.map((CC => (0, QC.jsx)("li", {
                                  children: (0, QC.jsx)(SP, {
                                    entry: CC,
                                    isActive: CC.anchor === oC,
                                    onNavigate: aC,
                                    children: CC.text.replace(/`/g, "")
                                  })
                                }, CC.anchor)))
                              })]
                            })
                          }
                          const ZP = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            UP = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            TP = 20,
                            dP = 10,
                            MP = 40,
                            IP = 120;
                          let eP;

                          function qP(CC) {
                            const DC = CC.gallery;
                            if (!DC) return [];
                            if (yl(DC)) return function(CC) {
                              return Xl(CC).entries.map((CC => CC.name))
                            }(DC).map((lC => ({
                              page: CC,
                              anchor: Tl(DC, lC),
                              title: lC,
                              kind: UP[DC],
                              text: "",
                              listedUnder: CC.title
                            })));
                            const lC = JC(CC);
                            return (0, uC.y)(lC).flatMap((oC => {
                              const aC = oC.heading ? `${CC.title} \u203a ${oC.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : CC.title;
                              return Ml(DC, lC, oC.blocks).flatMap((lC => "names" !== lC.kind ? [] : lC.names.map((oC => {
                                const PC = lC.isSongs ? "Song" : UP[DC];
                                return {
                                  page: CC,
                                  anchor: oC.anchor,
                                  title: oC.name,
                                  kind: PC,
                                  text: "",
                                  listedUnder: aC
                                }
                              }))))
                            }))
                          }

                          function tP(CC, DC, lC) {
                            const oC = CC.title.toLowerCase();
                            let aC = 0;
                            if (oC === DC) aC = 100;
                            else if (oC.startsWith(DC)) aC = 80;
                            else if (oC.includes(DC)) aC = 60;
                            else if (lC.every((CC => oC.includes(CC)))) aC = 45;
                            else {
                              if (!CC.text.toLowerCase().includes(DC)) return 0;
                              aC = 20
                            }
                            return aC - Math.min(oC.length / 10, 9) + ("Page" === CC.kind ? 8 : "Method" === CC.kind ? 3 : 0) - (CC.listedUnder ? TP : 0)
                          }

                          function FP(CC, DC) {
                            const lC = CC.toLowerCase().indexOf(DC),
                              oC = Math.max(0, lC - IP / 3);
                            return `${oC>0?"\u2026":""}${CC.slice(oC,oC+IP)}${oC+IP<CC.length?"\u2026":""}`
                          }

                          function JP(CC) {
                            let {
                              text: DC,
                              query: lC
                            } = CC;
                            const oC = lC ? DC.toLowerCase().indexOf(lC) : -1;
                            return -1 === oC ? (0, QC.jsx)(QC.Fragment, {
                              children: DC
                            }) : (0, QC.jsxs)(QC.Fragment, {
                              children: [DC.slice(0, oC), (0, QC.jsx)("mark", {
                                children: DC.slice(oC, oC + lC.length)
                              }), DC.slice(oC + lC.length)]
                            })
                          }

                          function OP(CC) {
                            let {
                              basePath: DC,
                              onClose: lC
                            } = CC;
                            const aC = (0, KC.v)(),
                              [AC, LC] = (0, oC.useState)(""),
                              [vC, bC] = (0, oC.useState)(0),
                              cC = (0, oC.useRef)(null),
                              hC = (0, oC.useRef)(null),
                              kC = AC.trim().toLowerCase(),
                              rC = (0, oC.useMemo)((() => {
                                const CC = (eP || (eP = eC.flatMap((CC => {
                                  const DC = JC(CC);
                                  return [{
                                    page: CC,
                                    anchor: "",
                                    title: CC.title,
                                    kind: "Page",
                                    text: CC.summary
                                  }, ...DC.sections.flatMap((DC => {
                                    const lC = DC.blocks.filter((CC => "paragraph" === CC.kind)).map(uC.k).join(" ").replace(/[`*]/g, ""),
                                      oC = {
                                        page: CC,
                                        anchor: DC.heading.anchor,
                                        title: DC.heading.text.replace(/`/g, ""),
                                        kind: ZP[CC.layout],
                                        text: lC
                                      },
                                      aC = DC.blocks.flatMap((DC => "article" === CC.layout && "heading" === DC.kind && 3 === DC.level ? [{
                                        page: CC,
                                        anchor: DC.anchor,
                                        title: DC.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: oC.title
                                      }] : []));
                                    return [oC, ...aC]
                                  })), ...qP(CC)]
                                }))), eP);
                                if (!kC) return CC.filter((CC => "Page" === CC.kind));
                                const DC = kC.split(/\s+/);
                                let lC = 0;
                                return CC.map((CC => ({
                                  entry: CC,
                                  score: tP(CC, kC, DC)
                                }))).filter((CC => CC.score > 0)).sort(((CC, DC) => DC.score - CC.score)).filter((CC => !CC.entry.listedUnder || (lC++, lC <= dP))).slice(0, MP).map((CC => CC.entry))
                              }), [kC]);
                            (0, oC.useEffect)((() => {
                              bC(0)
                            }), [kC]), (0, oC.useEffect)((() => {
                              const CC = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === CC || void 0 === CC || CC.focus()
                              }
                            }), []), (0, oC.useEffect)((() => {
                              var CC, DC;
                              null === (CC = cC.current) || void 0 === CC || null === (DC = CC.querySelector(".Active")) || void 0 === DC || DC.scrollIntoView({
                                block: "nearest"
                              })
                            }), [vC]);
                            const iC = CC => {
                              aC(WC(DC, CC.page, CC.anchor)), lC()
                            };
                            return (0, QC.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: CC => {
                                CC.target === CC.currentTarget && lC()
                              },
                              children: (0, QC.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: CC => {
                                  CC.target !== hC.current && CC.preventDefault()
                                },
                                onKeyDown: CC => {
                                  if ("Escape" === CC.key) lC();
                                  else if ("Tab" === CC.key) {
                                    var DC;
                                    CC.preventDefault(), null === (DC = hC.current) || void 0 === DC || DC.focus()
                                  }
                                },
                                children: [(0, QC.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, QC.jsx)(yC, {
                                    name: "magnifying-glass"
                                  }), (0, QC.jsx)("input", {
                                    ref: hC,
                                    autoFocus: !0,
                                    value: AC,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": rC.length > 0 ? `DocsSearchResult-${vC}` : void 0,
                                    onChange: CC => {
                                      LC(CC.target.value)
                                    },
                                    onKeyDown: CC => {
                                      if ("ArrowDown" === CC.key || "ArrowUp" === CC.key) {
                                        CC.preventDefault();
                                        const DC = "ArrowDown" === CC.key ? 1 : -1;
                                        bC((vC + DC + rC.length) % Math.max(rC.length, 1))
                                      } else "Enter" === CC.key && rC[vC] && iC(rC[vC])
                                    }
                                  }), (0, QC.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, QC.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: cC,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!kC && (0, QC.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), rC.map(((CC, DC) => {
                                    var lC;
                                    return (0, QC.jsxs)("li", {
                                      id: `DocsSearchResult-${DC}`,
                                      role: "option",
                                      "aria-selected": DC === vC,
                                      className: PC()("DocsSearchResult", {
                                        Active: DC === vC
                                      }),
                                      onMouseMove: () => {
                                        bC(DC)
                                      },
                                      onClick: () => {
                                        iC(CC)
                                      },
                                      children: [(0, QC.jsx)(yC, {
                                        name: CC.page.icon
                                      }), (0, QC.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, QC.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, QC.jsx)(JP, {
                                            text: CC.title,
                                            query: kC
                                          })
                                        }), CC.text && (0, QC.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, QC.jsx)(JP, {
                                            text: FP(CC.text, kC),
                                            query: kC
                                          })
                                        })]
                                      }), (0, QC.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === CC.kind ? "Page" : null !== (lC = CC.listedUnder) && void 0 !== lC ? lC : `${CC.kind} \xb7 ${CC.page.title}`
                                      })]
                                    }, `${CC.page.id}#${CC.anchor}`)
                                  })), kC && 0 === rC.length && (0, QC.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", AC, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function VP(CC, DC) {
                            if (DC < 10) return `${CC.toFixed(1)}s`;
                            const lC = Math.floor(CC);
                            return `${Math.floor(lC/60)}:${String(lC%60).padStart(2,"0")}`
                          }

                          function HP() {
                            const CC = co((CC => CC.track)),
                              DC = co((CC => CC.volume)),
                              [lC, aC] = (0, oC.useState)(0),
                              AC = (0, oC.useRef)(Do);
                            if ((0, oC.useEffect)((() => {
                                if (!CC) return;
                                if (aC(ro()), "playing" !== CC.status) return;
                                let DC = 0;
                                const lC = () => {
                                  aC(ro()), DC = requestAnimationFrame(lC)
                                };
                                return DC = requestAnimationFrame(lC), () => {
                                  cancelAnimationFrame(DC)
                                }
                              }), [CC]), !CC) return null;
                            const KC = "paused" !== CC.status,
                              LC = Math.min(lC, CC.duration);
                            return (0, QC.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, QC.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, QC.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": KC ? `Pause ${CC.name}` : `Play ${CC.name}`,
                                  onClick: Qo,
                                  children: (0, QC.jsx)(yC, {
                                    name: KC ? "pause" : "play"
                                  })
                                }), (0, QC.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, QC.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, QC.jsx)("code", {
                                      children: CC.name
                                    }), (0, QC.jsx)("span", {
                                      children: CC.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, QC.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, QC.jsx)("span", {
                                      children: VP(LC, CC.duration)
                                    }), (0, QC.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: CC.duration || 1,
                                      step: .01,
                                      value: LC,
                                      disabled: 0 === CC.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${VP(LC,CC.duration)} of ${VP(CC.duration,CC.duration)}`,
                                      onChange: CC => {
                                        const DC = Number(CC.target.value);
                                        ! function(CC) {
                                          var DC;
                                          Ko = CC, null === (DC = Po) || void 0 === DC || DC.seek(CC)
                                        }(DC), aC(DC)
                                      }
                                    }), (0, QC.jsx)("span", {
                                      children: CC.duration > 0 ? VP(CC.duration, CC.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, QC.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, QC.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === DC ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === DC ? yo(AC.current) : (AC.current = DC, yo(0))
                                    },
                                    children: (0, QC.jsx)(yC, {
                                      name: "volume",
                                      className: PC()({
                                        Muted: 0 === DC
                                      })
                                    })
                                  }), (0, QC.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: DC,
                                    "aria-label": "Volume",
                                    onChange: CC => {
                                      yo(Number(CC.target.value))
                                    }
                                  })]
                                }), (0, QC.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var DC;
                                    null === (DC = document.querySelector(`[data-docs-track="${CSS.escape(oo(CC.name,CC.isSong))}"]`)) || void 0 === DC || DC.focus(), io()
                                  },
                                  children: (0, QC.jsx)(yC, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var WP = lC(46);
                          const mP = "docsTheme",
                            fP = window.matchMedia("(prefers-color-scheme: light)");

                          function GP(CC) {
                            let {
                              theme: DC,
                              onChange: lC
                            } = CC;
                            const oC = "dark" === DC ? "light" : "dark";
                            return (0, QC.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${oC} theme`,
                              title: `Switch to ${oC} theme`,
                              onClick: () => {
                                lC(oC)
                              },
                              children: (0, QC.jsx)(yC, {
                                name: "dark" === DC ? "moon" : "sun"
                              })
                            })
                          }
                          const gP = "https://github.com/Bloxdy/code-api",
                            zP = "https://discord.gg/playbloxd",
                            YP = 180,
                            NP = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function pP(CC) {
                            let {
                              basePath: DC,
                              activePageId: lC,
                              onNavigate: oC
                            } = CC;
                            return (0, QC.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: qC.map((CC => (0, QC.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, QC.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: CC.title
                                }), CC.pageIds.map((CC => {
                                  var aC;
                                  const KC = tC(CC);
                                  return (0, QC.jsxs)(AC.c, {
                                    to: WC(DC, KC),
                                    className: PC()("DocsNavLink", {
                                      Active: KC.id === lC
                                    }),
                                    "aria-current": KC.id === lC ? "page" : void 0,
                                    onClick: oC,
                                    children: [(0, QC.jsx)(yC, {
                                      name: KC.icon
                                    }), (0, QC.jsx)("span", {
                                      children: null !== (aC = KC.navTitle) && void 0 !== aC ? aC : KC.title
                                    })]
                                  }, KC.id)
                                }))]
                              }, CC.title)))
                            })
                          }

                          function CA(CC) {
                            let {
                              basePath: DC,
                              pageId: lC
                            } = CC;
                            const oC = qC.flatMap((CC => CC.pageIds)),
                              aC = oC.indexOf(lC),
                              PC = aC > 0 ? tC(oC[aC - 1]) : null,
                              KC = aC < oC.length - 1 ? tC(oC[aC + 1]) : null;
                            return (0, QC.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [PC ? (0, QC.jsxs)(AC.c, {
                                className: "DocsPagerLink Previous",
                                to: WC(DC, PC),
                                children: [(0, QC.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, QC.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: PC.title
                                })]
                              }) : (0, QC.jsx)("span", {}), KC && (0, QC.jsxs)(AC.c, {
                                className: "DocsPagerLink Next",
                                to: WC(DC, KC),
                                children: [(0, QC.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, QC.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: KC.title
                                })]
                              })]
                            })
                          }

                          function DA(CC) {
                            let {
                              basePath: DC,
                              embedded: lC = !1
                            } = CC;
                            const {
                              pageSlug: aC = ""
                            } = (0, KC.z)(), vC = (0, KC.r)(), bC = (0, KC.v)(), cC = (hC = aC, eC.find((CC => CC.slug === hC)));
                            var hC;
                            const [kC, rC] = function() {
                              const [CC, DC] = (0, oC.useState)((() => {
                                const CC = WP.i.getItem(mP);
                                return "dark" === CC || "light" === CC ? CC : null
                              })), [lC, aC] = (0, oC.useState)(fP.matches ? "light" : "dark");
                              return (0, oC.useEffect)((() => {
                                const CC = () => {
                                  aC(fP.matches ? "light" : "dark")
                                };
                                return fP.addEventListener("change", CC), () => {
                                  fP.removeEventListener("change", CC)
                                }
                              }), []), [null !== CC && void 0 !== CC ? CC : lC, CC => {
                                WP.i.setItem(mP, CC), DC(CC)
                              }]
                            }(), [iC, XC] = (0, oC.useState)(null), [RC, EC] = (0, oC.useState)(!1), [xC, nC] = (0, oC.useState)(!1), [wC, jC] = (0, oC.useState)([]), SC = function(CC, DC) {
                              const [lC, aC] = (0, oC.useState)("");
                              return (0, oC.useEffect)((() => {
                                if (!DC) return;
                                let lC = 0;
                                const oC = () => {
                                    var oC, PC;
                                    lC = 0;
                                    const AC = DC.getBoundingClientRect().top + YP;
                                    let KC = null !== (oC = null === (PC = CC[0]) || void 0 === PC ? void 0 : PC.anchor) && void 0 !== oC ? oC : "";
                                    for (const DC of CC) {
                                      const CC = document.getElementById(DC.anchor);
                                      CC && CC.getBoundingClientRect().top <= AC && (KC = DC.anchor)
                                    }
                                    DC.scrollTop + DC.clientHeight >= DC.scrollHeight - 2 && DC.scrollTop > 0 && CC.length > 0 && (KC = CC[CC.length - 1].anchor), aC(KC)
                                  },
                                  PC = () => {
                                    lC || (lC = requestAnimationFrame(oC))
                                  };
                                return oC(), DC.addEventListener("scroll", PC, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(lC), DC.removeEventListener("scroll", PC)
                                }
                              }), [CC, DC]), lC
                            }(wC, iC), BC = "" === aC && vC.hash ? function(CC) {
                              const DC = (0, uC.r)(CC);
                              if (OC(tC("welcome"), DC)) return null;
                              const lC = Object.hasOwn(HC, DC) ? HC[DC] : null;
                              if (lC) return {
                                page: tC(lC.pageId),
                                anchor: lC.anchor
                              };
                              const oC = tC("readme");
                              return OC(oC, DC) ? {
                                page: oC,
                                anchor: DC
                              } : VC(`#${DC}`)
                            }(vC.hash) : null;
                            (0, oC.useEffect)((() => (LC.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              LC.e.set({
                                musicOnFromPage: !0
                              }), io()
                            })), []), (0, oC.useEffect)((() => {
                              const CC = CC => {
                                const DC = CC.target;
                                if (DC.closest(".DocsTextDialog")) return;
                                const lC = DC.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(DC.tagName);
                                "k" === CC.key && (CC.metaKey || CC.ctrlKey) || "/" === CC.key && !lC ? (CC.preventDefault(), nC(!0)) : "Escape" === CC.key && EC(!1)
                              };
                              return window.addEventListener("keydown", CC), () => {
                                window.removeEventListener("keydown", CC)
                              }
                            }), []);
                            const sC = (0, oC.useRef)(null);
                            (0, oC.useLayoutEffect)((() => {
                              var CC, DC;
                              if (!iC) return;
                              const lC = sC.current === vC.pathname;
                              sC.current = vC.pathname;
                              const oC = (0, uC.r)(vC.hash),
                                aC = oC ? document.getElementById(oC) : null;
                              if (null === (CC = iC.querySelector(".DocsTargeted")) || void 0 === CC || CC.classList.remove("DocsTargeted"), null === aC || void 0 === aC || null === (DC = aC.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === DC || DC.classList.add("DocsTargeted"), aC) {
                                var PC;
                                const CC = aC.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (PC = aC.closest(".DocsChangelogEntry")) && void 0 !== PC ? PC : aC).scrollIntoView({
                                  block: CC ? "center" : "start",
                                  behavior: lC ? "smooth" : "auto"
                                })
                              } else lC || iC.scrollTo({
                                top: 0
                              })
                            }), [iC, vC.pathname, vC.hash, vC.key]);
                            const ZC = (0, oC.useCallback)((() => {
                                EC(!1)
                              }), []),
                              UC = (0, oC.useCallback)((CC => {
                                bC({
                                  hash: CC
                                })
                              }), [bC]);
                            if (BC) return (0, QC.jsx)(KC.e, {
                              replace: !0,
                              to: WC(DC, BC.page, BC.anchor)
                            });
                            if (!cC) return (0, QC.jsx)(KC.e, {
                              replace: !0,
                              to: DC
                            });
                            const TC = lC ? "div" : "main";
                            return (0, QC.jsx)(QD.Provider, {
                              value: DC,
                              children: (0, QC.jsx)(rD.Provider, {
                                value: iC,
                                children: (0, QC.jsxs)("div", {
                                  ref: XC,
                                  className: PC()("DocsSite", {
                                    Embedded: lC,
                                    NavOpen: RC
                                  }),
                                  "data-theme": kC,
                                  children: [(0, QC.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, QC.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": RC ? "Close menu" : "Open menu",
                                      "aria-expanded": RC,
                                      onClick: () => {
                                        EC(!RC)
                                      },
                                      children: (0, QC.jsx)(yC, {
                                        name: RC ? "cross" : "menu"
                                      })
                                    }), (0, QC.jsxs)(AC.c, {
                                      to: DC,
                                      className: "DocsBrand",
                                      children: [(0, QC.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, QC.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, QC.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, QC.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        nC(!0)
                                      },
                                      children: [(0, QC.jsx)(yC, {
                                        name: "magnifying-glass"
                                      }), (0, QC.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, QC.jsxs)("kbd", {
                                        children: [NP ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, QC.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, QC.jsxs)("a", {
                                        href: zP,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, QC.jsx)(yC, {
                                          name: "discord"
                                        }), (0, QC.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, QC.jsxs)("a", {
                                        href: gP,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, QC.jsx)(yC, {
                                          name: "external-link"
                                        }), (0, QC.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !lC && (0, QC.jsxs)(AC.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, QC.jsx)(yC, {
                                          name: "play"
                                        }), (0, QC.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, QC.jsx)(GP, {
                                        theme: kC,
                                        onChange: rC
                                      })]
                                    })]
                                  }), (0, QC.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, QC.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, QC.jsx)(pP, {
                                        basePath: DC,
                                        activePageId: cC.id,
                                        onNavigate: ZC
                                      })
                                    }), (0, QC.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: ZC
                                    }), (0, QC.jsxs)(TC, {
                                      className: "DocsMain",
                                      children: [(0, QC.jsx)(uP, {
                                        page: cC,
                                        onTocChange: jC
                                      }, cC.id), (0, QC.jsx)(CA, {
                                        basePath: DC,
                                        pageId: cC.id
                                      })]
                                    }), (0, QC.jsx)("aside", {
                                      className: PC()("DocsToc", {
                                        Timeline: "changelog" === cC.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, QC.jsx)(sP, {
                                        isChangelog: "changelog" === cC.layout,
                                        toc: wC,
                                        activeAnchor: SC,
                                        onNavigate: UC
                                      })
                                    })]
                                  }), (0, QC.jsx)(HP, {}), xC && (0, QC.jsx)(OP, {
                                    basePath: DC,
                                    onClose: () => {
                                      nC(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 5872: (CC, DC, lC) => {
                          lC.d(DC, {
                            A: () => kC,
                            D: () => hC,
                            e: () => oC,
                            g: () => AC,
                            k: () => yC,
                            l: () => rC,
                            n: () => KC,
                            r: () => aC,
                            v: () => PC,
                            y: () => QC
                          });
                          const oC = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function aC(CC) {
                            try {
                              return decodeURIComponent(CC.slice(1))
                            } catch {
                              return CC.slice(1)
                            }
                          }

                          function PC(CC) {
                            return CC.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const AC = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${oC.source}`, "g");

                          function KC(CC, DC) {
                            return 2 === CC.length ? DC.replace(/^ (.*) $/, "$1") : DC
                          }

                          function LC(CC) {
                            return "" === CC.trim()
                          }

                          function vC(CC) {
                            const DC = [];
                            for (const lC of CC.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) DC.length > 0 && DC[DC.length - 1].endsWith("\\") ? DC[DC.length - 1] += `|${lC}` : DC.push(lC);
                            return DC.map((CC => CC.trim().replaceAll("\\|", "|")))
                          }
                          const bC = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function cC(CC) {
                            const DC = [],
                              lC = [{
                                indent: -1,
                                items: DC
                              }];
                            let oC = null;
                            for (const aC of CC) {
                              const CC = aC.match(bC);
                              if (!CC) {
                                oC && (oC.text += ` ${aC.trim()}`);
                                continue
                              }
                              const DC = CC[1].replace(/\t/g, "  ").length;
                              for (; DC <= lC[lC.length - 1].indent;) lC.pop();
                              oC = {
                                text: CC[3].trim(),
                                children: []
                              }, lC[lC.length - 1].items.push(oC), lC.push({
                                indent: DC,
                                items: oC.children
                              })
                            }
                            return DC
                          }

                          function hC(CC) {
                            const DC = CC.replace(/\r\n/g, "\n").split("\n"),
                              lC = [];
                            let oC = 0;
                            for (; oC < DC.length;) {
                              const CC = DC[oC];
                              if (LC(CC)) {
                                oC++;
                                continue
                              }
                              const aC = CC.match(/^\s*```\s*(\w*)\s*$/);
                              if (aC) {
                                const CC = [];
                                for (oC++; oC < DC.length && !/^\s*```\s*$/.test(DC[oC]);) CC.push(DC[oC]), oC++;
                                oC++, lC.push({
                                  kind: "code",
                                  lang: aC[1] || "text",
                                  code: CC.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const AC = CC.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (AC) {
                                const CC = AC[2].trim();
                                lC.push({
                                  kind: "heading",
                                  level: AC[1].length,
                                  text: CC,
                                  anchor: PC(CC)
                                }), oC++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(CC)) {
                                lC.push({
                                  kind: "rule"
                                }), oC++;
                                continue
                              }
                              if (CC.trim().startsWith("|") && oC + 1 < DC.length && /^\s*\|[\s:|-]+\|\s*$/.test(DC[oC + 1])) {
                                const aC = vC(CC),
                                  PC = [];
                                for (oC += 2; oC < DC.length && DC[oC].trim().startsWith("|");) PC.push(vC(DC[oC])), oC++;
                                lC.push({
                                  kind: "table",
                                  header: aC,
                                  rows: PC
                                });
                                continue
                              }
                              if (CC.startsWith(">")) {
                                const CC = [];
                                for (; oC < DC.length && DC[oC].startsWith(">");) CC.push(DC[oC].replace(/^>\s?/, "")), oC++;
                                lC.push({
                                  kind: "quote",
                                  blocks: hC(CC.join("\n"))
                                });
                                continue
                              }
                              if (bC.test(CC)) {
                                const aC = [],
                                  PC = /^\s*\d+\./.test(CC);
                                for (; oC < DC.length && !LC(DC[oC]) && (bC.test(DC[oC]) || /^\s+\S/.test(DC[oC]));) aC.push(DC[oC]), oC++;
                                lC.push({
                                  kind: "list",
                                  ordered: PC,
                                  items: cC(aC)
                                });
                                continue
                              }
                              const KC = [];
                              for (; oC < DC.length && !LC(DC[oC]) && !/^\s*```/.test(DC[oC]) && !/^#{1,6}\s/.test(DC[oC]) && !DC[oC].startsWith(">") && !bC.test(DC[oC]) && (!DC[oC].trim().startsWith("|") || 0 !== KC.length);) KC.push(DC[oC].trim()), oC++;
                              0 === KC.length && (KC.push(DC[oC].trim()), oC++), lC.push({
                                kind: "paragraph",
                                text: KC.join(" ")
                              })
                            }
                            return lC
                          }

                          function kC(CC) {
                            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const lC = hC(CC);
                            let oC = "";
                            const aC = [],
                              PC = [],
                              AC = new Map;
                            for (const vC of lC) {
                              if ("heading" === vC.kind) {
                                var KC;
                                const CC = (null !== (KC = AC.get(vC.anchor)) && void 0 !== KC ? KC : 0) + 1;
                                AC.set(vC.anchor, CC), CC > 1 && (vC.anchor = `${vC.anchor}-${CC}`)
                              }
                              if ("heading" === vC.kind && 1 === vC.level && !oC) {
                                oC = vC.text;
                                continue
                              }
                              if ("heading" === vC.kind && vC.level <= DC) {
                                PC.push({
                                  heading: vC,
                                  blocks: []
                                });
                                continue
                              }
                              const CC = PC.at(-1);
                              CC ? CC.blocks.push(vC) : aC.push(vC)
                            }
                            const LC = CC => {
                              for (;
                                "rule" === (null === (DC = CC.at(-1)) || void 0 === DC ? void 0 : DC.kind);) {
                                var DC;
                                CC.pop()
                              }
                            };
                            LC(aC);
                            for (const vC of PC) LC(vC.blocks);
                            return {
                              title: oC,
                              intro: aC,
                              sections: PC
                            }
                          }

                          function QC(CC) {
                            return [{
                              heading: null,
                              blocks: CC.intro
                            }, ...CC.sections.map((CC => ({
                              heading: CC.heading,
                              blocks: CC.blocks
                            })))]
                          }

                          function rC(CC) {
                            return CC.flatMap((CC => "code" === CC.kind ? [CC] : "quote" === CC.kind ? rC(CC.blocks) : []))
                          }

                          function yC(CC) {
                            switch (CC.kind) {
                              case "heading":
                              case "paragraph":
                                return CC.text;
                              case "code":
                                return CC.code;
                              case "table":
                                return [CC.header, ...CC.rows].map((CC => CC.join(" "))).join(" ");
                              case "list": {
                                const DC = CC => CC.map((CC => `${CC.text} ${DC(CC.children)}`)).join(" ");
                                return DC(CC.items)
                              }
                              case "quote":
                                return CC.blocks.map(yC).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 5973: (CC, DC, lC) => {
                          lC.d(DC, {
                            c: () => KC
                          });
                          var oC = lC(81),
                            aC = lC(368),
                            PC = lC(2203),
                            AC = lC(1431);

                          function KC(CC) {
                            let {
                              text: DC
                            } = CC;
                            const lC = [];
                            let KC = "";
                            return (0, aC.fc)(DC).forEach(((CC, DC) => {
                              if ("string" === typeof CC || !(0, PC.d)(CC.icon)) return void(KC += "string" === typeof CC ? CC : CC.icon);
                              const aC = Math.max(0, KC.trimEnd().search(/\S{1,12}$/));
                              lC.push((0, AC.jsxs)(oC.Fragment, {
                                children: [KC.slice(0, aC), (0, AC.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [KC.slice(aC), (0, AC.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": CC.icon,
                                    children: (0, AC.jsx)(PC.c, {
                                      itemName: CC.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, DC)), KC = ""
                            })), lC.push(KC), (0, AC.jsx)(AC.Fragment, {
                              children: lC
                            })
                          }
                        }, 5899: (CC, DC, lC) => {
                          lC.d(DC, {
                            g: () => XC,
                            c: () => iC
                          });
                          var oC = lC(81),
                            aC = lC(1692),
                            PC = lC(2186),
                            AC = lC(5903),
                            KC = lC(1431);
                          const LC = (0, oC.memo)((function(CC) {
                            let {
                              initialParameters: DC
                            } = CC;
                            const lC = (0, oC.useRef)(null),
                              aC = (0, oC.useRef)(null),
                              LC = (0, oC.useRef)(0),
                              vC = (0, oC.useRef)(null),
                              bC = DC.description,
                              cC = DC.Vl,
                              {
                                scale: hC,
                                rotation: kC
                              } = null !== DC && void 0 !== DC ? DC : {},
                              QC = (0, AC.f)();
                            return (0, oC.useEffect)((() => {
                              const CC = QC.onFrame((() => {
                                const CC = QC.getState();
                                if (!CC.isActive || !lC.current || !aC.current) return;
                                const DC = CC.state;
                                if (lC.current.value = DC.progress, DC.clickCount > LC.current) {
                                  LC.current = DC.clickCount;
                                  const CC = aC.current;
                                  CC.classList.add("pulse"), vC.current = setTimeout((() => {
                                    CC.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(vC.current), CC()
                              }
                            }), [QC]), (0, KC.jsx)(KC.Fragment, {
                              children: (0, KC.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== hC && {
                                    "--scale": hC
                                  },
                                  ...null !== kC && {
                                    "--rotation": `${kC}deg`
                                  }
                                },
                                children: [(0, KC.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: lC
                                }), (0, KC.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: aC,
                                  children: (0, KC.jsx)(PC.b, {
                                    text: [{
                                      icon: cC
                                    }]
                                  })
                                }), (0, KC.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, KC.jsx)(PC.b, {
                                    text: bC
                                  })
                                })]
                              })
                            })
                          }));
                          var vC = lC(1214),
                            bC = lC.n(vC);
                          const cC = 2 * Math.PI * 90,
                            hC = (0, oC.memo)((function(CC) {
                              let {
                                initialParameters: DC
                              } = CC;
                              const lC = (0, oC.useRef)(null),
                                aC = (0, oC.useRef)(null),
                                LC = (0, oC.useRef)(null),
                                vC = DC.label,
                                hC = DC.icon,
                                kC = DC.ml,
                                {
                                  scale: QC,
                                  rotation: rC,
                                  fl: yC
                                } = null !== DC && void 0 !== DC ? DC : {},
                                iC = (0, AC.f)();
                              return (0, oC.useEffect)((() => {
                                const CC = iC.onFrame((() => {
                                  var CC, DC;
                                  const oC = iC.getState();
                                  if (!oC.isActive || !aC.current) return;
                                  const PC = oC.state,
                                    AC = null !== (CC = PC.timeRemaining) && void 0 !== CC ? CC : 0,
                                    KC = null !== (DC = PC.Wl) && void 0 !== DC ? DC : 1,
                                    vC = cC * (1 - AC / KC);
                                  aC.current.style.strokeDashoffset = `${vC}`, lC.current && (lC.current.style.opacity = AC > 0 ? "1" : "0"), LC.current && kC && (LC.current.textContent = `${(AC/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  CC()
                                }
                              }), [iC, kC]), (0, KC.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: lC,
                                style: {
                                  ...null !== QC && {
                                    "--scale": QC
                                  },
                                  ...null !== rC && {
                                    "--rotation": `${rC}deg`
                                  }
                                },
                                children: [(0, KC.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, KC.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, KC.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, KC.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: cC,
                                      ref: aC
                                    })]
                                  }), (0, KC.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, KC.jsx)(PC.b, {
                                      text: [{
                                        icon: hC
                                      }],
                                      className: bC()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: yC
                                      })
                                    })
                                  })]
                                }), (0, KC.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, KC.jsx)(PC.b, {
                                    text: vC,
                                    className: "QTETimedClickLabelText"
                                  }), kC && (0, KC.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: LC
                                  })]
                                })]
                              })
                            })),
                            kC = (0, oC.memo)((function(CC) {
                              let {
                                initialParameters: DC
                              } = CC;
                              const lC = (0, oC.useRef)(null),
                                aC = (0, oC.useRef)(null),
                                LC = (0, oC.useRef)(null),
                                vC = (0, oC.useRef)(!1),
                                bC = DC.description,
                                cC = null === DC || void 0 === DC ? void 0 : DC.icon,
                                hC = (0, AC.f)();
                              return (0, oC.useEffect)((() => {
                                const CC = hC.onFrame((() => {
                                  const CC = hC.getState();
                                  if (!CC.isActive) return;
                                  const DC = CC.state;
                                  if (lC.current) {
                                    const CC = 100 * (DC.catchZonePosition - DC.gl / 2);
                                    lC.current.style.left = `${CC}%`, lC.current.style.width = 100 * DC.gl + "%", DC.isCatching !== vC.current && (vC.current = DC.isCatching, DC.isCatching ? lC.current.classList.add("catching") : lC.current.classList.remove("catching"))
                                  }
                                  aC.current && (aC.current.style.left = 100 * DC.moverPosition + "%"), LC.current && (LC.current.value = DC.progress)
                                }));
                                return () => {
                                  CC()
                                }
                              }), [hC]), (0, KC.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, KC.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, KC.jsx)(PC.b, {
                                    text: bC
                                  })
                                }), (0, KC.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: LC
                                }), (0, KC.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, KC.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: lC
                                  }), (0, KC.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: aC,
                                    children: (0, KC.jsx)("span", {
                                      children: cC && (0, KC.jsx)(PC.b, {
                                        text: [{
                                          icon: cC,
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
                          var QC = lC(702);
                          const rC = (0, oC.memo)((function(CC) {
                              let {
                                initialParameters: DC
                              } = CC;
                              const lC = (0, oC.useRef)(null),
                                aC = DC.label,
                                LC = DC.ao,
                                {
                                  icon: vC,
                                  scale: bC,
                                  rotation: cC
                                } = null !== DC && void 0 !== DC ? DC : {},
                                hC = 100 * (.5 - LC / 2),
                                kC = 100 * LC,
                                rC = (0, AC.f)();
                              return (0, oC.useEffect)((() => {
                                const CC = rC.onFrame((() => {
                                  const CC = rC.getState();
                                  if (!CC.isActive || !lC.current) return;
                                  const DC = CC.state;
                                  lC.current.style.left = 100 * DC.markerPosition + "%"
                                }));
                                return () => {
                                  CC()
                                }
                              }), [rC]), (0, KC.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, QC.O)(bC) && {
                                    "--scale": bC
                                  },
                                  ...!(0, QC.O)(cC) && {
                                    "--rotation": `${cC}deg`
                                  }
                                },
                                children: [vC && (0, KC.jsx)(PC.b, {
                                  text: [{
                                    icon: vC
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, KC.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, KC.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${hC}%`,
                                      width: `${kC}%`
                                    }
                                  }), (0, KC.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: lC
                                  })]
                                }), (0, KC.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, KC.jsx)(PC.b, {
                                    text: aC
                                  })
                                })]
                              })
                            })),
                            yC = (0, oC.memo)((function(CC) {
                              let {
                                initialParameters: DC
                              } = CC;
                              const lC = (0, oC.useRef)(null),
                                [aC, LC] = (0, oC.useState)((() => new Array(DC.Ao).fill("pending"))),
                                [vC, bC] = (0, oC.useState)((() => {
                                  const CC = DC.bo;
                                  return (0, QC.O)(CC) || CC <= 0 ? [] : new Array(CC).fill("pending")
                                })),
                                cC = DC.label,
                                {
                                  icon: hC
                                } = DC,
                                kC = (0, oC.useRef)(0),
                                rC = (0, oC.useRef)(0),
                                yC = (0, oC.useRef)([]),
                                iC = (0, AC.f)();
                              return (0, oC.useEffect)((() => {
                                const CC = iC.onFrame((() => {
                                  const CC = iC.getState();
                                  if (!CC.isActive || !lC.current) return;
                                  const DC = CC.state,
                                    oC = 30 + 60 * DC.outerCircleProgress;
                                  if (lC.current.setAttribute("r", String(oC)), !0 === DC.lastClickResult && DC.successes > kC.current) {
                                    lC.current.classList.remove("QTERhythmClickOuterCircle--miss"), lC.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const CC = setTimeout((() => {
                                      var CC;
                                      null === (CC = lC.current) || void 0 === CC || CC.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    yC.current.push(CC)
                                  } else if (!1 === DC.lastClickResult && DC.misses > rC.current) {
                                    lC.current.classList.remove("QTERhythmClickOuterCircle--hit"), lC.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const CC = setTimeout((() => {
                                      var CC;
                                      null === (CC = lC.current) || void 0 === CC || CC.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    yC.current.push(CC)
                                  }
                                  DC.successes === kC.current && DC.misses === rC.current || (kC.current = DC.successes, rC.current = DC.misses, LC((CC => {
                                    const lC = [...CC];
                                    for (let oC = 0; oC < DC.Ao; oC++) lC[oC] = oC < DC.successes ? "success" : "pending";
                                    return lC
                                  })), bC((CC => {
                                    if (0 === CC.length) return CC;
                                    const lC = [...CC];
                                    for (let oC = 0; oC < lC.length; oC++) lC[oC] = oC < DC.misses ? "miss" : "pending";
                                    return lC
                                  })))
                                }));
                                return () => {
                                  CC();
                                  for (const CC of yC.current) clearTimeout(CC);
                                  yC.current = []
                                }
                              }), [iC]), (0, KC.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, KC.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: aC.map(((CC, DC) => (0, KC.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === CC ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, DC)))
                                }), (0, KC.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, KC.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, KC.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, KC.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: lC
                                    })]
                                  }), hC && (0, KC.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, KC.jsx)(PC.b, {
                                      text: [{
                                        icon: hC
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), vC.length > 0 && (0, KC.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: vC.map(((CC, DC) => (0, KC.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === CC ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, DC)))
                                }), (0, KC.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, KC.jsx)(PC.b, {
                                    text: cC
                                  })
                                })]
                              })
                            }));

                          function iC(CC) {
                            let {
                              qte: DC
                            } = CC;
                            switch (DC.type) {
                              case "progressBar":
                                return (0, KC.jsx)(LC, {
                                  initialParameters: DC.parameters
                                });
                              case "timedClick":
                                return (0, KC.jsx)(hC, {
                                  initialParameters: DC.parameters
                                });
                              case "gravityBar":
                                return (0, KC.jsx)(kC, {
                                  initialParameters: DC.parameters
                                });
                              case "precisionBar":
                                return (0, KC.jsx)(rC, {
                                  initialParameters: DC.parameters
                                });
                              case "rhythmClick":
                                return (0, KC.jsx)(yC, {
                                  initialParameters: DC.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const XC = (0, oC.memo)((function() {
                            const [CC, DC] = (0, oC.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, aC.h)("qteStateUpdated", (CC => {
                              DC(CC)
                            })), CC.isActive && CC.type ? (0, KC.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, KC.jsx)(iC, {
                                qte: CC
                              })
                            }) : null
                          }))
                        }, 5903: (CC, DC, lC) => {
                          lC.d(DC, {
                            b: () => KC,
                            f: () => LC
                          });
                          var oC = lC(81),
                            aC = lC(1450),
                            PC = lC(5907);
                          const AC = {
                              getState: () => PC.e.getCurrentState(),
                              onFrame: aC.K
                            },
                            KC = (0, oC.createContext)(AC);

                          function LC() {
                            return (0, oC.useContext)(KC)
                          }
                        }, 5975: (CC, DC, lC) => {
                          lC.d(DC, {
                            c: () => MC,
                            g: () => dC
                          });
                          var oC = lC(5977),
                            aC = lC(368);
                          const PC = 120,
                            AC = 260,
                            KC = 1.15,
                            LC = 1.2,
                            vC = 2,
                            bC = 1.08,
                            cC = .8,
                            hC = .95,
                            kC = 8,
                            QC = "[\"')\\]\u300d\u300f\uff09]*",
                            rC = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${QC}$`),
                            yC = new RegExp(`[?\uff1f]${QC}$`),
                            iC = new RegExp(`[!\uff01]${QC}$`),
                            XC = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            RC = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            EC = new RegExp(`[${RC}]`),
                            xC = new RegExp(`[${RC}]|[^${RC}]+`, "g"),
                            nC = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function wC(CC) {
                            let DC = 2166136261;
                            for (let lC = 0; lC < CC.length; lC++) DC ^= CC.charCodeAt(lC), DC = Math.imul(DC, 16777619);
                            return (DC >>> 0) / 4294967295 * 2 - 1
                          }

                          function uC(CC) {
                            var DC;
                            if (EC.test(CC)) return 1;
                            const lC = CC.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              oC = lC.replace(/[^0-9]/g, "");
                            if (oC.length > 0 && !/\p{L}/u.test(lC)) return Math.min(oC.length, 4);
                            const aC = null !== (DC = lC.match(nC)) && void 0 !== DC ? DC : [];
                            if (0 === aC.length) {
                              var PC, AC;
                              const CC = null !== (PC = null === (AC = lC.match(/\p{L}/gu)) || void 0 === AC ? void 0 : AC.length) && void 0 !== PC ? PC : 0;
                              return 0 === CC ? 0 : Math.min(Math.max(1, Math.round(CC / 2.5)), kC)
                            }
                            const KC = lC.replace(/[^\p{L}]/gu, ""),
                              LC = aC.length > 1 && "e" === aC.at(-1) && KC.endsWith("e") && !KC.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(CC.replace(/[^\p{L}]/gu, ""));
                            return Math.min(aC.length - (LC ? 1 : 0), kC)
                          }

                          function jC(CC) {
                            return CC.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function SC(CC) {
                            const DC = CC.replace(/[^\p{L}]/gu, "");
                            return DC.length >= 2 && DC === DC.toUpperCase() && DC !== DC.toLowerCase()
                          }

                          function BC(CC, DC) {
                            var lC;
                            const kC = DC && (0, oC.h)(DC),
                              QC = null !== (lC = null === kC || void 0 === kC ? void 0 : kC.syllableMs) && void 0 !== lC ? lC : oC.b,
                              RC = function(CC) {
                                const DC = [];
                                for (const oC of (0, aC.fc)(CC))
                                  if ("string" === typeof oC)
                                    for (const CC of oC.split(/(\s+)/)) {
                                      if ("" === CC) continue;
                                      if (/^\s+$/.test(CC)) {
                                        DC.push({
                                          kind: "space",
                                          text: CC
                                        });
                                        continue
                                      }
                                      if (!EC.test(CC)) {
                                        DC.push({
                                          kind: "word",
                                          text: CC,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let oC = !0;
                                      for (const aC of null !== (lC = CC.match(xC)) && void 0 !== lC ? lC : []) {
                                        var lC;
                                        const CC = DC.at(-1);
                                        oC || "word" !== (null === CC || void 0 === CC ? void 0 : CC.kind) || EC.test(aC) || /[\p{L}\p{N}]/u.test(aC) ? (oC || DC.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), DC.push({
                                          kind: "word",
                                          text: aC,
                                          delayMs: 0
                                        }), oC = !1) : CC.text += aC
                                      }
                                    } else DC.push({
                                      kind: "icon",
                                      text: oC.icon,
                                      delayMs: 0
                                    });
                                return DC
                              }(CC),
                              nC = [];
                            let BC = [];
                            for (const oC of RC) "space" !== oC.kind && (BC.push(oC), rC.test(oC.text) && (nC.push(BC), BC = []));
                            nC.push(BC);
                            const sC = [];
                            let ZC = 0;
                            for (const oC of nC) {
                              var UC, TC;
                              const CC = null !== (UC = null === (TC = oC.at(-1)) || void 0 === TC ? void 0 : TC.text) && void 0 !== UC ? UC : "",
                                DC = yC.test(CC),
                                lC = iC.test(CC),
                                aC = oC.map((CC => "word" === CC.kind ? uC(CC.text) : 1)),
                                RC = aC.findLastIndex((CC => CC > 0));
                              for (const [yC, iC] of oC.entries()) {
                                const CC = "word" === iC.kind,
                                  oC = aC[yC];
                                iC.delayMs = ZC;
                                for (let aC = 0; kC && aC < oC; aC++) {
                                  const {
                                    intonation: PC
                                  } = kC;
                                  let AC = RC > 0 ? -PC.declineSemitones * (yC / RC) : 0;
                                  AC += wC(`${jC(iC.text)}|${aC}`) * PC.variationSemitones;
                                  const rC = Math.min(1, PC.variationSemitones);
                                  let XC = kC.glideSemitones,
                                    EC = 1;
                                  lC && (AC += PC.exclaimLiftSemitones, EC *= KC), DC && yC === RC && (AC += PC.questionRiseSemitones * (oC > 1 ? .5 + .5 * aC / (oC - 1) : 1), aC === oC - 1 && (XC = Math.abs(XC) + PC.questionRiseSemitones / 2)), CC && SC(iC.text) && (AC += vC * rC, EC *= LC), oC > 1 && 0 === aC && (AC += cC * rC, EC *= bC), sC.push({
                                    atMs: ZC + aC * QC,
                                    semitones: AC,
                                    glideSemitones: XC,
                                    durationMs: aC < oC - 1 ? Math.min(kC.durationMs, QC * hC) : kC.durationMs,
                                    level: EC
                                  })
                                }
                                ZC += oC * QC + (rC.test(iC.text) ? AC : XC.test(iC.text) ? PC : 0)
                              }
                            }
                            return {
                              pieces: RC.map((CC => "space" === CC.kind ? CC : "icon" === CC.kind ? {
                                kind: "icon",
                                icon: CC.text,
                                delayMs: CC.delayMs
                              } : {
                                kind: "word",
                                text: CC.text,
                                delayMs: CC.delayMs
                              })),
                              blips: sC
                            }
                          }
                          var sC = lC(1312),
                            ZC = lC(1386),
                            UC = lC(2220);

                          function TC(CC) {
                            if ("string" === typeof CC) return CC;
                            const DC = ZC.e.get().getCurrentLanguageCode();
                            return (0, sC.t)(DC, CC.translationKey, (0, sC.s)(CC.params, UC.e.shown))
                          }

                          function dC(CC) {
                            const DC = void 0 === CC.voice ? null : (0, oC.l)(CC.voice),
                              lC = DC && (0, oC.h)(DC);
                            return {
                              plan: BC(TC(CC.line), lC),
                              synth: lC
                            }
                          }

                          function MC(CC) {
                            const DC = [];
                            let lC = [];
                            for (const [aC, PC] of CC.entries()) {
                              var oC;
                              "space" === PC.kind && (" " !== PC.text || "icon" !== (null === (oC = CC[aC + 1]) || void 0 === oC ? void 0 : oC.kind)) ? (lC.length > 0 && DC.push(lC), DC.push([PC]), lC = []) : lC.push(PC)
                            }
                            return lC.length > 0 && DC.push(lC), DC
                          }
                        }, 5982: (CC, DC, lC) => {
                          lC.d(DC, {
                            c: () => bC,
                            d: () => cC
                          });
                          var oC = lC(5990),
                            aC = lC(22);
                          const PC = .25,
                            AC = .85,
                            KC = .02,
                            LC = .01;

                          function vC(CC, DC, lC, oC, aC, PC, KC) {
                            const {
                              waveform: LC,
                              pitchHz: vC,
                              attackMs: bC,
                              releaseMs: cC,
                              lowpassHz: hC
                            } = lC, kC = aC + oC.durationMs / 1e3, QC = vC * 2 ** (oC.semitones / 12), rC = CC.createOscillator();
                            rC.type = LC, rC.frequency.setValueAtTime(QC, aC), rC.frequency.exponentialRampToValueAtTime(QC * 2 ** (oC.glideSemitones / 12), kC);
                            const yC = aC + Math.min(bC, oC.durationMs) / 1e3,
                              iC = CC.createGain();
                            iC.gain.setValueAtTime(0, aC), iC.gain.linearRampToValueAtTime(PC, yC), iC.gain.linearRampToValueAtTime(PC * AC, Math.max(yC, kC - cC / 1e3)), iC.gain.linearRampToValueAtTime(0, kC);
                            const XC = [rC];
                            if (null !== hC) {
                              const DC = CC.createBiquadFilter();
                              DC.type = "lowpass", DC.frequency.value = hC, XC.push(DC)
                            }
                            XC.push(iC, DC);
                            for (let AC = 1; AC < XC.length; AC++) XC[AC - 1].connect(XC[AC]);
                            return rC.onended = () => {
                              for (const CC of XC.slice(0, -1)) CC.disconnect();
                              KC()
                            }, rC.start(aC), rC.stop(kC), rC
                          }

                          function bC(CC, DC, lC, oC, aC, AC) {
                            if (0 === oC.length) return AC(), () => {};
                            const bC = PC * lC.volume * aC,
                              cC = CC.createGain();
                            cC.connect(DC);
                            const hC = CC.currentTime + KC,
                              kC = new Set;
                            for (const PC of oC) {
                              const DC = vC(CC, cC, lC, PC, hC + PC.atMs / 1e3, bC * PC.level, (() => {
                                kC.delete(DC), 0 === kC.size && (cC.disconnect(), AC())
                              }));
                              kC.add(DC)
                            }
                            return () => {
                              const DC = CC.currentTime;
                              cC.gain.setTargetAtTime(0, DC, LC);
                              for (const CC of kC) try {
                                CC.stop(DC + 5 * LC)
                              } catch {}
                            }
                          }

                          function cC(CC, DC) {
                            var lC;
                            const PC = oC.Howler.ctx,
                              AC = oC.Howler.masterGain;
                            if (!PC || !AC || !aC.e.get("soundOnFromAd")) return () => {};
                            const KC = oC.Howler;
                            return null === (lC = KC._autoResume) || void 0 === lC || lC.call(KC), bC(PC, AC, CC, DC, aC.e.get("soundVolume"), (() => {
                              var CC;
                              null === (CC = KC._autoSuspend) || void 0 === CC || CC.call(KC)
                            }))
                          }
                        }, 5962: (CC, DC, lC) => {
                          lC.d(DC, {
                            d: () => KC,
                            f: () => aC,
                            h: () => LC,
                            l: () => AC,
                            o: () => PC
                          });
                          var oC = lC(5956);
                          const aC = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            PC = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            AC = `${oC.j} lists every page of the Bloxd Code API docs.`;

                          function KC(CC, DC) {
                            return `${CC.url}${encodeURIComponent(DC.toWellFormed())}`
                          }

                          function LC(CC) {
                            const DC = KC(aC, CC);
                            return DC.length <= 3e4 ? {
                              url: DC,
                              sendsPrompt: !0
                            } : {
                              url: new URL(aC.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 5990: (CC, DC, lC) => {
                          lC.r(DC), lC.d(DC, {
                            Howl: () => aC.Howl,
                            Howler: () => aC.Howler,
                            musicOutput: () => yC,
                            readyAudioContext: () => iC
                          });
                          var oC, aC = lC(5998),
                            PC = lC(4928),
                            AC = lC(5717);
                          const KC = aC.Howler;

                          function LC() {
                            var CC, DC;
                            if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
                            const lC = navigator.audioSession;
                            let oC;
                            "auto" === (null === lC || void 0 === lC ? void 0 : lC.type) && (lC.type = "ambient");
                            try {
                              oC = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const aC = oC.createGain();
                            aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
                          }
                          KC._mobileUnloaded = !0;
                          const vC = KC.volume.bind(aC.Howler);
                          KC.volume = function() {
                            return LC(), vC(...arguments)
                          };
                          const bC = KC.mute.bind(aC.Howler);
                          KC.mute = CC => (LC(), bC(CC));
                          const cC = aC.Howl.prototype,
                            hC = cC.init;

                          function kC() {
                            for (; KC._html5AudioPool.length < KC.html5PoolSize;) {
                              const CC = new Audio;
                              CC._unlocked = !0, KC._releaseHtml5Audio(CC)
                            }
                            for (const DC of KC._howls)
                              if (!DC._webAudio)
                                for (const lC of DC._getSoundIds()) {
                                  var CC;
                                  const oC = null === (CC = DC._soundById(lC)) || void 0 === CC ? void 0 : CC._node;
                                  oC && !oC._unlocked && (oC._unlocked = !0, oC.load())
                                }
                          }
                          cC.init = function(CC) {
                            return LC(), hC.call(this, CC)
                          }, (0, AC.f)() && (KC._unlockAudio = () => {
                            const CC = KC.ctx;
                            if (KC._audioUnlocked || !CC) return;
                            KC.autoUnlock = !1;
                            const DC = CC.createBuffer(1, 1, 22050);
                            KC._scratchBuffer = DC;
                            const lC = new AbortController;
                            let oC = "afterPaint";
                            const aC = () => {
                                var oC;
                                if (KC._audioUnlocked) return;
                                null === (oC = KC._autoResume) || void 0 === oC || oC.call(KC);
                                const aC = CC.createBufferSource();
                                aC.buffer = DC, aC.connect(CC.destination), aC.start(0), CC.resume().catch((() => {})), aC.onended = () => {
                                  aC.disconnect(0), KC._audioUnlocked = !0, lC.abort();
                                  for (const CC of KC._howls) CC._emit("unlock")
                                }
                              },
                              LC = () => {
                                kC(), aC()
                              },
                              vC = DC => {
                                if (kC(), "inTap" === oC) {
                                  if ("running" === CC.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aC()
                                } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
                                  oC = "inTap", aC()
                                })))
                              };
                            for (const PC of ["touchstart", "touchend"]) document.addEventListener(PC, LC, {
                              capture: !0,
                              signal: lC.signal
                            });
                            for (const PC of AC.b) document.addEventListener(PC, vC, {
                              capture: !0,
                              signal: lC.signal
                            })
                          });
                          let QC = 0;
                          const rC = null === (oC = KC._autoSuspend) || void 0 === oC ? void 0 : oC.bind(aC.Howler);

                          function yC() {
                            iC();
                            const {
                              ctx: CC,
                              masterGain: DC
                            } = KC;
                            return CC && DC ? {
                              ctx: CC,
                              destination: DC,
                              holdAwake: CC => {
                                var DC, lC;
                                (QC += CC ? 1 : -1, CC) ? null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC): null === (lC = KC._autoSuspend) || void 0 === lC || lC.call(KC)
                              },
                              wake: () => {
                                var DC;
                                "running" !== CC.state && (null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC), CC.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function iC() {
                            var CC;
                            (KC.volume(), KC.ctx && KC.autoUnlock) && (null === (CC = KC._unlockAudio) || void 0 === CC || CC.call(KC))
                          }
                          rC && (KC._autoSuspend = () => QC > 0 ? aC.Howler : rC())
                        }, 6006: (CC, DC, lC) => {
                          function oC(CC) {
                            return {
                              notAfter: CC
                            }
                          }
                          lC.d(DC, {
                            B: () => cC,
                            b: () => LC,
                            e: () => vC,
                            i: () => KC,
                            l: () => oC,
                            o: () => aC,
                            r: () => PC,
                            v: () => AC,
                            y: () => bC
                          });
                          const aC = oC("\\w$."),
                            PC = oC("\\w.,");

                          function AC(CC) {
                            return DC => LC(DC, CC)
                          }

                          function KC(CC) {
                            return DC => !CC.test(DC.input.slice(0, DC.index))
                          }

                          function LC(CC, DC) {
                            return CC.index > 0 && new RegExp(`[${DC}]`).test(CC.input[CC.index - 1])
                          }

                          function vC(CC, DC, lC) {
                            return function(CC) {
                              return void 0 !== CC && "function" !== typeof CC
                            }(lC) ? function(CC, DC, lC) {
                              const oC = DC.flags.replace(/[gy]/g, ""),
                                aC = new RegExp(`[^${lC}](?:${DC.source})`, `${oC}g`),
                                PC = [],
                                AC = lC => {
                                  const oC = lC.index + lC[0].length;
                                  return ("" === lC[0] ? hC(CC, DC, oC) : oC) - 1
                                },
                                KC = new RegExp(`(?:${DC.source})`, `${oC}y`).exec(CC);
                              if (KC) {
                                if (PC.push(KC), !DC.global) return PC;
                                aC.lastIndex = AC(KC)
                              }
                              for (let LC = aC.exec(CC); LC; LC = aC.exec(CC)) {
                                const lC = hC(CC, DC, LC.index) - LC.index;
                                if (LC[0] = LC[0].slice(lC), LC.index += lC, PC.push(LC), !DC.global) break;
                                aC.lastIndex = AC(LC)
                              }
                              return PC
                            }(CC, DC, lC.notAfter) : function(CC, DC, lC) {
                              const oC = new RegExp(DC.source, `${DC.flags.replace(/[gy]/g,"")}g`),
                                aC = [];
                              for (let PC = oC.exec(CC); PC; PC = oC.exec(CC))
                                if (!lC || lC(PC)) {
                                  if (aC.push(PC), !DC.global) break;
                                  "" === PC[0] && (oC.lastIndex = hC(CC, DC, oC.lastIndex))
                                } else oC.lastIndex = hC(CC, DC, PC.index);
                              return aC
                            }(CC, DC, lC)
                          }

                          function bC(CC, DC, lC, oC) {
                            let aC = "",
                              PC = 0;
                            for (const AC of vC(CC, DC, lC)) aC += CC.slice(PC, AC.index) + oC(AC), PC = AC.index + AC[0].length;
                            return aC + CC.slice(PC)
                          }

                          function cC(CC, DC, lC) {
                            const oC = [];
                            let aC = 0;
                            for (const PC of vC(CC, DC, lC)) oC.push(CC.slice(aC, PC.index)), aC = PC.index + PC[0].length;
                            return [...oC, CC.slice(aC)]
                          }

                          function hC(CC, DC, lC) {
                            var oC;
                            return lC + (DC.unicode && (null !== (oC = CC.codePointAt(lC)) && void 0 !== oC ? oC : 0) > 65535 ? 2 : 1)
                          }
                        }, 5956: (CC, DC, lC) => {
                          lC.d(DC, {
                            A: () => kC,
                            c: () => aC,
                            f: () => LC,
                            g: () => PC,
                            j: () => AC,
                            n: () => KC,
                            q: () => yC,
                            s: () => bC,
                            w: () => cC,
                            z: () => rC
                          });
                          var oC = lC(1844);
                          const aC = 24e3,
                            PC = "/docs/llms.txt",
                            AC = `${oC.d}${PC}`,
                            KC = "/llms.txt",
                            LC = "/docs/llms-full.txt";

                          function vC(CC) {
                            return CC || "index"
                          }

                          function bC(CC) {
                            return `/docs/${vC(CC)}.md`
                          }

                          function cC(CC, DC) {
                            return `/docs/${vC(CC)}/${DC+1}.md`
                          }
                          const hC = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function kC(CC) {
                            const DC = hC.exec(CC);
                            return null === DC ? null : {
                              name: DC[1],
                              part: void 0 === DC[2] ? null : Number(DC[2])
                            }
                          }
                          const QC = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function rC(CC) {
                            const DC = QC.exec(CC);
                            if (null === DC) return null;
                            const [, lC = "", oC] = DC;
                            return void 0 === oC ? bC(lC) : cC(lC, Number(oC) - 1)
                          }

                          function yC(CC) {
                            return `/docsHtml/${vC(CC)}.html`
                          }
                        }, 5977: (CC, DC, lC) => {
                          lC.d(DC, {
                            b: () => aC,
                            d: () => oC,
                            g: () => PC,
                            h: () => LC,
                            l: () => AC
                          });
                          const oC = ["sine", "triangle", "square", "sawtooth"],
                            aC = 55,
                            PC = {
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

                          function AC(CC) {
                            return "string" !== typeof CC ? CC : Object.hasOwn(PC, CC) ? PC[CC] : null
                          }

                          function KC(CC, DC, lC) {
                            return Math.min(lC, Math.max(DC, CC))
                          }

                          function LC(CC) {
                            const DC = KC(CC.durationMs, 10, 500),
                              lC = KC(CC.attackMs, 0, DC),
                              {
                                intonation: aC
                              } = CC;
                            return {
                              waveform: oC.includes(CC.waveform) ? CC.waveform : "sine",
                              pitchHz: KC(CC.pitchHz, 20, 4e3),
                              glideSemitones: KC(CC.glideSemitones, -24, 24),
                              durationMs: DC,
                              attackMs: lC,
                              releaseMs: KC(CC.releaseMs, 0, DC - lC),
                              lowpassHz: null === CC.lowpassHz ? null : KC(CC.lowpassHz, 20, 2e4),
                              volume: KC(CC.volume, 0, 2),
                              intonation: {
                                variationSemitones: KC(aC.variationSemitones, 0, 6),
                                declineSemitones: KC(aC.declineSemitones, 0, 12),
                                questionRiseSemitones: KC(aC.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: KC(aC.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: KC(CC.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const CC in modules) Object.freeze(modules[CC]);