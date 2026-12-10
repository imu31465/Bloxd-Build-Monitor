export const id = 107;
export const ids = [107, 123];
export const modules = {
    7261: (NN, nN, eN) => {
      eN.d(nN, {
        d: () => TN,
        f: () => hN
      });
      var tN = eN(1354),
        ON = eN.n(tN),
        VN = eN(77),
        uN = eN(1441),
        KN = eN(7265),
        HN = eN(2386),
        FN = eN(4004),
        fN = eN(7273),
        rN = eN(1521);
      const dN = new WeakMap;
      let LN = 0;

      function BN(NN) {
        let nN = dN.get(NN);
        return void 0 === nN && (nN = LN++, dN.set(NN, nN)), nN
      }

      function jN(NN) {
        let {
          piece: nN
        } = NN;
        return "space" === nN.kind ? (0, rN.jsx)(rN.Fragment, {
          children: nN.text
        }) : (0, rN.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${nN.delayMs}ms`
          },
          children: (0, rN.jsx)(KN.d, {
            text: "icon" === nN.kind ? `[[${nN.icon}]]` : nN.text
          })
        })
      }

      function TN(NN) {
        let {
          display: nN
        } = NN;
        const {
          selectedLanguage: eN
        } = (0, uN.D)(), tN = (0, VN.useMemo)((() => (0, fN.c)((0, fN.e)(nN).plan.pieces)), [nN, eN.code]);
        return (0, rN.jsxs)("div", {
          className: ON()("Dialogue", {
            DialogueAnimateIn: !1 !== nN.animateIn
          }),
          children: [nN.speakerName && (0, rN.jsx)(HN.b, {
            text: nN.speakerName,
            className: "DialogueSpeaker"
          }), (0, rN.jsx)("p", {
            className: "DialogueLine",
            children: tN.map(((NN, nN) => 1 === NN.length && "space" === NN[0].kind ? NN[0].text : (0, rN.jsx)("span", {
              className: "DialogueGlue",
              children: NN.map(((NN, nN) => (0, rN.jsx)(jN, {
                piece: NN
              }, nN)))
            }, nN)))
          })]
        })
      }
      const hN = (0, VN.memo)((function() {
        const NN = (0, FN.k)("dialogue");
        return (0, rN.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: NN && (0, rN.jsx)(TN, {
            display: NN
          }, BN(NN))
        })
      }))
    },
    7124: (NN, nN, eN) => {
        eN.r(nN), eN.d(nN, {
          default: () => eu
        });
        var tN = eN(77),
          ON = eN(1354),
          VN = eN.n(ON),
          uN = eN(1880),
          KN = eN(1886),
          HN = eN(21),
          FN = eN(99),
          fN = eN(7127),
          rN = eN(7140),
          dN = eN(7149),
          LN = eN(4955),
          BN = eN(1521);
        const jN = "/textures/docs/icons";

        function TN(NN) {
          let {
            name: nN,
            isTinted: eN,
            className: tN,
            style: ON
          } = NN;
          const uN = `${jN}/${nN}.png`;
          return eN ? (0, BN.jsxs)("span", {
            className: VN()("DocsPixelIcon", "Tinted", tN),
            "aria-hidden": "true",
            style: ON,
            children: [(0, BN.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${uN}")`,
                WebkitMaskImage: `url("${uN}")`
              }
            }), (0, BN.jsx)("img", {
              src: uN,
              alt: ""
            })]
          }) : (0, BN.jsx)("img", {
            className: VN()("DocsPixelIcon", tN),
            src: uN,
            alt: "",
            "aria-hidden": "true",
            style: ON
          })
        }
        const hN = 1500;

        function RN() {
          const [NN, nN] = (0, tN.useState)(null);
          (0, tN.useEffect)((() => {
            if (null === NN) return;
            const eN = setTimeout((() => {
              nN(null)
            }), hN);
            return () => {
              clearTimeout(eN)
            }
          }), [NN]);
          return [NN, NN => {
            (0, LN.d)(NN).then((() => {
              nN({
                text: NN,
                failed: !1
              })
            }), (eN => {
              console.error("Could not copy to the clipboard", eN), nN({
                text: NN,
                failed: !0
              })
            }))
          }]
        }

        function XN(NN) {
          let {
            text: nN,
            label: eN,
            className: tN
          } = NN;
          const [ON, uN] = RN(), KN = !1 === (null === ON || void 0 === ON ? void 0 : ON.failed);
          return (0, BN.jsxs)("button", {
            type: "button",
            className: VN()("DocsCopyButton", tN, {
              Copied: KN
            }),
            title: "Copy to clipboard",
            "aria-label": eN ? void 0 : `Copy ${nN}`,
            onClick: NN => {
              NN.stopPropagation(), uN(nN)
            },
            children: [(0, BN.jsx)(TN, {
              name: KN ? "check" : "copy"
            }), eN && (0, BN.jsx)("span", {
              children: KN ? "Copied" : null !== ON && void 0 !== ON && ON.failed ? "Copy failed" : eN
            })]
          })
        }
        fN.c.registerLanguage("javascript", rN.e), fN.c.registerLanguage("typescript", dN.d);
        const YN = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          gN = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          JN = 24;

        function iN(NN) {
          let {
            code: nN,
            lang: eN,
            compact: ON = !1
          } = NN;
          const uN = (0, tN.useMemo)((() => function(NN, nN) {
              const eN = YN[nN];
              return eN ? fN.c.highlight(NN, {
                language: eN
              }).value : NN.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(nN, eN)), [nN, eN]),
            KN = nN.split("\n").length,
            HN = !ON && KN > JN + 6,
            [FN, rN] = (0, tN.useState)(!1),
            dN = YN[eN];
          return (0, BN.jsxs)("div", {
            className: VN()("DocsCodeBlock", {
              Compact: ON,
              Collapsed: HN && !FN
            }),
            children: [!ON && (0, BN.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, BN.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: dN ? gN[dN] : "Text"
              }), (0, BN.jsx)(XN, {
                text: nN,
                label: "Copy"
              })]
            }), (0, BN.jsx)("pre", {
              children: (0, BN.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: uN
                }
              })
            }), HN && (0, BN.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": FN,
              onClick: () => {
                rN(!FN)
              },
              children: [(0, BN.jsx)(TN, {
                name: FN ? "chevron-up" : "chevron-down"
              }), FN ? "Show less" : `Show all ${KN} lines`]
            })]
          })
        }
        var wN = eN(7171);
        var ZN = eN(7158);
        const bN = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function GN(NN) {
          const nN = new Map;
          let eN, tN = [],
            ON = !1;
          const VN = () => {
            eN && nN.set(eN.name, eN.lines.join("\n").trimEnd())
          };
          for (const uN of NN.split("\n")) {
            const NN = uN.match(bN);
            ON || uN.startsWith("/*") ? (ON || (VN(), eN = void 0), tN.push(uN), ON = !uN.includes("*/")) : NN ? (VN(), eN = {
              name: NN[1],
              lines: [...tN, uN]
            }, tN = []) : eN && (uN.startsWith(" ") || uN.startsWith("\t") || /^[}\])|]/.test(uN)) ? eN.lines.push(uN) : eN && "" !== uN.trim() && (VN(), eN = void 0)
          }
          return VN(), nN
        }

        function sN(NN) {
          return "methods" === NN || "callbacks" === NN || "settings" === NN
        }
        const cN = {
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
              setterSnippet: (NN, nN) => `api.setClientOption(playerId, "${NN}", ${nN})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (NN, nN) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${NN}", ${nN})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (NN, nN) => `api.setMobSetting(mobId, "${NN}", ${nN})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (NN, nN) => `api.setVehicleSetting(vehicleId, "${NN}", ${nN})`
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
          oN = {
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

        function yN(NN) {
          return NN.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function CN(NN) {
          let nN = !1;
          return NN.split("\n").map((NN => (NN.startsWith("```") && (nN = !nN), !nN && /^#{3,} /.test(NN) ? NN.slice(1) : NN))).join("\n")
        }

        function MN(NN) {
          return "readme" === NN ? "getting-started" : yN(NN)
        }
        const DN = "## Glossary of Referenced Types";
        const pN = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...ZN.b.flatMap((NN => {
            const nN = {
              id: NN.id,
              slug: MN(NN.id),
              title: NN.title,
              markdown: NN.content,
              ...cN[NN.id]
            };
            if ("readme" === NN.id) return function(NN) {
              const nN = NN.markdown.indexOf(DN),
                eN = NN.markdown.indexOf("\n```", nN),
                tN = NN.markdown.indexOf("\n```", eN + 1);
              if (-1 === nN || -1 === eN || -1 === tN) throw new Error(`Getting started has no "${DN}" section with a code block`);
              const ON = NN.markdown.slice(nN + 31, eN).trim(),
                VN = [...GN(NN.markdown.slice(NN.markdown.indexOf("\n", eN + 1) + 1, tN))].map((NN => {
                  let [nN, eN] = NN;
                  return `## ${nN}\n\n\`\`\`ts\n${eN}\n\`\`\`\n`
                })),
                uN = NN.markdown.slice(NN.markdown.indexOf("\n", tN + 1) + 1);
              return [{
                ...NN,
                markdown: `${NN.markdown.slice(0,nN)}${uN}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${ON}\n\n${VN.join("\n")}`
              }]
            }(nN);
            if ("howTo" === NN.id) {
              const {
                parent: NN,
                guides: eN
              } = function(NN) {
                const [nN, ...eN] = NN.markdown.split(/^(?=## )/m), tN = [nN], ON = [];
                for (const uN of eN) {
                  var VN;
                  const nN = uN.indexOf("\n"),
                    eN = uN.slice(3, nN).trim(),
                    KN = uN.slice(nN + 1);
                  if (!KN.includes("```")) {
                    tN.push(uN);
                    continue
                  }
                  const HN = null !== (VN = oN[eN]) && void 0 !== VN ? VN : {
                    icon: "lightbulb",
                    summary: `How to use ${eN.toLowerCase()} in World Code.`
                  };
                  ON.push({
                    id: `${NN.id}${eN.split(/[^A-Za-z0-9]+/).map((NN=>NN.charAt(0).toUpperCase()+NN.slice(1))).join("")}`,
                    slug: `${NN.slug}-${yN(eN)}`,
                    title: eN,
                    layout: "article",
                    sourceAnchor: (0, wN.p)(eN),
                    markdown: `# ${eN}\n\n${CN(KN)}`,
                    ...HN
                  })
                }
                return {
                  parent: {
                    ...NN,
                    markdown: tN.join(""),
                    childPageIds: ON.map((NN => NN.id))
                  },
                  guides: ON
                }
              }(nN);
              return [NN, ...eN]
            }
            return [nN]
          }))],
          vN = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...pN.filter((NN => void 0 !== NN.sourceAnchor)).map((NN => NN.id))]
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

        function IN(NN) {
          return pN.find((nN => nN.id === NN))
        }
        const SN = new Map;

        function kN(NN) {
          let nN = SN.get(NN.id);
          return nN || (nN = (0, wN.u)(NN.markdown, "changelog" === NN.layout ? 3 : 2), SN.set(NN.id, nN)), nN
        }

        function UN(NN, nN) {
          return kN(NN).sections.some((NN => NN.heading.anchor === nN || NN.blocks.some((NN => "heading" === NN.kind && NN.anchor === nN))))
        }

        function QN(NN) {
          const [nN, ...eN] = NN.replace(/^#/, "").split("-"), tN = pN.find((NN => NN.id === nN));
          if (!tN) return null;
          const ON = eN.length > 0 ? (0, wN.p)(eN.join("-")) : "";
          for (const uN of null !== (VN = tN.childPageIds) && void 0 !== VN ? VN : []) {
            var VN;
            const NN = IN(uN);
            if (NN.sourceAnchor === ON) return {
              page: NN,
              anchor: ""
            };
            if (UN(NN, ON)) return {
              page: NN,
              anchor: ON
            }
          }
          return {
            page: tN,
            anchor: ON
          }
        }
        const lN = {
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

        function xN(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const tN = nN.slug ? `${NN}/${nN.slug}` : NN;
          return eN ? `${tN}#${eN}` : tN
        }
        var aN = eN(7179);
        const PN = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          EN = new Set(["GameApi", "Console", "_TypeOf"]),
          mN = 4;

        function WN(NN) {
          let nN = NN.length;
          for (; nN > 0 && "" === NN[nN - 1].trim();) nN--;
          return NN.slice(0, nN)
        }

        function zN(NN) {
          var nN;
          const eN = WN(NN);
          if (null === (nN = eN.at(-1)) || void 0 === nN || !nN.trimEnd().endsWith("*/")) return {
            lines: eN,
            doc: ""
          };
          const tN = eN.findLastIndex((NN => NN.startsWith("/**")));
          return -1 === tN ? {
            lines: eN,
            doc: ""
          } : {
            lines: WN(eN.slice(0, tN)),
            doc: eN.slice(tN).join("\n")
          }
        }

        function qN(NN) {
          var nN;
          const eN = NN.split("\n"),
            tN = eN.flatMap(((NN, nN) => PN.test(NN) ? [nN] : []));
          let ON = zN(eN.slice(0, null !== (nN = tN[0]) && void 0 !== nN ? nN : eN.length)).doc;
          return tN.map(((NN, nN) => {
            var VN;
            const uN = zN(eN.slice(NN, null !== (VN = tN[nN + 1]) && void 0 !== VN ? VN : eN.length)),
              KN = {
                name: eN[NN].match(PN)[1],
                doc: ON,
                lines: uN.lines
              };
            return ON = uN.doc, KN
          }))
        }

        function AN(NN) {
          var nN;
          const eN = NN.match(/^readonly \[([\s\S]*)\]$/);
          return eN ? null !== (nN = eN[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== nN ? nN : [] : null
        }

        function Nn(NN) {
          if (!NN.startsWith("{") || !NN.endsWith("}")) return null;
          const nN = {
              keys: [],
              values: []
            },
            eN = NN => {
              const eN = NN.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              eN && (nN.keys.push(eN[1].startsWith('"') ? eN[1] : `"${eN[1]}"`), nN.values.push(eN[2].trim()))
            };
          let tN = 0,
            ON = "";
          for (const VN of NN.slice(1, -1)) "{[(".includes(VN) ? tN++ : "}])".includes(VN) && tN--, ";" === VN && 0 === tN ? (eN(ON), ON = "") : ON += VN;
          return eN(ON), nN
        }

        function nn(NN) {
          return NN.length > mN ? `\n\t| ${NN.join("\n\t| ")}` : NN.join(" | ")
        }

        function en(NN, nN) {
          const eN = function(NN, nN) {
            return NN.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((NN, eN) => {
              var tN;
              const ON = null === (tN = nN.get(eN)) || void 0 === tN ? void 0 : tN.object;
              return ON ? nn(ON.values) : NN
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((NN, eN) => {
              var tN, ON;
              const VN = null === (tN = nN.get(eN)) || void 0 === tN || null === (ON = tN.object) || void 0 === ON ? void 0 : ON.values.map(AN);
              return null !== VN && void 0 !== VN && VN.every((NN => null !== NN)) ? nn([...new Set(VN.flat())]) : NN
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((NN, eN) => {
              var tN;
              const ON = null === (tN = nN.get(eN)) || void 0 === tN ? void 0 : tN.members;
              return ON ? nn(ON) : NN
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((NN, eN) => {
              var tN;
              const ON = null === (tN = nN.get(eN)) || void 0 === tN ? void 0 : tN.object;
              return ON ? nn(ON.keys) : NN
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((NN, eN) => {
              var tN, ON;
              return null !== (tN = null === (ON = nN.get(eN)) || void 0 === ON ? void 0 : ON.text) && void 0 !== tN ? tN : NN
            }))
          }(NN.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), nN);
          return [NN.doc, eN].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function tn(NN) {
          const nN = qN(NN),
            eN = function(NN) {
              const nN = new Map,
                eN = NN.find((NN => "_TypeOf" === NN.name));
              let tN = null;
              const ON = () => {
                if (tN) {
                  const NN = tN.lines.join("\n");
                  nN.set(tN.name, {
                    text: NN,
                    members: AN(NN),
                    object: Nn(NN)
                  })
                }
              };
              for (const VN of eN.lines.slice(1, -1)) {
                const NN = VN.match(/^\t([\w$]+): (.+)$/);
                NN ? (ON(), tN = {
                  name: NN[1],
                  lines: [NN[2]]
                }) : tN && tN.lines.push(VN.replace(/^\t/, ""))
              }
              return ON(), nN
            }(nN),
            tN = new Map;
          for (const ON of nN) EN.has(ON.name) || tN.has(ON.name) || tN.set(ON.name, en(ON, eN));
          return tN
        }
        let On, Vn, un;

        function Kn() {
          return Vn ??= function(NN) {
            const nN = qN(NN).find((NN => "GameApi" === NN.name)),
              eN = new Map,
              tN = nN.lines;
            for (let VN = 0; VN < tN.length; VN++) {
              var ON;
              if (!tN[VN].trimStart().startsWith("/**")) continue;
              const NN = VN;
              for (; VN < tN.length && !tN[VN].includes("*/");) VN++;
              const nN = null === (ON = tN[VN + 1]) || void 0 === ON ? void 0 : ON.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!nN) continue;
              let uN = null;
              const KN = [];
              let HN = "description",
                FN = !1;
              for (const eN of tN.slice(NN, VN + 1).join("\n").split("\n").map((NN => NN.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const NN = eN.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                NN ? (uN = NN[1].trim(), HN = "deprecation") : eN.startsWith("@") ? (HN = "otherTag", FN = !0) : "" === eN.trim() ? FN || (HN = "description", KN.push(eN)) : "deprecation" !== HN || /^[A-Z]/.test(eN.trim()) ? "otherTag" !== HN && (HN = "description", KN.push(eN)) : uN = `${uN} ${eN.trim()}`.trim()
              }
              eN.set(nN[1], {
                deprecation: uN,
                description: KN.join("\n").trim()
              })
            }
            return eN
          }(aN.default), Vn
        }

        function Hn() {
          if (!un) {
            un = new Map;
            for (const NN of pN) {
              const nN = (0, wN.s)(kN(NN)).flatMap((NN => NN.blocks));
              for (const NN of (0, wN.k)(nN))
                if ("ts" === NN.lang || "typescript" === NN.lang)
                  for (const [nN, eN] of GN(NN.code)) un.set(nN, eN)
            }
            for (const [NN, nN] of(On ??= tn(aN.default), On)) un.has(NN) || un.set(NN, nN)
          }
          return un
        }
        const Fn = {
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
        let fn;

        function rn() {
          if (!fn) {
            fn = new Map;
            for (const NN of pN)
              if (sN(NN.layout))
                for (const nN of kN(NN).sections) fn.has(nN.heading.text) || fn.set(nN.heading.text, {
                  pageId: NN.id,
                  anchor: nN.heading.anchor
                })
          }
          return fn
        }

        function dn(NN) {
          const nN = NN.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return nN ? rn().get(nN[1]) : void 0
        }
        var Ln = eN(1518);
        const Bn = (0, tN.createContext)("/docs"),
          jn = (0, tN.createContext)(null),
          Tn = (0, tN.createContext)(!1),
          hn = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Rn(NN) {
          const nN = NN.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return nN ? nN[1] : null
        }

        function Xn(NN) {
          let {
            colour: nN
          } = NN;
          return (0, BN.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: nN
            },
            "aria-hidden": "true"
          })
        }

        function Yn(NN) {
          const nN = [];
          let eN = 0;
          for (const tN of NN.matchAll(hn)) nN.push(NN.slice(eN, tN.index), (0, BN.jsx)(Xn, {
            colour: tN[0]
          }), tN[0]), eN = tN.index + tN[0].length;
          return nN.push(NN.slice(eN)), nN
        }

        function gn(NN) {
          let {
            href: nN,
            children: eN
          } = NN;
          const ON = (0, tN.useContext)(Bn);
          if (nN.startsWith("#")) {
            const NN = QN(nN);
            if (NN) return (0, BN.jsx)(uN.c, {
              to: xN(ON, NN.page, NN.anchor),
              children: (0, BN.jsx)(Tn.Provider, {
                value: !0,
                children: eN
              })
            })
          }
          return (0, BN.jsx)("a", {
            href: nN,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, BN.jsx)(Tn.Provider, {
              value: !0,
              children: eN
            })
          })
        }

        function Jn(NN) {
          let {
            code: nN
          } = NN;
          const eN = (0, tN.useContext)(Bn);
          if ((0, tN.useContext)(Tn)) return (0, BN.jsx)("code", {
            className: "DocsInlineCode",
            children: nN
          });
          if (Hn().has(nN)) return (0, BN.jsx)(Gn, {
            type: nN
          });
          const ON = dn(nN);
          if (ON) return (0, BN.jsx)(uN.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: xN(eN, IN(ON.pageId), ON.anchor),
            children: nN
          });
          const VN = Rn(nN);
          return (0, BN.jsxs)("code", {
            className: "DocsInlineCode",
            children: [VN && (0, BN.jsx)(Xn, {
              colour: VN
            }), nN]
          })
        }

        function wn(NN) {
          let {
            text: nN
          } = NN;
          const eN = [];
          let ON = 0;
          for (const tN of nN.matchAll(wN.d)) {
            tN.index > ON && eN.push(...Yn(nN.slice(ON, tN.index)));
            const [, NN, VN, uN, KN, HN] = tN;
            NN ? eN.push((0, BN.jsx)(Jn, {
              code: (0, wN.l)(NN, VN)
            })) : uN ? eN.push((0, BN.jsx)("strong", {
              children: (0, BN.jsx)(wn, {
                text: uN
              })
            })) : eN.push((0, BN.jsx)(gn, {
              href: HN,
              children: (0, BN.jsx)(wn, {
                text: KN
              })
            })), ON = tN.index + tN[0].length
          }
          return ON < nN.length && eN.push(...Yn(nN.slice(ON))), (0, BN.jsx)(BN.Fragment, {
            children: eN.map(((NN, nN) => (0, BN.jsx)(tN.Fragment, {
              children: NN
            }, nN)))
          })
        }
        const Zn = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          bn = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Gn(NN) {
          let {
            type: nN
          } = NN;
          const eN = Hn(),
            ON = [];
          for (const tN of nN.trim().matchAll(Zn)) {
            const [NN, nN, VN, uN, KN] = tN;
            nN ? ON.push((0, BN.jsx)("span", {
              className: "DocsTypeString",
              children: NN
            })) : VN && eN.has(VN) ? ON.push((0, BN.jsx)(Cn, {
              name: VN,
              definition: eN.get(VN)
            })) : VN ? ON.push((0, BN.jsx)("span", {
              className: bn.has(VN) ? "DocsTypeKeyword" : "DocsTypeName",
              children: NN
            })) : uN ? ON.push((0, BN.jsx)("span", {
              className: "DocsTypeNumber",
              children: NN
            })) : KN ? ON.push(" ") : ON.push((0, BN.jsx)("span", {
              className: "DocsTypePunctuation",
              children: NN
            }))
          }
          return (0, BN.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: ON.map(((NN, nN) => (0, BN.jsx)(tN.Fragment, {
              children: NN
            }, nN)))
          })
        }
        const sn = 480,
          cn = 6;
        let yn = 0;

        function Cn(NN) {
          let {
            name: nN,
            definition: eN
          } = NN;
          const ON = (0, tN.useContext)(Bn),
            VN = Fn[nN],
            KN = (0, tN.useRef)(null),
            HN = (0, tN.useRef)(null),
            fN = (0, tN.useRef)(null),
            [rN, dN] = (0, tN.useState)(!1),
            [LN, jN] = (0, tN.useState)(null),
            hN = (0, tN.useRef)(),
            RN = (0, tN.useContext)(jn),
            [XN] = (0, tN.useState)((() => "DocsTypePopover-" + yn++)),
            YN = () => {
              clearTimeout(hN.current), dN(!0)
            },
            gN = () => {
              clearTimeout(hN.current), hN.current = setTimeout((() => {
                dN(!1)
              }), 120)
            };
          return (0, tN.useEffect)((() => {
            if (!rN) return;
            const NN = NN => {
              if ("Escape" === NN.key) {
                var nN, eN;
                if (null !== (nN = HN.current) && void 0 !== nN && nN.contains(document.activeElement)) null === (eN = KN.current) || void 0 === eN || eN.focus();
                dN(!1)
              }
            };
            return document.addEventListener("keydown", NN), () => {
              document.removeEventListener("keydown", NN)
            }
          }), [rN]), (0, tN.useEffect)((() => () => {
            clearTimeout(hN.current)
          }), []), (0, tN.useLayoutEffect)((() => {
            if (!rN || !KN.current || !HN.current) return void jN(null);
            const NN = KN.current.getBoundingClientRect(),
              nN = HN.current.offsetHeight,
              eN = Math.min(sn, window.innerWidth - 32),
              tN = Math.min(Math.max(16, NN.left), window.innerWidth - eN - 16),
              ON = NN.bottom + cn + nN < window.innerHeight;
            jN({
              left: tN,
              top: ON ? NN.bottom + cn : Math.max(16, NN.top - cn - nN)
            })
          }), [rN]), (0, BN.jsxs)(BN.Fragment, {
            children: [(0, BN.jsx)("button", {
              type: "button",
              ref: KN,
              className: "DocsTypeLink",
              "aria-expanded": rN,
              "aria-describedby": rN ? XN : void 0,
              onMouseEnter: YN,
              onMouseLeave: gN,
              onFocus: YN,
              onBlur: gN,
              onKeyDown: NN => {
                "Tab" === NN.key && !NN.shiftKey && fN.current && (NN.preventDefault(), fN.current.focus())
              },
              onClick: YN,
              children: nN
            }), rN && (0, FN.createPortal)((0, BN.jsxs)("span", {
              ref: HN,
              id: XN,
              className: "DocsTypePopover",
              role: "tooltip",
              style: LN ? {
                left: LN.left,
                top: LN.top,
                maxWidth: sn
              } : {
                visibility: "hidden"
              },
              onMouseEnter: YN,
              onMouseLeave: gN,
              onFocus: YN,
              onBlur: gN,
              children: [(0, BN.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, BN.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: nN
                }), VN && (0, BN.jsxs)(uN.c, {
                  ref: fN,
                  className: "DocsTypePopoverLink",
                  to: xN(ON, IN(VN)),
                  onClick: () => {
                    dN(!1)
                  },
                  onKeyDown: NN => {
                    if ("Tab" === NN.key) {
                      var nN;
                      if (NN.preventDefault(), NN.shiftKey || !KN.current || ! function(NN, nN) {
                          const eN = [...document.querySelectorAll(Ln.c)],
                            tN = eN.slice(eN.indexOf(NN) + 1).find((NN => NN.getClientRects().length > 0 && !(null !== nN && void 0 !== nN && nN.contains(NN))));
                          return null === tN || void 0 === tN || tN.focus(), void 0 !== tN
                        }(KN.current, HN.current)) null === (nN = KN.current) || void 0 === nN || nN.focus();
                      NN.shiftKey || dN(!1)
                    }
                  },
                  children: [IN(VN).title, (0, BN.jsx)(TN, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, BN.jsx)(iN, {
                lang: "ts",
                code: eN,
                compact: !0
              })]
            }), null !== RN && void 0 !== RN ? RN : document.body)]
          })
        }
        var Mn = eN(888),
          Dn = eN(7184),
          pn = eN(7193),
          vn = eN(7200);
        const In = {
          progressBar: {
            vO: 30,
            IO: .075,
            SO: 5,
            kO: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            UO: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            lO: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            xO: !0,
            scale: 3,
            rotation: 15,
            aO: !1
          },
          gravityBar: {
            vO: 30,
            EO: .25,
            mO: 3,
            WO: .8,
            gravity: 1,
            zO: 1.5,
            qO: 8,
            AO: 4,
            kO: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            nV: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            tV: 5,
            OV: 1200,
            VV: .15,
            uV: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Sn = eN(435),
          kn = eN(2409);

        function Un(NN) {
          return NN.startsWith("fa-")
        }
        const Qn = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          xn = {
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

        function an(NN) {
          return "string" === typeof NN ? "text" : "entityName" in NN || "translationKey" in NN ? "other" : (0, Sn.Cb)(NN) ? "progressBar" : (0, Sn.Bb)(NN) ? "keyBinding" : "icon" in NN ? "icon" : "str" in NN && "string" === typeof NN.str ? "text" : "other"
        }
        const Pn = [{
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
          En = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Pn],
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
                options: kn.m
              },
              isRequired: !0
            }, ...Pn],
            other: []
          };

        function mn(NN) {
          return "string" === typeof NN ? {
            str: NN
          } : NN
        }

        function Wn(NN, nN) {
          let eN = mn(NN);
          for (const tN of nN) eN = eN && "object" === typeof eN ? eN[tN] : void 0;
          return eN
        }

        function zn(NN, nN, eN) {
          const tN = (NN, ON) => {
            var VN;
            const uN = nN[ON],
              KN = {
                ...NN
              };
            if (ON === nN.length - 1) return void 0 === eN ? delete KN[uN] : KN[uN] = eN, KN;
            const HN = tN(null !== (VN = NN[uN]) && void 0 !== VN ? VN : {}, ON + 1);
            return 0 === Object.keys(HN).length ? delete KN[uN] : KN[uN] = HN, KN
          };
          return function(NN) {
            const nN = Object.keys(NN);
            return "string" === typeof NN.str && 1 === nN.length ? NN.str : NN
          }(tN(mn(NN), 0))
        }

        function qn(NN, nN) {
          const eN = an(NN),
            tN = En[eN].find((NN => NN.path.join(".") === nN.join("."))),
            ON = null !== tN && void 0 !== tN && tN.isRequired && "other" !== eN ? Wn(xn[eN], nN) : void 0;
          return zn(NN, nN, ON)
        }

        function An(NN) {
          switch (an(NN)) {
            case "text":
              return String(Wn(NN, ["str"]));
            case "icon":
              return String(Wn(NN, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Wn(NN,["progress"])))}%`;
            case "keyBinding":
              return String(Wn(NN, ["action"]));
            case "other":
              return JSON.stringify(NN)
          }
        }
        const Ne = /^[A-Za-z_$][\w$]*$/;

        function ne(NN) {
          if (Array.isArray(NN)) return `[${NN.map(ne).join(", ")}]`;
          if (NN && "object" === typeof NN) {
            const nN = Object.entries(NN).map((NN => {
              let [nN, eN] = NN;
              return `${Ne.test(nN)?nN:JSON.stringify(nN)}: ${ne(eN)}`
            }));
            return 0 === nN.length ? "{}" : `{ ${nN.join(", ")} }`
          }
          return JSON.stringify(NN)
        }

        function ee(NN) {
          const nN = NN.map(ne),
            eN = `[${nN.join(", ")}]`;
          return eN.length <= 60 ? eN : `[\n${nN.map((NN=>`    ${NN},`)).join("\n")}\n]`
        }
        const te = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Oe(NN) {
          let nN = "";
          for (let ON = 0; ON < NN.length; ON++) {
            const VN = NN[ON];
            if ("\\" === VN) {
              var eN;
              const tN = null !== (eN = NN[ON + 1]) && void 0 !== eN ? eN : "";
              nN += "'" === tN ? "'" : VN + tN, ON++
            } else if ('"' === VN) nN += '\\"';
            else {
              var tN;
              nN += null !== (tN = te[VN]) && void 0 !== tN ? tN : VN
            }
          }
          return `"${nN}"`
        }

        function Ve(NN) {
          if ("string" === typeof NN) return !0;
          if (!NN || "object" !== typeof NN || Array.isArray(NN)) return !1;
          const nN = NN;
          return "ProgressBar" === nN.type ? "number" === typeof nN.progress : "StyledKeyBinding" === nN.type ? kn.m.includes(nN.action) : "string" === typeof nN.icon || "string" === typeof nN.str || "string" === typeof nN.entityName || "string" === typeof nN.translationKey
        }

        function ue(NN) {
          let nN;
          try {
            nN = function(NN) {
              let nN = "",
                eN = "",
                tN = 0;
              const ON = () => {
                nN += eN.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), eN = ""
              };
              for (; tN < NN.length;) {
                const VN = NN.slice(tN).search(/["'`]|\/\//);
                if (-1 === VN) {
                  eN += NN.slice(tN);
                  break
                }
                eN += NN.slice(tN, tN + VN);
                const uN = tN + VN,
                  KN = NN[uN];
                if ("/" === KN) {
                  const nN = NN.indexOf("\n", uN);
                  tN = -1 === nN ? NN.length : nN;
                  continue
                }
                if (ON(), "`" === KN) throw new Error("Use quotes rather than template strings.");
                let HN = uN + 1;
                for (; HN < NN.length && NN[HN] !== KN;) HN += "\\" === NN[HN] ? 2 : 1;
                if (HN >= NN.length) throw new Error("A string is missing its closing quote.");
                const FN = NN.slice(uN + 1, HN);
                nN += Oe(FN), tN = HN + 1
              }
              return ON(), JSON.parse(nN)
            }(NN.trim())
          } catch (tN) {
            return {
              parts: null,
              error: tN instanceof SyntaxError ? "This isn't a valid array yet." : tN.message
            }
          }
          if (!Array.isArray(nN)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const eN = nN.findIndex((NN => !Ve(NN)));
          return -1 !== eN ? {
            parts: null,
            error: `Part ${eN+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: nN,
            error: null
          }
        }
        const Ke = 1 / Mn.d.clientTicksPerSecond,
          He = 700,
          Fe = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          fe = {
            progressBar: In.progressBar.UO,
            timedClick: In.timedClick.icon,
            gravityBar: In.gravityBar.icon,
            precisionBar: In.precisionBar.icon,
            rhythmClick: In.rhythmClick.icon
          };

        function re(NN) {
          let {
            type: nN
          } = NN;
          const [eN, ON] = (0, tN.useState)("ready"), [uN, KN] = (0, tN.useState)(1), [HN, FN] = (0, tN.useState)(!0), fN = (0, tN.useRef)(null), rN = (0, tN.useRef)(null), dN = (0, tN.useRef)(null), LN = (0, tN.useRef)(new Set), jN = (0, tN.useRef)(!1), hN = fe[nN], RN = (0, tN.useMemo)((() => ({
            getState: () => {
              var NN, nN;
              return null !== (NN = null === (nN = dN.current) || void 0 === nN ? void 0 : nN.getState()) && void 0 !== NN ? NN : Fe
            },
            onFrame: NN => (LN.current.add(NN), () => {
              LN.current.delete(NN)
            })
          })), []);
          (0, tN.useEffect)((() => {
            const NN = fN.current,
              nN = rN.current;
            if (!NN || !nN) return;
            const eN = new ResizeObserver((() => {
              KN(NN.clientWidth / Math.max(1, nN.offsetWidth))
            }));
            return eN.observe(NN), () => {
              eN.disconnect()
            }
          }), []), (0, tN.useEffect)((() => {
            var NN;
            if ("playing" !== eN) return;
            let tN = !1;
            const VN = new vn.c[nN](In[nN], (NN => {
              tN = !0, FN(!1), ON(NN ? "succeeded" : "failed")
            }), (() => {}));
            dN.current = VN;
            let uN = 0,
              KN = performance.now(),
              HN = requestAnimationFrame((function NN(nN) {
                for (uN += Math.min(.25, (nN - KN) / 1e3), KN = nN; uN >= Ke && !tN;) uN -= Ke, VN.handleTick(Ke);
                for (const eN of LN.current) eN();
                tN || (HN = requestAnimationFrame(NN))
              }));
            return null === (NN = fN.current) || void 0 === NN || NN.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(HN), VN.tearDown(), dN.current = null, jN.current = !1
            }
          }), [eN, nN]), (0, tN.useEffect)((() => {
            if (HN) return;
            const NN = setTimeout((() => {
              FN(!0)
            }), He);
            return () => {
              clearTimeout(NN)
            }
          }), [HN]);
          const XN = NN => {
            var nN;
            "playing" === eN && jN.current !== NN && (jN.current = NN, null === (nN = dN.current) || void 0 === nN || nN.handleMouseInput(NN))
          };
          return (0, BN.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, BN.jsxs)("div", {
              ref: fN,
              className: VN()("DocsQteStage", {
                Playing: "playing" === eN
              }),
              tabIndex: "playing" === eN ? 0 : -1,
              role: "playing" === eN ? "button" : void 0,
              "aria-label": "playing" === eN ? `${nN} quick time event: click or press Space` : void 0,
              onPointerDown: NN => {
                0 === NN.button && XN(!0)
              },
              onPointerUp: () => {
                XN(!1)
              },
              onPointerLeave: () => {
                XN(!1)
              },
              onPointerCancel: () => {
                XN(!1)
              },
              onKeyDown: NN => {
                "playing" !== eN || " " !== NN.key && "Enter" !== NN.key || (NN.preventDefault(), XN(!0))
              },
              onKeyUp: NN => {
                "playing" !== eN || " " !== NN.key && "Enter" !== NN.key || XN(!1)
              },
              children: [(0, BN.jsx)("div", {
                ref: rN,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${uN})`
                },
                children: "playing" === eN && (0, BN.jsx)(pn.b.Provider, {
                  value: RN,
                  children: (0, BN.jsx)(Dn.b, {
                    qte: {
                      type: nN,
                      parameters: In[nN]
                    }
                  })
                })
              }), "playing" !== eN && (0, BN.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== eN && (0, BN.jsxs)("div", {
                  className: VN()("DocsQteResult", "succeeded" === eN ? "Succeeded" : "Failed"),
                  children: [(0, BN.jsx)(TN, {
                    name: "succeeded" === eN ? "check" : "cross",
                    isTinted: !0
                  }), (0, BN.jsx)("span", {
                    children: "succeeded" === eN ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, BN.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !HN,
                  onClick: () => {
                    ON("playing")
                  },
                  children: [(0, BN.jsx)(TN, {
                    name: "ready" === eN ? "play" : "replay"
                  }), (0, BN.jsx)("span", {
                    children: "ready" === eN ? `Try ${nN}` : "Play again"
                  })]
                })]
              })]
            }), hN && !Un(hN) && (0, BN.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, BN.jsx)("code", {
                children: hN
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function de(NN) {
          let {
            level: nN,
            text: eN,
            anchor: tN,
            className: ON
          } = NN;
          const uN = `h${Math.min(nN,6)}`;
          return (0, BN.jsxs)(uN, {
                id: tN,
                className: VN()("DocsHeading", ON),
                children: [(0, BN.jsx)(wn, {
                      text: eN
                    }), (0, BN.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${tN}`,
                        "aria-label": `Link to ${eN.replace(/`/g,"")}`,children:"#"})]})}function Le(NN){let{items:nN,ordered:eN}=NN;const tN=eN?"ol":"ul";return(0,BN.jsx)(tN,{className:"DocsList",children:nN.map(((NN,nN)=>(0,BN.jsxs)("li",{children:[(0,BN.jsx)(wn,{text:NN.text}),NN.children.length>0&&(0,BN.jsx)(Le,{items:NN.children,ordered:eN})]},nN)))})}function Be(NN){const nN=NN[0],eN="paragraph"===(null===nN||void 0===nN?void 0:nN.kind)?nN.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(eN)?"warning":/^\*\*(tip|prefer)/.test(eN)?"tip":"note"}function je(NN){let{block:nN}=NN;switch(nN.kind){case"heading":return(0,BN.jsx)(de,{level:nN.level,text:nN.text,anchor:nN.anchor});case"paragraph":return(0,BN.jsx)("p",{children:(0,BN.jsx)(wn,{text:nN.text})});case"code":{const NN="ts"===nN.lang?function(NN){const nN=NN.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return nN&&Object.hasOwn(In,nN[1])?nN[1]:null}(nN.code):null;return(0,BN.jsxs)(BN.Fragment,{children:[(0,BN.jsx)(iN,{code:nN.code,lang:nN.lang}),NN&&(0,BN.jsx)(re,{type:NN})]})}case"table":return(0,BN.jsx)("div",{className:"DocsTableScroll",children:(0,BN.jsxs)("table",{className:"DocsTable",children:[(0,BN.jsx)("thead",{children:(0,BN.jsx)("tr",{children:nN.header.map(((NN,nN)=>(0,BN.jsx)("th",{children:(0,BN.jsx)(wn,{text:NN})},nN)))})}),(0,BN.jsx)("tbody",{children:nN.rows.map(((NN,nN)=>(0,BN.jsx)("tr",{children:NN.map(((NN,nN)=>(0,BN.jsx)("td",{children:(0,BN.jsx)(wn,{text:NN})},nN)))},nN)))})]})});case"list":return(0,BN.jsx)(Le,{items:nN.items,ordered:nN.ordered});case"quote":return(0,BN.jsx)("aside",{className:VN()("DocsCallout",Be(nN.blocks)),children:(0,BN.jsx)(Te,{blocks:nN.blocks})});case"rule":return(0,BN.jsx)("hr",{className:"DocsRule"})}}function Te(NN){let{blocks:nN}=NN;return(0,BN.jsx)(BN.Fragment,{children:nN.map(((NN,nN)=>(0,BN.jsx)(je,{block:NN},nN)))})}var he=eN(7160),Re=eN(7162);function Xe(NN){return"blocks"===NN||"items"===NN}const Ye=new Map;function ge(NN){let nN=Ye.get(NN);return nN||(nN=function(NN){const nN={entries:[],legend:[],notes:[],examples:[]};let eN=!1;for(const VN of NN.split(/\r?\n/).slice(1)){if(VN.startsWith("#")){const NN=VN.replace(/^# ?/,""),tN=NN.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);tN?nN.legend.push({code:tN[1],meaning:tN[2],usage:tN[3].trim()}):/^Examples:/.test(NN.trim())?eN=!0:eN&&NN.trim()?nN.examples.push(NN.trim()):NN.trim()&&!/^\s/.test(NN)&&nN.notes.push(NN.trim());continue}const NN=VN.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var tN,ON;NN&&nN.entries.push({name:NN[1],variants:null!==(tN=null===(ON=NN[2])||void 0===ON?void 0:ON.split(","))&&void 0!==tN?tN:[]})}return nN}("blocks"===NN?he:Re),Ye.set(NN,nN)),nN}function Je(NN){let{className:nN,value:eN,placeholder:tN,label:ON,onChange:VN,count:uN,children:KN}=NN;return(0,BN.jsxs)("div",{className:nN,children:[(0,BN.jsx)(TN,{name:"magnifying-glass"}),(0,BN.jsx)("input",{type:"search",value:eN,placeholder:tN,"aria-label":ON,onChange:NN=>{VN(NN.target.value)}}),KN,uN&&(0,BN.jsxs)("span",{className:"DocsFilterCount",children:[uN.visible," of ",uN.total]})]})}var ie=eN(1709);function we(NN){const nN=NN.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return nN?nN[2]:null}function Ze(NN){return"paragraph"===NN.kind&&""===NN.text.trim()}function be(NN){const nN={name:NN.heading.text,description:[],params:[],returns:null};let eN="description";for(const ON of NN.blocks)if(!Ze(ON))if("heading"===ON.kind&&/^Parameters:?$/.test(ON.text))eN="params";else if("heading"===ON.kind&&/^Returns:?$/.test(ON.text))eN="returns",nN.returns={type:"",description:[]};else if("params"!==eN||"table"!==ON.kind){if("returns"===eN&&"paragraph"===ON.kind&&""===nN.returns.type){const NN=we(ON.text);if(null!==NN){nN.returns.type=NN.replaceAll("\\|","|");continue}}"returns"===eN?nN.returns.description.push(ON):nN.description.push(ON)}else for(const[NN,eN,VN]of ON.rows){var tN;nN.params.push({name:NN,type:null!==(tN=we(eN))&&void 0!==tN?tN:eN,description:null!==VN&&void 0!==VN?VN:""})}return nN}const Ge=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function se(NN){return NN.filter((NN=>!Ze(NN)))}const ce=/^[\w][\w .'&!:()-]*$/,oe=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function ye(NN){var nN;if("code"===NN.kind&&"text"===NN.lang){const nN=NN.code.split("\n").map((NN=>NN.trim())).filter(Boolean);return nN.length>0&&nN.every((NN=>ce.test(NN)))?nN.map((NN=>({name:NN}))):null}return"paragraph"===NN.kind&&oe.test(NN.text.trim())?[...NN.text.matchAll(/`([ ^ `]+)` / g)].flatMap((NN => NN[1].split(/,\s*/).map((NN => ({
                              name: NN.trim()
                            }))))): "table" === NN.kind && null !== (nN = NN.header[0]) && void 0 !== nN && nN.startsWith("Song") ? NN.rows.map((NN => {
                              let [nN, eN] = NN;
                              return {
                                name: nN.replace(/`/g, ""),
                                caption: eN
                              }
                            })) : null
                          }

                          function Ce(NN) {
                            const nN = [];
                            for (const eN of NN) {
                              const NN = ye(eN),
                                tN = nN.at(-1),
                                ON = "table" === eN.kind;
                              NN ? "names" === (null === tN || void 0 === tN ? void 0 : tN.kind) && tN.isSongs === ON ? tN.names.push(...NN) : nN.push({
                                kind: "names",
                                names: NN,
                                isSongs: ON
                              }) : nN.push({
                                kind: "block",
                                block: eN
                              })
                            }
                            return nN
                          }
                          const Me = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function De(NN, nN) {
                            return `${Me[NN]}-${(0,wN.p)(nN)}`
                          }
                          const pe = new WeakMap;

                          function ve(NN, nN, eN) {
                            let tN = pe.get(nN);
                            if (!tN) {
                              tN = new Map;
                              const eN = new Set;
                              for (const ON of (0, wN.s)(nN)) {
                                const nN = Ce(se(ON.blocks)).map((nN => {
                                  if ("block" === nN.kind) return nN;
                                  return {
                                    kind: "names",
                                    names: nN.names.map((nN => {
                                      var tN, VN;
                                      const uN = De(NN, nN.name);
                                      let KN = uN;
                                      for (let NN = 2; eN.has(KN); NN++) KN = `${uN}-${NN}`;
                                      return eN.add(KN), {
                                        ...nN,
                                        anchor: KN,
                                        heading: null !== (tN = null === (VN = ON.heading) || void 0 === VN ? void 0 : VN.text) && void 0 !== tN ? tN : ""
                                      }
                                    })),
                                    isSongs: nN.isSongs
                                  }
                                }));
                                tN.set(ON.blocks, nN)
                              }
                              pe.set(nN, tN)
                            }
                            const ON = tN.get(eN);
                            if (!ON) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return ON
                          }
                          const Ie = "/textures/docs/skinPreviews",
                            Se = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var ke = eN(3711),
                            Ue = eN(3723);

                          function Qe(NN) {
                            return Object.hasOwn(ke.g, NN) ? ke.g[NN] : null
                          }
                          const le = {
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
                            blendMode: Ue.g.Standard
                          };

                          function xe(NN, nN, eN) {
                            return nN + (eN - nN) * NN()
                          }

                          function ae(NN, nN, eN) {
                            return NN + (nN - NN) * eN
                          }

                          function Pe(NN) {
                            return NN.length > 0 && "timeFraction" in NN[0]
                          }

                          function Ee(NN, nN) {
                            if (0 === NN.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Pe(NN.colorGradients)) {
                              const eN = NN.colorGradients,
                                {
                                  color: tN
                                } = eN[Math.floor(nN() * eN.length) % eN.length];
                              return [{
                                at: 0,
                                colour: [tN[0] / 255, tN[1] / 255, tN[2] / 255, 1]
                              }]
                            }
                            return [...NN.colorGradients].sort(((NN, nN) => NN.timeFraction - nN.timeFraction)).map((NN => {
                              var eN, tN, ON;
                              const VN = NN.minColor,
                                uN = null !== (eN = NN.maxColor) && void 0 !== eN ? eN : VN,
                                KN = nN(),
                                HN = [ae(VN[0], uN[0], KN) / 255, ae(VN[1], uN[1], KN) / 255, ae(VN[2], uN[2], KN) / 255, ae(null !== (tN = VN[3]) && void 0 !== tN ? tN : 1, null !== (ON = uN[3]) && void 0 !== ON ? ON : 1, KN)];
                              return {
                                at: NN.timeFraction,
                                colour: HN
                              }
                            }))
                          }

                          function me(NN, nN, eN, tN) {
                            const ON = xe(tN, NN.minEmitPower, NN.maxEmitPower),
                              VN = nN => xe(tN, Math.min(NN.dir1[nN], NN.dir2[nN]), Math.max(NN.dir1[nN], NN.dir2[nN])) * ON,
                              uN = [...NN.velocityGradients].sort(((NN, nN) => NN.timeFraction - nN.timeFraction)).map((NN => ({
                                at: NN.timeFraction,
                                factor: xe(tN, NN.factor, NN.factor2)
                              })));
                            return {
                              pos: [xe(tN, nN[0], eN[0]), xe(tN, nN[1], eN[1]), xe(tN, nN[2], eN[2])],
                              dir: [VN(0), VN(1), VN(2)],
                              age: 0,
                              life: xe(tN, NN.minLifeTime, NN.maxLifeTime),
                              size: xe(tN, NN.minSize, NN.maxSize),
                              colours: Ee(NN, tN),
                              velocityFactors: uN
                            }
                          }

                          function We(NN, nN, eN, tN) {
                            if (nN < NN[0].at) return eN(Math.min(1, NN.length - 1));
                            for (let ON = 0; ON < NN.length - 1; ON++)
                              if (nN <= NN[ON + 1].at) {
                                const VN = NN[ON + 1].at - NN[ON].at;
                                return tN(eN(ON), eN(ON + 1), VN > 0 ? (nN - NN[ON].at) / VN : 1)
                              } return eN(NN.length - 1)
                          }

                          function ze(NN) {
                            return We(NN.colours, NN.age / NN.life, (nN => NN.colours[nN].colour), ((NN, nN, eN) => [ae(NN[0], nN[0], eN), ae(NN[1], nN[1], eN), ae(NN[2], nN[2], eN), ae(NN[3], nN[3], eN)]))
                          }

                          function qe(NN, nN, eN) {
                            if (NN.age += eN, NN.age >= NN.life) return !1;
                            const tN = function(NN) {
                              return 0 === NN.velocityFactors.length ? 1 : We(NN.velocityFactors, NN.age / NN.life, (nN => NN.velocityFactors[nN].factor), ae)
                            }(NN) * eN;
                            for (let VN = 0; VN < 3; VN++) {
                              var ON;
                              NN.pos[VN] += NN.dir[VN] * tN, NN.dir[VN] += (null !== (ON = nN[VN]) && void 0 !== ON ? ON : 0) * eN
                            }
                            return !0
                          }

                          function Ae(NN) {
                            return String(Math.round(1e6 * NN) / 1e6)
                          }

                          function Nt(NN) {
                            return `[${NN.map(Ae).join(", ")}]`
                          }

                          function nt(NN, nN) {
                            const eN = `${nN}    `;
                            return `[\n${(Pe(NN)?NN.map((NN=>{const nN=[`${eN}    timeFraction: ${Ae(NN.timeFraction)},`,`${eN}    minColor: ${Nt(NN.minColor)},`];return NN.maxColor&&nN.push(`${eN}    maxColor: ${Nt(NN.maxColor)},`),`${eN}{\n${nN.join("\n")}\n${eN}},`})):NN.map((NN=>`
                            $ {
                              eN
                            } {
                              color: $ {
                                Nt(NN.color)
                              }
                            }, `))).join("\n")}\n${nN}]`
                          }
                          const et = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            tt = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Ot = .6;

                          function Vt(NN, nN) {
                            return `${nN?"song":"sound"}:${NN}`
                          }
                          let ut = {
                              track: null,
                              volume: Ot
                            },
                            Kt = null,
                            Ht = 0,
                            Ft = 0;
                          const ft = new Set;

                          function rt(NN) {
                            ut = {
                              ...ut,
                              ...NN
                            }, ft.forEach((NN => {
                              NN()
                            }))
                          }

                          function dt(NN) {
                            ut.track && rt({
                              track: {
                                ...ut.track,
                                ...NN
                              }
                            })
                          }

                          function Lt(NN) {
                            const [nN, eN] = (0, tN.useState)((() => NN(ut))), ON = (0, tN.useRef)(NN);
                            return ON.current = NN, (0, tN.useEffect)((() => {
                              const NN = () => {
                                eN((() => ON.current(ut)))
                              };
                              return ft.add(NN), NN(), () => {
                                ft.delete(NN)
                              }
                            }), []), nN
                          }

                          function Bt() {
                            Ht++;
                            const NN = Kt;
                            Kt = null, null === NN || void 0 === NN || NN.stop()
                          }

                          function jt(NN, nN) {
                            let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Bt();
                            const ON = Ht,
                              {
                                track: VN
                              } = ut,
                              uN = VN && VN.name === NN && VN.isSong === nN ? VN.duration : 0;
                            Ft = tN, rt({
                              track: {
                                name: NN,
                                isSong: nN,
                                status: "loading",
                                duration: uN
                              }
                            }), Promise.all([eN.e(289), eN.e(324)]).then((() => eN(44592))).then((eN => {
                              let {
                                playDocsSound: VN
                              } = eN;
                              ON === Ht && (Kt = VN(NN, nN, ut.volume, tN, {
                                onPlay: NN => {
                                  ON === Ht && dt({
                                    status: "playing",
                                    duration: NN
                                  })
                                },
                                onEnd: NN => {
                                  var nN, eN;
                                  ON === Ht && (Kt = null, NN ? rt({
                                    track: null
                                  }) : (Ft = null !== (nN = null === (eN = ut.track) || void 0 === eN ? void 0 : eN.duration) && void 0 !== nN ? nN : 0, dt({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((nN => {
                              console.error(`Could not play docs sound ${NN}`, nN), ON === Ht && rt({
                                track: null
                              })
                            }))
                          }

                          function Tt() {
                            const {
                              track: NN
                            } = ut;
                            if (!NN) return;
                            if ("playing" === NN.status && Kt) return Ft = Kt.EY(), Kt.pause(), void dt({
                              status: "paused"
                            });
                            if ("loading" === NN.status) return Bt(), void dt({
                              status: "paused"
                            });
                            if (Kt) return void Kt.resume();
                            const nN = NN.duration > 0 && Ft >= NN.duration - .05;
                            jt(NN.name, NN.isSong, nN ? 0 : Ft)
                          }

                          function ht() {
                            var NN;
                            return Kt && "playing" === (null === (NN = ut.track) || void 0 === NN ? void 0 : NN.status) ? Kt.EY() : Ft
                          }

                          function Rt(NN) {
                            var nN;
                            null === (nN = Kt) || void 0 === nN || nN.setVolume(NN), rt({
                              volume: NN
                            })
                          }

                          function Xt() {
                            Bt(), Ft = 0, rt({
                              track: null
                            })
                          }
                          const Yt = (0, tN.createContext)(null);
                          let gt = null;

                          function Jt() {
                            const [NN, nN] = (0, tN.useState)(null);
                            return (0, tN.useEffect)((() => {
                              let NN = !1;
                              return gt ??= Promise.all([eN.e(94), eN.e(98), eN.e(95), eN.e(99), eN.e(96), eN.e(97), eN.e(229), eN.e(39), eN.e(299)]).then((() => eN(44590))), gt.then((eN => {
                                NN || nN(eN)
                              }), (NN => {
                                console.error("Could not load the docs gallery's textures", NN), gt = null
                              })), () => {
                                NN = !0
                              }
                            }), []), NN
                          }
                          const it = 24,
                            wt = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Zt(NN, nN) {
                            const eN = "skins" === NN ? function(NN, nN) {
                              const eN = Se.find((nN => NN.startsWith(nN.heading)));
                              return eN ? function(NN, nN) {
                                return `${NN}-${nN}`
                              }(eN.prefix, nN) : null
                            }(nN.heading, nN.name) : null;
                            return null === eN ? null : `${Ie}/${eN}.webp`
                          }

                          function bt(NN) {
                            let {
                              kind: nN,
                              entry: eN,
                              assets: ON,
                              renderedUrl: uN
                            } = NN;
                            const {
                              name: KN
                            } = eN, [HN, FN] = (0, tN.useState)(!1);
                            if ("icons" === nN && Un(KN)) return (0, BN.jsx)(ie.d, {
                              className: "DocsTileIcon",
                              name: KN
                            });
                            let fN = null;
                            var rN;
                            if ("icons" === nN) fN = null !== (rN = null === ON || void 0 === ON ? void 0 : ON.getIngameIconUrl(KN)) && void 0 !== rN ? rN : null;
                            else if ("particles" === nN) {
                              var dN, LN, jN;
                              fN = null !== (dN = null === ON || void 0 === ON ? void 0 : ON.getParticleTextureUrl(null !== (LN = null === (jN = Qe(KN)) || void 0 === jN ? void 0 : jN.texture) && void 0 !== LN ? LN : KN)) && void 0 !== dN ? dN : null
                            } else "skins" === nN && (fN = null !== uN && void 0 !== uN ? uN : wt.test(KN) ? `/textures/charSkins/previews/${KN}_preview.png` : null);
                            return !fN || HN ? (0, BN.jsx)(TN, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === nN ? "person" : "image"
                            }) : (0, BN.jsx)("img", {
                              className: VN()("DocsTileImage", {
                                Pixelated: "skins" !== nN
                              }),
                              src: fN,
                              srcSet: fN === uN ? `${fN} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${fN}`), FN(!0)
                              }
                            })
                          }

                          function Gt(NN) {
                            let {
                              entry: nN,
                              isSong: eN
                            } = NN;
                            const tN = Lt((NN => {
                                let {
                                  track: tN
                                } = NN;
                                return (null === tN || void 0 === tN ? void 0 : tN.name) === nN.name && tN.isSong === eN ? tN.status : null
                              })),
                              ON = null !== tN && "paused" !== tN;
                            return (0, BN.jsxs)("button", {
                              type: "button",
                              id: nN.anchor,
                              className: VN()("DocsSoundTile", {
                                Playing: ON
                              }),
                              "data-docs-track": Vt(nN.name, eN),
                              "aria-label": ON ? `Pause ${nN.name}` : `Play ${nN.name}`,
                              onClick: () => {
                                null !== tN ? Tt() : jt(nN.name, eN)
                              },
                              children: [(0, BN.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, BN.jsx)(TN, {
                                  name: ON ? "pause" : "play"
                                })
                              }), (0, BN.jsx)("code", {
                                className: "DocsSoundName",
                                children: nN.name
                              }), nN.caption && (0, BN.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: nN.caption
                              })]
                            })
                          }

                          function st(NN) {
                            let {
                              kind: nN,
                              names: eN,
                              isSongs: ON
                            } = NN;
                            const uN = Jt(),
                              [KN, HN] = RN(),
                              FN = !1 === (null === KN || void 0 === KN ? void 0 : KN.failed) ? KN.text : null,
                              fN = (0, tN.useContext)(Yt),
                              [rN, dN] = (0, tN.useState)(""),
                              LN = rN.trim().toLowerCase(),
                              jN = LN ? eN.filter((NN => NN.name.toLowerCase().includes(LN))) : eN;
                            return (0, BN.jsxs)("div", {
                              className: "DocsGallery",
                              children: [eN.length > it && (0, BN.jsx)(Je, {
                                className: "DocsGalleryFilter",
                                value: rN,
                                placeholder: `Filter ${eN.length} names\u2026`,
                                label: "Filter names",
                                onChange: dN,
                                count: LN ? {
                                  visible: jN.length,
                                  total: eN.length
                                } : null
                              }), (0, BN.jsx)("div", {
                                className: VN()("DocsGalleryGrid", `Kind-${nN}`, {
                                  Songs: ON
                                }),
                                children: jN.map((NN => {
                                  if ("sounds" === nN) return (0, BN.jsx)(Gt, {
                                    entry: NN,
                                    isSong: ON
                                  }, NN.anchor);
                                  if (fN && "particles" === nN && Qe(NN.name)) return (0, BN.jsxs)("button", {
                                    type: "button",
                                    id: NN.anchor,
                                    className: VN()("DocsTile Previewable", {
                                      Copied: FN === NN.name
                                    }),
                                    title: `Play "${NN.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      fN(NN.name), HN(NN.name)
                                    },
                                    children: [(0, BN.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, BN.jsx)(bt, {
                                        kind: nN,
                                        entry: NN,
                                        assets: uN,
                                        renderedUrl: null
                                      }), (0, BN.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, BN.jsx)(TN, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, BN.jsx)("span", {
                                      className: "DocsTileName",
                                      children: FN === NN.name ? "Copied!" : NN.name
                                    })]
                                  }, NN.anchor);
                                  const eN = Zt(nN, NN);
                                  return (0, BN.jsxs)("button", {
                                    type: "button",
                                    id: NN.anchor,
                                    className: VN()("DocsTile", {
                                      Copied: FN === NN.name
                                    }),
                                    title: `Copy "${NN.name}"`,
                                    onClick: () => {
                                      HN(NN.name)
                                    },
                                    children: [(0, BN.jsx)("span", {
                                      className: VN()("DocsTilePreview", {
                                        Rendered: null !== eN
                                      }),
                                      children: (0, BN.jsx)(bt, {
                                        kind: nN,
                                        entry: NN,
                                        assets: uN,
                                        renderedUrl: eN
                                      })
                                    }), (0, BN.jsx)("span", {
                                      className: "DocsTileName",
                                      children: FN === NN.name ? "Copied!" : NN.name
                                    })]
                                  }, NN.anchor)
                                }))
                              })]
                            })
                          }

                          function ct(NN) {
                            let {
                              kind: nN,
                              content: eN,
                              blocks: tN
                            } = NN;
                            return (0, BN.jsx)(BN.Fragment, {
                              children: ve(nN, eN, tN).map(((NN, eN) => "block" === NN.kind ? (0, BN.jsx)(je, {
                                block: NN.block
                              }, eN) : (0, BN.jsx)(st, {
                                kind: nN,
                                names: NN.names,
                                isSongs: NN.isSongs
                              }, eN)))
                            })
                          }
                          const ot = [{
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

                          function yt(NN) {
                            let {
                              cards: nN = ot,
                              label: eN = "Start here"
                            } = NN;
                            const ON = (0, tN.useContext)(Bn);
                            return (0, BN.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": eN,
                              children: nN.map((NN => {
                                let {
                                  pageId: nN,
                                  countNoun: eN
                                } = NN;
                                const tN = IN(nN);
                                return (0, BN.jsxs)(uN.c, {
                                  to: xN(ON, tN),
                                  className: "DocsLandingCard",
                                  children: [(0, BN.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, BN.jsx)(TN, {
                                      name: tN.icon
                                    })
                                  }), (0, BN.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: tN.title
                                  }), (0, BN.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: tN.summary
                                  }), eN && (0, BN.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [kN(tN).sections.length, " ", eN]
                                  })]
                                }, nN)
                              }))
                            })
                          }
                          const Ct = 240;

                          function Mt(NN) {
                            let {
                              faces: nN
                            } = NN;
                            return (0, BN.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, BN.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${nN.top}")`
                                }
                              }), (0, BN.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${nN.left}")`
                                }
                              }), (0, BN.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${nN.right}")`
                                }
                              })]
                            })
                          }

                          function Dt(NN) {
                            let {
                              src: nN
                            } = NN;
                            const [eN, ON] = (0, tN.useState)(!1);
                            return eN ? null : (0, BN.jsx)("img", {
                              src: nN,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${nN}`), ON(!0)
                              }
                            })
                          }

                          function pt(NN) {
                            let {
                              kind: nN
                            } = NN;
                            const eN = ge(nN),
                              ON = Jt(),
                              uN = (0, KN.w)(),
                              [HN, FN] = (0, tN.useState)(""),
                              [fN, rN] = (0, tN.useState)(null),
                              [dN, LN] = (0, tN.useState)(Ct),
                              [jN, hN] = (0, tN.useState)(null),
                              RN = (0, tN.useRef)(null),
                              YN = HN.trim().toLowerCase();
                            (0, tN.useEffect)((() => {
                              const NN = (0, wN.n)(uN.hash),
                                tN = eN.entries.find((eN => De(nN, eN.name) === NN));
                              if (tN) RN.current = tN.name, FN(tN.name), rN(null), hN(tN.name);
                              else if (null !== RN.current) {
                                const NN = RN.current;
                                RN.current = null, FN((nN => nN === NN ? "" : nN)), hN(null)
                              }
                            }), [eN, nN, uN.hash, uN.key]), (0, tN.useEffect)((() => {
                              var NN;
                              null !== jN && (null === (NN = document.getElementById(De(nN, jN))) || void 0 === NN || NN.scrollIntoView({
                                block: "center"
                              }))
                            }), [nN, jN]);
                            const gN = eN.entries.filter((NN => (!YN || NN.name.toLowerCase().includes(YN)) && (!fN || NN.variants.includes(fN))));
                            return (0, BN.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [eN.notes.length > 0 && (0, BN.jsx)("div", {
                                className: "DocsProse",
                                children: eN.notes.map((NN => (0, BN.jsx)("p", {
                                  children: NN
                                }, NN)))
                              }), eN.legend.length > 0 && (0, BN.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, BN.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, BN.jsx)("thead", {
                                    children: (0, BN.jsxs)("tr", {
                                      children: [(0, BN.jsx)("th", {
                                        children: "Code"
                                      }), (0, BN.jsx)("th", {
                                        children: "Variant"
                                      }), (0, BN.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, BN.jsx)("tbody", {
                                    children: eN.legend.map((NN => (0, BN.jsxs)("tr", {
                                      children: [(0, BN.jsx)("td", {
                                        children: (0, BN.jsx)("button", {
                                          type: "button",
                                          className: VN()("DocsVariantChip", {
                                            Active: fN === NN.code
                                          }),
                                          "aria-pressed": fN === NN.code,
                                          title: `Show only ${nN} with ${NN.meaning} variants`,
                                          onClick: () => {
                                            rN(fN === NN.code ? null : NN.code)
                                          },
                                          children: NN.code
                                        })
                                      }), (0, BN.jsx)("td", {
                                        children: NN.meaning
                                      }), (0, BN.jsx)("td", {
                                        children: (0, BN.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: NN.usage
                                        })
                                      })]
                                    }, NN.code)))
                                  })]
                                })
                              }), eN.examples.length > 0 && (0, BN.jsx)(iN, {
                                lang: "text",
                                code: eN.examples.join("\n")
                              }), (0, BN.jsx)(Je, {
                                className: "DocsFilterBar",
                                value: HN,
                                placeholder: `Search ${eN.entries.length} ${nN}\u2026`,
                                label: `Search ${nN}`,
                                onChange: NN => {
                                  FN(NN), LN(Ct)
                                },
                                count: YN || fN ? {
                                  visible: gN.length,
                                  total: eN.entries.length
                                } : null,
                                children: fN && (0, BN.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    rN(null)
                                  },
                                  children: [fN, " ", (0, BN.jsx)(TN, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, BN.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: gN.slice(0, dN).map((NN => {
                                  const eN = "blocks" === nN ? null === ON || void 0 === ON ? void 0 : ON.getBlockFaces(NN.name) : null,
                                    tN = ON && !eN ? ON.getItemTextureUrl(NN.name) : null;
                                  return (0, BN.jsxs)("div", {
                                    id: De(nN, NN.name),
                                    className: VN()("DocsCatalogueTile", {
                                      Linked: NN.name === jN
                                    }),
                                    children: [(0, BN.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [eN && (0, BN.jsx)(Mt, {
                                        faces: eN
                                      }), tN && (0, BN.jsx)(Dt, {
                                        src: tN
                                      })]
                                    }), (0, BN.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: NN.name
                                    }), NN.variants.length > 0 && (0, BN.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: NN.variants.map((NN => (0, BN.jsx)("span", {
                                        children: NN
                                      }, NN)))
                                    }), (0, BN.jsx)(XN, {
                                      text: NN.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, NN.name)
                                }))
                              }), gN.length > dN && (0, BN.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  LN(gN.length)
                                },
                                children: ["Show all ", gN.length]
                              }), 0 === gN.length && (0, BN.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", nN, " match."]
                              })]
                            })
                          }
                          var vt = eN(7243),
                            It = eN(781);
                          const St = .95 * vt.c;

                          function kt(NN) {
                            return /^\s*```/.test(NN)
                          }

                          function Ut(NN, nN) {
                            const eN = [
                              []
                            ];
                            let tN = !1;
                            for (const ON of NN.split("\n")) !tN && nN(ON) && eN.at(-1).length > 0 && eN.push([]), kt(ON) && (tN = !tN), eN.at(-1).push(ON);
                            return eN.map((NN => NN.join("\n").trim())).filter(Boolean)
                          }

                          function Qt(NN, nN) {
                            const eN = `${"#".repeat(nN)} `,
                              tN = [];
                            let ON = !1;
                            for (const VN of NN.split("\n")) kt(VN) ? ON = !ON : !ON && VN.startsWith(eN) && tN.push(VN.slice(eN.length).trim());
                            return tN
                          }

                          function lt(NN) {
                            return NN.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class xt {
                            constructor(NN, nN) {
                              this.origin = nN, this.pages = void 0, this.partPaths = new Map;
                              const eN = NN.map((NN => {
                                const nN = nN => this.resolveLinks(NN, nN).length,
                                  eN = function(NN, nN) {
                                    const eN = NN.map((NN => nN(NN.markdown) + 2)),
                                      tN = eN.reduce(((NN, nN) => NN + nN), 0),
                                      ON = tN / Math.ceil(tN / St),
                                      VN = [];
                                    let uN = 0;
                                    return NN.forEach(((NN, nN) => {
                                      const tN = eN[nN];
                                      (0 === VN.length || uN + tN > St || uN + tN / 2 > ON) && (VN.push([]), uN = 0), VN.at(-1).push(NN), uN += tN
                                    })), VN
                                  }(function(NN, nN) {
                                    return Ut(NN, (NN => NN.startsWith("## "))).flatMap((NN => {
                                      var eN;
                                      const tN = null !== (eN = Qt(NN, 2)[0]) && void 0 !== eN ? eN : "";
                                      if (nN(NN) <= St) return [{
                                        markdown: NN,
                                        section: tN
                                      }];
                                      let ON = !1,
                                        VN = "";
                                      return Ut(NN, (NN => {
                                        const nN = ON && "" !== NN.trim();
                                        return ON = "" === NN.trim(), nN
                                      })).map((NN => {
                                        var nN;
                                        const eN = Qt(NN, 3),
                                          ON = NN.startsWith("### ") ? eN[0] : VN;
                                        return VN = null !== (nN = eN.at(-1)) && void 0 !== nN ? nN : VN, {
                                          markdown: NN,
                                          section: tN || ON
                                        }
                                      }))
                                    }))
                                  }(lt(NN), nN), nN);
                                return {
                                  page: NN,
                                  groups: eN.length > 1 ? eN : []
                                }
                              }));
                              for (const {
                                  page: tN,
                                  groups: ON
                                }
                                of eN) ON.forEach(((NN, nN) => {
                                const eN = (0, vt.w)(tN.slug, nN);
                                for (const ON of NN.flatMap((NN => [...Qt(NN.markdown, 2), ...Qt(NN.markdown, 3)]))) {
                                  const NN = `${tN.id}#${(0,wN.p)(ON)}`;
                                  this.partPaths.has(NN) || this.partPaths.set(NN, eN)
                                }
                              }));
                              this.pages = eN.map((NN => {
                                let {
                                  page: nN,
                                  groups: eN
                                } = NN;
                                return {
                                  page: nN,
                                  path: (0, vt.t)(nN.slug),
                                  markdown: `# ${nN.title}\n\n${this.resolveLinks(nN,lt(nN))}\n`,
                                  parts: eN.map(((NN, tN) => this.renderPart(nN, NN, tN, eN.length)))
                                }
                              }))
                            }
                            url(NN) {
                              return `${this.origin}${NN}`
                            }
                            getPage(NN) {
                              return this.pages.find((nN => nN.page.id === NN))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((NN => (NN.parts.length > 0 ? NN.parts : [{
                                path: NN.path,
                                label: "",
                                markdown: NN.markdown
                              }]).filter((NN => NN.markdown.length > vt.c))))
                            }
                            markdownUrl(NN, nN) {
                              const eN = nN && this.partPaths.get(`${NN.id}#${nN}`) || (0, vt.t)(NN.slug);
                              return this.url(nN ? `${eN}#${nN}` : eN)
                            }
                            resolveLinks(NN, nN) {
                              return nN.replace(/\]\((#[^)]+)\)/g, ((nN, eN) => {
                                var tN;
                                const ON = null !== (tN = QN(eN)) && void 0 !== tN ? tN : this.samePageTarget(NN, eN);
                                return ON ? `](${this.markdownUrl(ON.page,ON.anchor)})` : nN
                              }))
                            }
                            samePageTarget(NN, nN) {
                              const eN = (0, wN.p)(nN.slice(1));
                              return UN(NN, eN) ? {
                                page: NN,
                                anchor: eN
                              } : null
                            }
                            renderPart(NN, nN, eN, tN) {
                              const ON = function(NN) {
                                  const nN = NN.map((NN => NN.section)).filter(Boolean);
                                  if (0 === nN.length) return "";
                                  const eN = nN[0],
                                    tN = nN.at(-1);
                                  return eN === tN ? eN : `${eN} to ${tN}`
                                }(nN),
                                VN = nN.map((NN => NN.markdown)).join("\n\n"),
                                uN = ON ? `It covers ${ON}. ` : "",
                                KN = `Part ${eN+1} of ${tN} of [${NN.title}](${this.url((0,vt.t)(NN.slug))}). ${uN}[llms.txt](${this.url(vt.h)}) lists every part.`;
                              return {
                                path: (0, vt.w)(NN.slug, eN),
                                label: ON,
                                markdown: `# ${NN.title}, part ${eN+1} of ${tN}\n\n${KN}\n\n${this.resolveLinks(NN,VN)}\n`
                              }
                            }
                            llmsTxt(NN) {
                              const nN = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Pt(vt.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const eN of vN) {
                                nN.push("", `## ${eN.title}`, "");
                                for (const NN of eN.pageIds) {
                                  const eN = this.getPage(NN),
                                    {
                                      page: tN,
                                      parts: ON
                                    } = eN,
                                    VN = `About ${Pt(eN.markdown.length)} tokens${ON.length>0?`, in ${ON.length} parts:`:"."}`;
                                  nN.push(`- [${tN.title}](${this.url(eN.path)}): ${tN.summary} ${VN}`), ON.forEach(((NN, eN) => {
                                    nN.push(`  - [Part ${eN+1}${NN.label?`: ${NN.label}`:""}](${this.url(NN.path)})`)
                                  }))
                                }
                              }
                              return nN.push("", "## Optional", "", `- [Every page in one file](${this.url(vt.e)}): About ${Pt(NN.length)} tokens, for a model with a large context window.`, ""), nN.join("\n")
                            }
                            llmsFullTxt() {
                              return vN.flatMap((NN => NN.pageIds.map((NN => this.getPage(NN).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const NN = this.llmsFullTxt(),
                                nN = this.llmsTxt(NN),
                                eN = new Map([
                                  [vt.n, nN],
                                  [vt.h, nN],
                                  [vt.e, NN]
                                ]);
                              for (const tN of this.pages) {
                                eN.set(tN.path, tN.markdown);
                                for (const NN of tN.parts) eN.set(NN.path, NN.markdown)
                              }
                              return eN
                            }
                          }

                          function Pt(NN) {
                            return `${Math.max(1,Math.round(NN/4e3))}K`
                          }
                          let Et = null;

                          function mt() {
                            return Et ??= new xt(pN, It.e), Et
                          }
                          var Wt = eN(7245);
                          const zt = [Wt.h, Wt.q];

                          function qt(NN) {
                            return mt().getPage(NN.id).parts.length > 0 ? `Read ${vt.j}, then the parts of the Bloxd Code API's ${NN.title} page it lists, so I can ask questions about it.` : `Read ${It.e}${(0,vt.t)(NN.slug)} so I can ask questions about it. ${Wt.n}`
                          }

                          function At(NN) {
                            let {
                              page: nN
                            } = NN;
                            const [eN, tN] = RN();
                            return (0, BN.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, BN.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  tN(mt().getPage(nN.id).markdown)
                                },
                                children: [(0, BN.jsx)(TN, {
                                  name: !1 === (null === eN || void 0 === eN ? void 0 : eN.failed) ? "check" : "copy"
                                }), (0, BN.jsx)("span", {
                                  children: eN ? eN.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), zt.map((NN => (0, BN.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Wt.d)(NN, qt(nN)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, BN.jsx)(TN, {
                                  name: "external-link"
                                }), (0, BN.jsxs)("span", {
                                  children: ["Open in ", NN.name]
                                })]
                              }, NN.name)))]
                            })
                          }
                          var NO = eN(7253);

                          function nO(NN) {
                            let {
                              label: nN,
                              min: eN,
                              max: tN,
                              step: ON,
                              low: VN,
                              high: uN,
                              onChange: KN
                            } = NN;
                            return (0, BN.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, BN.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, BN.jsx)("span", {
                                  children: nN
                                }), (0, BN.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: VN === uN ? VN : `${VN}\u2013${uN}`
                                })]
                              }), (0, BN.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, BN.jsx)("input", {
                                  type: "range",
                                  min: eN,
                                  max: tN,
                                  step: ON,
                                  value: Math.min(tN, VN),
                                  "aria-label": `Minimum ${nN.toLowerCase()}`,
                                  onChange: NN => {
                                    const nN = Number(NN.target.value);
                                    KN(nN, Math.max(nN, uN))
                                  }
                                }), (0, BN.jsx)("input", {
                                  type: "range",
                                  min: eN,
                                  max: tN,
                                  step: ON,
                                  value: Math.min(tN, uN),
                                  "aria-label": `Maximum ${nN.toLowerCase()}`,
                                  onChange: NN => {
                                    const nN = Number(NN.target.value);
                                    KN(Math.min(nN, VN), nN)
                                  }
                                })]
                              })]
                            })
                          }

                          function eO(NN) {
                            let {
                              label: nN,
                              min: eN,
                              max: tN,
                              step: ON,
                              value: VN,
                              onChange: uN,
                              format: KN = String
                            } = NN;
                            return (0, BN.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, BN.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, BN.jsx)("span", {
                                  children: nN
                                }), (0, BN.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: KN(VN)
                                })]
                              }), (0, BN.jsx)("input", {
                                type: "range",
                                min: eN,
                                max: tN,
                                step: ON,
                                value: Math.min(tN, Math.max(eN, VN)),
                                "aria-label": nN,
                                onChange: NN => {
                                  uN(Number(NN.target.value))
                                }
                              })]
                            })
                          }

                          function tO(NN) {
                            let {
                              opts: nN,
                              onChange: eN
                            } = NN;
                            const tN = nN.colorGradients;
                            if (!Pe(tN)) return (0, BN.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, BN.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, BN.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, BN.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: tN.map(((NN, nN) => (0, BN.jsx)("input", {
                                  type: "color",
                                  value: (0, NO.f)(NN.color),
                                  "aria-label": `Colour ${nN+1}`,
                                  onChange: NN => {
                                    const ON = [...tN];
                                    ON[nN] = {
                                      color: (0, NO.b)(NN.target.value)
                                    }, eN(ON)
                                  }
                                }, nN)))
                              })]
                            });
                            const ON = (NN, nN) => {
                              const ON = [...tN];
                              ON[NN] = nN, eN(ON)
                            };
                            return (0, BN.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, BN.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, BN.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, BN.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), tN.map(((NN, nN) => {
                                var eN;
                                const tN = null !== (eN = NN.maxColor) && void 0 !== eN ? eN : NN.minColor;
                                return (0, BN.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, BN.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * NN.timeFraction), "%"]
                                  }), (0, BN.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,NO.f)(NN.minColor)}, ${(0,NO.f)(tN)})`
                                    }
                                  }), (0, BN.jsx)("input", {
                                    type: "color",
                                    value: (0, NO.f)(NN.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*NN.timeFraction)}%`,
                                    onChange: eN => {
                                      ON(nN, {
                                        ...NN,
                                        minColor: [...(0, NO.b)(eN.target.value), NN.minColor[3]]
                                      })
                                    }
                                  }), (0, BN.jsx)("input", {
                                    type: "color",
                                    value: (0, NO.f)(tN),
                                    "aria-label": `Maximum colour at ${Math.round(100*NN.timeFraction)}%`,
                                    onChange: eN => {
                                      ON(nN, {
                                        ...NN,
                                        maxColor: [...(0, NO.b)(eN.target.value), tN[3]]
                                      })
                                    }
                                  })]
                                }, nN)
                              }))]
                            })
                          }
                          const OO = [-.5, -.5, -.5],
                            VO = [.5, .5, .5],
                            uO = [0, 1, 2, 3, 4, 5, 6, 7].map((NN => [1 & NN ? VO[0] : OO[0], 2 & NN ? VO[1] : OO[1], 4 & NN ? VO[2] : OO[2]]));class KO {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(NN, nN, eN, tN) {
                              const ON = Math.round(31 * nN),
                                VN = Math.round(31 * eN),
                                uN = Math.round(31 * tN),
                                KN = `${ON}|${VN}|${uN}`;
                              let HN = this.tints.get(NN);
                              (!HN || HN.size > 2e3) && (HN = new Map, this.tints.set(NN, HN));
                              let FN = HN.get(KN);
                              if (FN) return FN;
                              FN = document.createElement("canvas"), FN.width = NN.naturalWidth || 16, FN.height = NN.naturalHeight || 16;
                              const fN = FN.getContext("2d");
                              return fN ? (fN.imageSmoothingEnabled = !1, fN.drawImage(NN, 0, 0, FN.width, FN.height), fN.globalCompositeOperation = "multiply", fN.fillStyle = `rgb(${ON/31*255}, ${VN/31*255}, ${uN/31*255})`, fN.fillRect(0, 0, FN.width, FN.height), fN.globalCompositeOperation = "destination-in", fN.drawImage(NN, 0, 0, FN.width, FN.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), HN.set(KN, FN), FN
                            }
                          }

                          function HO(NN) {
                            let {
                              opts: nN,
                              textureUrl: eN,
                              burst: ON,
                              paused: VN
                            } = NN;
                            const uN = (0, tN.useRef)(null),
                              KN = (0, tN.useRef)(nN);
                            KN.current = nN;
                            const HN = (0, tN.useRef)(VN);
                            HN.current = VN;
                            const FN = (0, tN.useRef)(null),
                              fN = (0, tN.useRef)(null),
                              rN = (0, tN.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(NN) {
                                let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const eN = [-.5, -.5, -.5],
                                  tN = [.5, .5, .5];
                                let ON = .5;
                                for (let VN = 0; VN < 40; VN++) {
                                  const VN = me(NN, eN, tN, nN),
                                    uN = Math.max(VN.life / 30, .001);
                                  for (; qe(VN, NN.gravity, uN);) ON = Math.max(ON, Math.hypot(VN.pos[0], VN.pos[1], VN.pos[2]) + VN.size / 2)
                                }
                                return ON
                              }(nN)))), [nN]),
                              dN = (0, tN.useRef)(rN);
                            return dN.current = rN, (0, tN.useEffect)((() => {
                              if (FN.current = null, !eN) return;
                              const NN = new Image;
                              let nN = !1;
                              return NN.onload = () => {
                                nN || (FN.current = NN)
                              }, NN.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${eN}`)
                              }, NN.src = eN, () => {
                                nN = !0
                              }
                            }), [eN]), (0, tN.useEffect)((() => {
                              var NN;
                              null === (NN = fN.current) || void 0 === NN || NN.call(fN)
                            }), [nN, ON]), (0, tN.useEffect)((() => {
                              const NN = uN.current,
                                nN = null === NN || void 0 === NN ? void 0 : NN.getContext("2d");
                              if (!NN || !nN) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const eN = new KO;
                              let tN = [],
                                ON = 0,
                                VN = -.7,
                                rN = dN.current,
                                LN = performance.now(),
                                BN = 0,
                                jN = !0,
                                TN = null;
                              const hN = () => {
                                const NN = KN.current,
                                  nN = Math.min(400, Math.max(0, Math.ceil(NN.manualEmitCount)));
                                tN = [];
                                for (let eN = 0; eN < nN; eN++) tN.push(me(NN, OO, VO, Math.random));
                                ON = 0
                              };
                              fN.current = hN, hN();
                              const RN = uN => {
                                BN = requestAnimationFrame(RN);
                                const fN = Math.min(.05, (uN - LN) / 1e3);
                                if (LN = uN, !jN) return;
                                const XN = window.devicePixelRatio || 1,
                                  YN = Math.round(NN.clientWidth * XN),
                                  gN = Math.round(NN.clientHeight * XN);
                                if (0 === YN || 0 === gN) return;
                                NN.width === YN && NN.height === gN || (NN.width = YN, NN.height = gN);
                                const JN = KN.current;
                                null === TN && (VN += .18 * fN), rN += (dN.current - rN) * Math.min(1, 4 * fN);
                                const iN = .6 * fN;
                                tN = tN.filter((NN => qe(NN, JN.gravity, iN))), 0 !== tN.length || HN.current || (ON += fN, ON > .6 && hN());
                                const wN = function(NN, nN, eN, tN) {
                                  const ON = 3.2 * tN,
                                    VN = .44 * Math.min(NN, nN) * ON / tN,
                                    uN = Math.cos(eN),
                                    KN = Math.sin(eN),
                                    HN = Math.cos(.42),
                                    FN = Math.sin(.42);
                                  return (eN, tN, fN) => {
                                    const rN = eN * KN + fN * uN,
                                      dN = ON - (tN * FN + rN * HN);
                                    if (dN < .05) return null;
                                    const LN = VN / dN;
                                    return {
                                      x: NN / 2 + (eN * uN - fN * KN) * LN,
                                      y: nN / 2 - (tN * HN - rN * FN) * LN,
                                      scale: LN,
                                      depth: dN
                                    }
                                  }
                                }(YN, gN, VN, rN);
                                ! function(NN, nN, eN, tN, ON) {
                                  const VN = NN.createLinearGradient(0, 0, 0, eN);
                                  VN.addColorStop(0, "#23262d"), VN.addColorStop(1, "#16181c"), NN.globalCompositeOperation = "source-over", NN.globalAlpha = 1, NN.fillStyle = VN, NN.fillRect(0, 0, nN, eN);
                                  const uN = (nN, eN) => {
                                      const ON = tN(nN[0], nN[1], nN[2]),
                                        VN = tN(eN[0], eN[1], eN[2]);
                                      ON && VN && (NN.beginPath(), NN.moveTo(ON.x, ON.y), NN.lineTo(VN.x, VN.y), NN.stroke())
                                    },
                                    KN = Math.ceil(ON) + 1,
                                    HN = OO[1];
                                  NN.lineWidth = 1, NN.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let FN = -KN; FN <= KN; FN++) uN([FN + .5, HN, .5 - KN], [FN + .5, HN, KN + .5]), uN([.5 - KN, HN, FN + .5], [KN + .5, HN, FN + .5]);
                                  NN.strokeStyle = "rgba(255, 255, 255, 0.28)", NN.setLineDash([4, 4]);
                                  for (const FN of uO)
                                    for (const NN of uO) {
                                      const nN = [0, 1, 2].filter((nN => FN[nN] !== NN[nN]));
                                      1 === nN.length && FN[nN[0]] < NN[nN[0]] && uN(FN, NN)
                                    }
                                  NN.setLineDash([])
                                }(nN, YN, gN, wN, rN);
                                const ZN = FN.current,
                                  bN = tN.map((NN => ({
                                    particle: NN,
                                    at: wN(NN.pos[0], NN.pos[1], NN.pos[2])
                                  }))).filter((NN => null !== NN.at)).sort(((NN, nN) => nN.at.depth - NN.at.depth));
                                nN.imageSmoothingEnabled = !1;
                                for (const NN of function(NN) {
                                    switch (NN) {
                                      case Ue.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Ue.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Ue.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Ue.g.MultiplyAdd:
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
                                  }(JN.blendMode)) {
                                  nN.globalCompositeOperation = NN.operation;
                                  for (const {
                                      particle: tN,
                                      at: ON
                                    }
                                    of bN) {
                                    const [VN, uN, KN, HN] = ze(tN), FN = Math.max(1, tN.size * ON.scale);
                                    nN.globalAlpha = NN.usesAlpha ? Math.min(1, Math.max(0, HN)) : 1, ZN ? nN.drawImage(eN.get(ZN, VN, uN, KN), ON.x - FN / 2, ON.y - FN / 2, FN, FN) : (nN.fillStyle = `rgb(${255*VN}, ${255*uN}, ${255*KN})`, nN.fillRect(ON.x - FN / 2, ON.y - FN / 2, FN, FN))
                                  }
                                }
                                nN.globalCompositeOperation = "source-over", nN.globalAlpha = 1
                              };
                              BN = requestAnimationFrame(RN);
                              const XN = new IntersectionObserver((NN => {
                                let [nN] = NN;
                                jN = nN.isIntersecting
                              }));
                              XN.observe(NN);
                              const YN = nN => {
                                  TN = nN.clientX, NN.setPointerCapture(nN.pointerId)
                                },
                                gN = NN => {
                                  null !== TN && (VN += .01 * (NN.clientX - TN), TN = NN.clientX)
                                },
                                JN = () => {
                                  TN = null
                                };
                              return NN.addEventListener("pointerdown", YN), NN.addEventListener("pointermove", gN), NN.addEventListener("pointerup", JN), NN.addEventListener("pointercancel", JN), () => {
                                cancelAnimationFrame(BN), XN.disconnect(), fN.current = null, NN.removeEventListener("pointerdown", YN), NN.removeEventListener("pointermove", gN), NN.removeEventListener("pointerup", JN), NN.removeEventListener("pointercancel", JN)
                              }
                            }), []), (0, BN.jsx)("canvas", {
                              ref: uN,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${nN.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const FO = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            fO = [{
                              mode: Ue.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Ue.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Ue.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Ue.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Ue.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            rO = (0, tN.forwardRef)((function(NN, nN) {
                              var eN, ON;
                              let {
                                textures: uN
                              } = NN;
                              const KN = Jt(),
                                HN = (0, tN.useRef)(null),
                                [FN, fN] = (0, tN.useState)(le),
                                [rN, dN] = (0, tN.useState)("example"),
                                [LN, jN] = (0, tN.useState)(0),
                                [hN, RN] = (0, tN.useState)(!1),
                                YN = NN => {
                                  const nN = "example" === NN ? le : Qe(NN);
                                  nN && (fN(nN), dN(NN))
                                };
                              (0, tN.useImperativeHandle)(nN, (() => ({
                                preview: NN => {
                                  var nN;
                                  YN(NN), null === (nN = HN.current) || void 0 === nN || nN.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const gN = NN => {
                                  fN({
                                    ...FN,
                                    ...NN
                                  }), dN(null)
                                },
                                JN = function(NN, nN) {
                                  if (null !== nN) return `${et}    presetId: "${nN}",\n${tt}\n})`;
                                  const eN = NN.velocityGradients.map((NN => `        {\n            timeFraction: ${Ae(NN.timeFraction)},\n            factor: ${Ae(NN.factor)},\n            factor2: ${Ae(NN.factor2)},\n        },`)),
                                    tN = [`    dir1: ${Nt(NN.dir1)},`, `    dir2: ${Nt(NN.dir2)},`, tt, `    texture: "${NN.texture}",`, `    minLifeTime: ${Ae(NN.minLifeTime)},`, `    maxLifeTime: ${Ae(NN.maxLifeTime)},`, `    minEmitPower: ${Ae(NN.minEmitPower)},`, `    maxEmitPower: ${Ae(NN.maxEmitPower)},`, `    minSize: ${Ae(NN.minSize)},`, `    maxSize: ${Ae(NN.maxSize)},`, `    manualEmitCount: ${Ae(NN.manualEmitCount)},`, `    gravity: ${Nt(NN.gravity)},`, `    colorGradients: ${nt(NN.colorGradients,"    ")},`, `    velocityGradients: ${eN.length>0?`[\n${eN.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Ae(NN.blendMode)},`];
                                  return void 0 !== NN.hideDist && tN.push(`    hideDist: ${Ae(NN.hideDist)},`), `${et}${tN.join("\n")}\n})`
                                }(FN, null === rN || "example" === rN ? null : rN),
                                wN = uN.includes(FN.texture) ? uN : [...uN, FN.texture];
                              return (0, BN.jsxs)("section", {
                                ref: HN,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, BN.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, BN.jsxs)("div", {
                                    children: [(0, BN.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, BN.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, BN.jsx)(XN, {
                                    text: JN,
                                    label: "Copy code"
                                  })]
                                }), (0, BN.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, BN.jsx)("button", {
                                    type: "button",
                                    className: VN()("DocsVariantChip", {
                                      Active: "example" === rN
                                    }),
                                    onClick: () => {
                                      YN("example")
                                    },
                                    children: "Example"
                                  }), FO.filter((NN => null !== Qe(NN))).map((NN => (0, BN.jsx)("button", {
                                    type: "button",
                                    className: VN()("DocsVariantChip", {
                                      Active: rN === NN
                                    }),
                                    onClick: () => {
                                      YN(NN)
                                    },
                                    children: NN
                                  }, NN))), (0, BN.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== rN && void 0 !== rN ? rN : "custom",
                                    "aria-label": "Preset",
                                    onChange: NN => {
                                      YN(NN.target.value)
                                    },
                                    children: [(0, BN.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === rN && (0, BN.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), ke.c.map((NN => (0, BN.jsx)("option", {
                                      value: NN,
                                      children: NN
                                    }, NN)))]
                                  })]
                                }), (0, BN.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, BN.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, BN.jsx)(HO, {
                                      opts: FN,
                                      textureUrl: null !== (eN = null === KN || void 0 === KN ? void 0 : KN.getParticleTextureUrl(FN.texture)) && void 0 !== eN ? eN : null,
                                      burst: LN,
                                      paused: hN
                                    }), (0, BN.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, BN.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          jN(LN + 1)
                                        },
                                        children: [(0, BN.jsx)(TN, {
                                          name: "replay"
                                        }), (0, BN.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, BN.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": hN,
                                        onClick: () => {
                                          RN(!hN)
                                        },
                                        children: [(0, BN.jsx)(TN, {
                                          name: hN ? "play" : "pause"
                                        }), (0, BN.jsx)("span", {
                                          children: hN ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, BN.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, BN.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, BN.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, BN.jsx)("span", {
                                          children: "Texture"
                                        }), (0, BN.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: FN.texture
                                        })]
                                      }), (0, BN.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: wN.map((NN => {
                                          var nN;
                                          const eN = null !== (nN = null === KN || void 0 === KN ? void 0 : KN.getParticleTextureUrl(NN)) && void 0 !== nN ? nN : null;
                                          return (0, BN.jsx)("button", {
                                            type: "button",
                                            className: VN()("DocsParticleTexture", {
                                              Active: FN.texture === NN
                                            }),
                                            title: NN,
                                            "aria-label": NN,
                                            "aria-pressed": FN.texture === NN,
                                            onClick: () => {
                                              gN({
                                                texture: NN
                                              })
                                            },
                                            children: eN ? (0, BN.jsx)("img", {
                                              src: eN,
                                              alt: ""
                                            }) : (0, BN.jsx)(TN, {
                                              name: "image"
                                            })
                                          }, NN)
                                        }))
                                      })]
                                    }), (0, BN.jsx)(eO, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: FN.manualEmitCount,
                                      onChange: NN => {
                                        gN({
                                          manualEmitCount: NN
                                        })
                                      }
                                    }), (0, BN.jsx)(nO, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: FN.minLifeTime,
                                      high: FN.maxLifeTime,
                                      onChange: (NN, nN) => {
                                        gN({
                                          minLifeTime: NN,
                                          maxLifeTime: nN
                                        })
                                      }
                                    }), (0, BN.jsx)(nO, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: FN.minEmitPower,
                                      high: FN.maxEmitPower,
                                      onChange: (NN, nN) => {
                                        gN({
                                          minEmitPower: NN,
                                          maxEmitPower: nN
                                        })
                                      }
                                    }), (0, BN.jsx)(nO, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: FN.minSize,
                                      high: FN.maxSize,
                                      onChange: (NN, nN) => {
                                        gN({
                                          minSize: NN,
                                          maxSize: nN
                                        })
                                      }
                                    }), (0, BN.jsx)(eO, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (ON = FN.gravity[1]) && void 0 !== ON ? ON : 0,
                                      onChange: NN => {
                                        var nN, eN;
                                        gN({
                                          gravity: [null !== (nN = FN.gravity[0]) && void 0 !== nN ? nN : 0, NN, null !== (eN = FN.gravity[2]) && void 0 !== eN ? eN : 0]
                                        })
                                      }
                                    }), (0, BN.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, BN.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, BN.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, BN.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: FN.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: NN => {
                                          gN({
                                            blendMode: Number(NN.target.value)
                                          })
                                        },
                                        children: fO.map((NN => {
                                          let {
                                            mode: nN,
                                            label: eN
                                          } = NN;
                                          return (0, BN.jsx)("option", {
                                            value: nN,
                                            children: eN
                                          }, nN)
                                        }))
                                      })]
                                    }), (0, BN.jsx)(tO, {
                                      opts: FN,
                                      onChange: NN => {
                                        gN({
                                          colorGradients: NN
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, BN.jsx)(iN, {
                                  code: JN,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var dO = eN(6430),
                            LO = eN(2386);

                          function BO(NN, nN) {
                            return NN ? dO.b.includes(nN) ? NN.getIngameIconUrl(nN) : NN.getItemIconUrl(nN) : null
                          }

                          function jO(NN) {
                            var nN, eN, tN;
                            let {
                              part: ON,
                              assets: uN
                            } = NN;
                            const KN = BO(uN, ON.icon),
                              HN = null !== (nN = null === (eN = ON.style) || void 0 === eN ? void 0 : eN.fontSize) && void 0 !== nN ? nN : "1.8em",
                              FN = (0, Sn.ac)(ON.style);
                            return (0, BN.jsxs)("span", {
                              className: VN()("DocsBloxdTextIcon", {
                                Missing: !KN
                              }),
                              style: {
                                width: HN,
                                height: HN,
                                opacity: null === (tN = ON.style) || void 0 === tN ? void 0 : tN.opacity
                              },
                              title: KN ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [KN && FN && (0, BN.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: FN,
                                  maskImage: `url("${KN}")`,
                                  WebkitMaskImage: `url("${KN}")`
                                }
                              }), KN ? (0, BN.jsx)("img", {
                                src: KN,
                                alt: "",
                                className: VN()({
                                  Tinted: FN
                                })
                              }) : (0, BN.jsx)(TN, {
                                name: "image"
                              })]
                            })
                          }

                          function TO(NN) {
                            let {
                              parts: nN,
                              className: eN
                            } = NN;
                            const tN = Jt(),
                              ON = [];
                            let uN = [];
                            const KN = NN => {
                              uN.length > 0 && (ON.push((0, BN.jsx)(LO.b, {
                                text: uN
                              }, `run-${NN}`)), uN = [])
                            };
                            return nN.forEach(((NN, nN) => {
                              "icon" !== an(NN) || Un(NN.icon) ? uN.push(NN) : (KN(nN), ON.push((0, BN.jsx)(jO, {
                                part: NN,
                                assets: tN
                              }, `icon-${nN}`)))
                            })), KN(nN.length), (0, BN.jsx)("div", {
                              className: VN()("DocsStyledTextPreview", eN),
                              children: ON
                            })
                          }
                          const hO = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let RO = null;

                          function XO(NN) {
                            if (RO ??= document.createElement("canvas").getContext("2d"), !RO) return "#000000";
                            RO.fillStyle = "#000000", RO.fillStyle = NN;
                            const nN = RO.fillStyle;
                            return nN.startsWith("#") ? nN : "#000000"
                          }

                          function YO(NN) {
                            let {
                              value: nN,
                              label: eN,
                              onChange: tN
                            } = NN;
                            return (0, BN.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, BN.jsx)("input", {
                                type: "color",
                                value: XO(nN),
                                "aria-label": `${eN} picker`,
                                onChange: NN => {
                                  tN(NN.target.value)
                                }
                              }), (0, BN.jsx)("input", {
                                type: "text",
                                value: nN,
                                placeholder: "#ffb914 or gold",
                                "aria-label": eN,
                                spellCheck: !1,
                                onChange: NN => {
                                  tN(NN.target.value)
                                }
                              })]
                            })
                          }

                          function gO(NN) {
                            let {
                              value: nN,
                              fontAwesomeIcons: eN,
                              onChange: ON
                            } = NN;
                            const uN = Jt(),
                              [KN, HN] = (0, tN.useState)(Un(nN) ? "fontAwesome" : "bloxd"),
                              [FN, fN] = (0, tN.useState)(""),
                              rN = FN.trim().toLowerCase(),
                              dN = "bloxd" === KN ? dO.b : eN,
                              LN = rN ? dN.filter((NN => NN.toLowerCase().includes(rN))) : dN;
                            return (0, BN.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, BN.jsx)("input", {
                                type: "text",
                                value: nN,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: NN => {
                                  ON(NN.target.value)
                                }
                              }), (0, BN.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, BN.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((NN => (0, BN.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": KN === NN,
                                    className: VN()("DocsVariantChip", {
                                      Active: KN === NN
                                    }),
                                    onClick: () => {
                                      HN(NN)
                                    },
                                    children: "bloxd" === NN ? `Bloxd icons (${dO.b.length})` : `Font Awesome (${eN.length})`
                                  }, NN))), (0, BN.jsx)("input", {
                                    type: "search",
                                    value: FN,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: NN => {
                                      fN(NN.target.value)
                                    }
                                  })
                                ]
                              }), (0, BN.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [LN.map((NN => {
                                  const eN = "bloxd" === KN ? BO(uN, NN) : null;
                                  return (0, BN.jsx)("button", {
                                    type: "button",
                                    title: NN,
                                    "aria-label": NN,
                                    "aria-pressed": NN === nN,
                                    className: VN()("DocsIconPickerOption", {
                                      Active: NN === nN
                                    }),
                                    onClick: () => {
                                      ON(NN)
                                    },
                                    children: "fontAwesome" === KN ? (0, BN.jsx)(ie.d, {
                                      name: NN
                                    }) : eN ? (0, BN.jsx)("img", {
                                      src: eN,
                                      alt: ""
                                    }) : (0, BN.jsx)(TN, {
                                      name: "image"
                                    })
                                  }, NN)
                                })), 0 === LN.length && (0, BN.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", FN, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function JO(NN) {
                            let {
                              property: nN,
                              value: eN,
                              fontAwesomeIcons: tN,
                              onChange: ON
                            } = NN;
                            const {
                              field: VN,
                              label: uN
                            } = nN, KN = NN => "" !== NN || nN.isRequired ? NN : void 0;
                            switch (VN.kind) {
                              case "text":
                                return VN.multiline ? (0, BN.jsx)("textarea", {
                                  value: String(null !== eN && void 0 !== eN ? eN : ""),
                                  rows: 2,
                                  "aria-label": uN,
                                  onChange: NN => {
                                    ON(NN.target.value)
                                  }
                                }) : (0, BN.jsx)("input", {
                                  type: "text",
                                  value: String(null !== eN && void 0 !== eN ? eN : ""),
                                  "aria-label": uN,
                                  onChange: NN => {
                                    ON(KN(NN.target.value))
                                  }
                                });
                              case "size":
                                return (0, BN.jsx)("input", {
                                  type: "text",
                                  value: String(null !== eN && void 0 !== eN ? eN : ""),
                                  placeholder: nN.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": uN,
                                  spellCheck: !1,
                                  onChange: NN => {
                                    ON(KN(NN.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, BN.jsx)(YO, {
                                  value: String(null !== eN && void 0 !== eN ? eN : ""),
                                  label: uN,
                                  onChange: NN => {
                                    ON(KN(NN))
                                  }
                                });
                              case "colours": {
                                const NN = Array.isArray(eN) ? eN : [],
                                  nN = NN => {
                                    ON(NN.length > 0 ? NN : void 0)
                                  };
                                return (0, BN.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [NN.map(((eN, tN) => (0, BN.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, BN.jsx)(YO, {
                                      value: eN,
                                      label: `${uN} ${tN+1}`,
                                      onChange: eN => {
                                        nN(NN.map(((NN, nN) => nN === tN ? eN : NN)))
                                      }
                                    }), (0, BN.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${tN+1}`,
                                      onClick: () => {
                                        nN(NN.filter(((NN, nN) => nN !== tN)))
                                      },
                                      children: (0, BN.jsx)(TN, {
                                        name: "cross"
                                      })
                                    })]
                                  }, tN))), (0, BN.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var eN;
                                      nN([...NN, null !== (eN = NN.at(-1)) && void 0 !== eN ? eN : "#ffffff"])
                                    },
                                    children: [(0, BN.jsx)(TN, {
                                      name: "plus"
                                    }), 0 === NN.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var HN;
                                const NN = "number" === typeof eN ? eN : Number(null !== (HN = nN.defaultText) && void 0 !== HN ? HN : 0);
                                return (0, BN.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, BN.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: NN,
                                    "aria-label": uN,
                                    onChange: NN => {
                                      ON(Number(NN.target.value))
                                    }
                                  }), (0, BN.jsx)("output", {
                                    children: NN.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, BN.jsxs)("select", {
                                  value: String(null !== eN && void 0 !== eN ? eN : ""),
                                  "aria-label": uN,
                                  onChange: NN => {
                                    ON(KN(NN.target.value))
                                  },
                                  children: [!nN.isRequired && (0, BN.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", nN.defaultText, ")"]
                                  }), VN.options.map((NN => (0, BN.jsx)("option", {
                                    value: NN,
                                    children: NN
                                  }, NN)))]
                                });
                              case "icon":
                                return (0, BN.jsx)(gO, {
                                  value: String(null !== eN && void 0 !== eN ? eN : ""),
                                  fontAwesomeIcons: tN,
                                  onChange: ON
                                })
                            }
                          }

                          function iO(NN) {
                            let nN;
                            try {
                              nN = JSON.parse(NN)
                            } catch (eN) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${eN.message}`
                              }
                            }
                            return Ve(nN) ? {
                              part: nN,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function wO(NN) {
                            let {
                              parts: nN,
                              index: eN,
                              fontAwesomeIcons: ON,
                              onChange: VN,
                              FQ: uN,
                              onClose: KN
                            } = NN;
                            const HN = (0, tN.useContext)(jn),
                              fN = (0, tN.useRef)(null),
                              rN = nN[eN],
                              dN = an(rN),
                              [LN, jN] = (0, tN.useState)((() => JSON.stringify(rN, null, 2))),
                              hN = (0, tN.useMemo)((() => "other" === dN ? iO(LN).error : null), [dN, LN]);
                            (0, tN.useEffect)((() => {
                              var NN;
                              null === (NN = fN.current) || void 0 === NN || NN.focus()
                            }), []);
                            const RN = (0, BN.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: NN => {
                                NN.target === NN.currentTarget && KN()
                              },
                              children: (0, BN.jsxs)("div", {
                                ref: fN,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${eN+1}: ${Qn[dN]}`,
                                tabIndex: -1,
                                onKeyDown: NN => {
                                  "Escape" === NN.key ? (NN.stopPropagation(), KN()) : "Tab" === NN.key && fN.current && function(NN, nN) {
                                    const eN = Array.from(NN.querySelectorAll(Ln.c)),
                                      tN = eN[0],
                                      ON = eN.at(-1);
                                    if (!tN || !ON) return;
                                    const VN = document.activeElement;
                                    !nN.shiftKey || VN !== tN && VN !== NN ? nN.shiftKey || VN !== ON || (nN.preventDefault(), tN.focus()) : (nN.preventDefault(), ON.focus())
                                  }(fN.current, NN)
                                },
                                children: [(0, BN.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, BN.jsxs)("div", {
                                    children: [(0, BN.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", eN + 1]
                                    }), (0, BN.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Qn[dN]
                                    })]
                                  }), (0, BN.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: KN,
                                    children: (0, BN.jsx)(TN, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, BN.jsx)(TO, {
                                  parts: nN,
                                  className: "DocsTextDialogPreview"
                                }), (0, BN.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === dN ? (0, BN.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, BN.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, BN.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: LN,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: NN => {
                                        jN(NN.target.value);
                                        const nN = iO(NN.target.value);
                                        null !== nN.part && VN(nN.part)
                                      }
                                    }), hN && (0, BN.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: hN
                                    })]
                                  }) : En[dN].map((NN => {
                                    const nN = Wn(rN, NN.path),
                                      eN = NN.isRequired ? JSON.stringify(qn(rN, NN.path)) === JSON.stringify(rN) : void 0 === nN;
                                    return (0, BN.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, BN.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, BN.jsx)("span", {
                                          children: NN.label
                                        }), (0, BN.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: eN,
                                          "aria-label": `Reset ${NN.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            VN(qn(rN, NN.path))
                                          },
                                          children: [(0, BN.jsx)(TN, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, BN.jsx)(JO, {
                                        property: NN,
                                        value: nN,
                                        fontAwesomeIcons: ON,
                                        onChange: nN => {
                                          VN(zn(rN, NN.path, nN))
                                        }
                                      }), !NN.isRequired && (0, BN.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", NN.defaultText]
                                      })]
                                    }, NN.path.join("."))
                                  }))
                                }), (0, BN.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, BN.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: uN,
                                    children: [(0, BN.jsx)(TN, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, BN.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: KN,
                                    children: "Done"
                                  })]
                                }), (0, BN.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: hO.map((NN => (0, BN.jsx)("option", {
                                    value: NN
                                  }, NN)))
                                })]
                              })
                            });
                            return HN ? (0, FN.createPortal)(RN, HN) : RN
                          }
                          const ZO = [{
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
                            bO = Object.keys(xn);

                          function GO(NN) {
                            let {
                              fontAwesomeIcons: nN
                            } = NN;
                            const [eN, ON] = (0, tN.useState)(ZO[0].parts), [uN, KN] = (0, tN.useState)((() => ee(ZO[0].parts))), [HN, FN] = (0, tN.useState)(null), [fN, rN] = (0, tN.useState)(!1), [dN, LN] = (0, tN.useState)(null), [jN, hN] = (0, tN.useState)(!1), [RN, XN] = (0, tN.useState)(null), YN = (0, tN.useRef)(null), gN = ee(eN);
                            (0, tN.useLayoutEffect)((() => {
                              var NN;
                              if (!RN) return;
                              const nN = NN => {
                                  var nN;
                                  return null === (nN = YN.current) || void 0 === nN ? void 0 : nN.querySelector(`[data-focus-key="${NN}"]`)
                                },
                                eN = nN(RN.key);
                              null === (NN = eN && !eN.disabled ? eN : nN(RN.fallback)) || void 0 === NN || NN.focus(), XN(null)
                            }), [RN]);
                            const JN = NN => {
                                ON(NN), KN(ee(NN)), FN(null)
                              },
                              wN = NN => {
                                JN(eN.filter(((nN, eN) => eN !== NN))), XN({
                                  key: `edit-${Math.min(NN,eN.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              ZN = (NN, nN) => {
                                const tN = [...eN],
                                  [ON] = tN.splice(NN, 1);
                                tN.splice(NN + nN, 0, ON), JN(tN);
                                XN({
                                  key: `${nN<0?"up":"down"}-${NN+nN}`,
                                  fallback: `edit-${NN+nN}`
                                })
                              };
                            return (0, BN.jsxs)("section", {
                              ref: YN,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, BN.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, BN.jsxs)("div", {
                                  children: [(0, BN.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, BN.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, BN.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: ZO.map((NN => (0, BN.jsx)("button", {
                                  type: "button",
                                  className: VN()("DocsVariantChip", {
                                    Active: gN === ee(NN.parts)
                                  }),
                                  onClick: () => {
                                    JN(NN.parts)
                                  },
                                  children: NN.label
                                }, NN.label)))
                              }), (0, BN.jsx)(TO, {
                                parts: eN,
                                className: "DocsTextEditorPreview"
                              }), (0, BN.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, BN.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, BN.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, BN.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [eN.map(((NN, nN) => {
                                      const tN = an(NN);
                                      return (0, BN.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, BN.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${nN}`,
                                          "aria-label": `Edit part ${nN+1}, ${Qn[tN]}`,
                                          onClick: () => {
                                            LN(nN)
                                          },
                                          children: [(0, BN.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Qn[tN]
                                          }), (0, BN.jsx)(TO, {
                                            parts: [NN],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== tN && (0, BN.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: An(NN)
                                          })]
                                        }), (0, BN.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, BN.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${nN+1} up`,
                                            "data-focus-key": `up-${nN}`,
                                            disabled: 0 === nN,
                                            onClick: () => {
                                              ZN(nN, -1)
                                            },
                                            children: (0, BN.jsx)(TN, {
                                              name: "chevron-up"
                                            })
                                          }), (0, BN.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${nN+1} down`,
                                            "data-focus-key": `down-${nN}`,
                                            disabled: nN === eN.length - 1,
                                            onClick: () => {
                                              ZN(nN, 1)
                                            },
                                            children: (0, BN.jsx)(TN, {
                                              name: "chevron-down"
                                            })
                                          }), (0, BN.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${nN+1}`,
                                            onClick: () => {
                                              wN(nN)
                                            },
                                            children: (0, BN.jsx)(TN, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, nN)
                                    })), 0 === eN.length && (0, BN.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, BN.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: NN => {
                                      "Escape" === NN.key && jN && (NN.stopPropagation(), hN(!1), XN({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, BN.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": jN,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        hN(!jN)
                                      },
                                      children: [(0, BN.jsx)(TN, {
                                        name: "plus"
                                      }), "Add a part", (0, BN.jsx)(TN, {
                                        name: jN ? "chevron-up" : "chevron-down"
                                      })]
                                    }), jN && (0, BN.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: bO.map((NN => (0, BN.jsx)("li", {
                                        children: (0, BN.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (NN => {
                                              JN([...eN, xn[NN]]), hN(!1), LN(eN.length)
                                            })(NN)
                                          },
                                          children: Qn[NN]
                                        })
                                      }, NN)))
                                    })]
                                  })]
                                }), (0, BN.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, BN.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, BN.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": fN,
                                      onClick: () => {
                                        rN(!fN)
                                      },
                                      children: [(0, BN.jsx)(TN, {
                                        name: fN ? "check" : "pencil"
                                      }), fN ? "Done" : "Edit"]
                                    })]
                                  }), fN ? (0, BN.jsxs)(BN.Fragment, {
                                    children: [(0, BN.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: uN,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: NN => {
                                        KN(NN.target.value);
                                        const nN = ue(NN.target.value);
                                        FN(nN.error), nN.parts && ON(nN.parts)
                                      }
                                    }), HN && (0, BN.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: HN
                                    })]
                                  }) : (0, BN.jsx)(iN, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${gN})`
                                  })]
                                })]
                              }), null !== dN && dN < eN.length && (0, BN.jsx)(wO, {
                                parts: eN,
                                index: dN,
                                fontAwesomeIcons: nN,
                                onChange: NN => {
                                  ((NN, nN) => {
                                    JN(eN.map(((eN, tN) => tN === NN ? nN : eN)))
                                  })(dN, NN)
                                },
                                FQ: () => {
                                  wN(dN), LN(null)
                                },
                                onClose: () => {
                                  LN(null), XN({
                                    key: `edit-${dN}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var sO = eN(7275),
                            cO = eN(7261),
                            oO = eN(7273),
                            yO = eN(7279);
                          const CO = 40,
                            MO = 800,
                            DO = 150,
                            pO = 8e3,
                            vO = 2e3;

                          function IO(NN, nN) {
                            return 12 * Math.log2(nN / NN)
                          }

                          function SO(NN, nN) {
                            return Math.round(NN * 2 ** (nN / 12) * 10) / 10
                          }

                          function kO(NN) {
                            return `${NN} ms`
                          }

                          function UO(NN) {
                            return `${NN} st`
                          }
                          const QO = [{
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

                          function lO(NN) {
                            let {
                              synth: nN,
                              onChange: eN
                            } = NN;
                            const tN = (0, sO.k)(nN);
                            return (0, BN.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, BN.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, BN.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, BN.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, BN.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, BN.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, BN.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: sO.f.map((NN => (0, BN.jsx)("button", {
                                      type: "button",
                                      className: VN()("DocsVariantChip", {
                                        Active: nN.waveform === NN
                                      }),
                                      "aria-pressed": nN.waveform === NN,
                                      onClick: () => {
                                        eN({
                                          waveform: NN
                                        })
                                      },
                                      children: NN
                                    }, NN)))
                                  })]
                                }), (0, BN.jsx)(eO, {
                                  label: "Pitch",
                                  min: 0,
                                  max: IO(CO, MO),
                                  step: .1,
                                  value: IO(CO, nN.pitchHz),
                                  format: () => `${nN.pitchHz} Hz`,
                                  onChange: NN => {
                                    eN({
                                      pitchHz: SO(CO, NN)
                                    })
                                  }
                                }), (0, BN.jsx)(eO, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: nN.syllableMs,
                                  format: kO,
                                  onChange: NN => {
                                    eN({
                                      syllableMs: NN
                                    })
                                  }
                                }), (0, BN.jsx)(eO, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: nN.volume,
                                  onChange: NN => {
                                    eN({
                                      volume: NN
                                    })
                                  }
                                })]
                              }), (0, BN.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, BN.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, BN.jsx)(eO, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: nN.durationMs,
                                  format: kO,
                                  onChange: NN => {
                                    eN({
                                      durationMs: NN
                                    })
                                  }
                                }), (0, BN.jsx)(eO, {
                                  label: "Fade in",
                                  min: 0,
                                  max: tN.durationMs,
                                  step: 1,
                                  value: tN.attackMs,
                                  format: kO,
                                  onChange: NN => {
                                    eN({
                                      attackMs: NN
                                    })
                                  }
                                }), (0, BN.jsx)(eO, {
                                  label: "Fade out",
                                  min: 0,
                                  max: tN.durationMs - tN.attackMs,
                                  step: 1,
                                  value: tN.releaseMs,
                                  format: kO,
                                  onChange: NN => {
                                    eN({
                                      releaseMs: NN
                                    })
                                  }
                                }), (0, BN.jsx)(eO, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: nN.glideSemitones,
                                  format: UO,
                                  onChange: NN => {
                                    eN({
                                      glideSemitones: NN
                                    })
                                  }
                                }), (0, BN.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, BN.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== nN.lowpassHz,
                                    onChange: NN => {
                                      eN({
                                        lowpassHz: NN.target.checked ? vO : null
                                      })
                                    }
                                  }), (0, BN.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== nN.lowpassHz && (0, BN.jsx)(eO, {
                                  label: "Filter",
                                  min: 0,
                                  max: IO(DO, pO),
                                  step: .1,
                                  value: IO(DO, nN.lowpassHz),
                                  format: () => `${nN.lowpassHz} Hz`,
                                  onChange: NN => {
                                    eN({
                                      lowpassHz: SO(DO, NN)
                                    })
                                  }
                                })]
                              }), (0, BN.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, BN.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), QO.map((NN => {
                                  let {
                                    key: tN,
                                    label: ON,
                                    max: VN
                                  } = NN;
                                  return (0, BN.jsx)(eO, {
                                    label: ON,
                                    min: 0,
                                    max: VN,
                                    step: .1,
                                    value: nN.intonation[tN],
                                    format: UO,
                                    onChange: NN => {
                                      eN({
                                        intonation: {
                                          ...nN.intonation,
                                          [tN]: NN
                                        }
                                      })
                                    }
                                  }, tN)
                                }))]
                              })]
                            })
                          }
                          const xO = Object.keys(sO.h),
                            aO = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function PO(NN) {
                            var nN;
                            const eN = JSON.stringify((0, sO.k)(NN));
                            return null !== (nN = xO.find((NN => JSON.stringify((0, sO.k)(sO.h[NN])) === eN))) && void 0 !== nN ? nN : null
                          }

                          function EO(NN) {
                            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof NN || null === NN) return JSON.stringify(NN);
                            return `{\n${Object.entries(NN).map((NN=>{let[eN,tN]=NN;return`${nN}    ${eN}: ${EO(tN,`${nN}    `)},`})).join("\n")}\n${nN}}`
                          }

                          function mO(NN, nN, eN) {
                            const tN = PO(NN),
                              ON = [`    line: ${JSON.stringify(nN)},`];
                            return eN && ON.push(`    speakerName: ${JSON.stringify(eN)},`), ON.push("    voice,"), `const voice = ${tN?JSON.stringify(tN):EO((0,sO.k)(NN))}\n\napi.setClientOption(playerId, "dialogue", {\n${ON.join("\n")}\n})`
                          }
                          const WO = 400,
                            zO = 90;
                          let qO = null;

                          function AO(NN, nN, eN) {
                            return qO ??= new AudioContext, qO.resume(), (0, yO.d)(qO, qO.destination, NN, nN, eN, (() => {}))
                          }

                          function NV() {
                            const [NN, nN] = (0, tN.useState)(sO.h.regular), [eN, ON] = (0, tN.useState)(aO[0]), [uN, KN] = (0, tN.useState)("Innkeeper"), [HN, FN] = (0, tN.useState)(0), fN = Lt((NN => NN.volume)), rN = (0, tN.useRef)(null), dN = (0, tN.useRef)(0), LN = (0, tN.useRef)(0), jN = () => {
                              var NN;
                              null === (NN = rN.current) || void 0 === NN || NN.call(rN), rN.current = null
                            };
                            (0, tN.useEffect)((() => () => {
                              var NN;
                              null === (NN = rN.current) || void 0 === NN || NN.call(rN), window.clearTimeout(dN.current)
                            }), []);
                            const hN = (0, tN.useMemo)((() => ({
                                line: eN,
                                speakerName: uN || void 0,
                                voice: NN
                              })), [eN, uN, NN]),
                              RN = (0, tN.useRef)(hN);
                            RN.current = hN;
                            const YN = PO(NN),
                              gN = NN => {
                                window.clearTimeout(dN.current), jN();
                                const {
                                  plan: nN,
                                  synth: eN
                                } = (0, oO.e)(NN);
                                eN && (rN.current = AO(eN, nN.blips, fN)), FN((NN => NN + 1))
                              },
                              JN = mO(NN, eN, uN);
                            return (0, BN.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, BN.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, BN.jsxs)("div", {
                                  children: [(0, BN.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, BN.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, BN.jsx)(XN, {
                                  text: JN,
                                  label: "Copy code"
                                })]
                              }), (0, BN.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [xO.map((NN => (0, BN.jsx)("button", {
                                  type: "button",
                                  className: VN()("DocsVariantChip", {
                                    Active: YN === NN
                                  }),
                                  "aria-pressed": YN === NN,
                                  onClick: () => {
                                    (NN => {
                                      const eN = sO.h[NN];
                                      nN(eN), gN({
                                        ...hN,
                                        voice: eN
                                      })
                                    })(NN)
                                  },
                                  children: NN
                                }, NN))), !YN && (0, BN.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, BN.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, BN.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, BN.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, BN.jsx)(cO.d, {
                                      display: hN
                                    }, HN)
                                  }), (0, BN.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: NN => {
                                      NN.preventDefault(), gN(hN)
                                    },
                                    children: [(0, BN.jsx)("input", {
                                      value: eN,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: NN => {
                                        ON(NN.target.value)
                                      }
                                    }), (0, BN.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, BN.jsx)(TN, {
                                        name: "play"
                                      }), (0, BN.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, BN.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: aO.map((NN => (0, BN.jsx)("button", {
                                      type: "button",
                                      className: VN()("DocsVariantChip", {
                                        Active: eN === NN
                                      }),
                                      onClick: () => {
                                        var nN;
                                        ON(nN = NN), gN({
                                          ...hN,
                                          line: nN
                                        })
                                      },
                                      children: NN
                                    }, NN)))
                                  }), (0, BN.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, BN.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, BN.jsx)("input", {
                                      value: uN,
                                      placeholder: "No name",
                                      onChange: NN => {
                                        KN(NN.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, BN.jsx)(lO, {
                                  synth: NN,
                                  onChange: eN => {
                                    const tN = {
                                      ...NN,
                                      ...eN
                                    };
                                    nN(tN);
                                    const ON = {
                                        ...hN,
                                        voice: tN
                                      },
                                      VN = performance.now();
                                    if (VN - LN.current >= zO) {
                                      LN.current = VN, jN();
                                      const NN = (0, oO.e)(ON).plan.blips[0];
                                      NN && (rN.current = AO((0, sO.k)(tN), [{
                                        ...NN,
                                        atMs: 0
                                      }], fN))
                                    }
                                    window.clearTimeout(dN.current), dN.current = window.setTimeout((() => {
                                      gN(RN.current)
                                    }), WO)
                                  }
                                })]
                              }), (0, BN.jsx)(iN, {
                                code: JN,
                                lang: "ts"
                              })]
                            })
                          }
                          var nV = eN(7294);
                          const eV = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            tV = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            OV = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${tV}`, "g"), nV.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, nV.m]
                            ];

                          function VV(NN) {
                            return `${NN.pageId}#${NN.anchor}`
                          }
                          let uV, KV, HV;

                          function FV(NN) {
                            const nN = (0, wN.g)(NN),
                              eN = new Set;
                            for (const [, , tN] of nN.matchAll(wN.c)) {
                              const NN = tN.startsWith("#") ? QN(tN) : null,
                                nN = NN ? VV({
                                  pageId: NN.page.id,
                                  anchor: NN.anchor
                                }) : null;
                              null !== nN && (uV || (uV = new Set(pN.flatMap((NN => sN(NN.layout) ? kN(NN).sections.map((nN => VV({
                                pageId: NN.id,
                                anchor: nN.heading.anchor
                              }))) : [])))), uV).has(nN) && eN.add(nN)
                            }
                            for (const [, , tN] of nN.matchAll(eV)) {
                              const NN = dn(tN);
                              NN && eN.add(VV(NN))
                            }
                            return eN
                          }

                          function fV(NN, nN) {
                            const eN = new Set,
                              tN = function(NN) {
                                return NN.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(NN);
                            for (const [, ON] of tN.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) eN.add(ON);
                            for (const [ON, VN] of OV)
                              for (const [, NN] of(0, nV.c)(tN, ON, VN)) nN.has(NN) && eN.add(NN);
                            return eN
                          }

                          function rV(NN, nN, eN, tN) {
                            const ON = NN.get(nN);
                            ON ? !tN && ON.some((NN => NN.pageId === eN.pageId)) || ON.push(eN) : NN.set(nN, [eN])
                          }
                          const dV = /^[A-Za-z_$][\w$]*$/;

                          function LV(NN) {
                            return dV.test(NN.name) ? NN.name : "options"
                          }

                          function BV(NN, nN) {
                            const eN = NN.params.map(LV).join(", ");
                            return nN ? `${NN.name} = (${eN}) => {\n\t\n}` : `api.${NN.name}(${eN})`
                          }

                          function jV(NN) {
                            let {
                              method: nN,
                              isCallback: eN
                            } = NN;
                            return (0, BN.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, BN.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [eN ? (0, BN.jsxs)(BN.Fragment, {
                                  children: [(0, BN.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: nN.name
                                  }), (0, BN.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, BN.jsxs)(BN.Fragment, {
                                  children: [(0, BN.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, BN.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: nN.name
                                  }), (0, BN.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), nN.params.map(((NN, eN) => (0, BN.jsxs)(tN.Fragment, {
                                  children: [eN > 0 && (0, BN.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, BN.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${nN.name}-${LV(NN)}`,
                                    children: NN.name
                                  })]
                                }, NN.name))), (0, BN.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: eN ? ") => " : ")"
                                }), eN && !nN.returns && (0, BN.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), nN.returns && nN.returns.type && (0, BN.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!eN && (0, BN.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, BN.jsx)(Gn, {
                                  type: nN.returns.type
                                })]
                              })]
                            })
                          }

                          function TV(NN) {
                            let {
                              title: nN,
                              references: eN
                            } = NN;
                            const ON = (0, tN.useContext)(Bn);
                            return (0, BN.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, BN.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: nN
                              }), eN.map((NN => (0, BN.jsx)(uN.c, {
                                to: xN(ON, IN(NN.pageId), NN.anchor),
                                children: NN.label
                              }, `${NN.pageId}#${NN.anchor}`)))]
                            })
                          }

                          function hV(NN) {
                            var nN, eN;
                            let {
                              pageId: tN,
                              anchor: ON
                            } = NN;
                            const VN = VV({
                                pageId: tN,
                                anchor: ON
                              }),
                              uN = null !== (nN = function() {
                                if (!HV) {
                                  HV = new Map;
                                  const tN = new Set(pN.filter((NN => "callbacks" === NN.layout)).flatMap((NN => kN(NN).sections.map((NN => NN.heading.text)))));
                                  for (const ON of pN)
                                    if ("article" === ON.layout || "snippets" === ON.layout)
                                      for (const VN of (0, wN.s)(kN(ON)))
                                        for (const {
                                            code: uN
                                          }
                                          of(0, wN.k)(VN.blocks))
                                          for (const KN of fV(uN, tN)) {
                                            const tN = rn().get(KN);
                                            if (tN) {
                                              var NN, nN, eN;
                                              const uN = {
                                                pageId: ON.id,
                                                anchor: null !== (NN = null === (nN = VN.heading) || void 0 === nN ? void 0 : nN.anchor) && void 0 !== NN ? NN : "",
                                                label: null !== (eN = ON.navTitle) && void 0 !== eN ? eN : ON.title
                                              };
                                              rV(HV, VV(tN), uN, !1)
                                            }
                                          }
                                }
                                return HV
                              }().get(VN)) && void 0 !== nN ? nN : [],
                              KN = null !== (eN = function() {
                                if (!KV) {
                                  KV = new Map;
                                  const NN = IN("changelog");
                                  for (const nN of kN(NN).sections) {
                                    const eN = new Set(nN.blocks.flatMap((NN => [...FV(NN)])));
                                    for (const tN of eN) {
                                      const eN = {
                                        pageId: NN.id,
                                        anchor: nN.heading.anchor,
                                        label: nN.heading.text
                                      };
                                      rV(KV, tN, eN, !0)
                                    }
                                  }
                                }
                                return KV
                              }().get(VN)) && void 0 !== eN ? eN : [];
                            return 0 === uN.length && 0 === KN.length ? null : (0, BN.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [uN.length > 0 && (0, BN.jsx)(TV, {
                                title: "Used in",
                                references: uN
                              }), KN.length > 0 && (0, BN.jsx)(TV, {
                                title: "Changelog",
                                references: KN
                              })]
                            })
                          }

                          function RV(NN) {
                            let {
                              method: nN,
                              pageId: eN,
                              anchor: tN,
                              isCallback: ON
                            } = NN;
                            const VN = ON ? void 0 : Kn().get(nN.name),
                              uN = nN.description.length > 0 || null === VN || void 0 === VN || !VN.description ? nN.description : (0, wN.y)(VN.description);
                            return (0, BN.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, BN.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, BN.jsx)(de, {
                                  level: 2,
                                  text: nN.name,
                                  anchor: tN,
                                  className: "DocsCardTitle"
                                }), (0, BN.jsx)(XN, {
                                  text: BV(nN, ON),
                                  label: ON ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, BN.jsx)(jV, {
                                method: nN,
                                isCallback: ON
                              }), VN && null !== VN.deprecation && (0, BN.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, BN.jsx)("strong", {
                                  children: "Deprecated"
                                }), VN.deprecation && (0, BN.jsxs)(BN.Fragment, {
                                  children: [": ", (0, BN.jsx)(wn, {
                                    text: (KN = VN.deprecation, (0, nV.x)(KN, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, nV.i)("`\\w"), (NN => {
                                      let [nN] = NN;
                                      return rn().has(nN) ? `\`${nN}\`` : nN
                                    })))
                                  })]
                                })]
                              }), uN.length > 0 && (0, BN.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, BN.jsx)(Te, {
                                  blocks: uN
                                })
                              }), nN.params.length > 0 && (0, BN.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, BN.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, BN.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: nN.params.map((NN => (0, BN.jsxs)("div", {
                                    id: `${nN.name}-${LV(NN)}`,
                                    className: "DocsParam",
                                    children: [(0, BN.jsxs)("dt", {
                                      children: [(0, BN.jsx)("code", {
                                        className: "DocsParamName",
                                        children: NN.name
                                      }), (0, BN.jsx)(Gn, {
                                        type: NN.type
                                      })]
                                    }), NN.description && (0, BN.jsx)("dd", {
                                      children: (0, BN.jsx)(wn, {
                                        text: NN.description
                                      })
                                    })]
                                  }, NN.name)))
                                })]
                              }), nN.returns && (nN.returns.type || nN.returns.description.length > 0) && (0, BN.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, BN.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, BN.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [nN.returns.type && (0, BN.jsx)(Gn, {
                                    type: nN.returns.type
                                  }), nN.returns.description.length > 0 && (0, BN.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, BN.jsx)(Te, {
                                      blocks: nN.returns.description
                                    })
                                  })]
                                })]
                              }), (0, BN.jsx)(hV, {
                                pageId: eN,
                                anchor: tN
                              })]
                            });
                            var KN
                          }

                          function XV(NN) {
                            var nN;
                            return null !== NN.defaultValue && "undefined" !== NN.defaultValue ? NN.defaultValue : null !== (nN = NN.example) && void 0 !== nN ? nN : "value"
                          }

                          function YV(NN) {
                            let {
                              setting: nN,
                              pageId: eN,
                              anchor: tN,
                              setterSnippet: ON
                            } = NN;
                            const VN = null === nN.defaultValue ? null : Rn(nN.defaultValue);
                            return (0, BN.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, BN.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, BN.jsx)(de, {
                                  level: 2,
                                  text: nN.name,
                                  anchor: tN,
                                  className: "DocsCardTitle"
                                }), (0, BN.jsx)(XN, {
                                  text: ON(nN.name, XV(nN)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, BN.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, BN.jsxs)("div", {
                                  children: [(0, BN.jsx)("dt", {
                                    children: "Type"
                                  }), (0, BN.jsx)("dd", {
                                    children: (0, BN.jsx)(Gn, {
                                      type: nN.type
                                    })
                                  })]
                                }), null !== nN.defaultValue && (0, BN.jsxs)("div", {
                                  children: [(0, BN.jsx)("dt", {
                                    children: "Default"
                                  }), (0, BN.jsx)("dd", {
                                    children: (0, BN.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [VN && (0, BN.jsx)(Xn, {
                                        colour: VN
                                      }), nN.defaultValue]
                                    })
                                  })]
                                }), null !== nN.example && (0, BN.jsxs)("div", {
                                  children: [(0, BN.jsx)("dt", {
                                    children: "Example"
                                  }), (0, BN.jsx)("dd", {
                                    children: (0, BN.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: nN.example
                                    })
                                  })]
                                })]
                              }), nN.description.length > 0 && (0, BN.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, BN.jsx)(Te, {
                                  blocks: nN.description
                                })
                              }), (0, BN.jsx)(hV, {
                                pageId: eN,
                                anchor: tN
                              })]
                            })
                          }

                          function gV(NN) {
                            let {
                              section: nN
                            } = NN;
                            return (0, BN.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, BN.jsx)(de, {
                                level: 2,
                                text: nN.heading.text,
                                anchor: nN.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, BN.jsx)("div", {
                                className: "DocsProse",
                                children: (0, BN.jsx)(Te, {
                                  blocks: nN.blocks
                                })
                              })]
                            })
                          }

                          function JV(NN) {
                            let {
                              section: nN
                            } = NN;
                            return (0, BN.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, BN.jsx)(de, {
                                level: nN.heading.level,
                                text: nN.heading.text,
                                anchor: nN.heading.anchor
                              }), (0, BN.jsx)(Te, {
                                blocks: nN.blocks
                              })]
                            })
                          }
                          const iV = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function wV(NN) {
                            let {
                              page: nN,
                              section: eN
                            } = NN;
                            if ("methods" === nN.layout || "callbacks" === nN.layout) return (0, BN.jsx)(RV, {
                              method: be(eN),
                              pageId: nN.id,
                              anchor: eN.heading.anchor,
                              isCallback: "callbacks" === nN.layout
                            });
                            if ("settings" === nN.layout) {
                              const NN = function(NN) {
                                const nN = {
                                  name: NN.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const tN of NN.blocks) {
                                  var eN;
                                  if (Ze(tN)) continue;
                                  const NN = "paragraph" === tN.kind ? tN.text.match(Ge) : null;
                                  if (!NN) {
                                    nN.description.push(tN);
                                    continue
                                  }
                                  const ON = null !== (eN = we(NN[2])) && void 0 !== eN ? eN : NN[2];
                                  "Type" === NN[1] ? nN.type = ON : "Default" === NN[1] ? nN.defaultValue = ON : "" !== ON && (nN.example = ON)
                                }
                                return nN.type ? nN : null
                              }(eN);
                              if (NN) return (0, BN.jsx)(YV, {
                                setting: NN,
                                pageId: nN.id,
                                anchor: eN.heading.anchor,
                                setterSnippet: nN.setterSnippet
                              })
                            }
                            return "snippets" === nN.layout ? (0, BN.jsx)(gV, {
                              section: eN
                            }) : "changelog" === nN.layout ? (0, BN.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, BN.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, BN.jsx)(de, {
                                  level: 2,
                                  text: eN.heading.text,
                                  anchor: eN.heading.anchor
                                })
                              }), (0, BN.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, BN.jsx)(Te, {
                                  blocks: se(eN.blocks)
                                })
                              })]
                            }) : nN.gallery ? (0, BN.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, BN.jsx)(de, {
                                level: eN.heading.level,
                                text: eN.heading.text,
                                anchor: eN.heading.anchor
                              }), (0, BN.jsx)(ct, {
                                kind: nN.gallery,
                                content: kN(nN),
                                blocks: eN.blocks
                              })]
                            }) : (0, BN.jsx)(JV, {
                              section: eN
                            })
                          }

                          function ZV(NN) {
                            let {
                              page: nN,
                              onTocChange: eN
                            } = NN;
                            const ON = kN(nN),
                              [VN, uN] = (0, tN.useState)(""),
                              KN = "article" !== nN.layout,
                              HN = Xe(nN.gallery) ? nN.gallery : null,
                              FN = null !== HN,
                              fN = VN.trim().toLowerCase(),
                              rN = (0, tN.useRef)(null),
                              dN = (0, tN.useCallback)((NN => {
                                var nN;
                                null === (nN = rN.current) || void 0 === nN || nN.preview(NN)
                              }), []),
                              LN = (0, tN.useMemo)((() => {
                                if (!nN.hasParticlePlayground) return [];
                                const NN = Ce(ON.intro).find((NN => "names" === NN.kind && !NN.names.some((NN => null !== Qe(NN.name)))));
                                return "names" === (null === NN || void 0 === NN ? void 0 : NN.kind) ? NN.names.map((NN => NN.name)) : []
                              }), [nN, ON]),
                              jN = (0, tN.useMemo)((() => {
                                if (!nN.hasTextPlayground) return [];
                                const NN = ON.sections.flatMap((NN => NN.blocks.flatMap((NN => {
                                  var nN;
                                  return (null !== (nN = ye(NN)) && void 0 !== nN ? nN : []).flatMap((NN => Un(NN.name) ? [NN.name] : []))
                                }))));
                                return [...new Set(NN)]
                              }), [nN, ON]),
                              TN = (0, tN.useMemo)((() => fN ? ON.sections.filter((NN => function(NN, nN) {
                                return !!NN.heading.text.toLowerCase().includes(nN) || NN.blocks.some((NN => (0, wN.g)(NN).toLowerCase().includes(nN)))
                              }(NN, fN))) : ON.sections), [ON, fN]),
                              hN = (0, tN.useMemo)((() => function(NN, nN) {
                                return "article" !== NN.layout ? nN.map((NN => ({
                                  anchor: NN.heading.anchor,
                                  text: NN.heading.text,
                                  level: 2
                                }))) : nN.flatMap((NN => {
                                  const nN = NN.blocks.flatMap((NN => "heading" === NN.kind && 3 === NN.level ? [{
                                    anchor: NN.anchor,
                                    text: NN.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: NN.heading.anchor,
                                    text: NN.heading.text,
                                    level: 2
                                  }, ...nN]
                                }))
                              }(nN, TN)), [nN, TN]);
                            return (0, tN.useEffect)((() => {
                              eN(hN)
                            }), [hN, eN]), (0, BN.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, BN.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, BN.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: ON.title || nN.title
                                }), (0, BN.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: nN.summary
                                }), (0, BN.jsx)(At, {
                                  page: nN
                                }), KN && (0, BN.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, BN.jsxs)("span", {
                                    children: [(0, BN.jsx)("strong", {
                                      children: ON.sections.length
                                    }), " ", iV[nN.layout]]
                                  })
                                })]
                              }), "" === nN.slug && (0, BN.jsx)(yt, {}), HN && (0, BN.jsx)(pt, {
                                kind: HN
                              }, HN), nN.hasParticlePlayground && (0, BN.jsx)(rO, {
                                ref: rN,
                                textures: LN
                              }), !FN && ON.intro.length > 0 && (0, BN.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: nN.gallery ? (0, BN.jsx)(Yt.Provider, {
                                  value: nN.hasParticlePlayground ? dN : null,
                                  children: (0, BN.jsx)(ct, {
                                    kind: nN.gallery,
                                    content: ON,
                                    blocks: ON.intro
                                  })
                                }) : (0, BN.jsx)(Te, {
                                  blocks: se(ON.intro)
                                })
                              }), nN.hasTextPlayground && (0, BN.jsx)(GO, {
                                fontAwesomeIcons: jN
                              }), nN.hasVoicePlayground && (0, BN.jsx)(NV, {}), nN.childPageIds && (0, BN.jsx)(yt, {
                                cards: nN.childPageIds.map((NN => ({
                                  pageId: NN
                                }))),
                                label: nN.title
                              }), KN && (0, BN.jsx)(Je, {
                                className: "DocsFilterBar",
                                value: VN,
                                placeholder: `Filter ${ON.sections.length} ${iV[nN.layout]}\u2026`,
                                label: `Filter ${iV[nN.layout]}`,
                                onChange: uN,
                                count: fN ? {
                                  visible: TN.length,
                                  total: ON.sections.length
                                } : null
                              }), !FN && (0, BN.jsxs)("div", {
                                className: `DocsSections Layout-${nN.layout}`,
                                children: [TN.map((NN => (0, BN.jsx)(wV, {
                                  page: nN,
                                  section: NN
                                }, NN.heading.anchor))), 0 === TN.length && (0, BN.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", iV[nN.layout], " match \u201c", VN, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const bV = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function GV(NN) {
                            let {
                              entry: nN,
                              isActive: eN,
                              onNavigate: tN,
                              label: ON,
                              children: uN
                            } = NN;
                            return (0, BN.jsx)("a", {
                              href: `#${nN.anchor}`,
                              "aria-label": ON,
                              className: VN()(`Level${nN.level}`, {
                                Active: eN
                              }),
                              "aria-current": eN ? "location" : void 0,
                              onClick: NN => {
                                NN.preventDefault(), tN(nN.anchor)
                              },
                              children: uN
                            })
                          }

                          function sV(NN) {
                            let {
                              toc: nN,
                              activeAnchor: eN,
                              onNavigate: ON
                            } = NN;
                            const uN = Math.max(0, nN.findIndex((NN => NN.anchor === eN))),
                              KN = (0, tN.useRef)(null),
                              HN = (0, tN.useRef)(!1);
                            (0, tN.useEffect)((() => {
                              var NN, eN;
                              const tN = null === (NN = KN.current) || void 0 === NN ? void 0 : NN.closest(".DocsToc"),
                                ON = null === (eN = KN.current) || void 0 === eN ? void 0 : eN.querySelector(".DocsTimelineNotch.Active");
                              if (!tN || !ON) return;
                              let VN = 0;
                              if (uN === nN.length - 1) VN = tN.scrollHeight;
                              else if (uN > 0) {
                                const NN = tN.getBoundingClientRect(),
                                  nN = ON.getBoundingClientRect();
                                VN = tN.scrollTop + nN.top + nN.height / 2 - (NN.top + tN.clientHeight / 2)
                              }
                              tN.scrollTo({
                                top: VN,
                                behavior: HN.current ? "smooth" : "auto"
                              }), HN.current = !0
                            }), [uN, nN.length]);
                            const FN = [];
                            return nN.forEach(((NN, nN) => {
                              var eN, tN, ON;
                              const VN = function(NN) {
                                  const nN = NN.trim().match(bV);
                                  return nN ? {
                                    day: nN[1],
                                    month: `${nN[2]} ${nN[3]}`
                                  } : null
                                }(NN.text),
                                uN = null !== (eN = null === VN || void 0 === VN ? void 0 : VN.month) && void 0 !== eN ? eN : null;
                              null !== uN && (null === (tN = FN.at(-1)) || void 0 === tN ? void 0 : tN.month) === uN || FN.push({
                                month: uN,
                                entries: []
                              }), FN.at(-1).entries.push({
                                entry: NN,
                                day: null !== (ON = null === VN || void 0 === VN ? void 0 : VN.day) && void 0 !== ON ? ON : null,
                                index: nN
                              })
                            })), (0, BN.jsx)("ol", {
                              ref: KN,
                              className: "DocsTimeline",
                              children: FN.map((NN => {
                                let {
                                  month: nN,
                                  entries: eN
                                } = NN;
                                return (0, BN.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [nN && (0, BN.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: nN
                                  }), (0, BN.jsx)("ol", {
                                    children: eN.map((NN => {
                                      let {
                                        entry: nN,
                                        day: eN,
                                        index: tN
                                      } = NN;
                                      return (0, BN.jsx)("li", {
                                        className: VN()("DocsTimelineNotch", {
                                          Passed: tN < uN,
                                          Active: tN === uN
                                        }),
                                        children: (0, BN.jsx)(GV, {
                                          entry: nN,
                                          isActive: tN === uN,
                                          onNavigate: ON,
                                          label: nN.text,
                                          children: (0, BN.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== eN && void 0 !== eN ? eN : nN.text
                                          })
                                        })
                                      }, nN.anchor)
                                    }))
                                  })]
                                }, eN[0].entry.anchor)
                              }))
                            })
                          }

                          function cV(NN) {
                            let {
                              isChangelog: nN,
                              toc: eN,
                              activeAnchor: tN,
                              onNavigate: ON
                            } = NN;
                            return 0 === eN.length ? null : (0, BN.jsxs)(BN.Fragment, {
                              children: [(0, BN.jsx)("div", {
                                className: "DocsTocTitle",
                                children: nN ? "Updates" : "On this page"
                              }), nN ? (0, BN.jsx)(sV, {
                                toc: eN,
                                activeAnchor: tN,
                                onNavigate: ON
                              }) : (0, BN.jsx)("ul", {
                                children: eN.map((NN => (0, BN.jsx)("li", {
                                  children: (0, BN.jsx)(GV, {
                                    entry: NN,
                                    isActive: NN.anchor === tN,
                                    onNavigate: ON,
                                    children: NN.text.replace(/`/g, "")
                                  })
                                }, NN.anchor)))
                              })]
                            })
                          }
                          const oV = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            yV = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            CV = 20,
                            MV = 10,
                            DV = 40,
                            pV = 120;
                          let vV;

                          function IV(NN) {
                            const nN = NN.gallery;
                            if (!nN) return [];
                            if (Xe(nN)) return function(NN) {
                              return ge(NN).entries.map((NN => NN.name))
                            }(nN).map((eN => ({
                              page: NN,
                              anchor: De(nN, eN),
                              title: eN,
                              kind: yV[nN],
                              text: "",
                              listedUnder: NN.title
                            })));
                            const eN = kN(NN);
                            return (0, wN.s)(eN).flatMap((tN => {
                              const ON = tN.heading ? `${NN.title} \u203a ${tN.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : NN.title;
                              return ve(nN, eN, tN.blocks).flatMap((eN => "names" !== eN.kind ? [] : eN.names.map((tN => {
                                const VN = eN.isSongs ? "Song" : yV[nN];
                                return {
                                  page: NN,
                                  anchor: tN.anchor,
                                  title: tN.name,
                                  kind: VN,
                                  text: "",
                                  listedUnder: ON
                                }
                              }))))
                            }))
                          }

                          function SV(NN, nN, eN) {
                            const tN = NN.title.toLowerCase();
                            let ON = 0;
                            if (tN === nN) ON = 100;
                            else if (tN.startsWith(nN)) ON = 80;
                            else if (tN.includes(nN)) ON = 60;
                            else if (eN.every((NN => tN.includes(NN)))) ON = 45;
                            else {
                              if (!NN.text.toLowerCase().includes(nN)) return 0;
                              ON = 20
                            }
                            return ON - Math.min(tN.length / 10, 9) + ("Page" === NN.kind ? 8 : "Method" === NN.kind ? 3 : 0) - (NN.listedUnder ? CV : 0)
                          }

                          function kV(NN, nN) {
                            const eN = NN.toLowerCase().indexOf(nN),
                              tN = Math.max(0, eN - pV / 3);
                            return `${tN>0?"\u2026":""}${NN.slice(tN,tN+pV)}${tN+pV<NN.length?"\u2026":""}`
                          }

                          function UV(NN) {
                            let {
                              text: nN,
                              query: eN
                            } = NN;
                            const tN = eN ? nN.toLowerCase().indexOf(eN) : -1;
                            return -1 === tN ? (0, BN.jsx)(BN.Fragment, {
                              children: nN
                            }) : (0, BN.jsxs)(BN.Fragment, {
                              children: [nN.slice(0, tN), (0, BN.jsx)("mark", {
                                children: nN.slice(tN, tN + eN.length)
                              }), nN.slice(tN + eN.length)]
                            })
                          }

                          function QV(NN) {
                            let {
                              basePath: nN,
                              onClose: eN
                            } = NN;
                            const ON = (0, KN.A)(),
                              [uN, HN] = (0, tN.useState)(""),
                              [FN, fN] = (0, tN.useState)(0),
                              rN = (0, tN.useRef)(null),
                              dN = (0, tN.useRef)(null),
                              LN = uN.trim().toLowerCase(),
                              jN = (0, tN.useMemo)((() => {
                                const NN = (vV || (vV = pN.flatMap((NN => {
                                  const nN = kN(NN);
                                  return [{
                                    page: NN,
                                    anchor: "",
                                    title: NN.title,
                                    kind: "Page",
                                    text: NN.summary
                                  }, ...nN.sections.flatMap((nN => {
                                    const eN = nN.blocks.filter((NN => "paragraph" === NN.kind)).map(wN.g).join(" ").replace(/[`*]/g, ""),
                                      tN = {
                                        page: NN,
                                        anchor: nN.heading.anchor,
                                        title: nN.heading.text.replace(/`/g, ""),
                                        kind: oV[NN.layout],
                                        text: eN
                                      },
                                      ON = nN.blocks.flatMap((nN => "article" === NN.layout && "heading" === nN.kind && 3 === nN.level ? [{
                                        page: NN,
                                        anchor: nN.anchor,
                                        title: nN.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: tN.title
                                      }] : []));
                                    return [tN, ...ON]
                                  })), ...IV(NN)]
                                }))), vV);
                                if (!LN) return NN.filter((NN => "Page" === NN.kind));
                                const nN = LN.split(/\s+/);
                                let eN = 0;
                                return NN.map((NN => ({
                                  entry: NN,
                                  score: SV(NN, LN, nN)
                                }))).filter((NN => NN.score > 0)).sort(((NN, nN) => nN.score - NN.score)).filter((NN => !NN.entry.listedUnder || (eN++, eN <= MV))).slice(0, DV).map((NN => NN.entry))
                              }), [LN]);
                            (0, tN.useEffect)((() => {
                              fN(0)
                            }), [LN]), (0, tN.useEffect)((() => {
                              const NN = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === NN || void 0 === NN || NN.focus()
                              }
                            }), []), (0, tN.useEffect)((() => {
                              var NN, nN;
                              null === (NN = rN.current) || void 0 === NN || null === (nN = NN.querySelector(".Active")) || void 0 === nN || nN.scrollIntoView({
                                block: "nearest"
                              })
                            }), [FN]);
                            const hN = NN => {
                              ON(xN(nN, NN.page, NN.anchor)), eN()
                            };
                            return (0, BN.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: NN => {
                                NN.target === NN.currentTarget && eN()
                              },
                              children: (0, BN.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: NN => {
                                  NN.target !== dN.current && NN.preventDefault()
                                },
                                onKeyDown: NN => {
                                  if ("Escape" === NN.key) eN();
                                  else if ("Tab" === NN.key) {
                                    var nN;
                                    NN.preventDefault(), null === (nN = dN.current) || void 0 === nN || nN.focus()
                                  }
                                },
                                children: [(0, BN.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, BN.jsx)(TN, {
                                    name: "magnifying-glass"
                                  }), (0, BN.jsx)("input", {
                                    ref: dN,
                                    autoFocus: !0,
                                    value: uN,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": jN.length > 0 ? `DocsSearchResult-${FN}` : void 0,
                                    onChange: NN => {
                                      HN(NN.target.value)
                                    },
                                    onKeyDown: NN => {
                                      if ("ArrowDown" === NN.key || "ArrowUp" === NN.key) {
                                        NN.preventDefault();
                                        const nN = "ArrowDown" === NN.key ? 1 : -1;
                                        fN((FN + nN + jN.length) % Math.max(jN.length, 1))
                                      } else "Enter" === NN.key && jN[FN] && hN(jN[FN])
                                    }
                                  }), (0, BN.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, BN.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: rN,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!LN && (0, BN.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), jN.map(((NN, nN) => {
                                    var eN;
                                    return (0, BN.jsxs)("li", {
                                      id: `DocsSearchResult-${nN}`,
                                      role: "option",
                                      "aria-selected": nN === FN,
                                      className: VN()("DocsSearchResult", {
                                        Active: nN === FN
                                      }),
                                      onMouseMove: () => {
                                        fN(nN)
                                      },
                                      onClick: () => {
                                        hN(NN)
                                      },
                                      children: [(0, BN.jsx)(TN, {
                                        name: NN.page.icon
                                      }), (0, BN.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, BN.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, BN.jsx)(UV, {
                                            text: NN.title,
                                            query: LN
                                          })
                                        }), NN.text && (0, BN.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, BN.jsx)(UV, {
                                            text: kV(NN.text, LN),
                                            query: LN
                                          })
                                        })]
                                      }), (0, BN.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === NN.kind ? "Page" : null !== (eN = NN.listedUnder) && void 0 !== eN ? eN : `${NN.kind} \xb7 ${NN.page.title}`
                                      })]
                                    }, `${NN.page.id}#${NN.anchor}`)
                                  })), LN && 0 === jN.length && (0, BN.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", uN, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function lV(NN, nN) {
                            if (nN < 10) return `${NN.toFixed(1)}s`;
                            const eN = Math.floor(NN);
                            return `${Math.floor(eN/60)}:${String(eN%60).padStart(2,"0")}`
                          }

                          function xV() {
                            const NN = Lt((NN => NN.track)),
                              nN = Lt((NN => NN.volume)),
                              [eN, ON] = (0, tN.useState)(0),
                              uN = (0, tN.useRef)(Ot);
                            if ((0, tN.useEffect)((() => {
                                if (!NN) return;
                                if (ON(ht()), "playing" !== NN.status) return;
                                let nN = 0;
                                const eN = () => {
                                  ON(ht()), nN = requestAnimationFrame(eN)
                                };
                                return nN = requestAnimationFrame(eN), () => {
                                  cancelAnimationFrame(nN)
                                }
                              }), [NN]), !NN) return null;
                            const KN = "paused" !== NN.status,
                              HN = Math.min(eN, NN.duration);
                            return (0, BN.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, BN.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, BN.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": KN ? `Pause ${NN.name}` : `Play ${NN.name}`,
                                  onClick: Tt,
                                  children: (0, BN.jsx)(TN, {
                                    name: KN ? "pause" : "play"
                                  })
                                }), (0, BN.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, BN.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, BN.jsx)("code", {
                                      children: NN.name
                                    }), (0, BN.jsx)("span", {
                                      children: NN.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, BN.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, BN.jsx)("span", {
                                      children: lV(HN, NN.duration)
                                    }), (0, BN.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: NN.duration || 1,
                                      step: .01,
                                      value: HN,
                                      disabled: 0 === NN.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${lV(HN,NN.duration)} of ${lV(NN.duration,NN.duration)}`,
                                      onChange: NN => {
                                        const nN = Number(NN.target.value);
                                        ! function(NN) {
                                          var nN;
                                          Ft = NN, null === (nN = Kt) || void 0 === nN || nN.seek(NN)
                                        }(nN), ON(nN)
                                      }
                                    }), (0, BN.jsx)("span", {
                                      children: NN.duration > 0 ? lV(NN.duration, NN.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, BN.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, BN.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === nN ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === nN ? Rt(uN.current) : (uN.current = nN, Rt(0))
                                    },
                                    children: (0, BN.jsx)(TN, {
                                      name: "volume",
                                      className: VN()({
                                        Muted: 0 === nN
                                      })
                                    })
                                  }), (0, BN.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: nN,
                                    "aria-label": "Volume",
                                    onChange: NN => {
                                      Rt(Number(NN.target.value))
                                    }
                                  })]
                                }), (0, BN.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var nN;
                                    null === (nN = document.querySelector(`[data-docs-track="${CSS.escape(Vt(NN.name,NN.isSong))}"]`)) || void 0 === nN || nN.focus(), Xt()
                                  },
                                  children: (0, BN.jsx)(TN, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var aV = eN(40);
                          const PV = "docsTheme",
                            EV = window.matchMedia("(prefers-color-scheme: light)");

                          function mV(NN) {
                            let {
                              theme: nN,
                              onChange: eN
                            } = NN;
                            const tN = "dark" === nN ? "light" : "dark";
                            return (0, BN.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${tN} theme`,
                              title: `Switch to ${tN} theme`,
                              onClick: () => {
                                eN(tN)
                              },
                              children: (0, BN.jsx)(TN, {
                                name: "dark" === nN ? "moon" : "sun"
                              })
                            })
                          }
                          const WV = "https://github.com/Bloxdy/code-api",
                            zV = "https://discord.gg/playbloxd",
                            qV = 180,
                            AV = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Nu(NN) {
                            let {
                              basePath: nN,
                              activePageId: eN,
                              onNavigate: tN
                            } = NN;
                            return (0, BN.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: vN.map((NN => (0, BN.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, BN.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: NN.title
                                }), NN.pageIds.map((NN => {
                                  var ON;
                                  const KN = IN(NN);
                                  return (0, BN.jsxs)(uN.c, {
                                    to: xN(nN, KN),
                                    className: VN()("DocsNavLink", {
                                      Active: KN.id === eN
                                    }),
                                    "aria-current": KN.id === eN ? "page" : void 0,
                                    onClick: tN,
                                    children: [(0, BN.jsx)(TN, {
                                      name: KN.icon
                                    }), (0, BN.jsx)("span", {
                                      children: null !== (ON = KN.navTitle) && void 0 !== ON ? ON : KN.title
                                    })]
                                  }, KN.id)
                                }))]
                              }, NN.title)))
                            })
                          }

                          function nu(NN) {
                            let {
                              basePath: nN,
                              pageId: eN
                            } = NN;
                            const tN = vN.flatMap((NN => NN.pageIds)),
                              ON = tN.indexOf(eN),
                              VN = ON > 0 ? IN(tN[ON - 1]) : null,
                              KN = ON < tN.length - 1 ? IN(tN[ON + 1]) : null;
                            return (0, BN.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [VN ? (0, BN.jsxs)(uN.c, {
                                className: "DocsPagerLink Previous",
                                to: xN(nN, VN),
                                children: [(0, BN.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, BN.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: VN.title
                                })]
                              }) : (0, BN.jsx)("span", {}), KN && (0, BN.jsxs)(uN.c, {
                                className: "DocsPagerLink Next",
                                to: xN(nN, KN),
                                children: [(0, BN.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, BN.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: KN.title
                                })]
                              })]
                            })
                          }

                          function eu(NN) {
                            let {
                              basePath: nN,
                              embedded: eN = !1
                            } = NN;
                            const {
                              pageSlug: ON = ""
                            } = (0, KN.I)(), FN = (0, KN.w)(), fN = (0, KN.A)(), rN = (dN = ON, pN.find((NN => NN.slug === dN)));
                            var dN;
                            const [LN, jN] = function() {
                              const [NN, nN] = (0, tN.useState)((() => {
                                const NN = aV.h.getItem(PV);
                                return "dark" === NN || "light" === NN ? NN : null
                              })), [eN, ON] = (0, tN.useState)(EV.matches ? "light" : "dark");
                              return (0, tN.useEffect)((() => {
                                const NN = () => {
                                  ON(EV.matches ? "light" : "dark")
                                };
                                return EV.addEventListener("change", NN), () => {
                                  EV.removeEventListener("change", NN)
                                }
                              }), []), [null !== NN && void 0 !== NN ? NN : eN, NN => {
                                aV.h.setItem(PV, NN), nN(NN)
                              }]
                            }(), [hN, RN] = (0, tN.useState)(null), [XN, YN] = (0, tN.useState)(!1), [gN, JN] = (0, tN.useState)(!1), [iN, ZN] = (0, tN.useState)([]), bN = function(NN, nN) {
                              const [eN, ON] = (0, tN.useState)("");
                              return (0, tN.useEffect)((() => {
                                if (!nN) return;
                                let eN = 0;
                                const tN = () => {
                                    var tN, VN;
                                    eN = 0;
                                    const uN = nN.getBoundingClientRect().top + qV;
                                    let KN = null !== (tN = null === (VN = NN[0]) || void 0 === VN ? void 0 : VN.anchor) && void 0 !== tN ? tN : "";
                                    for (const nN of NN) {
                                      const NN = document.getElementById(nN.anchor);
                                      NN && NN.getBoundingClientRect().top <= uN && (KN = nN.anchor)
                                    }
                                    nN.scrollTop + nN.clientHeight >= nN.scrollHeight - 2 && nN.scrollTop > 0 && NN.length > 0 && (KN = NN[NN.length - 1].anchor), ON(KN)
                                  },
                                  VN = () => {
                                    eN || (eN = requestAnimationFrame(tN))
                                  };
                                return tN(), nN.addEventListener("scroll", VN, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(eN), nN.removeEventListener("scroll", VN)
                                }
                              }), [NN, nN]), eN
                            }(iN, hN), GN = "" === ON && FN.hash ? function(NN) {
                              const nN = (0, wN.n)(NN);
                              if (UN(IN("welcome"), nN)) return null;
                              const eN = Object.hasOwn(lN, nN) ? lN[nN] : null;
                              if (eN) return {
                                page: IN(eN.pageId),
                                anchor: eN.anchor
                              };
                              const tN = IN("readme");
                              return UN(tN, nN) ? {
                                page: tN,
                                anchor: nN
                              } : QN(`#${nN}`)
                            }(FN.hash) : null;
                            (0, tN.useEffect)((() => (HN.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              HN.d.set({
                                musicOnFromPage: !0
                              }), Xt()
                            })), []), (0, tN.useEffect)((() => {
                              const NN = NN => {
                                const nN = NN.target;
                                if (nN.closest(".DocsTextDialog")) return;
                                const eN = nN.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(nN.tagName);
                                "k" === NN.key && (NN.metaKey || NN.ctrlKey) || "/" === NN.key && !eN ? (NN.preventDefault(), JN(!0)) : "Escape" === NN.key && YN(!1)
                              };
                              return window.addEventListener("keydown", NN), () => {
                                window.removeEventListener("keydown", NN)
                              }
                            }), []);
                            const sN = (0, tN.useRef)(null);
                            (0, tN.useLayoutEffect)((() => {
                              var NN, nN;
                              if (!hN) return;
                              const eN = sN.current === FN.pathname;
                              sN.current = FN.pathname;
                              const tN = (0, wN.n)(FN.hash),
                                ON = tN ? document.getElementById(tN) : null;
                              if (null === (NN = hN.querySelector(".DocsTargeted")) || void 0 === NN || NN.classList.remove("DocsTargeted"), null === ON || void 0 === ON || null === (nN = ON.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === nN || nN.classList.add("DocsTargeted"), ON) {
                                var VN;
                                const NN = ON.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (VN = ON.closest(".DocsChangelogEntry")) && void 0 !== VN ? VN : ON).scrollIntoView({
                                  block: NN ? "center" : "start",
                                  behavior: eN ? "smooth" : "auto"
                                })
                              } else eN || hN.scrollTo({
                                top: 0
                              })
                            }), [hN, FN.pathname, FN.hash, FN.key]);
                            const cN = (0, tN.useCallback)((() => {
                                YN(!1)
                              }), []),
                              oN = (0, tN.useCallback)((NN => {
                                fN({
                                  hash: NN
                                })
                              }), [fN]);
                            if (GN) return (0, BN.jsx)(KN.e, {
                              replace: !0,
                              to: xN(nN, GN.page, GN.anchor)
                            });
                            if (!rN) return (0, BN.jsx)(KN.e, {
                              replace: !0,
                              to: nN
                            });
                            const yN = eN ? "div" : "main";
                            return (0, BN.jsx)(Bn.Provider, {
                              value: nN,
                              children: (0, BN.jsx)(jn.Provider, {
                                value: hN,
                                children: (0, BN.jsxs)("div", {
                                  ref: RN,
                                  className: VN()("DocsSite", {
                                    Embedded: eN,
                                    NavOpen: XN
                                  }),
                                  "data-theme": LN,
                                  children: [(0, BN.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, BN.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": XN ? "Close menu" : "Open menu",
                                      "aria-expanded": XN,
                                      onClick: () => {
                                        YN(!XN)
                                      },
                                      children: (0, BN.jsx)(TN, {
                                        name: XN ? "cross" : "menu"
                                      })
                                    }), (0, BN.jsxs)(uN.c, {
                                      to: nN,
                                      className: "DocsBrand",
                                      children: [(0, BN.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, BN.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, BN.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, BN.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        JN(!0)
                                      },
                                      children: [(0, BN.jsx)(TN, {
                                        name: "magnifying-glass"
                                      }), (0, BN.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, BN.jsxs)("kbd", {
                                        children: [AV ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, BN.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, BN.jsxs)("a", {
                                        href: zV,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, BN.jsx)(TN, {
                                          name: "discord"
                                        }), (0, BN.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, BN.jsxs)("a", {
                                        href: WV,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, BN.jsx)(TN, {
                                          name: "external-link"
                                        }), (0, BN.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !eN && (0, BN.jsxs)(uN.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, BN.jsx)(TN, {
                                          name: "play"
                                        }), (0, BN.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, BN.jsx)(mV, {
                                        theme: LN,
                                        onChange: jN
                                      })]
                                    })]
                                  }), (0, BN.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, BN.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, BN.jsx)(Nu, {
                                        basePath: nN,
                                        activePageId: rN.id,
                                        onNavigate: cN
                                      })
                                    }), (0, BN.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: cN
                                    }), (0, BN.jsxs)(yN, {
                                      className: "DocsMain",
                                      children: [(0, BN.jsx)(ZV, {
                                        page: rN,
                                        onTocChange: ZN
                                      }, rN.id), (0, BN.jsx)(nu, {
                                        basePath: nN,
                                        pageId: rN.id
                                      })]
                                    }), (0, BN.jsx)("aside", {
                                      className: VN()("DocsToc", {
                                        Timeline: "changelog" === rN.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, BN.jsx)(cV, {
                                        isChangelog: "changelog" === rN.layout,
                                        toc: iN,
                                        activeAnchor: bN,
                                        onNavigate: oN
                                      })
                                    })]
                                  }), (0, BN.jsx)(xV, {}), gN && (0, BN.jsx)(QV, {
                                    basePath: nN,
                                    onClose: () => {
                                      JN(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7265: (NN, nN, eN) => {
                          eN.d(nN, {
                            d: () => KN
                          });
                          var tN = eN(77),
                            ON = eN(435),
                            VN = eN(2573),
                            uN = eN(1521);

                          function KN(NN) {
                            let {
                              text: nN
                            } = NN;
                            const eN = [];
                            let KN = "";
                            return (0, ON.jc)(nN).forEach(((NN, nN) => {
                              if ("string" === typeof NN || !(0, VN.h)(NN.icon)) return void(KN += "string" === typeof NN ? NN : NN.icon);
                              const ON = Math.max(0, KN.trimEnd().search(/\S{1,12}$/));
                              eN.push((0, uN.jsxs)(tN.Fragment, {
                                children: [KN.slice(0, ON), (0, uN.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [KN.slice(ON), (0, uN.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": NN.icon,
                                    children: (0, uN.jsx)(VN.e, {
                                      itemName: NN.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, nN)), KN = ""
                            })), eN.push(KN), (0, uN.jsx)(uN.Fragment, {
                              children: eN
                            })
                          }
                        }, 7184: (NN, nN, eN) => {
                          eN.d(nN, {
                            e: () => RN,
                            b: () => hN
                          });
                          var tN = eN(77),
                            ON = eN(1791),
                            VN = eN(2386),
                            uN = eN(7193),
                            KN = eN(1521);
                          const HN = (0, tN.memo)((function(NN) {
                            let {
                              initialParameters: nN
                            } = NN;
                            const eN = (0, tN.useRef)(null),
                              ON = (0, tN.useRef)(null),
                              HN = (0, tN.useRef)(0),
                              FN = (0, tN.useRef)(null),
                              fN = nN.description,
                              rN = nN.UO,
                              {
                                scale: dN,
                                rotation: LN
                              } = null !== nN && void 0 !== nN ? nN : {},
                              BN = (0, uN.c)();
                            return (0, tN.useEffect)((() => {
                              const NN = BN.onFrame((() => {
                                const NN = BN.getState();
                                if (!NN.isActive || !eN.current || !ON.current) return;
                                const nN = NN.state;
                                if (eN.current.value = nN.progress, nN.clickCount > HN.current) {
                                  HN.current = nN.clickCount;
                                  const NN = ON.current;
                                  NN.classList.add("pulse"), FN.current = setTimeout((() => {
                                    NN.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(FN.current), NN()
                              }
                            }), [BN]), (0, KN.jsx)(KN.Fragment, {
                              children: (0, KN.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== dN && {
                                    "--scale": dN
                                  },
                                  ...null !== LN && {
                                    "--rotation": `${LN}deg`
                                  }
                                },
                                children: [(0, KN.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: eN
                                }), (0, KN.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: ON,
                                  children: (0, KN.jsx)(VN.b, {
                                    text: [{
                                      icon: rN
                                    }]
                                  })
                                }), (0, KN.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, KN.jsx)(VN.b, {
                                    text: fN
                                  })
                                })]
                              })
                            })
                          }));
                          var FN = eN(1354),
                            fN = eN.n(FN);
                          const rN = 2 * Math.PI * 90,
                            dN = (0, tN.memo)((function(NN) {
                              let {
                                initialParameters: nN
                              } = NN;
                              const eN = (0, tN.useRef)(null),
                                ON = (0, tN.useRef)(null),
                                HN = (0, tN.useRef)(null),
                                FN = nN.label,
                                dN = nN.icon,
                                LN = nN.xO,
                                {
                                  scale: BN,
                                  rotation: jN,
                                  aO: TN
                                } = null !== nN && void 0 !== nN ? nN : {},
                                hN = (0, uN.c)();
                              return (0, tN.useEffect)((() => {
                                const NN = hN.onFrame((() => {
                                  var NN, nN;
                                  const tN = hN.getState();
                                  if (!tN.isActive || !ON.current) return;
                                  const VN = tN.state,
                                    uN = null !== (NN = VN.timeRemaining) && void 0 !== NN ? NN : 0,
                                    KN = null !== (nN = VN.lO) && void 0 !== nN ? nN : 1,
                                    FN = rN * (1 - uN / KN);
                                  ON.current.style.strokeDashoffset = `${FN}`, eN.current && (eN.current.style.opacity = uN > 0 ? "1" : "0"), HN.current && LN && (HN.current.textContent = `${(uN/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  NN()
                                }
                              }), [hN, LN]), (0, KN.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: eN,
                                style: {
                                  ...null !== BN && {
                                    "--scale": BN
                                  },
                                  ...null !== jN && {
                                    "--rotation": `${jN}deg`
                                  }
                                },
                                children: [(0, KN.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, KN.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, KN.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, KN.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: rN,
                                      ref: ON
                                    })]
                                  }), (0, KN.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, KN.jsx)(VN.b, {
                                      text: [{
                                        icon: dN
                                      }],
                                      className: fN()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: TN
                                      })
                                    })
                                  })]
                                }), (0, KN.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, KN.jsx)(VN.b, {
                                    text: FN,
                                    className: "QTETimedClickLabelText"
                                  }), LN && (0, KN.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: HN
                                  })]
                                })]
                              })
                            })),
                            LN = (0, tN.memo)((function(NN) {
                              let {
                                initialParameters: nN
                              } = NN;
                              const eN = (0, tN.useRef)(null),
                                ON = (0, tN.useRef)(null),
                                HN = (0, tN.useRef)(null),
                                FN = (0, tN.useRef)(!1),
                                fN = nN.description,
                                rN = null === nN || void 0 === nN ? void 0 : nN.icon,
                                dN = (0, uN.c)();
                              return (0, tN.useEffect)((() => {
                                const NN = dN.onFrame((() => {
                                  const NN = dN.getState();
                                  if (!NN.isActive) return;
                                  const nN = NN.state;
                                  if (eN.current) {
                                    const NN = 100 * (nN.catchZonePosition - nN.EO / 2);
                                    eN.current.style.left = `${NN}%`, eN.current.style.width = 100 * nN.EO + "%", nN.isCatching !== FN.current && (FN.current = nN.isCatching, nN.isCatching ? eN.current.classList.add("catching") : eN.current.classList.remove("catching"))
                                  }
                                  ON.current && (ON.current.style.left = 100 * nN.moverPosition + "%"), HN.current && (HN.current.value = nN.progress)
                                }));
                                return () => {
                                  NN()
                                }
                              }), [dN]), (0, KN.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, KN.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, KN.jsx)(VN.b, {
                                    text: fN
                                  })
                                }), (0, KN.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: HN
                                }), (0, KN.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, KN.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: eN
                                  }), (0, KN.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: ON,
                                    children: (0, KN.jsx)("span", {
                                      children: rN && (0, KN.jsx)(VN.b, {
                                        text: [{
                                          icon: rN,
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
                          var BN = eN(742);
                          const jN = (0, tN.memo)((function(NN) {
                              let {
                                initialParameters: nN
                              } = NN;
                              const eN = (0, tN.useRef)(null),
                                ON = nN.label,
                                HN = nN.nV,
                                {
                                  icon: FN,
                                  scale: fN,
                                  rotation: rN
                                } = null !== nN && void 0 !== nN ? nN : {},
                                dN = 100 * (.5 - HN / 2),
                                LN = 100 * HN,
                                jN = (0, uN.c)();
                              return (0, tN.useEffect)((() => {
                                const NN = jN.onFrame((() => {
                                  const NN = jN.getState();
                                  if (!NN.isActive || !eN.current) return;
                                  const nN = NN.state;
                                  eN.current.style.left = 100 * nN.markerPosition + "%"
                                }));
                                return () => {
                                  NN()
                                }
                              }), [jN]), (0, KN.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, BN.G)(fN) && {
                                    "--scale": fN
                                  },
                                  ...!(0, BN.G)(rN) && {
                                    "--rotation": `${rN}deg`
                                  }
                                },
                                children: [FN && (0, KN.jsx)(VN.b, {
                                  text: [{
                                    icon: FN
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, KN.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, KN.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${dN}%`,
                                      width: `${LN}%`
                                    }
                                  }), (0, KN.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: eN
                                  })]
                                }), (0, KN.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, KN.jsx)(VN.b, {
                                    text: ON
                                  })
                                })]
                              })
                            })),
                            TN = (0, tN.memo)((function(NN) {
                              let {
                                initialParameters: nN
                              } = NN;
                              const eN = (0, tN.useRef)(null),
                                [ON, HN] = (0, tN.useState)((() => new Array(nN.tV).fill("pending"))),
                                [FN, fN] = (0, tN.useState)((() => {
                                  const NN = nN.uV;
                                  return (0, BN.G)(NN) || NN <= 0 ? [] : new Array(NN).fill("pending")
                                })),
                                rN = nN.label,
                                {
                                  icon: dN
                                } = nN,
                                LN = (0, tN.useRef)(0),
                                jN = (0, tN.useRef)(0),
                                TN = (0, tN.useRef)([]),
                                hN = (0, uN.c)();
                              return (0, tN.useEffect)((() => {
                                const NN = hN.onFrame((() => {
                                  const NN = hN.getState();
                                  if (!NN.isActive || !eN.current) return;
                                  const nN = NN.state,
                                    tN = 30 + 60 * nN.outerCircleProgress;
                                  if (eN.current.setAttribute("r", String(tN)), !0 === nN.lastClickResult && nN.successes > LN.current) {
                                    eN.current.classList.remove("QTERhythmClickOuterCircle--miss"), eN.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const NN = setTimeout((() => {
                                      var NN;
                                      null === (NN = eN.current) || void 0 === NN || NN.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    TN.current.push(NN)
                                  } else if (!1 === nN.lastClickResult && nN.misses > jN.current) {
                                    eN.current.classList.remove("QTERhythmClickOuterCircle--hit"), eN.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const NN = setTimeout((() => {
                                      var NN;
                                      null === (NN = eN.current) || void 0 === NN || NN.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    TN.current.push(NN)
                                  }
                                  nN.successes === LN.current && nN.misses === jN.current || (LN.current = nN.successes, jN.current = nN.misses, HN((NN => {
                                    const eN = [...NN];
                                    for (let tN = 0; tN < nN.tV; tN++) eN[tN] = tN < nN.successes ? "success" : "pending";
                                    return eN
                                  })), fN((NN => {
                                    if (0 === NN.length) return NN;
                                    const eN = [...NN];
                                    for (let tN = 0; tN < eN.length; tN++) eN[tN] = tN < nN.misses ? "miss" : "pending";
                                    return eN
                                  })))
                                }));
                                return () => {
                                  NN();
                                  for (const NN of TN.current) clearTimeout(NN);
                                  TN.current = []
                                }
                              }), [hN]), (0, KN.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, KN.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: ON.map(((NN, nN) => (0, KN.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === NN ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, nN)))
                                }), (0, KN.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, KN.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, KN.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, KN.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: eN
                                    })]
                                  }), dN && (0, KN.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, KN.jsx)(VN.b, {
                                      text: [{
                                        icon: dN
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), FN.length > 0 && (0, KN.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: FN.map(((NN, nN) => (0, KN.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === NN ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, nN)))
                                }), (0, KN.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, KN.jsx)(VN.b, {
                                    text: rN
                                  })
                                })]
                              })
                            }));

                          function hN(NN) {
                            let {
                              qte: nN
                            } = NN;
                            switch (nN.type) {
                              case "progressBar":
                                return (0, KN.jsx)(HN, {
                                  initialParameters: nN.parameters
                                });
                              case "timedClick":
                                return (0, KN.jsx)(dN, {
                                  initialParameters: nN.parameters
                                });
                              case "gravityBar":
                                return (0, KN.jsx)(LN, {
                                  initialParameters: nN.parameters
                                });
                              case "precisionBar":
                                return (0, KN.jsx)(jN, {
                                  initialParameters: nN.parameters
                                });
                              case "rhythmClick":
                                return (0, KN.jsx)(TN, {
                                  initialParameters: nN.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const RN = (0, tN.memo)((function() {
                            const [NN, nN] = (0, tN.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, ON.e)("qteStateUpdated", (NN => {
                              nN(NN)
                            })), NN.isActive && NN.type ? (0, KN.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, KN.jsx)(hN, {
                                qte: NN
                              })
                            }) : null
                          }))
                        }, 7193: (NN, nN, eN) => {
                          eN.d(nN, {
                            b: () => KN,
                            c: () => HN
                          });
                          var tN = eN(77),
                            ON = eN(1542),
                            VN = eN(7200);
                          const uN = {
                              getState: () => VN.b.getCurrentState(),
                              onFrame: ON.K
                            },
                            KN = (0, tN.createContext)(uN);

                          function HN() {
                            return (0, tN.useContext)(KN)
                          }
                        }, 7273: (NN, nN, eN) => {
                          eN.d(nN, {
                            c: () => MN,
                            e: () => CN
                          });
                          var tN = eN(7275),
                            ON = eN(435);
                          const VN = 120,
                            uN = 260,
                            KN = 1.15,
                            HN = 1.2,
                            FN = 2,
                            fN = 1.08,
                            rN = .8,
                            dN = .95,
                            LN = 8,
                            BN = "[\"')\\]\u300d\u300f\uff09]*",
                            jN = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${BN}$`),
                            TN = new RegExp(`[?\uff1f]${BN}$`),
                            hN = new RegExp(`[!\uff01]${BN}$`),
                            RN = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            XN = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            YN = new RegExp(`[${XN}]`),
                            gN = new RegExp(`[${XN}]|[^${XN}]+`, "g"),
                            JN = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function iN(NN) {
                            let nN = 2166136261;
                            for (let eN = 0; eN < NN.length; eN++) nN ^= NN.charCodeAt(eN), nN = Math.imul(nN, 16777619);
                            return (nN >>> 0) / 4294967295 * 2 - 1
                          }

                          function wN(NN) {
                            var nN;
                            if (YN.test(NN)) return 1;
                            const eN = NN.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              tN = eN.replace(/[^0-9]/g, "");
                            if (tN.length > 0 && !/\p{L}/u.test(eN)) return Math.min(tN.length, 4);
                            const ON = null !== (nN = eN.match(JN)) && void 0 !== nN ? nN : [];
                            if (0 === ON.length) {
                              var VN, uN;
                              const NN = null !== (VN = null === (uN = eN.match(/\p{L}/gu)) || void 0 === uN ? void 0 : uN.length) && void 0 !== VN ? VN : 0;
                              return 0 === NN ? 0 : Math.min(Math.max(1, Math.round(NN / 2.5)), LN)
                            }
                            const KN = eN.replace(/[^\p{L}]/gu, ""),
                              HN = ON.length > 1 && "e" === ON.at(-1) && KN.endsWith("e") && !KN.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(NN.replace(/[^\p{L}]/gu, ""));
                            return Math.min(ON.length - (HN ? 1 : 0), LN)
                          }

                          function ZN(NN) {
                            return NN.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function bN(NN) {
                            const nN = NN.replace(/[^\p{L}]/gu, "");
                            return nN.length >= 2 && nN === nN.toUpperCase() && nN !== nN.toLowerCase()
                          }

                          function GN(NN, nN) {
                            var eN;
                            const LN = nN && (0, tN.k)(nN),
                              BN = null !== (eN = null === LN || void 0 === LN ? void 0 : LN.syllableMs) && void 0 !== eN ? eN : tN.b,
                              XN = function(NN) {
                                const nN = [];
                                for (const tN of (0, ON.jc)(NN))
                                  if ("string" === typeof tN)
                                    for (const NN of tN.split(/(\s+)/)) {
                                      if ("" === NN) continue;
                                      if (/^\s+$/.test(NN)) {
                                        nN.push({
                                          kind: "space",
                                          text: NN
                                        });
                                        continue
                                      }
                                      if (!YN.test(NN)) {
                                        nN.push({
                                          kind: "word",
                                          text: NN,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let tN = !0;
                                      for (const ON of null !== (eN = NN.match(gN)) && void 0 !== eN ? eN : []) {
                                        var eN;
                                        const NN = nN.at(-1);
                                        tN || "word" !== (null === NN || void 0 === NN ? void 0 : NN.kind) || YN.test(ON) || /[\p{L}\p{N}]/u.test(ON) ? (tN || nN.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), nN.push({
                                          kind: "word",
                                          text: ON,
                                          delayMs: 0
                                        }), tN = !1) : NN.text += ON
                                      }
                                    } else nN.push({
                                      kind: "icon",
                                      text: tN.icon,
                                      delayMs: 0
                                    });
                                return nN
                              }(NN),
                              JN = [];
                            let GN = [];
                            for (const tN of XN) "space" !== tN.kind && (GN.push(tN), jN.test(tN.text) && (JN.push(GN), GN = []));
                            JN.push(GN);
                            const sN = [];
                            let cN = 0;
                            for (const tN of JN) {
                              var oN, yN;
                              const NN = null !== (oN = null === (yN = tN.at(-1)) || void 0 === yN ? void 0 : yN.text) && void 0 !== oN ? oN : "",
                                nN = TN.test(NN),
                                eN = hN.test(NN),
                                ON = tN.map((NN => "word" === NN.kind ? wN(NN.text) : 1)),
                                XN = ON.findLastIndex((NN => NN > 0));
                              for (const [TN, hN] of tN.entries()) {
                                const NN = "word" === hN.kind,
                                  tN = ON[TN];
                                hN.delayMs = cN;
                                for (let ON = 0; LN && ON < tN; ON++) {
                                  const {
                                    intonation: VN
                                  } = LN;
                                  let uN = XN > 0 ? -VN.declineSemitones * (TN / XN) : 0;
                                  uN += iN(`${ZN(hN.text)}|${ON}`) * VN.variationSemitones;
                                  const jN = Math.min(1, VN.variationSemitones);
                                  let RN = LN.glideSemitones,
                                    YN = 1;
                                  eN && (uN += VN.exclaimLiftSemitones, YN *= KN), nN && TN === XN && (uN += VN.questionRiseSemitones * (tN > 1 ? .5 + .5 * ON / (tN - 1) : 1), ON === tN - 1 && (RN = Math.abs(RN) + VN.questionRiseSemitones / 2)), NN && bN(hN.text) && (uN += FN * jN, YN *= HN), tN > 1 && 0 === ON && (uN += rN * jN, YN *= fN), sN.push({
                                    atMs: cN + ON * BN,
                                    semitones: uN,
                                    glideSemitones: RN,
                                    durationMs: ON < tN - 1 ? Math.min(LN.durationMs, BN * dN) : LN.durationMs,
                                    level: YN
                                  })
                                }
                                cN += tN * BN + (jN.test(hN.text) ? uN : RN.test(hN.text) ? VN : 0)
                              }
                            }
                            return {
                              pieces: XN.map((NN => "space" === NN.kind ? NN : "icon" === NN.kind ? {
                                kind: "icon",
                                icon: NN.text,
                                delayMs: NN.delayMs
                              } : {
                                kind: "word",
                                text: NN.text,
                                delayMs: NN.delayMs
                              })),
                              blips: sN
                            }
                          }
                          var sN = eN(1441),
                            cN = eN(1485),
                            oN = eN(2435);

                          function yN(NN) {
                            if ("string" === typeof NN) return NN;
                            const nN = cN.f.get().getCurrentLanguageCode();
                            return (0, sN.r)(nN, NN.translationKey, (0, sN.n)(NN.params, oN.d.shown))
                          }

                          function CN(NN) {
                            const nN = void 0 === NN.voice ? null : (0, tN.n)(NN.voice),
                              eN = nN && (0, tN.k)(nN);
                            return {
                              plan: GN(yN(NN.line), eN),
                              synth: eN
                            }
                          }

                          function MN(NN) {
                            const nN = [];
                            let eN = [];
                            for (const [ON, VN] of NN.entries()) {
                              var tN;
                              "space" === VN.kind && (" " !== VN.text || "icon" !== (null === (tN = NN[ON + 1]) || void 0 === tN ? void 0 : tN.kind)) ? (eN.length > 0 && nN.push(eN), nN.push([VN]), eN = []) : eN.push(VN)
                            }
                            return eN.length > 0 && nN.push(eN), nN
                          }
                        }, 7279: (NN, nN, eN) => {
                          eN.d(nN, {
                            d: () => fN,
                            h: () => rN
                          });
                          var tN = eN(7287),
                            ON = eN(21);
                          const VN = .25,
                            uN = .85,
                            KN = .02,
                            HN = .01;

                          function FN(NN, nN, eN, tN, ON, VN, KN) {
                            const {
                              waveform: HN,
                              pitchHz: FN,
                              attackMs: fN,
                              releaseMs: rN,
                              lowpassHz: dN
                            } = eN, LN = ON + tN.durationMs / 1e3, BN = FN * 2 ** (tN.semitones / 12), jN = NN.createOscillator();
                            jN.type = HN, jN.frequency.setValueAtTime(BN, ON), jN.frequency.exponentialRampToValueAtTime(BN * 2 ** (tN.glideSemitones / 12), LN);
                            const TN = ON + Math.min(fN, tN.durationMs) / 1e3,
                              hN = NN.createGain();
                            hN.gain.setValueAtTime(0, ON), hN.gain.linearRampToValueAtTime(VN, TN), hN.gain.linearRampToValueAtTime(VN * uN, Math.max(TN, LN - rN / 1e3)), hN.gain.linearRampToValueAtTime(0, LN);
                            const RN = [jN];
                            if (null !== dN) {
                              const nN = NN.createBiquadFilter();
                              nN.type = "lowpass", nN.frequency.value = dN, RN.push(nN)
                            }
                            RN.push(hN, nN);
                            for (let uN = 1; uN < RN.length; uN++) RN[uN - 1].connect(RN[uN]);
                            return jN.onended = () => {
                              for (const NN of RN.slice(0, -1)) NN.disconnect();
                              KN()
                            }, jN.start(ON), jN.stop(LN), jN
                          }

                          function fN(NN, nN, eN, tN, ON, uN) {
                            if (0 === tN.length) return uN(), () => {};
                            const fN = VN * eN.volume * ON,
                              rN = NN.createGain();
                            rN.connect(nN);
                            const dN = NN.currentTime + KN,
                              LN = new Set;
                            for (const VN of tN) {
                              const nN = FN(NN, rN, eN, VN, dN + VN.atMs / 1e3, fN * VN.level, (() => {
                                LN.delete(nN), 0 === LN.size && (rN.disconnect(), uN())
                              }));
                              LN.add(nN)
                            }
                            return () => {
                              const nN = NN.currentTime;
                              rN.gain.setTargetAtTime(0, nN, HN);
                              for (const NN of LN) try {
                                NN.stop(nN + 5 * HN)
                              } catch {}
                            }
                          }

                          function rN(NN, nN) {
                            var eN;
                            const VN = tN.Howler.ctx,
                              uN = tN.Howler.masterGain;
                            if (!VN || !uN || !ON.d.get("soundOnFromAd")) return () => {};
                            const KN = tN.Howler;
                            return null === (eN = KN._autoResume) || void 0 === eN || eN.call(KN), fN(VN, uN, NN, nN, ON.d.get("soundVolume"), (() => {
                              var NN;
                              null === (NN = KN._autoSuspend) || void 0 === NN || NN.call(KN)
                            }))
                          }
                        }, 7245: (NN, nN, eN) => {
                          eN.d(nN, {
                            d: () => KN,
                            h: () => ON,
                            l: () => HN,
                            n: () => uN,
                            q: () => VN
                          });
                          var tN = eN(7243);
                          const ON = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            VN = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            uN = `${tN.j} lists every page of the Bloxd Code API docs.`;

                          function KN(NN, nN) {
                            return `${NN.url}${encodeURIComponent(nN.toWellFormed())}`
                          }

                          function HN(NN) {
                            const nN = KN(ON, NN);
                            return nN.length <= 3e4 ? {
                              url: nN,
                              sendsPrompt: !0
                            } : {
                              url: new URL(ON.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7253: (NN, nN, eN) => {
                          function tN(NN) {
                            return `#${[0,1,2].map((nN=>Math.round(Math.min(255,Math.max(0,NN[nN]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function ON(NN) {
                            return [parseInt(NN.slice(1, 3), 16), parseInt(NN.slice(3, 5), 16), parseInt(NN.slice(5, 7), 16)]
                          }
                          eN.d(nN, {
                            b: () => ON,
                            f: () => tN
                          })
                        }, 7287: (NN, nN, eN) => {
                          eN.r(nN), eN.d(nN, {
                            Howl: () => ON.Howl,
                            Howler: () => ON.Howler,
                            howlerOutput: () => HN,
                            howlerResumed: () => iN,
                            musicOutput: () => YN,
                            readyAudioContext: () => ZN,
                            resumeHowler: () => JN,
                            whenAudioOutput: () => TN
                          });
                          var tN, ON = eN(7289),
                            VN = eN(5911),
                            uN = eN(6675);
                          const KN = ON.Howler,
                            HN = KN;

                          function FN() {
                            var NN, nN;
                            if (KN.ctx || !KN.usingWebAudio || "undefined" === typeof AudioContext || !(0, uN.j)()) return;
                            const eN = navigator.audioSession;
                            let tN;
                            "auto" === (null === eN || void 0 === eN ? void 0 : eN.type) && (eN.type = "ambient");
                            try {
                              tN = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const ON = tN.createGain();
                            ON.gain.setValueAtTime(KN._muted ? 0 : null !== (NN = KN._volume) && void 0 !== NN ? NN : 1, tN.currentTime), ON.connect(tN.destination), KN.ctx = tN, KN.masterGain = ON, null === (nN = KN._setup) || void 0 === nN || nN.call(KN)
                          }
                          KN._mobileUnloaded = !0;
                          const fN = KN.volume.bind(ON.Howler);
                          KN.volume = function() {
                            return FN(), fN(...arguments)
                          };
                          const rN = KN.mute.bind(ON.Howler);
                          KN.mute = NN => (FN(), rN(NN));
                          const dN = ON.Howl.prototype,
                            LN = dN.init;
                          dN.init = function(NN) {
                            return FN(), LN.call(this, NN)
                          };
                          let BN = [];
                          const jN = KN._setup;

                          function TN(NN) {
                            KN.ctx && KN.masterGain ? NN() : BN.push(NN)
                          }

                          function hN() {
                            for (; KN._html5AudioPool.length < KN.html5PoolSize;) {
                              const NN = new Audio;
                              NN._unlocked = !0, KN._releaseHtml5Audio(NN)
                            }
                            for (const nN of KN._howls)
                              if (!nN._webAudio)
                                for (const eN of nN._getSoundIds()) {
                                  var NN;
                                  const tN = null === (NN = nN._soundById(eN)) || void 0 === NN ? void 0 : NN._node;
                                  tN && !tN._unlocked && (tN._unlocked = !0, tN.load())
                                }
                          }
                          KN._setup = function() {
                            if (null === jN || void 0 === jN || jN.call(this), KN.ctx && KN.masterGain && BN.length > 0) {
                              const nN = BN;
                              BN = [];
                              for (const eN of nN) try {
                                eN()
                              } catch (NN) {
                                console.error("Audio output waiter failed", NN)
                              }
                            }
                          }, (0, uN.j)() && (KN._unlockAudio = () => {
                            const NN = KN.ctx;
                            if (KN._audioUnlocked || !NN) return;
                            KN.autoUnlock = !1;
                            const nN = NN.createBuffer(1, 1, 22050);
                            KN._scratchBuffer = nN;
                            const eN = new AbortController;
                            let tN = "afterPaint";
                            const ON = () => {
                                var tN;
                                if (KN._audioUnlocked) return;
                                null === (tN = KN._autoResume) || void 0 === tN || tN.call(KN);
                                const ON = NN.createBufferSource();
                                ON.buffer = nN, ON.connect(NN.destination), ON.start(0), NN.resume().catch((() => {})), ON.onended = () => {
                                  ON.disconnect(0), KN._audioUnlocked = !0, eN.abort();
                                  for (const NN of KN._howls) NN._emit("unlock")
                                }
                              },
                              HN = () => {
                                hN(), ON()
                              },
                              FN = nN => {
                                if (hN(), "inTap" === tN) {
                                  if ("running" === NN.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ON()
                                } else "afterPaint" === tN && (tN = "queued", (0, VN.b)(nN.timeStamp, (() => {
                                  tN = "inTap", ON()
                                })))
                              };
                            for (const VN of ["touchstart", "touchend"]) document.addEventListener(VN, HN, {
                              capture: !0,
                              signal: eN.signal
                            });
                            for (const VN of uN.b) document.addEventListener(VN, FN, {
                              capture: !0,
                              signal: eN.signal
                            })
                          });
                          let RN = 0;
                          const XN = null === (tN = KN._autoSuspend) || void 0 === tN ? void 0 : tN.bind(ON.Howler);

                          function YN() {
                            ZN();
                            const {
                              ctx: NN,
                              masterGain: nN
                            } = KN;
                            return NN && nN ? {
                              ctx: NN,
                              destination: nN,
                              holdAwake: NN => {
                                var nN, eN;
                                (RN += NN ? 1 : -1, NN) ? null === (nN = KN._autoResume) || void 0 === nN || nN.call(KN): null === (eN = KN._autoSuspend) || void 0 === eN || eN.call(KN)
                              },
                              sleep: () => {
                                var nN;
                                if (RN > 0 || "suspending" === KN.state || "running" !== NN.state) return;
                                gN(), null === (nN = KN._autoSuspend) || void 0 === nN || nN.call(KN);
                                const eN = KN._suspendTimer;
                                if (null === eN || void 0 === eN) return;
                                clearTimeout(eN), KN._suspendTimer = null, KN.state = "suspending";
                                const tN = () => {
                                  var NN, nN;
                                  (KN.state = "suspended", KN._resumeAfterSuspend) && (delete KN._resumeAfterSuspend, null === (NN = KN._autoResume) || void 0 === NN || NN.call(KN), null === (nN = KN._autoSuspend) || void 0 === nN || nN.call(KN))
                                };
                                NN.suspend().then(tN, tN)
                              },
                              wake: JN
                            } : null
                          }

                          function gN() {
                            KN._suspendTimer && (clearTimeout(KN._suspendTimer), KN._suspendTimer = null)
                          }

                          function JN() {
                            const NN = KN.ctx;
                            if (NN && "running" !== NN.state) {
                              if ("suspending" === KN.state) return KN._resumeAfterSuspend = !0, void NN.resume().catch((() => {}));
                              gN(), NN.resume().then(wN, (() => {}))
                            }
                          }

                          function iN() {
                            "suspending" !== KN.state ? wN() : KN._resumeAfterSuspend = !0
                          }

                          function wN() {
                            var NN;
                            KN.state = "running";
                            for (const nN of KN._howls) nN._emit("resume");
                            null === (NN = KN._autoSuspend) || void 0 === NN || NN.call(KN)
                          }

                          function ZN() {
                            var NN;
                            (KN.volume(), KN.ctx && KN.autoUnlock) && (null === (NN = KN._unlockAudio) || void 0 === NN || NN.call(KN))
                          }
                          XN && (KN._autoSuspend = () => RN > 0 ? ON.Howler : XN())
                        }, 7171: (NN, nN, eN) => {
                          eN.d(nN, {
                            c: () => tN,
                            d: () => uN,
                            g: () => TN,
                            k: () => jN,
                            l: () => KN,
                            n: () => ON,
                            p: () => VN,
                            s: () => BN,
                            u: () => LN,
                            y: () => dN
                          });
                          const tN = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function ON(NN) {
                            try {
                              return decodeURIComponent(NN.slice(1))
                            } catch {
                              return NN.slice(1)
                            }
                          }

                          function VN(NN) {
                            return NN.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const uN = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${tN.source}`, "g");

                          function KN(NN, nN) {
                            return 2 === NN.length ? nN.replace(/^ (.*) $/, "$1") : nN
                          }

                          function HN(NN) {
                            return "" === NN.trim()
                          }

                          function FN(NN) {
                            const nN = [];
                            for (const eN of NN.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) nN.length > 0 && nN[nN.length - 1].endsWith("\\") ? nN[nN.length - 1] += `|${eN}` : nN.push(eN);
                            return nN.map((NN => NN.trim().replaceAll("\\|", "|")))
                          }
                          const fN = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function rN(NN) {
                            const nN = [],
                              eN = [{
                                indent: -1,
                                items: nN
                              }];
                            let tN = null;
                            for (const ON of NN) {
                              const NN = ON.match(fN);
                              if (!NN) {
                                tN && (tN.text += ` ${ON.trim()}`);
                                continue
                              }
                              const nN = NN[1].replace(/\t/g, "  ").length;
                              for (; nN <= eN[eN.length - 1].indent;) eN.pop();
                              tN = {
                                text: NN[3].trim(),
                                children: []
                              }, eN[eN.length - 1].items.push(tN), eN.push({
                                indent: nN,
                                items: tN.children
                              })
                            }
                            return nN
                          }

                          function dN(NN) {
                            const nN = NN.replace(/\r\n/g, "\n").split("\n"),
                              eN = [];
                            let tN = 0;
                            for (; tN < nN.length;) {
                              const NN = nN[tN];
                              if (HN(NN)) {
                                tN++;
                                continue
                              }
                              const ON = NN.match(/^\s*```\s*(\w*)\s*$/);
                              if (ON) {
                                const NN = [];
                                for (tN++; tN < nN.length && !/^\s*```\s*$/.test(nN[tN]);) NN.push(nN[tN]), tN++;
                                tN++, eN.push({
                                  kind: "code",
                                  lang: ON[1] || "text",
                                  code: NN.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const uN = NN.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (uN) {
                                const NN = uN[2].trim();
                                eN.push({
                                  kind: "heading",
                                  level: uN[1].length,
                                  text: NN,
                                  anchor: VN(NN)
                                }), tN++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(NN)) {
                                eN.push({
                                  kind: "rule"
                                }), tN++;
                                continue
                              }
                              if (NN.trim().startsWith("|") && tN + 1 < nN.length && /^\s*\|[\s:|-]+\|\s*$/.test(nN[tN + 1])) {
                                const ON = FN(NN),
                                  VN = [];
                                for (tN += 2; tN < nN.length && nN[tN].trim().startsWith("|");) VN.push(FN(nN[tN])), tN++;
                                eN.push({
                                  kind: "table",
                                  header: ON,
                                  rows: VN
                                });
                                continue
                              }
                              if (NN.startsWith(">")) {
                                const NN = [];
                                for (; tN < nN.length && nN[tN].startsWith(">");) NN.push(nN[tN].replace(/^>\s?/, "")), tN++;
                                eN.push({
                                  kind: "quote",
                                  blocks: dN(NN.join("\n"))
                                });
                                continue
                              }
                              if (fN.test(NN)) {
                                const ON = [],
                                  VN = /^\s*\d+\./.test(NN);
                                for (; tN < nN.length && !HN(nN[tN]) && (fN.test(nN[tN]) || /^\s+\S/.test(nN[tN]));) ON.push(nN[tN]), tN++;
                                eN.push({
                                  kind: "list",
                                  ordered: VN,
                                  items: rN(ON)
                                });
                                continue
                              }
                              const KN = [];
                              for (; tN < nN.length && !HN(nN[tN]) && !/^\s*```/.test(nN[tN]) && !/^#{1,6}\s/.test(nN[tN]) && !nN[tN].startsWith(">") && !fN.test(nN[tN]) && (!nN[tN].trim().startsWith("|") || 0 !== KN.length);) KN.push(nN[tN].trim()), tN++;
                              0 === KN.length && (KN.push(nN[tN].trim()), tN++), eN.push({
                                kind: "paragraph",
                                text: KN.join(" ")
                              })
                            }
                            return eN
                          }

                          function LN(NN) {
                            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const eN = dN(NN);
                            let tN = "";
                            const ON = [],
                              VN = [],
                              uN = new Map;
                            for (const FN of eN) {
                              if ("heading" === FN.kind) {
                                var KN;
                                const NN = (null !== (KN = uN.get(FN.anchor)) && void 0 !== KN ? KN : 0) + 1;
                                uN.set(FN.anchor, NN), NN > 1 && (FN.anchor = `${FN.anchor}-${NN}`)
                              }
                              if ("heading" === FN.kind && 1 === FN.level && !tN) {
                                tN = FN.text;
                                continue
                              }
                              if ("heading" === FN.kind && FN.level <= nN) {
                                VN.push({
                                  heading: FN,
                                  blocks: []
                                });
                                continue
                              }
                              const NN = VN.at(-1);
                              NN ? NN.blocks.push(FN) : ON.push(FN)
                            }
                            const HN = NN => {
                              for (;
                                "rule" === (null === (nN = NN.at(-1)) || void 0 === nN ? void 0 : nN.kind);) {
                                var nN;
                                NN.pop()
                              }
                            };
                            HN(ON);
                            for (const FN of VN) HN(FN.blocks);
                            return {
                              title: tN,
                              intro: ON,
                              sections: VN
                            }
                          }

                          function BN(NN) {
                            return [{
                              heading: null,
                              blocks: NN.intro
                            }, ...NN.sections.map((NN => ({
                              heading: NN.heading,
                              blocks: NN.blocks
                            })))]
                          }

                          function jN(NN) {
                            return NN.flatMap((NN => "code" === NN.kind ? [NN] : "quote" === NN.kind ? jN(NN.blocks) : []))
                          }

                          function TN(NN) {
                            switch (NN.kind) {
                              case "heading":
                              case "paragraph":
                                return NN.text;
                              case "code":
                                return NN.code;
                              case "table":
                                return [NN.header, ...NN.rows].map((NN => NN.join(" "))).join(" ");
                              case "list": {
                                const nN = NN => NN.map((NN => `${NN.text} ${nN(NN.children)}`)).join(" ");
                                return nN(NN.items)
                              }
                              case "quote":
                                return NN.blocks.map(TN).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7243: (NN, nN, eN) => {
                          eN.d(nN, {
                            C: () => LN,
                            c: () => ON,
                            e: () => HN,
                            h: () => VN,
                            j: () => uN,
                            n: () => KN,
                            r: () => TN,
                            t: () => fN,
                            w: () => rN,
                            y: () => jN
                          });
                          var tN = eN(781);
                          const ON = 24e3,
                            VN = "/docs/llms.txt",
                            uN = `${tN.e}${VN}`,
                            KN = "/llms.txt",
                            HN = "/docs/llms-full.txt";

                          function FN(NN) {
                            return NN || "index"
                          }

                          function fN(NN) {
                            return `/docs/${FN(NN)}.md`
                          }

                          function rN(NN, nN) {
                            return `/docs/${FN(NN)}/${nN+1}.md`
                          }
                          const dN = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function LN(NN) {
                            const nN = dN.exec(NN);
                            return null === nN ? null : {
                              name: nN[1],
                              part: void 0 === nN[2] ? null : Number(nN[2])
                            }
                          }
                          const BN = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function jN(NN) {
                            const nN = BN.exec(NN);
                            if (null === nN) return null;
                            const [, eN = "", tN] = nN;
                            return void 0 === tN ? fN(eN) : rN(eN, Number(tN) - 1)
                          }

                          function TN(NN) {
                            return `/docsHtml/${FN(NN)}.html`
                          }
                        }, 7294: (NN, nN, eN) => {
                          function tN(NN) {
                            return {
                              notAfter: NN
                            }
                          }
                          eN.d(nN, {
                            b: () => HN,
                            c: () => FN,
                            e: () => KN,
                            i: () => tN,
                            m: () => ON,
                            q: () => VN,
                            t: () => uN,
                            x: () => fN,
                            y: () => rN
                          });
                          const ON = tN("\\w$."),
                            VN = tN("\\w.,");

                          function uN(NN) {
                            return nN => HN(nN, NN)
                          }

                          function KN(NN) {
                            return nN => !NN.test(nN.input.slice(0, nN.index))
                          }

                          function HN(NN, nN) {
                            return NN.index > 0 && new RegExp(`[${nN}]`).test(NN.input[NN.index - 1])
                          }

                          function FN(NN, nN, eN) {
                            return function(NN) {
                              return void 0 !== NN && "function" !== typeof NN
                            }(eN) ? function(NN, nN, eN) {
                              const tN = nN.flags.replace(/[gy]/g, ""),
                                ON = new RegExp(`[^${eN}](?:${nN.source})`, `${tN}g`),
                                VN = [],
                                uN = eN => {
                                  const tN = eN.index + eN[0].length;
                                  return ("" === eN[0] ? dN(NN, nN, tN) : tN) - 1
                                },
                                KN = new RegExp(`(?:${nN.source})`, `${tN}y`).exec(NN);
                              if (KN) {
                                if (VN.push(KN), !nN.global) return VN;
                                ON.lastIndex = uN(KN)
                              }
                              for (let HN = ON.exec(NN); HN; HN = ON.exec(NN)) {
                                const eN = dN(NN, nN, HN.index) - HN.index;
                                if (HN[0] = HN[0].slice(eN), HN.index += eN, VN.push(HN), !nN.global) break;
                                ON.lastIndex = uN(HN)
                              }
                              return VN
                            }(NN, nN, eN.notAfter) : function(NN, nN, eN) {
                              const tN = new RegExp(nN.source, `${nN.flags.replace(/[gy]/g,"")}g`),
                                ON = [];
                              for (let VN = tN.exec(NN); VN; VN = tN.exec(NN))
                                if (!eN || eN(VN)) {
                                  if (ON.push(VN), !nN.global) break;
                                  "" === VN[0] && (tN.lastIndex = dN(NN, nN, tN.lastIndex))
                                } else tN.lastIndex = dN(NN, nN, VN.index);
                              return ON
                            }(NN, nN, eN)
                          }

                          function fN(NN, nN, eN, tN) {
                            let ON = "",
                              VN = 0;
                            for (const uN of FN(NN, nN, eN)) ON += NN.slice(VN, uN.index) + tN(uN), VN = uN.index + uN[0].length;
                            return ON + NN.slice(VN)
                          }

                          function rN(NN, nN, eN) {
                            const tN = [];
                            let ON = 0;
                            for (const VN of FN(NN, nN, eN)) tN.push(NN.slice(ON, VN.index)), ON = VN.index + VN[0].length;
                            return [...tN, NN.slice(ON)]
                          }

                          function dN(NN, nN, eN) {
                            var tN;
                            return eN + (nN.unicode && (null !== (tN = NN.codePointAt(eN)) && void 0 !== tN ? tN : 0) > 65535 ? 2 : 1)
                          }
                        }, 7275: (NN, nN, eN) => {
                          eN.d(nN, {
                            b: () => ON,
                            f: () => tN,
                            h: () => VN,
                            k: () => HN,
                            n: () => uN
                          });
                          const tN = ["sine", "triangle", "square", "sawtooth"],
                            ON = 55,
                            VN = {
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

                          function uN(NN) {
                            return "string" !== typeof NN ? NN : Object.hasOwn(VN, NN) ? VN[NN] : null
                          }

                          function KN(NN, nN, eN) {
                            return Math.min(eN, Math.max(nN, NN))
                          }

                          function HN(NN) {
                            const nN = KN(NN.durationMs, 10, 500),
                              eN = KN(NN.attackMs, 0, nN),
                              {
                                intonation: ON
                              } = NN;
                            return {
                              waveform: tN.includes(NN.waveform) ? NN.waveform : "sine",
                              pitchHz: KN(NN.pitchHz, 20, 4e3),
                              glideSemitones: KN(NN.glideSemitones, -24, 24),
                              durationMs: nN,
                              attackMs: eN,
                              releaseMs: KN(NN.releaseMs, 0, nN - eN),
                              lowpassHz: null === NN.lowpassHz ? null : KN(NN.lowpassHz, 20, 2e4),
                              volume: KN(NN.volume, 0, 2),
                              intonation: {
                                variationSemitones: KN(ON.variationSemitones, 0, 6),
                                declineSemitones: KN(ON.declineSemitones, 0, 12),
                                questionRiseSemitones: KN(ON.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: KN(ON.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: KN(NN.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const NN in modules) Object.freeze(modules[NN]);