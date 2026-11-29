export const id = 94;
export const ids = [94, 110];
export const modules = {
    5571: (XX, RX, CX) => {
      CX.d(RX, {
        e: () => eX,
        f: () => bX
      });
      var fX = CX(1189),
        aX = CX.n(fX),
        nX = CX(58),
        AX = CX(1275),
        oX = CX(5573),
        iX = CX(2113),
        LX = CX(3460),
        cX = CX(5577),
        dX = CX(1373);
      const hX = new WeakMap;
      let PX = 0;

      function GX(XX) {
        let RX = hX.get(XX);
        return void 0 === RX && (RX = PX++, hX.set(XX, RX)), RX
      }

      function NX(XX) {
        let {
          piece: RX
        } = XX;
        return "space" === RX.kind ? (0, dX.jsx)(dX.Fragment, {
          children: RX.text
        }) : (0, dX.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${RX.delayMs}ms`
          },
          children: (0, dX.jsx)(oX.c, {
            text: "icon" === RX.kind ? `[[${RX.icon}]]` : RX.text
          })
        })
      }

      function eX(XX) {
        let {
          display: RX
        } = XX;
        const {
          selectedLanguage: CX
        } = (0, AX.E)(), fX = (0, nX.useMemo)((() => (0, cX.c)((0, cX.g)(RX).plan.pieces)), [RX, CX.code]);
        return (0, dX.jsxs)("div", {
          className: aX()("Dialogue", {
            DialogueAnimateIn: !1 !== RX.animateIn
          }),
          children: [RX.speakerName && (0, dX.jsx)(iX.e, {
            text: RX.speakerName,
            className: "DialogueSpeaker"
          }), (0, dX.jsx)("p", {
            className: "DialogueLine",
            children: fX.map(((XX, RX) => 1 === XX.length && "space" === XX[0].kind ? XX[0].text : (0, dX.jsx)("span", {
              className: "DialogueGlue",
              children: XX.map(((XX, RX) => (0, dX.jsx)(NX, {
                piece: XX
              }, RX)))
            }, RX)))
          })]
        })
      }
      const bX = (0, nX.memo)((function() {
        const XX = (0, LX.k)("dialogue");
        return (0, dX.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: XX && (0, dX.jsx)(eX, {
            display: XX
          }, GX(XX))
        })
      }))
    },
    5475: (XX, RX, CX) => {
        CX.r(RX), CX.d(RX, {
          default: () => aA
        });
        var fX = CX(58),
          aX = CX(1189),
          nX = CX.n(aX),
          AX = CX(1667),
          oX = CX(1676),
          iX = CX(23),
          LX = CX(82),
          cX = CX(5477),
          dX = CX(5486),
          hX = CX(5488),
          PX = CX(5018),
          GX = CX(1373);
        const NX = "/textures/docs/icons";

        function eX(XX) {
          let {
            name: RX,
            isTinted: CX,
            className: fX,
            style: aX
          } = XX;
          const AX = `${NX}/${RX}.png`;
          return CX ? (0, GX.jsxs)("span", {
            className: nX()("DocsPixelIcon", "Tinted", fX),
            "aria-hidden": "true",
            style: aX,
            children: [(0, GX.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${AX}")`,
                WebkitMaskImage: `url("${AX}")`
              }
            }), (0, GX.jsx)("img", {
              src: AX,
              alt: ""
            })]
          }) : (0, GX.jsx)("img", {
            className: nX()("DocsPixelIcon", fX),
            src: AX,
            alt: "",
            "aria-hidden": "true",
            style: aX
          })
        }
        const bX = 1500;

        function QX() {
          const [XX, RX] = (0, fX.useState)(null);
          (0, fX.useEffect)((() => {
            if (null === XX) return;
            const CX = setTimeout((() => {
              RX(null)
            }), bX);
            return () => {
              clearTimeout(CX)
            }
          }), [XX]);
          return [XX, XX => {
            (0, PX.e)(XX).then((() => {
              RX({
                text: XX,
                failed: !1
              })
            }), (CX => {
              console.error("Could not copy to the clipboard", CX), RX({
                text: XX,
                failed: !0
              })
            }))
          }]
        }

        function TX(XX) {
          let {
            text: RX,
            label: CX,
            className: fX
          } = XX;
          const [aX, AX] = QX(), oX = !1 === (null === aX || void 0 === aX ? void 0 : aX.failed);
          return (0, GX.jsxs)("button", {
            type: "button",
            className: nX()("DocsCopyButton", fX, {
              Copied: oX
            }),
            title: "Copy to clipboard",
            "aria-label": CX ? void 0 : `Copy ${RX}`,
            onClick: XX => {
              XX.stopPropagation(), AX(RX)
            },
            children: [(0, GX.jsx)(eX, {
              name: oX ? "check" : "copy"
            }), CX && (0, GX.jsx)("span", {
              children: oX ? "Copied" : null !== aX && void 0 !== aX && aX.failed ? "Copy failed" : CX
            })]
          })
        }
        cX.b.registerLanguage("javascript", dX.b), cX.b.registerLanguage("typescript", hX.c);
        const uX = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          jX = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          SX = 24;

        function zX(XX) {
          let {
            code: RX,
            lang: CX,
            compact: aX = !1
          } = XX;
          const AX = (0, fX.useMemo)((() => function(XX, RX) {
              const CX = uX[RX];
              return CX ? cX.b.highlight(XX, {
                language: CX
              }).value : XX.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(RX, CX)), [RX, CX]),
            oX = RX.split("\n").length,
            iX = !aX && oX > SX + 6,
            [LX, dX] = (0, fX.useState)(!1),
            hX = uX[CX];
          return (0, GX.jsxs)("div", {
            className: nX()("DocsCodeBlock", {
              Compact: aX,
              Collapsed: iX && !LX
            }),
            children: [!aX && (0, GX.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, GX.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: hX ? jX[hX] : "Text"
              }), (0, GX.jsx)(TX, {
                text: RX,
                label: "Copy"
              })]
            }), (0, GX.jsx)("pre", {
              children: (0, GX.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: AX
                }
              })
            }), iX && (0, GX.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": LX,
              onClick: () => {
                dX(!LX)
              },
              children: [(0, GX.jsx)(eX, {
                name: LX ? "chevron-up" : "chevron-down"
              }), LX ? "Show less" : `Show all ${oX} lines`]
            })]
          })
        }
        var WX = CX(5492);
        var ZX = CX(5495);
        const JX = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function pX(XX) {
          const RX = new Map;
          let CX, fX = [],
            aX = !1;
          const nX = () => {
            CX && RX.set(CX.name, CX.lines.join("\n").trimEnd())
          };
          for (const AX of XX.split("\n")) {
            const XX = AX.match(JX);
            aX || AX.startsWith("/*") ? (aX || (nX(), CX = void 0), fX.push(AX), aX = !AX.includes("*/")) : XX ? (nX(), CX = {
              name: XX[1],
              lines: [...fX, AX]
            }, fX = []) : CX && (AX.startsWith(" ") || AX.startsWith("\t") || /^[}\])|]/.test(AX)) ? CX.lines.push(AX) : CX && "" !== AX.trim() && (nX(), CX = void 0)
          }
          return nX(), RX
        }

        function BX(XX) {
          return "methods" === XX || "callbacks" === XX || "settings" === XX
        }
        const VX = {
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
              setterSnippet: (XX, RX) => `api.setClientOption(playerId, "${XX}", ${RX})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (XX, RX) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${XX}", ${RX})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (XX, RX) => `api.setMobSetting(mobId, "${XX}", ${RX})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (XX, RX) => `api.setVehicleSetting(vehicleId, "${XX}", ${RX})`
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
          MX = {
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

        function UX(XX) {
          return XX.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function FX(XX) {
          let RX = !1;
          return XX.split("\n").map((XX => (XX.startsWith("```") && (RX = !RX), !RX && /^#{3,} /.test(XX) ? XX.slice(1) : XX))).join("\n")
        }

        function xX(XX) {
          return "readme" === XX ? "getting-started" : UX(XX)
        }
        const yX = "## Glossary of Referenced Types";
        const kX = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...ZX.c.flatMap((XX => {
            const RX = {
              id: XX.id,
              slug: xX(XX.id),
              title: XX.title,
              markdown: XX.content,
              ...VX[XX.id]
            };
            if ("readme" === XX.id) return function(XX) {
              const RX = XX.markdown.indexOf(yX),
                CX = XX.markdown.indexOf("\n```", RX),
                fX = XX.markdown.indexOf("\n```", CX + 1);
              if (-1 === RX || -1 === CX || -1 === fX) throw new Error(`Getting started has no "${yX}" section with a code block`);
              const aX = XX.markdown.slice(RX + 31, CX).trim(),
                nX = [...pX(XX.markdown.slice(XX.markdown.indexOf("\n", CX + 1) + 1, fX))].map((XX => {
                  let [RX, CX] = XX;
                  return `## ${RX}\n\n\`\`\`ts\n${CX}\n\`\`\`\n`
                })),
                AX = XX.markdown.slice(XX.markdown.indexOf("\n", fX + 1) + 1);
              return [{
                ...XX,
                markdown: `${XX.markdown.slice(0,RX)}${AX}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${aX}\n\n${nX.join("\n")}`
              }]
            }(RX);
            if ("howTo" === XX.id) {
              const {
                parent: XX,
                guides: CX
              } = function(XX) {
                const [RX, ...CX] = XX.markdown.split(/^(?=## )/m), fX = [RX], aX = [];
                for (const AX of CX) {
                  var nX;
                  const RX = AX.indexOf("\n"),
                    CX = AX.slice(3, RX).trim(),
                    oX = AX.slice(RX + 1);
                  if (!oX.includes("```")) {
                    fX.push(AX);
                    continue
                  }
                  const iX = null !== (nX = MX[CX]) && void 0 !== nX ? nX : {
                    icon: "lightbulb",
                    summary: `How to use ${CX.toLowerCase()} in World Code.`
                  };
                  aX.push({
                    id: `${XX.id}${CX.split(/[^A-Za-z0-9]+/).map((XX=>XX.charAt(0).toUpperCase()+XX.slice(1))).join("")}`,
                    slug: `${XX.slug}-${UX(CX)}`,
                    title: CX,
                    layout: "article",
                    sourceAnchor: (0, WX.t)(CX),
                    markdown: `# ${CX}\n\n${FX(oX)}`,
                    ...iX
                  })
                }
                return {
                  parent: {
                    ...XX,
                    markdown: fX.join(""),
                    childPageIds: aX.map((XX => XX.id))
                  },
                  guides: aX
                }
              }(RX);
              return [XX, ...CX]
            }
            return [RX]
          }))],
          mX = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...kX.filter((XX => void 0 !== XX.sourceAnchor)).map((XX => XX.id))]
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

        function vX(XX) {
          return kX.find((RX => RX.id === XX))
        }
        const KX = new Map;

        function qX(XX) {
          let RX = KX.get(XX.id);
          return RX || (RX = (0, WX.z)(XX.markdown, "changelog" === XX.layout ? 3 : 2), KX.set(XX.id, RX)), RX
        }

        function lX(XX, RX) {
          return qX(XX).sections.some((XX => XX.heading.anchor === RX || XX.blocks.some((XX => "heading" === XX.kind && XX.anchor === RX))))
        }

        function YX(XX) {
          const [RX, ...CX] = XX.replace(/^#/, "").split("-"), fX = kX.find((XX => XX.id === RX));
          if (!fX) return null;
          const aX = CX.length > 0 ? (0, WX.t)(CX.join("-")) : "";
          for (const AX of null !== (nX = fX.childPageIds) && void 0 !== nX ? nX : []) {
            var nX;
            const XX = vX(AX);
            if (XX.sourceAnchor === aX) return {
              page: XX,
              anchor: ""
            };
            if (lX(XX, aX)) return {
              page: XX,
              anchor: aX
            }
          }
          return {
            page: fX,
            anchor: aX
          }
        }
        const DX = {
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

        function IX(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const fX = RX.slug ? `${XX}/${RX.slug}` : XX;
          return CX ? `${fX}#${CX}` : fX
        }
        var wX = CX(5507);
        const HX = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          sX = new Set(["GameApi", "Console", "_TypeOf"]),
          OX = 4;

        function gX(XX) {
          let RX = XX.length;
          for (; RX > 0 && "" === XX[RX - 1].trim();) RX--;
          return XX.slice(0, RX)
        }

        function EX(XX) {
          var RX;
          const CX = gX(XX);
          if (null === (RX = CX.at(-1)) || void 0 === RX || !RX.trimEnd().endsWith("*/")) return {
            lines: CX,
            doc: ""
          };
          const fX = CX.findLastIndex((XX => XX.startsWith("/**")));
          return -1 === fX ? {
            lines: CX,
            doc: ""
          } : {
            lines: gX(CX.slice(0, fX)),
            doc: CX.slice(fX).join("\n")
          }
        }

        function tX(XX) {
          var RX;
          const CX = XX.split("\n"),
            fX = CX.flatMap(((XX, RX) => HX.test(XX) ? [RX] : []));
          let aX = EX(CX.slice(0, null !== (RX = fX[0]) && void 0 !== RX ? RX : CX.length)).doc;
          return fX.map(((XX, RX) => {
            var nX;
            const AX = EX(CX.slice(XX, null !== (nX = fX[RX + 1]) && void 0 !== nX ? nX : CX.length)),
              oX = {
                name: CX[XX].match(HX)[1],
                doc: aX,
                lines: AX.lines
              };
            return aX = AX.doc, oX
          }))
        }

        function rX(XX) {
          var RX;
          const CX = XX.match(/^readonly \[([\s\S]*)\]$/);
          return CX ? null !== (RX = CX[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== RX ? RX : [] : null
        }

        function XR(XX) {
          if (!XX.startsWith("{") || !XX.endsWith("}")) return null;
          const RX = {
              keys: [],
              values: []
            },
            CX = XX => {
              const CX = XX.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              CX && (RX.keys.push(CX[1].startsWith('"') ? CX[1] : `"${CX[1]}"`), RX.values.push(CX[2].trim()))
            };
          let fX = 0,
            aX = "";
          for (const nX of XX.slice(1, -1)) "{[(".includes(nX) ? fX++ : "}])".includes(nX) && fX--, ";" === nX && 0 === fX ? (CX(aX), aX = "") : aX += nX;
          return CX(aX), RX
        }

        function RR(XX) {
          return XX.length > OX ? `\n\t| ${XX.join("\n\t| ")}` : XX.join(" | ")
        }

        function CR(XX, RX) {
          const CX = function(XX, RX) {
            return XX.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((XX, CX) => {
              var fX;
              const aX = null === (fX = RX.get(CX)) || void 0 === fX ? void 0 : fX.object;
              return aX ? RR(aX.values) : XX
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((XX, CX) => {
              var fX, aX;
              const nX = null === (fX = RX.get(CX)) || void 0 === fX || null === (aX = fX.object) || void 0 === aX ? void 0 : aX.values.map(rX);
              return null !== nX && void 0 !== nX && nX.every((XX => null !== XX)) ? RR([...new Set(nX.flat())]) : XX
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((XX, CX) => {
              var fX;
              const aX = null === (fX = RX.get(CX)) || void 0 === fX ? void 0 : fX.members;
              return aX ? RR(aX) : XX
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((XX, CX) => {
              var fX;
              const aX = null === (fX = RX.get(CX)) || void 0 === fX ? void 0 : fX.object;
              return aX ? RR(aX.keys) : XX
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((XX, CX) => {
              var fX, aX;
              return null !== (fX = null === (aX = RX.get(CX)) || void 0 === aX ? void 0 : aX.text) && void 0 !== fX ? fX : XX
            }))
          }(XX.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), RX);
          return [XX.doc, CX].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function fR(XX) {
          const RX = tX(XX),
            CX = function(XX) {
              const RX = new Map,
                CX = XX.find((XX => "_TypeOf" === XX.name));
              let fX = null;
              const aX = () => {
                if (fX) {
                  const XX = fX.lines.join("\n");
                  RX.set(fX.name, {
                    text: XX,
                    members: rX(XX),
                    object: XR(XX)
                  })
                }
              };
              for (const nX of CX.lines.slice(1, -1)) {
                const XX = nX.match(/^\t([\w$]+): (.+)$/);
                XX ? (aX(), fX = {
                  name: XX[1],
                  lines: [XX[2]]
                }) : fX && fX.lines.push(nX.replace(/^\t/, ""))
              }
              return aX(), RX
            }(RX),
            fX = new Map;
          for (const aX of RX) sX.has(aX.name) || fX.has(aX.name) || fX.set(aX.name, CR(aX, CX));
          return fX
        }
        let aR, nR, AR;

        function oR() {
          return nR ??= function(XX) {
            const RX = tX(XX).find((XX => "GameApi" === XX.name)),
              CX = new Map,
              fX = RX.lines;
            for (let nX = 0; nX < fX.length; nX++) {
              var aX;
              if (!fX[nX].trimStart().startsWith("/**")) continue;
              const XX = nX;
              for (; nX < fX.length && !fX[nX].includes("*/");) nX++;
              const RX = null === (aX = fX[nX + 1]) || void 0 === aX ? void 0 : aX.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!RX) continue;
              let AX = null;
              const oX = [];
              let iX = "description",
                LX = !1;
              for (const CX of fX.slice(XX, nX + 1).join("\n").split("\n").map((XX => XX.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const XX = CX.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                XX ? (AX = XX[1].trim(), iX = "deprecation") : CX.startsWith("@") ? (iX = "otherTag", LX = !0) : "" === CX.trim() ? LX || (iX = "description", oX.push(CX)) : "deprecation" !== iX || /^[A-Z]/.test(CX.trim()) ? "otherTag" !== iX && (iX = "description", oX.push(CX)) : AX = `${AX} ${CX.trim()}`.trim()
              }
              CX.set(RX[1], {
                deprecation: AX,
                description: oX.join("\n").trim()
              })
            }
            return CX
          }(wX.default), nR
        }

        function iR() {
          if (!AR) {
            AR = new Map;
            for (const XX of kX) {
              const RX = (0, WX.v)(qX(XX)).flatMap((XX => XX.blocks));
              for (const XX of (0, WX.l)(RX))
                if ("ts" === XX.lang || "typescript" === XX.lang)
                  for (const [RX, CX] of pX(XX.code)) AR.set(RX, CX)
            }
            for (const [XX, RX] of(aR ??= fR(wX.default), aR)) AR.has(XX) || AR.set(XX, RX)
          }
          return AR
        }
        const LR = {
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
        let cR;

        function dR() {
          if (!cR) {
            cR = new Map;
            for (const XX of kX)
              if (BX(XX.layout))
                for (const RX of qX(XX).sections) cR.has(RX.heading.text) || cR.set(RX.heading.text, {
                  pageId: XX.id,
                  anchor: RX.heading.anchor
                })
          }
          return cR
        }

        function hR(XX) {
          const RX = XX.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return RX ? dR().get(RX[1]) : void 0
        }
        const PR = (0, fX.createContext)("/docs"),
          GR = (0, fX.createContext)(null),
          NR = (0, fX.createContext)(!1),
          eR = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function bR(XX) {
          const RX = XX.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return RX ? RX[1] : null
        }

        function QR(XX) {
          let {
            colour: RX
          } = XX;
          return (0, GX.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: RX
            },
            "aria-hidden": "true"
          })
        }

        function TR(XX) {
          const RX = [];
          let CX = 0;
          for (const fX of XX.matchAll(eR)) RX.push(XX.slice(CX, fX.index), (0, GX.jsx)(QR, {
            colour: fX[0]
          }), fX[0]), CX = fX.index + fX[0].length;
          return RX.push(XX.slice(CX)), RX
        }

        function uR(XX) {
          let {
            href: RX,
            children: CX
          } = XX;
          const aX = (0, fX.useContext)(PR);
          if (RX.startsWith("#")) {
            const XX = YX(RX);
            if (XX) return (0, GX.jsx)(AX.b, {
              to: IX(aX, XX.page, XX.anchor),
              children: (0, GX.jsx)(NR.Provider, {
                value: !0,
                children: CX
              })
            })
          }
          return (0, GX.jsx)("a", {
            href: RX,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, GX.jsx)(NR.Provider, {
              value: !0,
              children: CX
            })
          })
        }

        function jR(XX) {
          let {
            code: RX
          } = XX;
          const CX = (0, fX.useContext)(PR);
          if ((0, fX.useContext)(NR)) return (0, GX.jsx)("code", {
            className: "DocsInlineCode",
            children: RX
          });
          if (iR().has(RX)) return (0, GX.jsx)(ZR, {
            type: RX
          });
          const aX = hR(RX);
          if (aX) return (0, GX.jsx)(AX.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: IX(CX, vX(aX.pageId), aX.anchor),
            children: RX
          });
          const nX = bR(RX);
          return (0, GX.jsxs)("code", {
            className: "DocsInlineCode",
            children: [nX && (0, GX.jsx)(QR, {
              colour: nX
            }), RX]
          })
        }

        function SR(XX) {
          let {
            text: RX
          } = XX;
          const CX = [];
          let aX = 0;
          for (const fX of RX.matchAll(WX.h)) {
            fX.index > aX && CX.push(...TR(RX.slice(aX, fX.index)));
            const [, XX, nX, AX, oX, iX] = fX;
            XX ? CX.push((0, GX.jsx)(jR, {
              code: (0, WX.n)(XX, nX)
            })) : AX ? CX.push((0, GX.jsx)("strong", {
              children: (0, GX.jsx)(SR, {
                text: AX
              })
            })) : CX.push((0, GX.jsx)(uR, {
              href: iX,
              children: (0, GX.jsx)(SR, {
                text: oX
              })
            })), aX = fX.index + fX[0].length
          }
          return aX < RX.length && CX.push(...TR(RX.slice(aX))), (0, GX.jsx)(GX.Fragment, {
            children: CX.map(((XX, RX) => (0, GX.jsx)(fX.Fragment, {
              children: XX
            }, RX)))
          })
        }
        const zR = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          WR = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function ZR(XX) {
          let {
            type: RX
          } = XX;
          const CX = iR(),
            aX = [];
          for (const fX of RX.trim().matchAll(zR)) {
            const [XX, RX, nX, AX, oX] = fX;
            RX ? aX.push((0, GX.jsx)("span", {
              className: "DocsTypeString",
              children: XX
            })) : nX && CX.has(nX) ? aX.push((0, GX.jsx)(MR, {
              name: nX,
              definition: CX.get(nX)
            })) : nX ? aX.push((0, GX.jsx)("span", {
              className: WR.has(nX) ? "DocsTypeKeyword" : "DocsTypeName",
              children: XX
            })) : AX ? aX.push((0, GX.jsx)("span", {
              className: "DocsTypeNumber",
              children: XX
            })) : oX ? aX.push(" ") : aX.push((0, GX.jsx)("span", {
              className: "DocsTypePunctuation",
              children: XX
            }))
          }
          return (0, GX.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: aX.map(((XX, RX) => (0, GX.jsx)(fX.Fragment, {
              children: XX
            }, RX)))
          })
        }
        const JR = 480,
          pR = 6,
          BR = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";
        let VR = 0;

        function MR(XX) {
          let {
            name: RX,
            definition: CX
          } = XX;
          const aX = (0, fX.useContext)(PR),
            nX = LR[RX],
            oX = (0, fX.useRef)(null),
            iX = (0, fX.useRef)(null),
            cX = (0, fX.useRef)(null),
            [dX, hX] = (0, fX.useState)(!1),
            [PX, NX] = (0, fX.useState)(null),
            bX = (0, fX.useRef)(),
            QX = (0, fX.useContext)(GR),
            [TX] = (0, fX.useState)((() => "DocsTypePopover-" + VR++)),
            uX = () => {
              clearTimeout(bX.current), hX(!0)
            },
            jX = () => {
              clearTimeout(bX.current), bX.current = setTimeout((() => {
                hX(!1)
              }), 120)
            };
          return (0, fX.useEffect)((() => {
            if (!dX) return;
            const XX = XX => {
              if ("Escape" === XX.key) {
                var RX, CX;
                if (null !== (RX = iX.current) && void 0 !== RX && RX.contains(document.activeElement)) null === (CX = oX.current) || void 0 === CX || CX.focus();
                hX(!1)
              }
            };
            return document.addEventListener("keydown", XX), () => {
              document.removeEventListener("keydown", XX)
            }
          }), [dX]), (0, fX.useEffect)((() => () => {
            clearTimeout(bX.current)
          }), []), (0, fX.useLayoutEffect)((() => {
            if (!dX || !oX.current || !iX.current) return void NX(null);
            const XX = oX.current.getBoundingClientRect(),
              RX = iX.current.offsetHeight,
              CX = Math.min(JR, window.innerWidth - 32),
              fX = Math.min(Math.max(16, XX.left), window.innerWidth - CX - 16),
              aX = XX.bottom + pR + RX < window.innerHeight;
            NX({
              left: fX,
              top: aX ? XX.bottom + pR : Math.max(16, XX.top - pR - RX)
            })
          }), [dX]), (0, GX.jsxs)(GX.Fragment, {
            children: [(0, GX.jsx)("button", {
              type: "button",
              ref: oX,
              className: "DocsTypeLink",
              "aria-expanded": dX,
              "aria-describedby": dX ? TX : void 0,
              onMouseEnter: uX,
              onMouseLeave: jX,
              onFocus: uX,
              onBlur: jX,
              onKeyDown: XX => {
                "Tab" === XX.key && !XX.shiftKey && cX.current && (XX.preventDefault(), cX.current.focus())
              },
              onClick: uX,
              children: RX
            }), dX && (0, LX.createPortal)((0, GX.jsxs)("span", {
              ref: iX,
              id: TX,
              className: "DocsTypePopover",
              role: "tooltip",
              style: PX ? {
                left: PX.left,
                top: PX.top,
                maxWidth: JR
              } : {
                visibility: "hidden"
              },
              onMouseEnter: uX,
              onMouseLeave: jX,
              onFocus: uX,
              onBlur: jX,
              children: [(0, GX.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, GX.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: RX
                }), nX && (0, GX.jsxs)(AX.b, {
                  ref: cX,
                  className: "DocsTypePopoverLink",
                  to: IX(aX, vX(nX)),
                  onClick: () => {
                    hX(!1)
                  },
                  onKeyDown: XX => {
                    if ("Tab" === XX.key) {
                      var RX;
                      if (XX.preventDefault(), XX.shiftKey || !oX.current || ! function(XX, RX) {
                          const CX = [...document.querySelectorAll(BR)],
                            fX = CX.slice(CX.indexOf(XX) + 1).find((XX => XX.getClientRects().length > 0 && !(null !== RX && void 0 !== RX && RX.contains(XX))));
                          return null === fX || void 0 === fX || fX.focus(), void 0 !== fX
                        }(oX.current, iX.current)) null === (RX = oX.current) || void 0 === RX || RX.focus();
                      XX.shiftKey || hX(!1)
                    }
                  },
                  children: [vX(nX).title, (0, GX.jsx)(eX, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, GX.jsx)(zX, {
                lang: "ts",
                code: CX,
                compact: !0
              })]
            }), null !== QX && void 0 !== QX ? QX : document.body)]
          })
        }
        var UR = CX(210),
          FR = CX(5514),
          xR = CX(5516),
          yR = CX(5518);
        const kR = {
          progressBar: {
            Wn: 30,
            Zn: .075,
            Jn: 5,
            pn: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Bn: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Mn: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Un: !0,
            scale: 3,
            rotation: 15,
            Fn: !1
          },
          gravityBar: {
            Wn: 30,
            yn: .25,
            kn: 3,
            mn: .8,
            gravity: 1,
            vn: 1.5,
            Kn: 8,
            qn: 4,
            pn: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Dn: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Hn: 5,
            sn: 1200,
            gn: .15,
            En: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var mR = CX(381),
          vR = CX(2214);

        function KR(XX) {
          return XX.startsWith("fa-")
        }
        const qR = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          lR = {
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

        function YR(XX) {
          return "string" === typeof XX ? "text" : "entityName" in XX || "translationKey" in XX ? "other" : (0, mR.Fb)(XX) ? "progressBar" : (0, mR.Bb)(XX) ? "keyBinding" : "icon" in XX ? "icon" : "str" in XX && "string" === typeof XX.str ? "text" : "other"
        }
        const DR = [{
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
          IR = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...DR],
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
                options: vR.k
              },
              isRequired: !0
            }, ...DR],
            other: []
          };

        function wR(XX) {
          return "string" === typeof XX ? {
            str: XX
          } : XX
        }

        function HR(XX, RX) {
          let CX = wR(XX);
          for (const fX of RX) CX = CX && "object" === typeof CX ? CX[fX] : void 0;
          return CX
        }

        function sR(XX, RX, CX) {
          const fX = (XX, aX) => {
            var nX;
            const AX = RX[aX],
              oX = {
                ...XX
              };
            if (aX === RX.length - 1) return void 0 === CX ? delete oX[AX] : oX[AX] = CX, oX;
            const iX = fX(null !== (nX = XX[AX]) && void 0 !== nX ? nX : {}, aX + 1);
            return 0 === Object.keys(iX).length ? delete oX[AX] : oX[AX] = iX, oX
          };
          return function(XX) {
            const RX = Object.keys(XX);
            return "string" === typeof XX.str && 1 === RX.length ? XX.str : XX
          }(fX(wR(XX), 0))
        }

        function OR(XX, RX) {
          const CX = YR(XX),
            fX = IR[CX].find((XX => XX.path.join(".") === RX.join("."))),
            aX = null !== fX && void 0 !== fX && fX.isRequired && "other" !== CX ? HR(lR[CX], RX) : void 0;
          return sR(XX, RX, aX)
        }

        function gR(XX) {
          switch (YR(XX)) {
            case "text":
              return String(HR(XX, ["str"]));
            case "icon":
              return String(HR(XX, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(HR(XX,["progress"])))}%`;
            case "keyBinding":
              return String(HR(XX, ["action"]));
            case "other":
              return JSON.stringify(XX)
          }
        }
        const ER = /^[A-Za-z_$][\w$]*$/;

        function tR(XX) {
          if (Array.isArray(XX)) return `[${XX.map(tR).join(", ")}]`;
          if (XX && "object" === typeof XX) {
            const RX = Object.entries(XX).map((XX => {
              let [RX, CX] = XX;
              return `${ER.test(RX)?RX:JSON.stringify(RX)}: ${tR(CX)}`
            }));
            return 0 === RX.length ? "{}" : `{ ${RX.join(", ")} }`
          }
          return JSON.stringify(XX)
        }

        function rR(XX) {
          const RX = XX.map(tR),
            CX = `[${RX.join(", ")}]`;
          return CX.length <= 60 ? CX : `[\n${RX.map((XX=>`    ${XX},`)).join("\n")}\n]`
        }
        const XC = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function RC(XX) {
          let RX = "";
          for (let aX = 0; aX < XX.length; aX++) {
            const nX = XX[aX];
            if ("\\" === nX) {
              var CX;
              const fX = null !== (CX = XX[aX + 1]) && void 0 !== CX ? CX : "";
              RX += "'" === fX ? "'" : nX + fX, aX++
            } else if ('"' === nX) RX += '\\"';
            else {
              var fX;
              RX += null !== (fX = XC[nX]) && void 0 !== fX ? fX : nX
            }
          }
          return `"${RX}"`
        }

        function CC(XX) {
          if ("string" === typeof XX) return !0;
          if (!XX || "object" !== typeof XX || Array.isArray(XX)) return !1;
          const RX = XX;
          return "ProgressBar" === RX.type ? "number" === typeof RX.progress : "StyledKeyBinding" === RX.type ? vR.k.includes(RX.action) : "string" === typeof RX.icon || "string" === typeof RX.str || "string" === typeof RX.entityName || "string" === typeof RX.translationKey
        }

        function fC(XX) {
          let RX;
          try {
            RX = function(XX) {
              let RX = "",
                CX = "",
                fX = 0;
              const aX = () => {
                RX += CX.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), CX = ""
              };
              for (; fX < XX.length;) {
                const nX = XX.slice(fX).search(/["'`]|\/\//);
                if (-1 === nX) {
                  CX += XX.slice(fX);
                  break
                }
                CX += XX.slice(fX, fX + nX);
                const AX = fX + nX,
                  oX = XX[AX];
                if ("/" === oX) {
                  const RX = XX.indexOf("\n", AX);
                  fX = -1 === RX ? XX.length : RX;
                  continue
                }
                if (aX(), "`" === oX) throw new Error("Use quotes rather than template strings.");
                let iX = AX + 1;
                for (; iX < XX.length && XX[iX] !== oX;) iX += "\\" === XX[iX] ? 2 : 1;
                if (iX >= XX.length) throw new Error("A string is missing its closing quote.");
                const LX = XX.slice(AX + 1, iX);
                RX += RC(LX), fX = iX + 1
              }
              return aX(), JSON.parse(RX)
            }(XX.trim())
          } catch (fX) {
            return {
              parts: null,
              error: fX instanceof SyntaxError ? "This isn't a valid array yet." : fX.message
            }
          }
          if (!Array.isArray(RX)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const CX = RX.findIndex((XX => !CC(XX)));
          return -1 !== CX ? {
            parts: null,
            error: `Part ${CX+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: RX,
            error: null
          }
        }
        const aC = 1 / UR.d.clientTicksPerSecond,
          nC = 700,
          AC = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          oC = {
            progressBar: kR.progressBar.Bn,
            timedClick: kR.timedClick.icon,
            gravityBar: kR.gravityBar.icon,
            precisionBar: kR.precisionBar.icon,
            rhythmClick: kR.rhythmClick.icon
          };

        function iC(XX) {
          let {
            type: RX
          } = XX;
          const [CX, aX] = (0, fX.useState)("ready"), [AX, oX] = (0, fX.useState)(1), [iX, LX] = (0, fX.useState)(!0), cX = (0, fX.useRef)(null), dX = (0, fX.useRef)(null), hX = (0, fX.useRef)(null), PX = (0, fX.useRef)(new Set), NX = (0, fX.useRef)(!1), bX = oC[RX], QX = (0, fX.useMemo)((() => ({
            getState: () => {
              var XX, RX;
              return null !== (XX = null === (RX = hX.current) || void 0 === RX ? void 0 : RX.getState()) && void 0 !== XX ? XX : AC
            },
            onFrame: XX => (PX.current.add(XX), () => {
              PX.current.delete(XX)
            })
          })), []);
          (0, fX.useEffect)((() => {
            const XX = cX.current,
              RX = dX.current;
            if (!XX || !RX) return;
            const CX = new ResizeObserver((() => {
              oX(XX.clientWidth / Math.max(1, RX.offsetWidth))
            }));
            return CX.observe(XX), () => {
              CX.disconnect()
            }
          }), []), (0, fX.useEffect)((() => {
            var XX;
            if ("playing" !== CX) return;
            let fX = !1;
            const nX = new yR.e[RX](kR[RX], (XX => {
              fX = !0, LX(!1), aX(XX ? "succeeded" : "failed")
            }), (() => {}));
            hX.current = nX;
            let AX = 0,
              oX = performance.now(),
              iX = requestAnimationFrame((function XX(RX) {
                for (AX += Math.min(.25, (RX - oX) / 1e3), oX = RX; AX >= aC && !fX;) AX -= aC, nX.handleTick(aC);
                for (const CX of PX.current) CX();
                fX || (iX = requestAnimationFrame(XX))
              }));
            return null === (XX = cX.current) || void 0 === XX || XX.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(iX), nX.tearDown(), hX.current = null, NX.current = !1
            }
          }), [CX, RX]), (0, fX.useEffect)((() => {
            if (iX) return;
            const XX = setTimeout((() => {
              LX(!0)
            }), nC);
            return () => {
              clearTimeout(XX)
            }
          }), [iX]);
          const TX = XX => {
            var RX;
            "playing" === CX && NX.current !== XX && (NX.current = XX, null === (RX = hX.current) || void 0 === RX || RX.handleMouseInput(XX))
          };
          return (0, GX.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, GX.jsxs)("div", {
              ref: cX,
              className: nX()("DocsQteStage", {
                Playing: "playing" === CX
              }),
              tabIndex: "playing" === CX ? 0 : -1,
              role: "playing" === CX ? "button" : void 0,
              "aria-label": "playing" === CX ? `${RX} quick time event: click or press Space` : void 0,
              onPointerDown: XX => {
                0 === XX.button && TX(!0)
              },
              onPointerUp: () => {
                TX(!1)
              },
              onPointerLeave: () => {
                TX(!1)
              },
              onPointerCancel: () => {
                TX(!1)
              },
              onKeyDown: XX => {
                "playing" !== CX || " " !== XX.key && "Enter" !== XX.key || (XX.preventDefault(), TX(!0))
              },
              onKeyUp: XX => {
                "playing" !== CX || " " !== XX.key && "Enter" !== XX.key || TX(!1)
              },
              children: [(0, GX.jsx)("div", {
                ref: dX,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${AX})`
                },
                children: "playing" === CX && (0, GX.jsx)(xR.d.Provider, {
                  value: QX,
                  children: (0, GX.jsx)(FR.e, {
                    qte: {
                      type: RX,
                      parameters: kR[RX]
                    }
                  })
                })
              }), "playing" !== CX && (0, GX.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== CX && (0, GX.jsxs)("div", {
                  className: nX()("DocsQteResult", "succeeded" === CX ? "Succeeded" : "Failed"),
                  children: [(0, GX.jsx)(eX, {
                    name: "succeeded" === CX ? "check" : "cross",
                    isTinted: !0
                  }), (0, GX.jsx)("span", {
                    children: "succeeded" === CX ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, GX.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !iX,
                  onClick: () => {
                    aX("playing")
                  },
                  children: [(0, GX.jsx)(eX, {
                    name: "ready" === CX ? "play" : "replay"
                  }), (0, GX.jsx)("span", {
                    children: "ready" === CX ? `Try ${RX}` : "Play again"
                  })]
                })]
              })]
            }), bX && !KR(bX) && (0, GX.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, GX.jsx)("code", {
                children: bX
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function LC(XX) {
          let {
            level: RX,
            text: CX,
            anchor: fX,
            className: aX
          } = XX;
          const AX = `h${Math.min(RX,6)}`;
          return (0, GX.jsxs)(AX, {
                id: fX,
                className: nX()("DocsHeading", aX),
                children: [(0, GX.jsx)(SR, {
                      text: CX
                    }), (0, GX.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${fX}`,
                        "aria-label": `Link to ${CX.replace(/`/g,"")}`,children:"#"})]})}function cC(XX){let{items:RX,ordered:CX}=XX;const fX=CX?"ol":"ul";return(0,GX.jsx)(fX,{className:"DocsList",children:RX.map(((XX,RX)=>(0,GX.jsxs)("li",{children:[(0,GX.jsx)(SR,{text:XX.text}),XX.children.length>0&&(0,GX.jsx)(cC,{items:XX.children,ordered:CX})]},RX)))})}function dC(XX){const RX=XX[0],CX="paragraph"===(null===RX||void 0===RX?void 0:RX.kind)?RX.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(CX)?"warning":/^\*\*(tip|prefer)/.test(CX)?"tip":"note"}function hC(XX){let{block:RX}=XX;switch(RX.kind){case"heading":return(0,GX.jsx)(LC,{level:RX.level,text:RX.text,anchor:RX.anchor});case"paragraph":return(0,GX.jsx)("p",{children:(0,GX.jsx)(SR,{text:RX.text})});case"code":{const XX="ts"===RX.lang?function(XX){const RX=XX.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return RX&&Object.hasOwn(kR,RX[1])?RX[1]:null}(RX.code):null;return(0,GX.jsxs)(GX.Fragment,{children:[(0,GX.jsx)(zX,{code:RX.code,lang:RX.lang}),XX&&(0,GX.jsx)(iC,{type:XX})]})}case"table":return(0,GX.jsx)("div",{className:"DocsTableScroll",children:(0,GX.jsxs)("table",{className:"DocsTable",children:[(0,GX.jsx)("thead",{children:(0,GX.jsx)("tr",{children:RX.header.map(((XX,RX)=>(0,GX.jsx)("th",{children:(0,GX.jsx)(SR,{text:XX})},RX)))})}),(0,GX.jsx)("tbody",{children:RX.rows.map(((XX,RX)=>(0,GX.jsx)("tr",{children:XX.map(((XX,RX)=>(0,GX.jsx)("td",{children:(0,GX.jsx)(SR,{text:XX})},RX)))},RX)))})]})});case"list":return(0,GX.jsx)(cC,{items:RX.items,ordered:RX.ordered});case"quote":return(0,GX.jsx)("aside",{className:nX()("DocsCallout",dC(RX.blocks)),children:(0,GX.jsx)(PC,{blocks:RX.blocks})});case"rule":return(0,GX.jsx)("hr",{className:"DocsRule"})}}function PC(XX){let{blocks:RX}=XX;return(0,GX.jsx)(GX.Fragment,{children:RX.map(((XX,RX)=>(0,GX.jsx)(hC,{block:XX},RX)))})}var GC=CX(5497),NC=CX(5499);function eC(XX){return"blocks"===XX||"items"===XX}const bC=new Map;function QC(XX){let RX=bC.get(XX);return RX||(RX=function(XX){const RX={entries:[],legend:[],notes:[],examples:[]};let CX=!1;for(const nX of XX.split(/\r?\n/).slice(1)){if(nX.startsWith("#")){const XX=nX.replace(/^# ?/,""),fX=XX.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);fX?RX.legend.push({code:fX[1],meaning:fX[2],usage:fX[3].trim()}):/^Examples:/.test(XX.trim())?CX=!0:CX&&XX.trim()?RX.examples.push(XX.trim()):XX.trim()&&!/^\s/.test(XX)&&RX.notes.push(XX.trim());continue}const XX=nX.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var fX,aX;XX&&RX.entries.push({name:XX[1],variants:null!==(fX=null===(aX=XX[2])||void 0===aX?void 0:aX.split(","))&&void 0!==fX?fX:[]})}return RX}("blocks"===XX?GC:NC),bC.set(XX,RX)),RX}function TC(XX){let{className:RX,value:CX,placeholder:fX,label:aX,onChange:nX,count:AX,children:oX}=XX;return(0,GX.jsxs)("div",{className:RX,children:[(0,GX.jsx)(eX,{name:"magnifying-glass"}),(0,GX.jsx)("input",{type:"search",value:CX,placeholder:fX,"aria-label":aX,onChange:XX=>{nX(XX.target.value)}}),oX,AX&&(0,GX.jsxs)("span",{className:"DocsFilterCount",children:[AX.visible," of ",AX.total]})]})}var uC=CX(1482);function jC(XX){const RX=XX.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return RX?RX[2]:null}function SC(XX){return"paragraph"===XX.kind&&""===XX.text.trim()}function zC(XX){const RX={name:XX.heading.text,description:[],params:[],returns:null};let CX="description";for(const aX of XX.blocks)if(!SC(aX))if("heading"===aX.kind&&/^Parameters:?$/.test(aX.text))CX="params";else if("heading"===aX.kind&&/^Returns:?$/.test(aX.text))CX="returns",RX.returns={type:"",description:[]};else if("params"!==CX||"table"!==aX.kind){if("returns"===CX&&"paragraph"===aX.kind&&""===RX.returns.type){const XX=jC(aX.text);if(null!==XX){RX.returns.type=XX.replaceAll("\\|","|");continue}}"returns"===CX?RX.returns.description.push(aX):RX.description.push(aX)}else for(const[XX,CX,nX]of aX.rows){var fX;RX.params.push({name:XX,type:null!==(fX=jC(CX))&&void 0!==fX?fX:CX,description:null!==nX&&void 0!==nX?nX:""})}return RX}const WC=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function ZC(XX){return XX.filter((XX=>!SC(XX)))}const JC=/^[\w][\w .'&!:()-]*$/,pC=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function BC(XX){var RX;if("code"===XX.kind&&"text"===XX.lang){const RX=XX.code.split("\n").map((XX=>XX.trim())).filter(Boolean);return RX.length>0&&RX.every((XX=>JC.test(XX)))?RX.map((XX=>({name:XX}))):null}return"paragraph"===XX.kind&&pC.test(XX.text.trim())?[...XX.text.matchAll(/`([ ^ `]+)` / g)].flatMap((XX => XX[1].split(/,\s*/).map((XX => ({
                              name: XX.trim()
                            }))))): "table" === XX.kind && null !== (RX = XX.header[0]) && void 0 !== RX && RX.startsWith("Song") ? XX.rows.map((XX => {
                              let [RX, CX] = XX;
                              return {
                                name: RX.replace(/`/g, ""),
                                caption: CX
                              }
                            })) : null
                          }

                          function VC(XX) {
                            const RX = [];
                            for (const CX of XX) {
                              const XX = BC(CX),
                                fX = RX.at(-1),
                                aX = "table" === CX.kind;
                              XX ? "names" === (null === fX || void 0 === fX ? void 0 : fX.kind) && fX.isSongs === aX ? fX.names.push(...XX) : RX.push({
                                kind: "names",
                                names: XX,
                                isSongs: aX
                              }) : RX.push({
                                kind: "block",
                                block: CX
                              })
                            }
                            return RX
                          }
                          const MC = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function UC(XX, RX) {
                            return `${MC[XX]}-${(0,WX.t)(RX)}`
                          }
                          const FC = new WeakMap;

                          function xC(XX, RX, CX) {
                            let fX = FC.get(RX);
                            if (!fX) {
                              fX = new Map;
                              const CX = new Set;
                              for (const aX of (0, WX.v)(RX)) {
                                const RX = VC(ZC(aX.blocks)).map((RX => {
                                  if ("block" === RX.kind) return RX;
                                  return {
                                    kind: "names",
                                    names: RX.names.map((RX => {
                                      var fX, nX;
                                      const AX = UC(XX, RX.name);
                                      let oX = AX;
                                      for (let XX = 2; CX.has(oX); XX++) oX = `${AX}-${XX}`;
                                      return CX.add(oX), {
                                        ...RX,
                                        anchor: oX,
                                        heading: null !== (fX = null === (nX = aX.heading) || void 0 === nX ? void 0 : nX.text) && void 0 !== fX ? fX : ""
                                      }
                                    })),
                                    isSongs: RX.isSongs
                                  }
                                }));
                                fX.set(aX.blocks, RX)
                              }
                              FC.set(RX, fX)
                            }
                            const aX = fX.get(CX);
                            if (!aX) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return aX
                          }
                          const yC = "/textures/docs/skinPreviews",
                            kC = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var mC = CX(3027),
                            vC = CX(3047);

                          function KC(XX) {
                            return Object.hasOwn(mC.g, XX) ? mC.g[XX] : null
                          }
                          const qC = {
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
                            blendMode: vC.g.Standard
                          };

                          function lC(XX, RX, CX) {
                            return RX + (CX - RX) * XX()
                          }

                          function YC(XX, RX, CX) {
                            return XX + (RX - XX) * CX
                          }

                          function DC(XX) {
                            return XX.length > 0 && "timeFraction" in XX[0]
                          }

                          function IC(XX, RX) {
                            if (0 === XX.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!DC(XX.colorGradients)) {
                              const CX = XX.colorGradients,
                                {
                                  color: fX
                                } = CX[Math.floor(RX() * CX.length) % CX.length];
                              return [{
                                at: 0,
                                colour: [fX[0] / 255, fX[1] / 255, fX[2] / 255, 1]
                              }]
                            }
                            return [...XX.colorGradients].sort(((XX, RX) => XX.timeFraction - RX.timeFraction)).map((XX => {
                              var CX, fX, aX;
                              const nX = XX.minColor,
                                AX = null !== (CX = XX.maxColor) && void 0 !== CX ? CX : nX,
                                oX = RX(),
                                iX = [YC(nX[0], AX[0], oX) / 255, YC(nX[1], AX[1], oX) / 255, YC(nX[2], AX[2], oX) / 255, YC(null !== (fX = nX[3]) && void 0 !== fX ? fX : 1, null !== (aX = AX[3]) && void 0 !== aX ? aX : 1, oX)];
                              return {
                                at: XX.timeFraction,
                                colour: iX
                              }
                            }))
                          }

                          function wC(XX, RX, CX, fX) {
                            const aX = lC(fX, XX.minEmitPower, XX.maxEmitPower),
                              nX = RX => lC(fX, Math.min(XX.dir1[RX], XX.dir2[RX]), Math.max(XX.dir1[RX], XX.dir2[RX])) * aX,
                              AX = [...XX.velocityGradients].sort(((XX, RX) => XX.timeFraction - RX.timeFraction)).map((XX => ({
                                at: XX.timeFraction,
                                factor: lC(fX, XX.factor, XX.factor2)
                              })));
                            return {
                              pos: [lC(fX, RX[0], CX[0]), lC(fX, RX[1], CX[1]), lC(fX, RX[2], CX[2])],
                              dir: [nX(0), nX(1), nX(2)],
                              age: 0,
                              life: lC(fX, XX.minLifeTime, XX.maxLifeTime),
                              size: lC(fX, XX.minSize, XX.maxSize),
                              colours: IC(XX, fX),
                              velocityFactors: AX
                            }
                          }

                          function HC(XX, RX, CX, fX) {
                            if (RX < XX[0].at) return CX(Math.min(1, XX.length - 1));
                            for (let aX = 0; aX < XX.length - 1; aX++)
                              if (RX <= XX[aX + 1].at) {
                                const nX = XX[aX + 1].at - XX[aX].at;
                                return fX(CX(aX), CX(aX + 1), nX > 0 ? (RX - XX[aX].at) / nX : 1)
                              } return CX(XX.length - 1)
                          }

                          function sC(XX) {
                            return HC(XX.colours, XX.age / XX.life, (RX => XX.colours[RX].colour), ((XX, RX, CX) => [YC(XX[0], RX[0], CX), YC(XX[1], RX[1], CX), YC(XX[2], RX[2], CX), YC(XX[3], RX[3], CX)]))
                          }

                          function OC(XX, RX, CX) {
                            if (XX.age += CX, XX.age >= XX.life) return !1;
                            const fX = function(XX) {
                              return 0 === XX.velocityFactors.length ? 1 : HC(XX.velocityFactors, XX.age / XX.life, (RX => XX.velocityFactors[RX].factor), YC)
                            }(XX) * CX;
                            for (let nX = 0; nX < 3; nX++) {
                              var aX;
                              XX.pos[nX] += XX.dir[nX] * fX, XX.dir[nX] += (null !== (aX = RX[nX]) && void 0 !== aX ? aX : 0) * CX
                            }
                            return !0
                          }

                          function gC(XX) {
                            return String(Math.round(1e6 * XX) / 1e6)
                          }

                          function EC(XX) {
                            return `[${XX.map(gC).join(", ")}]`
                          }

                          function tC(XX, RX) {
                            const CX = `${RX}    `;
                            return `[\n${(DC(XX)?XX.map((XX=>{const RX=[`${CX}    timeFraction: ${gC(XX.timeFraction)},`,`${CX}    minColor: ${EC(XX.minColor)},`];return XX.maxColor&&RX.push(`${CX}    maxColor: ${EC(XX.maxColor)},`),`${CX}{\n${RX.join("\n")}\n${CX}},`})):XX.map((XX=>`
                            $ {
                              CX
                            } {
                              color: $ {
                                EC(XX.color)
                              }
                            }, `))).join("\n")}\n${RX}]`
                          }
                          const rC = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Xf = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Rf = .6;

                          function Cf(XX, RX) {
                            return `${RX?"song":"sound"}:${XX}`
                          }
                          let ff = {
                              track: null,
                              volume: Rf
                            },
                            af = null,
                            nf = 0,
                            Af = 0;
                          const of = new Set;

                          function Lf(XX) {
                            ff = {
                              ...ff,
                              ...XX
                            }, of.forEach((XX => {
                              XX()
                            }))
                          }

                          function df(XX) {
                            ff.track && Lf({
                              track: {
                                ...ff.track,
                                ...XX
                              }
                            })
                          }

                          function hf(XX) {
                            const [RX, CX] = (0, fX.useState)((() => XX(ff))), aX = (0, fX.useRef)(XX);
                            return aX.current = XX, (0, fX.useEffect)((() => {
                              const XX = () => {
                                CX((() => aX.current(ff)))
                              };
                              return of.add(XX), XX(), () => {
                                of.delete(XX)
                              }
                            }), []), RX
                          }

                          function Pf() {
                            nf++;
                            const XX = af;
                            af = null, null === XX || void 0 === XX || XX.stop()
                          }

                          function Gf(XX, RX) {
                            let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Pf();
                            const aX = nf,
                              {
                                track: nX
                              } = ff,
                              AX = nX && nX.name === XX && nX.isSong === RX ? nX.duration : 0;
                            Af = fX, Lf({
                              track: {
                                name: XX,
                                isSong: RX,
                                status: "loading",
                                duration: AX
                              }
                            }), Promise.all([CX.e(253), CX.e(285)]).then((() => CX(41771))).then((CX => {
                              let {
                                playDocsSound: nX
                              } = CX;
                              aX === nf && (af = nX(XX, RX, ff.volume, fX, {
                                onPlay: XX => {
                                  aX === nf && df({
                                    status: "playing",
                                    duration: XX
                                  })
                                },
                                onEnd: XX => {
                                  var RX, CX;
                                  aX === nf && (af = null, XX ? Lf({
                                    track: null
                                  }) : (Af = null !== (RX = null === (CX = ff.track) || void 0 === CX ? void 0 : CX.duration) && void 0 !== RX ? RX : 0, df({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((RX => {
                              console.error(`Could not play docs sound ${XX}`, RX), aX === nf && Lf({
                                track: null
                              })
                            }))
                          }

                          function Nf() {
                            const {
                              track: XX
                            } = ff;
                            if (!XX) return;
                            if ("playing" === XX.status && af) return Af = af.iW(), af.pause(), void df({
                              status: "paused"
                            });
                            if ("loading" === XX.status) return Pf(), void df({
                              status: "paused"
                            });
                            if (af) return void af.resume();
                            const RX = XX.duration > 0 && Af >= XX.duration - .05;
                            Gf(XX.name, XX.isSong, RX ? 0 : Af)
                          }

                          function ef() {
                            var XX;
                            return af && "playing" === (null === (XX = ff.track) || void 0 === XX ? void 0 : XX.status) ? af.iW() : Af
                          }

                          function bf(XX) {
                            var RX;
                            null === (RX = af) || void 0 === RX || RX.setVolume(XX), Lf({
                              volume: XX
                            })
                          }

                          function Qf() {
                            Pf(), Af = 0, Lf({
                              track: null
                            })
                          }
                          const Tf = (0, fX.createContext)(null);
                          let uf = null;

                          function jf() {
                            const [XX, RX] = (0, fX.useState)(null);
                            return (0, fX.useEffect)((() => {
                              let XX = !1;
                              return uf ??= Promise.all([CX.e(85), CX.e(89), CX.e(86), CX.e(87), CX.e(88), CX.e(124), CX.e(36), CX.e(259)]).then((() => CX(41769))), uf.then((CX => {
                                XX || RX(CX)
                              }), (XX => {
                                console.error("Could not load the docs gallery's textures", XX), uf = null
                              })), () => {
                                XX = !0
                              }
                            }), []), XX
                          }
                          const Sf = 24,
                            zf = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Wf(XX, RX) {
                            const CX = "skins" === XX ? function(XX, RX) {
                              const CX = kC.find((RX => XX.startsWith(RX.heading)));
                              return CX ? function(XX, RX) {
                                return `${XX}-${RX}`
                              }(CX.prefix, RX) : null
                            }(RX.heading, RX.name) : null;
                            return null === CX ? null : `${yC}/${CX}.webp`
                          }

                          function Zf(XX) {
                            let {
                              kind: RX,
                              entry: CX,
                              assets: aX,
                              renderedUrl: AX
                            } = XX;
                            const {
                              name: oX
                            } = CX, [iX, LX] = (0, fX.useState)(!1);
                            if ("icons" === RX && KR(oX)) return (0, GX.jsx)(uC.c, {
                              className: "DocsTileIcon",
                              name: oX
                            });
                            let cX = null;
                            var dX;
                            if ("icons" === RX) cX = null !== (dX = null === aX || void 0 === aX ? void 0 : aX.getIngameIconUrl(oX)) && void 0 !== dX ? dX : null;
                            else if ("particles" === RX) {
                              var hX, PX, NX;
                              cX = null !== (hX = null === aX || void 0 === aX ? void 0 : aX.getParticleTextureUrl(null !== (PX = null === (NX = KC(oX)) || void 0 === NX ? void 0 : NX.texture) && void 0 !== PX ? PX : oX)) && void 0 !== hX ? hX : null
                            } else "skins" === RX && (cX = null !== AX && void 0 !== AX ? AX : zf.test(oX) ? `/textures/charSkins/previews/${oX}_preview.png` : null);
                            return !cX || iX ? (0, GX.jsx)(eX, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === RX ? "person" : "image"
                            }) : (0, GX.jsx)("img", {
                              className: nX()("DocsTileImage", {
                                Pixelated: "skins" !== RX
                              }),
                              src: cX,
                              srcSet: cX === AX ? `${cX} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${cX}`), LX(!0)
                              }
                            })
                          }

                          function Jf(XX) {
                            let {
                              entry: RX,
                              isSong: CX
                            } = XX;
                            const fX = hf((XX => {
                                let {
                                  track: fX
                                } = XX;
                                return (null === fX || void 0 === fX ? void 0 : fX.name) === RX.name && fX.isSong === CX ? fX.status : null
                              })),
                              aX = null !== fX && "paused" !== fX;
                            return (0, GX.jsxs)("button", {
                              type: "button",
                              id: RX.anchor,
                              className: nX()("DocsSoundTile", {
                                Playing: aX
                              }),
                              "data-docs-track": Cf(RX.name, CX),
                              "aria-label": aX ? `Pause ${RX.name}` : `Play ${RX.name}`,
                              onClick: () => {
                                null !== fX ? Nf() : Gf(RX.name, CX)
                              },
                              children: [(0, GX.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, GX.jsx)(eX, {
                                  name: aX ? "pause" : "play"
                                })
                              }), (0, GX.jsx)("code", {
                                className: "DocsSoundName",
                                children: RX.name
                              }), RX.caption && (0, GX.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: RX.caption
                              })]
                            })
                          }

                          function pf(XX) {
                            let {
                              kind: RX,
                              names: CX,
                              isSongs: aX
                            } = XX;
                            const AX = jf(),
                              [oX, iX] = QX(),
                              LX = !1 === (null === oX || void 0 === oX ? void 0 : oX.failed) ? oX.text : null,
                              cX = (0, fX.useContext)(Tf),
                              [dX, hX] = (0, fX.useState)(""),
                              PX = dX.trim().toLowerCase(),
                              NX = PX ? CX.filter((XX => XX.name.toLowerCase().includes(PX))) : CX;
                            return (0, GX.jsxs)("div", {
                              className: "DocsGallery",
                              children: [CX.length > Sf && (0, GX.jsx)(TC, {
                                className: "DocsGalleryFilter",
                                value: dX,
                                placeholder: `Filter ${CX.length} names\u2026`,
                                label: "Filter names",
                                onChange: hX,
                                count: PX ? {
                                  visible: NX.length,
                                  total: CX.length
                                } : null
                              }), (0, GX.jsx)("div", {
                                className: nX()("DocsGalleryGrid", `Kind-${RX}`, {
                                  Songs: aX
                                }),
                                children: NX.map((XX => {
                                  if ("sounds" === RX) return (0, GX.jsx)(Jf, {
                                    entry: XX,
                                    isSong: aX
                                  }, XX.anchor);
                                  if (cX && "particles" === RX && KC(XX.name)) return (0, GX.jsxs)("button", {
                                    type: "button",
                                    id: XX.anchor,
                                    className: nX()("DocsTile Previewable", {
                                      Copied: LX === XX.name
                                    }),
                                    title: `Play "${XX.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      cX(XX.name), iX(XX.name)
                                    },
                                    children: [(0, GX.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, GX.jsx)(Zf, {
                                        kind: RX,
                                        entry: XX,
                                        assets: AX,
                                        renderedUrl: null
                                      }), (0, GX.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, GX.jsx)(eX, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, GX.jsx)("span", {
                                      className: "DocsTileName",
                                      children: LX === XX.name ? "Copied!" : XX.name
                                    })]
                                  }, XX.anchor);
                                  const CX = Wf(RX, XX);
                                  return (0, GX.jsxs)("button", {
                                    type: "button",
                                    id: XX.anchor,
                                    className: nX()("DocsTile", {
                                      Copied: LX === XX.name
                                    }),
                                    title: `Copy "${XX.name}"`,
                                    onClick: () => {
                                      iX(XX.name)
                                    },
                                    children: [(0, GX.jsx)("span", {
                                      className: nX()("DocsTilePreview", {
                                        Rendered: null !== CX
                                      }),
                                      children: (0, GX.jsx)(Zf, {
                                        kind: RX,
                                        entry: XX,
                                        assets: AX,
                                        renderedUrl: CX
                                      })
                                    }), (0, GX.jsx)("span", {
                                      className: "DocsTileName",
                                      children: LX === XX.name ? "Copied!" : XX.name
                                    })]
                                  }, XX.anchor)
                                }))
                              })]
                            })
                          }

                          function Bf(XX) {
                            let {
                              kind: RX,
                              content: CX,
                              blocks: fX
                            } = XX;
                            return (0, GX.jsx)(GX.Fragment, {
                              children: xC(RX, CX, fX).map(((XX, CX) => "block" === XX.kind ? (0, GX.jsx)(hC, {
                                block: XX.block
                              }, CX) : (0, GX.jsx)(pf, {
                                kind: RX,
                                names: XX.names,
                                isSongs: XX.isSongs
                              }, CX)))
                            })
                          }
                          const Vf = [{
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

                          function Mf(XX) {
                            let {
                              cards: RX = Vf,
                              label: CX = "Start here"
                            } = XX;
                            const aX = (0, fX.useContext)(PR);
                            return (0, GX.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": CX,
                              children: RX.map((XX => {
                                let {
                                  pageId: RX,
                                  countNoun: CX
                                } = XX;
                                const fX = vX(RX);
                                return (0, GX.jsxs)(AX.b, {
                                  to: IX(aX, fX),
                                  className: "DocsLandingCard",
                                  children: [(0, GX.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, GX.jsx)(eX, {
                                      name: fX.icon
                                    })
                                  }), (0, GX.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: fX.title
                                  }), (0, GX.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: fX.summary
                                  }), CX && (0, GX.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [qX(fX).sections.length, " ", CX]
                                  })]
                                }, RX)
                              }))
                            })
                          }
                          const Uf = 240;

                          function Ff(XX) {
                            let {
                              faces: RX
                            } = XX;
                            return (0, GX.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, GX.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${RX.top}")`
                                }
                              }), (0, GX.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${RX.left}")`
                                }
                              }), (0, GX.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${RX.right}")`
                                }
                              })]
                            })
                          }

                          function xf(XX) {
                            let {
                              src: RX
                            } = XX;
                            const [CX, aX] = (0, fX.useState)(!1);
                            return CX ? null : (0, GX.jsx)("img", {
                              src: RX,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${RX}`), aX(!0)
                              }
                            })
                          }

                          function yf(XX) {
                            let {
                              kind: RX
                            } = XX;
                            const CX = QC(RX),
                              aX = jf(),
                              AX = (0, oX.r)(),
                              [iX, LX] = (0, fX.useState)(""),
                              [cX, dX] = (0, fX.useState)(null),
                              [hX, PX] = (0, fX.useState)(Uf),
                              [NX, bX] = (0, fX.useState)(null),
                              QX = (0, fX.useRef)(null),
                              uX = iX.trim().toLowerCase();
                            (0, fX.useEffect)((() => {
                              const XX = (0, WX.q)(AX.hash),
                                fX = CX.entries.find((CX => UC(RX, CX.name) === XX));
                              if (fX) QX.current = fX.name, LX(fX.name), dX(null), bX(fX.name);
                              else if (null !== QX.current) {
                                const XX = QX.current;
                                QX.current = null, LX((RX => RX === XX ? "" : RX)), bX(null)
                              }
                            }), [CX, RX, AX.hash, AX.key]), (0, fX.useEffect)((() => {
                              var XX;
                              null !== NX && (null === (XX = document.getElementById(UC(RX, NX))) || void 0 === XX || XX.scrollIntoView({
                                block: "center"
                              }))
                            }), [RX, NX]);
                            const jX = CX.entries.filter((XX => (!uX || XX.name.toLowerCase().includes(uX)) && (!cX || XX.variants.includes(cX))));
                            return (0, GX.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [CX.notes.length > 0 && (0, GX.jsx)("div", {
                                className: "DocsProse",
                                children: CX.notes.map((XX => (0, GX.jsx)("p", {
                                  children: XX
                                }, XX)))
                              }), CX.legend.length > 0 && (0, GX.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, GX.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, GX.jsx)("thead", {
                                    children: (0, GX.jsxs)("tr", {
                                      children: [(0, GX.jsx)("th", {
                                        children: "Code"
                                      }), (0, GX.jsx)("th", {
                                        children: "Variant"
                                      }), (0, GX.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, GX.jsx)("tbody", {
                                    children: CX.legend.map((XX => (0, GX.jsxs)("tr", {
                                      children: [(0, GX.jsx)("td", {
                                        children: (0, GX.jsx)("button", {
                                          type: "button",
                                          className: nX()("DocsVariantChip", {
                                            Active: cX === XX.code
                                          }),
                                          "aria-pressed": cX === XX.code,
                                          title: `Show only ${RX} with ${XX.meaning} variants`,
                                          onClick: () => {
                                            dX(cX === XX.code ? null : XX.code)
                                          },
                                          children: XX.code
                                        })
                                      }), (0, GX.jsx)("td", {
                                        children: XX.meaning
                                      }), (0, GX.jsx)("td", {
                                        children: (0, GX.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: XX.usage
                                        })
                                      })]
                                    }, XX.code)))
                                  })]
                                })
                              }), CX.examples.length > 0 && (0, GX.jsx)(zX, {
                                lang: "text",
                                code: CX.examples.join("\n")
                              }), (0, GX.jsx)(TC, {
                                className: "DocsFilterBar",
                                value: iX,
                                placeholder: `Search ${CX.entries.length} ${RX}\u2026`,
                                label: `Search ${RX}`,
                                onChange: XX => {
                                  LX(XX), PX(Uf)
                                },
                                count: uX || cX ? {
                                  visible: jX.length,
                                  total: CX.entries.length
                                } : null,
                                children: cX && (0, GX.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    dX(null)
                                  },
                                  children: [cX, " ", (0, GX.jsx)(eX, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, GX.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: jX.slice(0, hX).map((XX => {
                                  const CX = "blocks" === RX ? null === aX || void 0 === aX ? void 0 : aX.getBlockFaces(XX.name) : null,
                                    fX = aX && !CX ? aX.getItemTextureUrl(XX.name) : null;
                                  return (0, GX.jsxs)("div", {
                                    id: UC(RX, XX.name),
                                    className: nX()("DocsCatalogueTile", {
                                      Linked: XX.name === NX
                                    }),
                                    children: [(0, GX.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [CX && (0, GX.jsx)(Ff, {
                                        faces: CX
                                      }), fX && (0, GX.jsx)(xf, {
                                        src: fX
                                      })]
                                    }), (0, GX.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: XX.name
                                    }), XX.variants.length > 0 && (0, GX.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: XX.variants.map((XX => (0, GX.jsx)("span", {
                                        children: XX
                                      }, XX)))
                                    }), (0, GX.jsx)(TX, {
                                      text: XX.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, XX.name)
                                }))
                              }), jX.length > hX && (0, GX.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  PX(jX.length)
                                },
                                children: ["Show all ", jX.length]
                              }), 0 === jX.length && (0, GX.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", RX, " match."]
                              })]
                            })
                          }
                          var kf = CX(5559),
                            mf = CX(1748);
                          const vf = .95 * kf.d;

                          function Kf(XX) {
                            return /^\s*```/.test(XX)
                          }

                          function qf(XX, RX) {
                            const CX = [
                              []
                            ];
                            let fX = !1;
                            for (const aX of XX.split("\n")) !fX && RX(aX) && CX.at(-1).length > 0 && CX.push([]), Kf(aX) && (fX = !fX), CX.at(-1).push(aX);
                            return CX.map((XX => XX.join("\n").trim())).filter(Boolean)
                          }

                          function lf(XX, RX) {
                            const CX = `${"#".repeat(RX)} `,
                              fX = [];
                            let aX = !1;
                            for (const nX of XX.split("\n")) Kf(nX) ? aX = !aX : !aX && nX.startsWith(CX) && fX.push(nX.slice(CX.length).trim());
                            return fX
                          }

                          function Yf(XX) {
                            return XX.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Df {
                            constructor(XX, RX) {
                              this.origin = RX, this.pages = void 0, this.partPaths = new Map;
                              const CX = XX.map((XX => {
                                const RX = RX => this.resolveLinks(XX, RX).length,
                                  CX = function(XX, RX) {
                                    const CX = XX.map((XX => RX(XX.markdown) + 2)),
                                      fX = CX.reduce(((XX, RX) => XX + RX), 0),
                                      aX = fX / Math.ceil(fX / vf),
                                      nX = [];
                                    let AX = 0;
                                    return XX.forEach(((XX, RX) => {
                                      const fX = CX[RX];
                                      (0 === nX.length || AX + fX > vf || AX + fX / 2 > aX) && (nX.push([]), AX = 0), nX.at(-1).push(XX), AX += fX
                                    })), nX
                                  }(function(XX, RX) {
                                    return qf(XX, (XX => XX.startsWith("## "))).flatMap((XX => {
                                      var CX;
                                      const fX = null !== (CX = lf(XX, 2)[0]) && void 0 !== CX ? CX : "";
                                      if (RX(XX) <= vf) return [{
                                        markdown: XX,
                                        section: fX
                                      }];
                                      let aX = !1,
                                        nX = "";
                                      return qf(XX, (XX => {
                                        const RX = aX && "" !== XX.trim();
                                        return aX = "" === XX.trim(), RX
                                      })).map((XX => {
                                        var RX;
                                        const CX = lf(XX, 3),
                                          aX = XX.startsWith("### ") ? CX[0] : nX;
                                        return nX = null !== (RX = CX.at(-1)) && void 0 !== RX ? RX : nX, {
                                          markdown: XX,
                                          section: fX || aX
                                        }
                                      }))
                                    }))
                                  }(Yf(XX), RX), RX);
                                return {
                                  page: XX,
                                  groups: CX.length > 1 ? CX : []
                                }
                              }));
                              for (const {
                                  page: fX,
                                  groups: aX
                                }
                                of CX) aX.forEach(((XX, RX) => {
                                const CX = (0, kf.s)(fX.slug, RX);
                                for (const aX of XX.flatMap((XX => [...lf(XX.markdown, 2), ...lf(XX.markdown, 3)]))) {
                                  const XX = `${fX.id}#${(0,WX.t)(aX)}`;
                                  this.partPaths.has(XX) || this.partPaths.set(XX, CX)
                                }
                              }));
                              this.pages = CX.map((XX => {
                                let {
                                  page: RX,
                                  groups: CX
                                } = XX;
                                return {
                                  page: RX,
                                  path: (0, kf.o)(RX.slug),
                                  markdown: `# ${RX.title}\n\n${this.resolveLinks(RX,Yf(RX))}\n`,
                                  parts: CX.map(((XX, fX) => this.renderPart(RX, XX, fX, CX.length)))
                                }
                              }))
                            }
                            url(XX) {
                              return `${this.origin}${XX}`
                            }
                            getPage(XX) {
                              return this.pages.find((RX => RX.page.id === XX))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((XX => (XX.parts.length > 0 ? XX.parts : [{
                                path: XX.path,
                                label: "",
                                markdown: XX.markdown
                              }]).filter((XX => XX.markdown.length > kf.d))))
                            }
                            markdownUrl(XX, RX) {
                              const CX = RX && this.partPaths.get(`${XX.id}#${RX}`) || (0, kf.o)(XX.slug);
                              return this.url(RX ? `${CX}#${RX}` : CX)
                            }
                            resolveLinks(XX, RX) {
                              return RX.replace(/\]\((#[^)]+)\)/g, ((RX, CX) => {
                                var fX;
                                const aX = null !== (fX = YX(CX)) && void 0 !== fX ? fX : this.samePageTarget(XX, CX);
                                return aX ? `](${this.markdownUrl(aX.page,aX.anchor)})` : RX
                              }))
                            }
                            samePageTarget(XX, RX) {
                              const CX = (0, WX.t)(RX.slice(1));
                              return lX(XX, CX) ? {
                                page: XX,
                                anchor: CX
                              } : null
                            }
                            renderPart(XX, RX, CX, fX) {
                              const aX = function(XX) {
                                  const RX = XX.map((XX => XX.section)).filter(Boolean);
                                  if (0 === RX.length) return "";
                                  const CX = RX[0],
                                    fX = RX.at(-1);
                                  return CX === fX ? CX : `${CX} to ${fX}`
                                }(RX),
                                nX = RX.map((XX => XX.markdown)).join("\n\n"),
                                AX = aX ? `It covers ${aX}. ` : "",
                                oX = `Part ${CX+1} of ${fX} of [${XX.title}](${this.url((0,kf.o)(XX.slug))}). ${AX}[llms.txt](${this.url(kf.f)}) lists every part.`;
                              return {
                                path: (0, kf.s)(XX.slug, CX),
                                label: aX,
                                markdown: `# ${XX.title}, part ${CX+1} of ${fX}\n\n${oX}\n\n${this.resolveLinks(XX,nX)}\n`
                              }
                            }
                            llmsTxt(XX) {
                              const RX = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${If(kf.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const CX of mX) {
                                RX.push("", `## ${CX.title}`, "");
                                for (const XX of CX.pageIds) {
                                  const CX = this.getPage(XX),
                                    {
                                      page: fX,
                                      parts: aX
                                    } = CX,
                                    nX = `About ${If(CX.markdown.length)} tokens${aX.length>0?`, in ${aX.length} parts:`:"."}`;
                                  RX.push(`- [${fX.title}](${this.url(CX.path)}): ${fX.summary} ${nX}`), aX.forEach(((XX, CX) => {
                                    RX.push(`  - [Part ${CX+1}${XX.label?`: ${XX.label}`:""}](${this.url(XX.path)})`)
                                  }))
                                }
                              }
                              return RX.push("", "## Optional", "", `- [Every page in one file](${this.url(kf.e)}): About ${If(XX.length)} tokens, for a model with a large context window.`, ""), RX.join("\n")
                            }
                            llmsFullTxt() {
                              return mX.flatMap((XX => XX.pageIds.map((XX => this.getPage(XX).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const XX = this.llmsFullTxt(),
                                RX = this.llmsTxt(XX),
                                CX = new Map([
                                  [kf.l, RX],
                                  [kf.f, RX],
                                  [kf.e, XX]
                                ]);
                              for (const fX of this.pages) {
                                CX.set(fX.path, fX.markdown);
                                for (const XX of fX.parts) CX.set(XX.path, XX.markdown)
                              }
                              return CX
                            }
                          }

                          function If(XX) {
                            return `${Math.max(1,Math.round(XX/4e3))}K`
                          }
                          let wf = null;

                          function Hf() {
                            return wf ??= new Df(kX, mf.e), wf
                          }
                          var sf = CX(5567);
                          const Of = [sf.e, sf.m];

                          function gf(XX) {
                            return Hf().getPage(XX.id).parts.length > 0 ? `Read ${kf.j}, then the parts of the Bloxd Code API's ${XX.title} page it lists, so I can ask questions about it.` : `Read ${mf.e}${(0,kf.o)(XX.slug)} so I can ask questions about it. ${sf.j}`
                          }

                          function Ef(XX) {
                            let {
                              page: RX
                            } = XX;
                            const [CX, fX] = QX();
                            return (0, GX.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, GX.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  fX(Hf().getPage(RX.id).markdown)
                                },
                                children: [(0, GX.jsx)(eX, {
                                  name: !1 === (null === CX || void 0 === CX ? void 0 : CX.failed) ? "check" : "copy"
                                }), (0, GX.jsx)("span", {
                                  children: CX ? CX.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Of.map((XX => (0, GX.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, sf.c)(XX, gf(RX)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, GX.jsx)(eX, {
                                  name: "external-link"
                                }), (0, GX.jsxs)("span", {
                                  children: ["Open in ", XX.name]
                                })]
                              }, XX.name)))]
                            })
                          }

                          function tf(XX) {
                            return `#${[0,1,2].map((RX=>Math.round(Math.min(255,Math.max(0,XX[RX]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function rf(XX) {
                            return [parseInt(XX.slice(1, 3), 16), parseInt(XX.slice(3, 5), 16), parseInt(XX.slice(5, 7), 16)]
                          }

                          function Xa(XX) {
                            let {
                              label: RX,
                              min: CX,
                              max: fX,
                              step: aX,
                              low: nX,
                              high: AX,
                              onChange: oX
                            } = XX;
                            return (0, GX.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, GX.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, GX.jsx)("span", {
                                  children: RX
                                }), (0, GX.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: nX === AX ? nX : `${nX}\u2013${AX}`
                                })]
                              }), (0, GX.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, GX.jsx)("input", {
                                  type: "range",
                                  min: CX,
                                  max: fX,
                                  step: aX,
                                  value: Math.min(fX, nX),
                                  "aria-label": `Minimum ${RX.toLowerCase()}`,
                                  onChange: XX => {
                                    const RX = Number(XX.target.value);
                                    oX(RX, Math.max(RX, AX))
                                  }
                                }), (0, GX.jsx)("input", {
                                  type: "range",
                                  min: CX,
                                  max: fX,
                                  step: aX,
                                  value: Math.min(fX, AX),
                                  "aria-label": `Maximum ${RX.toLowerCase()}`,
                                  onChange: XX => {
                                    const RX = Number(XX.target.value);
                                    oX(Math.min(RX, nX), RX)
                                  }
                                })]
                              })]
                            })
                          }

                          function Ra(XX) {
                            let {
                              label: RX,
                              min: CX,
                              max: fX,
                              step: aX,
                              value: nX,
                              onChange: AX,
                              format: oX = String
                            } = XX;
                            return (0, GX.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, GX.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, GX.jsx)("span", {
                                  children: RX
                                }), (0, GX.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: oX(nX)
                                })]
                              }), (0, GX.jsx)("input", {
                                type: "range",
                                min: CX,
                                max: fX,
                                step: aX,
                                value: Math.min(fX, Math.max(CX, nX)),
                                "aria-label": RX,
                                onChange: XX => {
                                  AX(Number(XX.target.value))
                                }
                              })]
                            })
                          }

                          function Ca(XX) {
                            let {
                              opts: RX,
                              onChange: CX
                            } = XX;
                            const fX = RX.colorGradients;
                            if (!DC(fX)) return (0, GX.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, GX.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, GX.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, GX.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: fX.map(((XX, RX) => (0, GX.jsx)("input", {
                                  type: "color",
                                  value: tf(XX.color),
                                  "aria-label": `Colour ${RX+1}`,
                                  onChange: XX => {
                                    const aX = [...fX];
                                    aX[RX] = {
                                      color: rf(XX.target.value)
                                    }, CX(aX)
                                  }
                                }, RX)))
                              })]
                            });
                            const aX = (XX, RX) => {
                              const aX = [...fX];
                              aX[XX] = RX, CX(aX)
                            };
                            return (0, GX.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, GX.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, GX.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, GX.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), fX.map(((XX, RX) => {
                                var CX;
                                const fX = null !== (CX = XX.maxColor) && void 0 !== CX ? CX : XX.minColor;
                                return (0, GX.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, GX.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * XX.timeFraction), "%"]
                                  }), (0, GX.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${tf(XX.minColor)}, ${tf(fX)})`
                                    }
                                  }), (0, GX.jsx)("input", {
                                    type: "color",
                                    value: tf(XX.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*XX.timeFraction)}%`,
                                    onChange: CX => {
                                      aX(RX, {
                                        ...XX,
                                        minColor: [...rf(CX.target.value), XX.minColor[3]]
                                      })
                                    }
                                  }), (0, GX.jsx)("input", {
                                    type: "color",
                                    value: tf(fX),
                                    "aria-label": `Maximum colour at ${Math.round(100*XX.timeFraction)}%`,
                                    onChange: CX => {
                                      aX(RX, {
                                        ...XX,
                                        maxColor: [...rf(CX.target.value), fX[3]]
                                      })
                                    }
                                  })]
                                }, RX)
                              }))]
                            })
                          }
                          const fa = [-.5, -.5, -.5],
                            aa = [.5, .5, .5],
                            na = [0, 1, 2, 3, 4, 5, 6, 7].map((XX => [1 & XX ? aa[0] : fa[0], 2 & XX ? aa[1] : fa[1], 4 & XX ? aa[2] : fa[2]]));class Aa {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(XX, RX, CX, fX) {
                              const aX = Math.round(31 * RX),
                                nX = Math.round(31 * CX),
                                AX = Math.round(31 * fX),
                                oX = `${aX}|${nX}|${AX}`;
                              let iX = this.tints.get(XX);
                              (!iX || iX.size > 2e3) && (iX = new Map, this.tints.set(XX, iX));
                              let LX = iX.get(oX);
                              if (LX) return LX;
                              LX = document.createElement("canvas"), LX.width = XX.naturalWidth || 16, LX.height = XX.naturalHeight || 16;
                              const cX = LX.getContext("2d");
                              return cX ? (cX.imageSmoothingEnabled = !1, cX.drawImage(XX, 0, 0, LX.width, LX.height), cX.globalCompositeOperation = "multiply", cX.fillStyle = `rgb(${aX/31*255}, ${nX/31*255}, ${AX/31*255})`, cX.fillRect(0, 0, LX.width, LX.height), cX.globalCompositeOperation = "destination-in", cX.drawImage(XX, 0, 0, LX.width, LX.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), iX.set(oX, LX), LX
                            }
                          }

                          function oa(XX) {
                            let {
                              opts: RX,
                              textureUrl: CX,
                              burst: aX,
                              paused: nX
                            } = XX;
                            const AX = (0, fX.useRef)(null),
                              oX = (0, fX.useRef)(RX);
                            oX.current = RX;
                            const iX = (0, fX.useRef)(nX);
                            iX.current = nX;
                            const LX = (0, fX.useRef)(null),
                              cX = (0, fX.useRef)(null),
                              dX = (0, fX.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(XX) {
                                let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const CX = [-.5, -.5, -.5],
                                  fX = [.5, .5, .5];
                                let aX = .5;
                                for (let nX = 0; nX < 40; nX++) {
                                  const nX = wC(XX, CX, fX, RX),
                                    AX = Math.max(nX.life / 30, .001);
                                  for (; OC(nX, XX.gravity, AX);) aX = Math.max(aX, Math.hypot(nX.pos[0], nX.pos[1], nX.pos[2]) + nX.size / 2)
                                }
                                return aX
                              }(RX)))), [RX]),
                              hX = (0, fX.useRef)(dX);
                            return hX.current = dX, (0, fX.useEffect)((() => {
                              if (LX.current = null, !CX) return;
                              const XX = new Image;
                              let RX = !1;
                              return XX.onload = () => {
                                RX || (LX.current = XX)
                              }, XX.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${CX}`)
                              }, XX.src = CX, () => {
                                RX = !0
                              }
                            }), [CX]), (0, fX.useEffect)((() => {
                              var XX;
                              null === (XX = cX.current) || void 0 === XX || XX.call(cX)
                            }), [RX, aX]), (0, fX.useEffect)((() => {
                              const XX = AX.current,
                                RX = null === XX || void 0 === XX ? void 0 : XX.getContext("2d");
                              if (!XX || !RX) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const CX = new Aa;
                              let fX = [],
                                aX = 0,
                                nX = -.7,
                                dX = hX.current,
                                PX = performance.now(),
                                GX = 0,
                                NX = !0,
                                eX = null;
                              const bX = () => {
                                const XX = oX.current,
                                  RX = Math.min(400, Math.max(0, Math.ceil(XX.manualEmitCount)));
                                fX = [];
                                for (let CX = 0; CX < RX; CX++) fX.push(wC(XX, fa, aa, Math.random));
                                aX = 0
                              };
                              cX.current = bX, bX();
                              const QX = AX => {
                                GX = requestAnimationFrame(QX);
                                const cX = Math.min(.05, (AX - PX) / 1e3);
                                if (PX = AX, !NX) return;
                                const TX = window.devicePixelRatio || 1,
                                  uX = Math.round(XX.clientWidth * TX),
                                  jX = Math.round(XX.clientHeight * TX);
                                if (0 === uX || 0 === jX) return;
                                XX.width === uX && XX.height === jX || (XX.width = uX, XX.height = jX);
                                const SX = oX.current;
                                null === eX && (nX += .18 * cX), dX += (hX.current - dX) * Math.min(1, 4 * cX);
                                const zX = .6 * cX;
                                fX = fX.filter((XX => OC(XX, SX.gravity, zX))), 0 !== fX.length || iX.current || (aX += cX, aX > .6 && bX());
                                const WX = function(XX, RX, CX, fX) {
                                  const aX = 3.2 * fX,
                                    nX = .44 * Math.min(XX, RX) * aX / fX,
                                    AX = Math.cos(CX),
                                    oX = Math.sin(CX),
                                    iX = Math.cos(.42),
                                    LX = Math.sin(.42);
                                  return (CX, fX, cX) => {
                                    const dX = CX * oX + cX * AX,
                                      hX = aX - (fX * LX + dX * iX);
                                    if (hX < .05) return null;
                                    const PX = nX / hX;
                                    return {
                                      x: XX / 2 + (CX * AX - cX * oX) * PX,
                                      y: RX / 2 - (fX * iX - dX * LX) * PX,
                                      scale: PX,
                                      depth: hX
                                    }
                                  }
                                }(uX, jX, nX, dX);
                                ! function(XX, RX, CX, fX, aX) {
                                  const nX = XX.createLinearGradient(0, 0, 0, CX);
                                  nX.addColorStop(0, "#23262d"), nX.addColorStop(1, "#16181c"), XX.globalCompositeOperation = "source-over", XX.globalAlpha = 1, XX.fillStyle = nX, XX.fillRect(0, 0, RX, CX);
                                  const AX = (RX, CX) => {
                                      const aX = fX(RX[0], RX[1], RX[2]),
                                        nX = fX(CX[0], CX[1], CX[2]);
                                      aX && nX && (XX.beginPath(), XX.moveTo(aX.x, aX.y), XX.lineTo(nX.x, nX.y), XX.stroke())
                                    },
                                    oX = Math.ceil(aX) + 1,
                                    iX = fa[1];
                                  XX.lineWidth = 1, XX.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let LX = -oX; LX <= oX; LX++) AX([LX + .5, iX, .5 - oX], [LX + .5, iX, oX + .5]), AX([.5 - oX, iX, LX + .5], [oX + .5, iX, LX + .5]);
                                  XX.strokeStyle = "rgba(255, 255, 255, 0.28)", XX.setLineDash([4, 4]);
                                  for (const LX of na)
                                    for (const XX of na) {
                                      const RX = [0, 1, 2].filter((RX => LX[RX] !== XX[RX]));
                                      1 === RX.length && LX[RX[0]] < XX[RX[0]] && AX(LX, XX)
                                    }
                                  XX.setLineDash([])
                                }(RX, uX, jX, WX, dX);
                                const ZX = LX.current,
                                  JX = fX.map((XX => ({
                                    particle: XX,
                                    at: WX(XX.pos[0], XX.pos[1], XX.pos[2])
                                  }))).filter((XX => null !== XX.at)).sort(((XX, RX) => RX.at.depth - XX.at.depth));
                                RX.imageSmoothingEnabled = !1;
                                for (const XX of function(XX) {
                                    switch (XX) {
                                      case vC.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case vC.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case vC.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case vC.g.MultiplyAdd:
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
                                  }(SX.blendMode)) {
                                  RX.globalCompositeOperation = XX.operation;
                                  for (const {
                                      particle: fX,
                                      at: aX
                                    }
                                    of JX) {
                                    const [nX, AX, oX, iX] = sC(fX), LX = Math.max(1, fX.size * aX.scale);
                                    RX.globalAlpha = XX.usesAlpha ? Math.min(1, Math.max(0, iX)) : 1, ZX ? RX.drawImage(CX.get(ZX, nX, AX, oX), aX.x - LX / 2, aX.y - LX / 2, LX, LX) : (RX.fillStyle = `rgb(${255*nX}, ${255*AX}, ${255*oX})`, RX.fillRect(aX.x - LX / 2, aX.y - LX / 2, LX, LX))
                                  }
                                }
                                RX.globalCompositeOperation = "source-over", RX.globalAlpha = 1
                              };
                              GX = requestAnimationFrame(QX);
                              const TX = new IntersectionObserver((XX => {
                                let [RX] = XX;
                                NX = RX.isIntersecting
                              }));
                              TX.observe(XX);
                              const uX = RX => {
                                  eX = RX.clientX, XX.setPointerCapture(RX.pointerId)
                                },
                                jX = XX => {
                                  null !== eX && (nX += .01 * (XX.clientX - eX), eX = XX.clientX)
                                },
                                SX = () => {
                                  eX = null
                                };
                              return XX.addEventListener("pointerdown", uX), XX.addEventListener("pointermove", jX), XX.addEventListener("pointerup", SX), XX.addEventListener("pointercancel", SX), () => {
                                cancelAnimationFrame(GX), TX.disconnect(), cX.current = null, XX.removeEventListener("pointerdown", uX), XX.removeEventListener("pointermove", jX), XX.removeEventListener("pointerup", SX), XX.removeEventListener("pointercancel", SX)
                              }
                            }), []), (0, GX.jsx)("canvas", {
                              ref: AX,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${RX.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const ia = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            La = [{
                              mode: vC.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: vC.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: vC.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: vC.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: vC.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            ca = (0, fX.forwardRef)((function(XX, RX) {
                              var CX, aX;
                              let {
                                textures: AX
                              } = XX;
                              const oX = jf(),
                                iX = (0, fX.useRef)(null),
                                [LX, cX] = (0, fX.useState)(qC),
                                [dX, hX] = (0, fX.useState)("example"),
                                [PX, NX] = (0, fX.useState)(0),
                                [bX, QX] = (0, fX.useState)(!1),
                                uX = XX => {
                                  const RX = "example" === XX ? qC : KC(XX);
                                  RX && (cX(RX), hX(XX))
                                };
                              (0, fX.useImperativeHandle)(RX, (() => ({
                                preview: XX => {
                                  var RX;
                                  uX(XX), null === (RX = iX.current) || void 0 === RX || RX.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const jX = XX => {
                                  cX({
                                    ...LX,
                                    ...XX
                                  }), hX(null)
                                },
                                SX = function(XX, RX) {
                                  if (null !== RX) return `${rC}    presetId: "${RX}",\n${Xf}\n})`;
                                  const CX = XX.velocityGradients.map((XX => `        {\n            timeFraction: ${gC(XX.timeFraction)},\n            factor: ${gC(XX.factor)},\n            factor2: ${gC(XX.factor2)},\n        },`)),
                                    fX = [`    dir1: ${EC(XX.dir1)},`, `    dir2: ${EC(XX.dir2)},`, Xf, `    texture: "${XX.texture}",`, `    minLifeTime: ${gC(XX.minLifeTime)},`, `    maxLifeTime: ${gC(XX.maxLifeTime)},`, `    minEmitPower: ${gC(XX.minEmitPower)},`, `    maxEmitPower: ${gC(XX.maxEmitPower)},`, `    minSize: ${gC(XX.minSize)},`, `    maxSize: ${gC(XX.maxSize)},`, `    manualEmitCount: ${gC(XX.manualEmitCount)},`, `    gravity: ${EC(XX.gravity)},`, `    colorGradients: ${tC(XX.colorGradients,"    ")},`, `    velocityGradients: ${CX.length>0?`[\n${CX.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${gC(XX.blendMode)},`];
                                  return void 0 !== XX.hideDist && fX.push(`    hideDist: ${gC(XX.hideDist)},`), `${rC}${fX.join("\n")}\n})`
                                }(LX, null === dX || "example" === dX ? null : dX),
                                WX = AX.includes(LX.texture) ? AX : [...AX, LX.texture];
                              return (0, GX.jsxs)("section", {
                                ref: iX,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, GX.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, GX.jsxs)("div", {
                                    children: [(0, GX.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, GX.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, GX.jsx)(TX, {
                                    text: SX,
                                    label: "Copy code"
                                  })]
                                }), (0, GX.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, GX.jsx)("button", {
                                    type: "button",
                                    className: nX()("DocsVariantChip", {
                                      Active: "example" === dX
                                    }),
                                    onClick: () => {
                                      uX("example")
                                    },
                                    children: "Example"
                                  }), ia.filter((XX => null !== KC(XX))).map((XX => (0, GX.jsx)("button", {
                                    type: "button",
                                    className: nX()("DocsVariantChip", {
                                      Active: dX === XX
                                    }),
                                    onClick: () => {
                                      uX(XX)
                                    },
                                    children: XX
                                  }, XX))), (0, GX.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== dX && void 0 !== dX ? dX : "custom",
                                    "aria-label": "Preset",
                                    onChange: XX => {
                                      uX(XX.target.value)
                                    },
                                    children: [(0, GX.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === dX && (0, GX.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), mC.e.map((XX => (0, GX.jsx)("option", {
                                      value: XX,
                                      children: XX
                                    }, XX)))]
                                  })]
                                }), (0, GX.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, GX.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, GX.jsx)(oa, {
                                      opts: LX,
                                      textureUrl: null !== (CX = null === oX || void 0 === oX ? void 0 : oX.getParticleTextureUrl(LX.texture)) && void 0 !== CX ? CX : null,
                                      burst: PX,
                                      paused: bX
                                    }), (0, GX.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, GX.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          NX(PX + 1)
                                        },
                                        children: [(0, GX.jsx)(eX, {
                                          name: "replay"
                                        }), (0, GX.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, GX.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": bX,
                                        onClick: () => {
                                          QX(!bX)
                                        },
                                        children: [(0, GX.jsx)(eX, {
                                          name: bX ? "play" : "pause"
                                        }), (0, GX.jsx)("span", {
                                          children: bX ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, GX.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, GX.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, GX.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, GX.jsx)("span", {
                                          children: "Texture"
                                        }), (0, GX.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: LX.texture
                                        })]
                                      }), (0, GX.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: WX.map((XX => {
                                          var RX;
                                          const CX = null !== (RX = null === oX || void 0 === oX ? void 0 : oX.getParticleTextureUrl(XX)) && void 0 !== RX ? RX : null;
                                          return (0, GX.jsx)("button", {
                                            type: "button",
                                            className: nX()("DocsParticleTexture", {
                                              Active: LX.texture === XX
                                            }),
                                            title: XX,
                                            "aria-label": XX,
                                            "aria-pressed": LX.texture === XX,
                                            onClick: () => {
                                              jX({
                                                texture: XX
                                              })
                                            },
                                            children: CX ? (0, GX.jsx)("img", {
                                              src: CX,
                                              alt: ""
                                            }) : (0, GX.jsx)(eX, {
                                              name: "image"
                                            })
                                          }, XX)
                                        }))
                                      })]
                                    }), (0, GX.jsx)(Ra, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: LX.manualEmitCount,
                                      onChange: XX => {
                                        jX({
                                          manualEmitCount: XX
                                        })
                                      }
                                    }), (0, GX.jsx)(Xa, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: LX.minLifeTime,
                                      high: LX.maxLifeTime,
                                      onChange: (XX, RX) => {
                                        jX({
                                          minLifeTime: XX,
                                          maxLifeTime: RX
                                        })
                                      }
                                    }), (0, GX.jsx)(Xa, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: LX.minEmitPower,
                                      high: LX.maxEmitPower,
                                      onChange: (XX, RX) => {
                                        jX({
                                          minEmitPower: XX,
                                          maxEmitPower: RX
                                        })
                                      }
                                    }), (0, GX.jsx)(Xa, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: LX.minSize,
                                      high: LX.maxSize,
                                      onChange: (XX, RX) => {
                                        jX({
                                          minSize: XX,
                                          maxSize: RX
                                        })
                                      }
                                    }), (0, GX.jsx)(Ra, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (aX = LX.gravity[1]) && void 0 !== aX ? aX : 0,
                                      onChange: XX => {
                                        var RX, CX;
                                        jX({
                                          gravity: [null !== (RX = LX.gravity[0]) && void 0 !== RX ? RX : 0, XX, null !== (CX = LX.gravity[2]) && void 0 !== CX ? CX : 0]
                                        })
                                      }
                                    }), (0, GX.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, GX.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, GX.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, GX.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: LX.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: XX => {
                                          jX({
                                            blendMode: Number(XX.target.value)
                                          })
                                        },
                                        children: La.map((XX => {
                                          let {
                                            mode: RX,
                                            label: CX
                                          } = XX;
                                          return (0, GX.jsx)("option", {
                                            value: RX,
                                            children: CX
                                          }, RX)
                                        }))
                                      })]
                                    }), (0, GX.jsx)(Ca, {
                                      opts: LX,
                                      onChange: XX => {
                                        jX({
                                          colorGradients: XX
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, GX.jsx)(zX, {
                                  code: SX,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var da = CX(5161),
                            ha = CX(2113);

                          function Pa(XX, RX) {
                            return XX ? da.e.includes(RX) ? XX.getIngameIconUrl(RX) : XX.getItemIconUrl(RX) : null
                          }

                          function Ga(XX) {
                            var RX, CX, fX;
                            let {
                              part: aX,
                              assets: AX
                            } = XX;
                            const oX = Pa(AX, aX.icon),
                              iX = null !== (RX = null === (CX = aX.style) || void 0 === CX ? void 0 : CX.fontSize) && void 0 !== RX ? RX : "1.8em",
                              LX = (0, mR.hc)(aX.style);
                            return (0, GX.jsxs)("span", {
                              className: nX()("DocsBloxdTextIcon", {
                                Missing: !oX
                              }),
                              style: {
                                width: iX,
                                height: iX,
                                opacity: null === (fX = aX.style) || void 0 === fX ? void 0 : fX.opacity
                              },
                              title: oX ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [oX && LX && (0, GX.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: LX,
                                  maskImage: `url("${oX}")`,
                                  WebkitMaskImage: `url("${oX}")`
                                }
                              }), oX ? (0, GX.jsx)("img", {
                                src: oX,
                                alt: "",
                                className: nX()({
                                  Tinted: LX
                                })
                              }) : (0, GX.jsx)(eX, {
                                name: "image"
                              })]
                            })
                          }

                          function Na(XX) {
                            let {
                              parts: RX,
                              className: CX
                            } = XX;
                            const fX = jf(),
                              aX = [];
                            let AX = [];
                            const oX = XX => {
                              AX.length > 0 && (aX.push((0, GX.jsx)(ha.e, {
                                text: AX
                              }, `run-${XX}`)), AX = [])
                            };
                            return RX.forEach(((XX, RX) => {
                              "icon" !== YR(XX) || KR(XX.icon) ? AX.push(XX) : (oX(RX), aX.push((0, GX.jsx)(Ga, {
                                part: XX,
                                assets: fX
                              }, `icon-${RX}`)))
                            })), oX(RX.length), (0, GX.jsx)("div", {
                              className: nX()("DocsStyledTextPreview", CX),
                              children: aX
                            })
                          }
                          const ea = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let ba = null;

                          function Qa(XX) {
                            if (ba ??= document.createElement("canvas").getContext("2d"), !ba) return "#000000";
                            ba.fillStyle = "#000000", ba.fillStyle = XX;
                            const RX = ba.fillStyle;
                            return RX.startsWith("#") ? RX : "#000000"
                          }

                          function Ta(XX) {
                            let {
                              value: RX,
                              label: CX,
                              onChange: fX
                            } = XX;
                            return (0, GX.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, GX.jsx)("input", {
                                type: "color",
                                value: Qa(RX),
                                "aria-label": `${CX} picker`,
                                onChange: XX => {
                                  fX(XX.target.value)
                                }
                              }), (0, GX.jsx)("input", {
                                type: "text",
                                value: RX,
                                placeholder: "#ffb914 or gold",
                                "aria-label": CX,
                                spellCheck: !1,
                                onChange: XX => {
                                  fX(XX.target.value)
                                }
                              })]
                            })
                          }

                          function ua(XX) {
                            let {
                              value: RX,
                              fontAwesomeIcons: CX,
                              onChange: aX
                            } = XX;
                            const AX = jf(),
                              [oX, iX] = (0, fX.useState)(KR(RX) ? "fontAwesome" : "bloxd"),
                              [LX, cX] = (0, fX.useState)(""),
                              dX = LX.trim().toLowerCase(),
                              hX = "bloxd" === oX ? da.e : CX,
                              PX = dX ? hX.filter((XX => XX.toLowerCase().includes(dX))) : hX;
                            return (0, GX.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, GX.jsx)("input", {
                                type: "text",
                                value: RX,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: XX => {
                                  aX(XX.target.value)
                                }
                              }), (0, GX.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, GX.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((XX => (0, GX.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": oX === XX,
                                    className: nX()("DocsVariantChip", {
                                      Active: oX === XX
                                    }),
                                    onClick: () => {
                                      iX(XX)
                                    },
                                    children: "bloxd" === XX ? `Bloxd icons (${da.e.length})` : `Font Awesome (${CX.length})`
                                  }, XX))), (0, GX.jsx)("input", {
                                    type: "search",
                                    value: LX,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: XX => {
                                      cX(XX.target.value)
                                    }
                                  })
                                ]
                              }), (0, GX.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [PX.map((XX => {
                                  const CX = "bloxd" === oX ? Pa(AX, XX) : null;
                                  return (0, GX.jsx)("button", {
                                    type: "button",
                                    title: XX,
                                    "aria-label": XX,
                                    "aria-pressed": XX === RX,
                                    className: nX()("DocsIconPickerOption", {
                                      Active: XX === RX
                                    }),
                                    onClick: () => {
                                      aX(XX)
                                    },
                                    children: "fontAwesome" === oX ? (0, GX.jsx)(uC.c, {
                                      name: XX
                                    }) : CX ? (0, GX.jsx)("img", {
                                      src: CX,
                                      alt: ""
                                    }) : (0, GX.jsx)(eX, {
                                      name: "image"
                                    })
                                  }, XX)
                                })), 0 === PX.length && (0, GX.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", LX, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function ja(XX) {
                            let {
                              property: RX,
                              value: CX,
                              fontAwesomeIcons: fX,
                              onChange: aX
                            } = XX;
                            const {
                              field: nX,
                              label: AX
                            } = RX, oX = XX => "" !== XX || RX.isRequired ? XX : void 0;
                            switch (nX.kind) {
                              case "text":
                                return nX.multiline ? (0, GX.jsx)("textarea", {
                                  value: String(null !== CX && void 0 !== CX ? CX : ""),
                                  rows: 2,
                                  "aria-label": AX,
                                  onChange: XX => {
                                    aX(XX.target.value)
                                  }
                                }) : (0, GX.jsx)("input", {
                                  type: "text",
                                  value: String(null !== CX && void 0 !== CX ? CX : ""),
                                  "aria-label": AX,
                                  onChange: XX => {
                                    aX(oX(XX.target.value))
                                  }
                                });
                              case "size":
                                return (0, GX.jsx)("input", {
                                  type: "text",
                                  value: String(null !== CX && void 0 !== CX ? CX : ""),
                                  placeholder: RX.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": AX,
                                  spellCheck: !1,
                                  onChange: XX => {
                                    aX(oX(XX.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, GX.jsx)(Ta, {
                                  value: String(null !== CX && void 0 !== CX ? CX : ""),
                                  label: AX,
                                  onChange: XX => {
                                    aX(oX(XX))
                                  }
                                });
                              case "colours": {
                                const XX = Array.isArray(CX) ? CX : [],
                                  RX = XX => {
                                    aX(XX.length > 0 ? XX : void 0)
                                  };
                                return (0, GX.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [XX.map(((CX, fX) => (0, GX.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, GX.jsx)(Ta, {
                                      value: CX,
                                      label: `${AX} ${fX+1}`,
                                      onChange: CX => {
                                        RX(XX.map(((XX, RX) => RX === fX ? CX : XX)))
                                      }
                                    }), (0, GX.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${fX+1}`,
                                      onClick: () => {
                                        RX(XX.filter(((XX, RX) => RX !== fX)))
                                      },
                                      children: (0, GX.jsx)(eX, {
                                        name: "cross"
                                      })
                                    })]
                                  }, fX))), (0, GX.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var CX;
                                      RX([...XX, null !== (CX = XX.at(-1)) && void 0 !== CX ? CX : "#ffffff"])
                                    },
                                    children: [(0, GX.jsx)(eX, {
                                      name: "plus"
                                    }), 0 === XX.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var iX;
                                const XX = "number" === typeof CX ? CX : Number(null !== (iX = RX.defaultText) && void 0 !== iX ? iX : 0);
                                return (0, GX.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, GX.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: XX,
                                    "aria-label": AX,
                                    onChange: XX => {
                                      aX(Number(XX.target.value))
                                    }
                                  }), (0, GX.jsx)("output", {
                                    children: XX.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, GX.jsxs)("select", {
                                  value: String(null !== CX && void 0 !== CX ? CX : ""),
                                  "aria-label": AX,
                                  onChange: XX => {
                                    aX(oX(XX.target.value))
                                  },
                                  children: [!RX.isRequired && (0, GX.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", RX.defaultText, ")"]
                                  }), nX.options.map((XX => (0, GX.jsx)("option", {
                                    value: XX,
                                    children: XX
                                  }, XX)))]
                                });
                              case "icon":
                                return (0, GX.jsx)(ua, {
                                  value: String(null !== CX && void 0 !== CX ? CX : ""),
                                  fontAwesomeIcons: fX,
                                  onChange: aX
                                })
                            }
                          }

                          function Sa(XX) {
                            let RX;
                            try {
                              RX = JSON.parse(XX)
                            } catch (CX) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${CX.message}`
                              }
                            }
                            return CC(RX) ? {
                              part: RX,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function za(XX) {
                            let {
                              parts: RX,
                              index: CX,
                              fontAwesomeIcons: aX,
                              onChange: nX,
                              hU: AX,
                              onClose: oX
                            } = XX;
                            const iX = (0, fX.useContext)(GR),
                              cX = (0, fX.useRef)(null),
                              dX = RX[CX],
                              hX = YR(dX),
                              [PX, NX] = (0, fX.useState)((() => JSON.stringify(dX, null, 2))),
                              bX = (0, fX.useMemo)((() => "other" === hX ? Sa(PX).error : null), [hX, PX]);
                            (0, fX.useEffect)((() => {
                              var XX;
                              null === (XX = cX.current) || void 0 === XX || XX.focus()
                            }), []);
                            const QX = (0, GX.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: XX => {
                                XX.target === XX.currentTarget && oX()
                              },
                              children: (0, GX.jsxs)("div", {
                                ref: cX,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${CX+1}: ${qR[hX]}`,
                                tabIndex: -1,
                                onKeyDown: XX => {
                                  "Escape" === XX.key ? (XX.stopPropagation(), oX()) : "Tab" === XX.key && cX.current && function(XX, RX) {
                                    const CX = Array.from(XX.querySelectorAll(BR)),
                                      fX = CX[0],
                                      aX = CX.at(-1);
                                    if (!fX || !aX) return;
                                    const nX = document.activeElement;
                                    !RX.shiftKey || nX !== fX && nX !== XX ? RX.shiftKey || nX !== aX || (RX.preventDefault(), fX.focus()) : (RX.preventDefault(), aX.focus())
                                  }(cX.current, XX)
                                },
                                children: [(0, GX.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, GX.jsxs)("div", {
                                    children: [(0, GX.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", CX + 1]
                                    }), (0, GX.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: qR[hX]
                                    })]
                                  }), (0, GX.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: oX,
                                    children: (0, GX.jsx)(eX, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, GX.jsx)(Na, {
                                  parts: RX,
                                  className: "DocsTextDialogPreview"
                                }), (0, GX.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === hX ? (0, GX.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, GX.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, GX.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: PX,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: XX => {
                                        NX(XX.target.value);
                                        const RX = Sa(XX.target.value);
                                        null !== RX.part && nX(RX.part)
                                      }
                                    }), bX && (0, GX.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: bX
                                    })]
                                  }) : IR[hX].map((XX => {
                                    const RX = HR(dX, XX.path),
                                      CX = XX.isRequired ? JSON.stringify(OR(dX, XX.path)) === JSON.stringify(dX) : void 0 === RX;
                                    return (0, GX.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, GX.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, GX.jsx)("span", {
                                          children: XX.label
                                        }), (0, GX.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: CX,
                                          "aria-label": `Reset ${XX.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            nX(OR(dX, XX.path))
                                          },
                                          children: [(0, GX.jsx)(eX, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, GX.jsx)(ja, {
                                        property: XX,
                                        value: RX,
                                        fontAwesomeIcons: aX,
                                        onChange: RX => {
                                          nX(sR(dX, XX.path, RX))
                                        }
                                      }), !XX.isRequired && (0, GX.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", XX.defaultText]
                                      })]
                                    }, XX.path.join("."))
                                  }))
                                }), (0, GX.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, GX.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: AX,
                                    children: [(0, GX.jsx)(eX, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, GX.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: oX,
                                    children: "Done"
                                  })]
                                }), (0, GX.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: ea.map((XX => (0, GX.jsx)("option", {
                                    value: XX
                                  }, XX)))
                                })]
                              })
                            });
                            return iX ? (0, LX.createPortal)(QX, iX) : QX
                          }
                          const Wa = [{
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
                            Za = Object.keys(lR);

                          function Ja(XX) {
                            let {
                              fontAwesomeIcons: RX
                            } = XX;
                            const [CX, aX] = (0, fX.useState)(Wa[0].parts), [AX, oX] = (0, fX.useState)((() => rR(Wa[0].parts))), [iX, LX] = (0, fX.useState)(null), [cX, dX] = (0, fX.useState)(!1), [hX, PX] = (0, fX.useState)(null), [NX, bX] = (0, fX.useState)(!1), [QX, TX] = (0, fX.useState)(null), uX = (0, fX.useRef)(null), jX = rR(CX);
                            (0, fX.useLayoutEffect)((() => {
                              var XX;
                              if (!QX) return;
                              const RX = XX => {
                                  var RX;
                                  return null === (RX = uX.current) || void 0 === RX ? void 0 : RX.querySelector(`[data-focus-key="${XX}"]`)
                                },
                                CX = RX(QX.key);
                              null === (XX = CX && !CX.disabled ? CX : RX(QX.fallback)) || void 0 === XX || XX.focus(), TX(null)
                            }), [QX]);
                            const SX = XX => {
                                aX(XX), oX(rR(XX)), LX(null)
                              },
                              WX = XX => {
                                SX(CX.filter(((RX, CX) => CX !== XX))), TX({
                                  key: `edit-${Math.min(XX,CX.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              ZX = (XX, RX) => {
                                const fX = [...CX],
                                  [aX] = fX.splice(XX, 1);
                                fX.splice(XX + RX, 0, aX), SX(fX);
                                TX({
                                  key: `${RX<0?"up":"down"}-${XX+RX}`,
                                  fallback: `edit-${XX+RX}`
                                })
                              };
                            return (0, GX.jsxs)("section", {
                              ref: uX,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, GX.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, GX.jsxs)("div", {
                                  children: [(0, GX.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, GX.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, GX.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Wa.map((XX => (0, GX.jsx)("button", {
                                  type: "button",
                                  className: nX()("DocsVariantChip", {
                                    Active: jX === rR(XX.parts)
                                  }),
                                  onClick: () => {
                                    SX(XX.parts)
                                  },
                                  children: XX.label
                                }, XX.label)))
                              }), (0, GX.jsx)(Na, {
                                parts: CX,
                                className: "DocsTextEditorPreview"
                              }), (0, GX.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, GX.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, GX.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, GX.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [CX.map(((XX, RX) => {
                                      const fX = YR(XX);
                                      return (0, GX.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, GX.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${RX}`,
                                          "aria-label": `Edit part ${RX+1}, ${qR[fX]}`,
                                          onClick: () => {
                                            PX(RX)
                                          },
                                          children: [(0, GX.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: qR[fX]
                                          }), (0, GX.jsx)(Na, {
                                            parts: [XX],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== fX && (0, GX.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: gR(XX)
                                          })]
                                        }), (0, GX.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, GX.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${RX+1} up`,
                                            "data-focus-key": `up-${RX}`,
                                            disabled: 0 === RX,
                                            onClick: () => {
                                              ZX(RX, -1)
                                            },
                                            children: (0, GX.jsx)(eX, {
                                              name: "chevron-up"
                                            })
                                          }), (0, GX.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${RX+1} down`,
                                            "data-focus-key": `down-${RX}`,
                                            disabled: RX === CX.length - 1,
                                            onClick: () => {
                                              ZX(RX, 1)
                                            },
                                            children: (0, GX.jsx)(eX, {
                                              name: "chevron-down"
                                            })
                                          }), (0, GX.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${RX+1}`,
                                            onClick: () => {
                                              WX(RX)
                                            },
                                            children: (0, GX.jsx)(eX, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, RX)
                                    })), 0 === CX.length && (0, GX.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, GX.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: XX => {
                                      "Escape" === XX.key && NX && (XX.stopPropagation(), bX(!1), TX({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, GX.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": NX,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        bX(!NX)
                                      },
                                      children: [(0, GX.jsx)(eX, {
                                        name: "plus"
                                      }), "Add a part", (0, GX.jsx)(eX, {
                                        name: NX ? "chevron-up" : "chevron-down"
                                      })]
                                    }), NX && (0, GX.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Za.map((XX => (0, GX.jsx)("li", {
                                        children: (0, GX.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (XX => {
                                              SX([...CX, lR[XX]]), bX(!1), PX(CX.length)
                                            })(XX)
                                          },
                                          children: qR[XX]
                                        })
                                      }, XX)))
                                    })]
                                  })]
                                }), (0, GX.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, GX.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, GX.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": cX,
                                      onClick: () => {
                                        dX(!cX)
                                      },
                                      children: [(0, GX.jsx)(eX, {
                                        name: cX ? "check" : "pencil"
                                      }), cX ? "Done" : "Edit"]
                                    })]
                                  }), cX ? (0, GX.jsxs)(GX.Fragment, {
                                    children: [(0, GX.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: AX,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: XX => {
                                        oX(XX.target.value);
                                        const RX = fC(XX.target.value);
                                        LX(RX.error), RX.parts && aX(RX.parts)
                                      }
                                    }), iX && (0, GX.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: iX
                                    })]
                                  }) : (0, GX.jsx)(zX, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${jX})`
                                  })]
                                })]
                              }), null !== hX && hX < CX.length && (0, GX.jsx)(za, {
                                parts: CX,
                                index: hX,
                                fontAwesomeIcons: RX,
                                onChange: XX => {
                                  ((XX, RX) => {
                                    SX(CX.map(((CX, fX) => fX === XX ? RX : CX)))
                                  })(hX, XX)
                                },
                                hU: () => {
                                  WX(hX), PX(null)
                                },
                                onClose: () => {
                                  PX(null), TX({
                                    key: `edit-${hX}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var pa = CX(5581),
                            Ba = CX(5571),
                            Va = CX(5577),
                            Ma = CX(5590);
                          const Ua = 40,
                            Fa = 800,
                            xa = 150,
                            ya = 8e3,
                            ka = 2e3;

                          function ma(XX, RX) {
                            return 12 * Math.log2(RX / XX)
                          }

                          function va(XX, RX) {
                            return Math.round(XX * 2 ** (RX / 12) * 10) / 10
                          }

                          function Ka(XX) {
                            return `${XX} ms`
                          }

                          function qa(XX) {
                            return `${XX} st`
                          }
                          const la = [{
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

                          function Ya(XX) {
                            let {
                              synth: RX,
                              onChange: CX
                            } = XX;
                            const fX = (0, pa.k)(RX);
                            return (0, GX.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, GX.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, GX.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, GX.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, GX.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, GX.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, GX.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: pa.e.map((XX => (0, GX.jsx)("button", {
                                      type: "button",
                                      className: nX()("DocsVariantChip", {
                                        Active: RX.waveform === XX
                                      }),
                                      "aria-pressed": RX.waveform === XX,
                                      onClick: () => {
                                        CX({
                                          waveform: XX
                                        })
                                      },
                                      children: XX
                                    }, XX)))
                                  })]
                                }), (0, GX.jsx)(Ra, {
                                  label: "Pitch",
                                  min: 0,
                                  max: ma(Ua, Fa),
                                  step: .1,
                                  value: ma(Ua, RX.pitchHz),
                                  format: () => `${RX.pitchHz} Hz`,
                                  onChange: XX => {
                                    CX({
                                      pitchHz: va(Ua, XX)
                                    })
                                  }
                                }), (0, GX.jsx)(Ra, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: RX.syllableMs,
                                  format: Ka,
                                  onChange: XX => {
                                    CX({
                                      syllableMs: XX
                                    })
                                  }
                                }), (0, GX.jsx)(Ra, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: RX.volume,
                                  onChange: XX => {
                                    CX({
                                      volume: XX
                                    })
                                  }
                                })]
                              }), (0, GX.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, GX.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, GX.jsx)(Ra, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: RX.durationMs,
                                  format: Ka,
                                  onChange: XX => {
                                    CX({
                                      durationMs: XX
                                    })
                                  }
                                }), (0, GX.jsx)(Ra, {
                                  label: "Fade in",
                                  min: 0,
                                  max: fX.durationMs,
                                  step: 1,
                                  value: fX.attackMs,
                                  format: Ka,
                                  onChange: XX => {
                                    CX({
                                      attackMs: XX
                                    })
                                  }
                                }), (0, GX.jsx)(Ra, {
                                  label: "Fade out",
                                  min: 0,
                                  max: fX.durationMs - fX.attackMs,
                                  step: 1,
                                  value: fX.releaseMs,
                                  format: Ka,
                                  onChange: XX => {
                                    CX({
                                      releaseMs: XX
                                    })
                                  }
                                }), (0, GX.jsx)(Ra, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: RX.glideSemitones,
                                  format: qa,
                                  onChange: XX => {
                                    CX({
                                      glideSemitones: XX
                                    })
                                  }
                                }), (0, GX.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, GX.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== RX.lowpassHz,
                                    onChange: XX => {
                                      CX({
                                        lowpassHz: XX.target.checked ? ka : null
                                      })
                                    }
                                  }), (0, GX.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== RX.lowpassHz && (0, GX.jsx)(Ra, {
                                  label: "Filter",
                                  min: 0,
                                  max: ma(xa, ya),
                                  step: .1,
                                  value: ma(xa, RX.lowpassHz),
                                  format: () => `${RX.lowpassHz} Hz`,
                                  onChange: XX => {
                                    CX({
                                      lowpassHz: va(xa, XX)
                                    })
                                  }
                                })]
                              }), (0, GX.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, GX.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), la.map((XX => {
                                  let {
                                    key: fX,
                                    label: aX,
                                    max: nX
                                  } = XX;
                                  return (0, GX.jsx)(Ra, {
                                    label: aX,
                                    min: 0,
                                    max: nX,
                                    step: .1,
                                    value: RX.intonation[fX],
                                    format: qa,
                                    onChange: XX => {
                                      CX({
                                        intonation: {
                                          ...RX.intonation,
                                          [fX]: XX
                                        }
                                      })
                                    }
                                  }, fX)
                                }))]
                              })]
                            })
                          }
                          const Da = Object.keys(pa.i),
                            Ia = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function wa(XX) {
                            var RX;
                            const CX = JSON.stringify((0, pa.k)(XX));
                            return null !== (RX = Da.find((XX => JSON.stringify((0, pa.k)(pa.i[XX])) === CX))) && void 0 !== RX ? RX : null
                          }

                          function Ha(XX) {
                            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof XX || null === XX) return JSON.stringify(XX);
                            return `{\n${Object.entries(XX).map((XX=>{let[CX,fX]=XX;return`${RX}    ${CX}: ${Ha(fX,`${RX}    `)},`})).join("\n")}\n${RX}}`
                          }

                          function sa(XX, RX, CX) {
                            const fX = wa(XX),
                              aX = [`    line: ${JSON.stringify(RX)},`];
                            return CX && aX.push(`    speakerName: ${JSON.stringify(CX)},`), aX.push("    voice,"), `const voice = ${fX?JSON.stringify(fX):Ha((0,pa.k)(XX))}\n\napi.setClientOption(playerId, "dialogue", {\n${aX.join("\n")}\n})`
                          }
                          const Oa = 400,
                            ga = 90;
                          let Ea = null;

                          function ta(XX, RX, CX) {
                            return Ea ??= new AudioContext, Ea.resume(), (0, Ma.c)(Ea, Ea.destination, XX, RX, CX, (() => {}))
                          }

                          function ra() {
                            const [XX, RX] = (0, fX.useState)(pa.i.regular), [CX, aX] = (0, fX.useState)(Ia[0]), [AX, oX] = (0, fX.useState)("Innkeeper"), [iX, LX] = (0, fX.useState)(0), cX = hf((XX => XX.volume)), dX = (0, fX.useRef)(null), hX = (0, fX.useRef)(0), PX = (0, fX.useRef)(0), NX = () => {
                              var XX;
                              null === (XX = dX.current) || void 0 === XX || XX.call(dX), dX.current = null
                            };
                            (0, fX.useEffect)((() => () => {
                              var XX;
                              null === (XX = dX.current) || void 0 === XX || XX.call(dX), window.clearTimeout(hX.current)
                            }), []);
                            const bX = (0, fX.useMemo)((() => ({
                                line: CX,
                                speakerName: AX || void 0,
                                voice: XX
                              })), [CX, AX, XX]),
                              QX = (0, fX.useRef)(bX);
                            QX.current = bX;
                            const uX = wa(XX),
                              jX = XX => {
                                window.clearTimeout(hX.current), NX();
                                const {
                                  plan: RX,
                                  synth: CX
                                } = (0, Va.g)(XX);
                                CX && (dX.current = ta(CX, RX.blips, cX)), LX((XX => XX + 1))
                              },
                              SX = sa(XX, CX, AX);
                            return (0, GX.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, GX.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, GX.jsxs)("div", {
                                  children: [(0, GX.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, GX.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, GX.jsx)(TX, {
                                  text: SX,
                                  label: "Copy code"
                                })]
                              }), (0, GX.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Da.map((XX => (0, GX.jsx)("button", {
                                  type: "button",
                                  className: nX()("DocsVariantChip", {
                                    Active: uX === XX
                                  }),
                                  "aria-pressed": uX === XX,
                                  onClick: () => {
                                    (XX => {
                                      const CX = pa.i[XX];
                                      RX(CX), jX({
                                        ...bX,
                                        voice: CX
                                      })
                                    })(XX)
                                  },
                                  children: XX
                                }, XX))), !uX && (0, GX.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, GX.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, GX.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, GX.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, GX.jsx)(Ba.e, {
                                      display: bX
                                    }, iX)
                                  }), (0, GX.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: XX => {
                                      XX.preventDefault(), jX(bX)
                                    },
                                    children: [(0, GX.jsx)("input", {
                                      value: CX,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: XX => {
                                        aX(XX.target.value)
                                      }
                                    }), (0, GX.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, GX.jsx)(eX, {
                                        name: "play"
                                      }), (0, GX.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, GX.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Ia.map((XX => (0, GX.jsx)("button", {
                                      type: "button",
                                      className: nX()("DocsVariantChip", {
                                        Active: CX === XX
                                      }),
                                      onClick: () => {
                                        var RX;
                                        aX(RX = XX), jX({
                                          ...bX,
                                          line: RX
                                        })
                                      },
                                      children: XX
                                    }, XX)))
                                  }), (0, GX.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, GX.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, GX.jsx)("input", {
                                      value: AX,
                                      placeholder: "No name",
                                      onChange: XX => {
                                        oX(XX.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, GX.jsx)(Ya, {
                                  synth: XX,
                                  onChange: CX => {
                                    const fX = {
                                      ...XX,
                                      ...CX
                                    };
                                    RX(fX);
                                    const aX = {
                                        ...bX,
                                        voice: fX
                                      },
                                      nX = performance.now();
                                    if (nX - PX.current >= ga) {
                                      PX.current = nX, NX();
                                      const XX = (0, Va.g)(aX).plan.blips[0];
                                      XX && (dX.current = ta((0, pa.k)(fX), [{
                                        ...XX,
                                        atMs: 0
                                      }], cX))
                                    }
                                    window.clearTimeout(hX.current), hX.current = window.setTimeout((() => {
                                      jX(QX.current)
                                    }), Oa)
                                  }
                                })]
                              }), (0, GX.jsx)(zX, {
                                code: SX,
                                lang: "ts"
                              })]
                            })
                          }
                          var Xn = CX(5605);
                          const Rn = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Cn = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            fn = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Cn}`, "g"), Xn.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Xn.n]
                            ];

                          function an(XX) {
                            return `${XX.pageId}#${XX.anchor}`
                          }
                          let nn, An, Ln;

                          function cn(XX) {
                            const RX = (0, WX.i)(XX),
                              CX = new Set;
                            for (const [, , fX] of RX.matchAll(WX.d)) {
                              const XX = fX.startsWith("#") ? YX(fX) : null,
                                RX = XX ? an({
                                  pageId: XX.page.id,
                                  anchor: XX.anchor
                                }) : null;
                              null !== RX && (nn || (nn = new Set(kX.flatMap((XX => BX(XX.layout) ? qX(XX).sections.map((RX => an({
                                pageId: XX.id,
                                anchor: RX.heading.anchor
                              }))) : [])))), nn).has(RX) && CX.add(RX)
                            }
                            for (const [, , fX] of RX.matchAll(Rn)) {
                              const XX = hR(fX);
                              XX && CX.add(an(XX))
                            }
                            return CX
                          }

                          function dn(XX, RX) {
                            const CX = new Set,
                              fX = function(XX) {
                                return XX.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(XX);
                            for (const [, aX] of fX.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) CX.add(aX);
                            for (const [aX, nX] of fn)
                              for (const [, XX] of(0, Xn.f)(fX, aX, nX)) RX.has(XX) && CX.add(XX);
                            return CX
                          }

                          function hn(XX, RX, CX, fX) {
                            const aX = XX.get(RX);
                            aX ? !fX && aX.some((XX => XX.pageId === CX.pageId)) || aX.push(CX) : XX.set(RX, [CX])
                          }
                          const Pn = /^[A-Za-z_$][\w$]*$/;

                          function Gn(XX) {
                            return Pn.test(XX.name) ? XX.name : "options"
                          }

                          function Nn(XX, RX) {
                            const CX = XX.params.map(Gn).join(", ");
                            return RX ? `${XX.name} = (${CX}) => {\n\t\n}` : `api.${XX.name}(${CX})`
                          }

                          function en(XX) {
                            let {
                              method: RX,
                              isCallback: CX
                            } = XX;
                            return (0, GX.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, GX.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [CX ? (0, GX.jsxs)(GX.Fragment, {
                                  children: [(0, GX.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: RX.name
                                  }), (0, GX.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, GX.jsxs)(GX.Fragment, {
                                  children: [(0, GX.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, GX.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: RX.name
                                  }), (0, GX.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), RX.params.map(((XX, CX) => (0, GX.jsxs)(fX.Fragment, {
                                  children: [CX > 0 && (0, GX.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, GX.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${RX.name}-${Gn(XX)}`,
                                    children: XX.name
                                  })]
                                }, XX.name))), (0, GX.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: CX ? ") => " : ")"
                                }), CX && !RX.returns && (0, GX.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), RX.returns && RX.returns.type && (0, GX.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!CX && (0, GX.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, GX.jsx)(ZR, {
                                  type: RX.returns.type
                                })]
                              })]
                            })
                          }

                          function bn(XX) {
                            let {
                              title: RX,
                              references: CX
                            } = XX;
                            const aX = (0, fX.useContext)(PR);
                            return (0, GX.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, GX.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: RX
                              }), CX.map((XX => (0, GX.jsx)(AX.b, {
                                to: IX(aX, vX(XX.pageId), XX.anchor),
                                children: XX.label
                              }, `${XX.pageId}#${XX.anchor}`)))]
                            })
                          }

                          function Qn(XX) {
                            var RX, CX;
                            let {
                              pageId: fX,
                              anchor: aX
                            } = XX;
                            const nX = an({
                                pageId: fX,
                                anchor: aX
                              }),
                              AX = null !== (RX = function() {
                                if (!Ln) {
                                  Ln = new Map;
                                  const fX = new Set(kX.filter((XX => "callbacks" === XX.layout)).flatMap((XX => qX(XX).sections.map((XX => XX.heading.text)))));
                                  for (const aX of kX)
                                    if ("article" === aX.layout || "snippets" === aX.layout)
                                      for (const nX of (0, WX.v)(qX(aX)))
                                        for (const {
                                            code: AX
                                          }
                                          of(0, WX.l)(nX.blocks))
                                          for (const oX of dn(AX, fX)) {
                                            const fX = dR().get(oX);
                                            if (fX) {
                                              var XX, RX, CX;
                                              const AX = {
                                                pageId: aX.id,
                                                anchor: null !== (XX = null === (RX = nX.heading) || void 0 === RX ? void 0 : RX.anchor) && void 0 !== XX ? XX : "",
                                                label: null !== (CX = aX.navTitle) && void 0 !== CX ? CX : aX.title
                                              };
                                              hn(Ln, an(fX), AX, !1)
                                            }
                                          }
                                }
                                return Ln
                              }().get(nX)) && void 0 !== RX ? RX : [],
                              oX = null !== (CX = function() {
                                if (!An) {
                                  An = new Map;
                                  const XX = vX("changelog");
                                  for (const RX of qX(XX).sections) {
                                    const CX = new Set(RX.blocks.flatMap((XX => [...cn(XX)])));
                                    for (const fX of CX) {
                                      const CX = {
                                        pageId: XX.id,
                                        anchor: RX.heading.anchor,
                                        label: RX.heading.text
                                      };
                                      hn(An, fX, CX, !0)
                                    }
                                  }
                                }
                                return An
                              }().get(nX)) && void 0 !== CX ? CX : [];
                            return 0 === AX.length && 0 === oX.length ? null : (0, GX.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [AX.length > 0 && (0, GX.jsx)(bn, {
                                title: "Used in",
                                references: AX
                              }), oX.length > 0 && (0, GX.jsx)(bn, {
                                title: "Changelog",
                                references: oX
                              })]
                            })
                          }

                          function Tn(XX) {
                            let {
                              method: RX,
                              pageId: CX,
                              anchor: fX,
                              isCallback: aX
                            } = XX;
                            const nX = aX ? void 0 : oR().get(RX.name),
                              AX = RX.description.length > 0 || null === nX || void 0 === nX || !nX.description ? RX.description : (0, WX.A)(nX.description);
                            return (0, GX.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, GX.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, GX.jsx)(LC, {
                                  level: 2,
                                  text: RX.name,
                                  anchor: fX,
                                  className: "DocsCardTitle"
                                }), (0, GX.jsx)(TX, {
                                  text: Nn(RX, aX),
                                  label: aX ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, GX.jsx)(en, {
                                method: RX,
                                isCallback: aX
                              }), nX && null !== nX.deprecation && (0, GX.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, GX.jsx)("strong", {
                                  children: "Deprecated"
                                }), nX.deprecation && (0, GX.jsxs)(GX.Fragment, {
                                  children: [": ", (0, GX.jsx)(SR, {
                                    text: (oX = nX.deprecation, (0, Xn.v)(oX, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Xn.k)("`\\w"), (XX => {
                                      let [RX] = XX;
                                      return dR().has(RX) ? `\`${RX}\`` : RX
                                    })))
                                  })]
                                })]
                              }), AX.length > 0 && (0, GX.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, GX.jsx)(PC, {
                                  blocks: AX
                                })
                              }), RX.params.length > 0 && (0, GX.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, GX.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, GX.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: RX.params.map((XX => (0, GX.jsxs)("div", {
                                    id: `${RX.name}-${Gn(XX)}`,
                                    className: "DocsParam",
                                    children: [(0, GX.jsxs)("dt", {
                                      children: [(0, GX.jsx)("code", {
                                        className: "DocsParamName",
                                        children: XX.name
                                      }), (0, GX.jsx)(ZR, {
                                        type: XX.type
                                      })]
                                    }), XX.description && (0, GX.jsx)("dd", {
                                      children: (0, GX.jsx)(SR, {
                                        text: XX.description
                                      })
                                    })]
                                  }, XX.name)))
                                })]
                              }), RX.returns && (RX.returns.type || RX.returns.description.length > 0) && (0, GX.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, GX.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, GX.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [RX.returns.type && (0, GX.jsx)(ZR, {
                                    type: RX.returns.type
                                  }), RX.returns.description.length > 0 && (0, GX.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, GX.jsx)(PC, {
                                      blocks: RX.returns.description
                                    })
                                  })]
                                })]
                              }), (0, GX.jsx)(Qn, {
                                pageId: CX,
                                anchor: fX
                              })]
                            });
                            var oX
                          }

                          function un(XX) {
                            var RX;
                            return null !== XX.defaultValue && "undefined" !== XX.defaultValue ? XX.defaultValue : null !== (RX = XX.example) && void 0 !== RX ? RX : "value"
                          }

                          function jn(XX) {
                            let {
                              setting: RX,
                              pageId: CX,
                              anchor: fX,
                              setterSnippet: aX
                            } = XX;
                            const nX = null === RX.defaultValue ? null : bR(RX.defaultValue);
                            return (0, GX.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, GX.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, GX.jsx)(LC, {
                                  level: 2,
                                  text: RX.name,
                                  anchor: fX,
                                  className: "DocsCardTitle"
                                }), (0, GX.jsx)(TX, {
                                  text: aX(RX.name, un(RX)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, GX.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, GX.jsxs)("div", {
                                  children: [(0, GX.jsx)("dt", {
                                    children: "Type"
                                  }), (0, GX.jsx)("dd", {
                                    children: (0, GX.jsx)(ZR, {
                                      type: RX.type
                                    })
                                  })]
                                }), null !== RX.defaultValue && (0, GX.jsxs)("div", {
                                  children: [(0, GX.jsx)("dt", {
                                    children: "Default"
                                  }), (0, GX.jsx)("dd", {
                                    children: (0, GX.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [nX && (0, GX.jsx)(QR, {
                                        colour: nX
                                      }), RX.defaultValue]
                                    })
                                  })]
                                }), null !== RX.example && (0, GX.jsxs)("div", {
                                  children: [(0, GX.jsx)("dt", {
                                    children: "Example"
                                  }), (0, GX.jsx)("dd", {
                                    children: (0, GX.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: RX.example
                                    })
                                  })]
                                })]
                              }), RX.description.length > 0 && (0, GX.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, GX.jsx)(PC, {
                                  blocks: RX.description
                                })
                              }), (0, GX.jsx)(Qn, {
                                pageId: CX,
                                anchor: fX
                              })]
                            })
                          }

                          function Sn(XX) {
                            let {
                              section: RX
                            } = XX;
                            return (0, GX.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, GX.jsx)(LC, {
                                level: 2,
                                text: RX.heading.text,
                                anchor: RX.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, GX.jsx)("div", {
                                className: "DocsProse",
                                children: (0, GX.jsx)(PC, {
                                  blocks: RX.blocks
                                })
                              })]
                            })
                          }

                          function zn(XX) {
                            let {
                              section: RX
                            } = XX;
                            return (0, GX.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, GX.jsx)(LC, {
                                level: RX.heading.level,
                                text: RX.heading.text,
                                anchor: RX.heading.anchor
                              }), (0, GX.jsx)(PC, {
                                blocks: RX.blocks
                              })]
                            })
                          }
                          const Wn = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function Zn(XX) {
                            let {
                              page: RX,
                              section: CX
                            } = XX;
                            if ("methods" === RX.layout || "callbacks" === RX.layout) return (0, GX.jsx)(Tn, {
                              method: zC(CX),
                              pageId: RX.id,
                              anchor: CX.heading.anchor,
                              isCallback: "callbacks" === RX.layout
                            });
                            if ("settings" === RX.layout) {
                              const XX = function(XX) {
                                const RX = {
                                  name: XX.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const fX of XX.blocks) {
                                  var CX;
                                  if (SC(fX)) continue;
                                  const XX = "paragraph" === fX.kind ? fX.text.match(WC) : null;
                                  if (!XX) {
                                    RX.description.push(fX);
                                    continue
                                  }
                                  const aX = null !== (CX = jC(XX[2])) && void 0 !== CX ? CX : XX[2];
                                  "Type" === XX[1] ? RX.type = aX : "Default" === XX[1] ? RX.defaultValue = aX : "" !== aX && (RX.example = aX)
                                }
                                return RX.type ? RX : null
                              }(CX);
                              if (XX) return (0, GX.jsx)(jn, {
                                setting: XX,
                                pageId: RX.id,
                                anchor: CX.heading.anchor,
                                setterSnippet: RX.setterSnippet
                              })
                            }
                            return "snippets" === RX.layout ? (0, GX.jsx)(Sn, {
                              section: CX
                            }) : "changelog" === RX.layout ? (0, GX.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, GX.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, GX.jsx)(LC, {
                                  level: 2,
                                  text: CX.heading.text,
                                  anchor: CX.heading.anchor
                                })
                              }), (0, GX.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, GX.jsx)(PC, {
                                  blocks: ZC(CX.blocks)
                                })
                              })]
                            }) : RX.gallery ? (0, GX.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, GX.jsx)(LC, {
                                level: CX.heading.level,
                                text: CX.heading.text,
                                anchor: CX.heading.anchor
                              }), (0, GX.jsx)(Bf, {
                                kind: RX.gallery,
                                content: qX(RX),
                                blocks: CX.blocks
                              })]
                            }) : (0, GX.jsx)(zn, {
                              section: CX
                            })
                          }

                          function Jn(XX) {
                            let {
                              page: RX,
                              onTocChange: CX
                            } = XX;
                            const aX = qX(RX),
                              [nX, AX] = (0, fX.useState)(""),
                              oX = "article" !== RX.layout,
                              iX = eC(RX.gallery) ? RX.gallery : null,
                              LX = null !== iX,
                              cX = nX.trim().toLowerCase(),
                              dX = (0, fX.useRef)(null),
                              hX = (0, fX.useCallback)((XX => {
                                var RX;
                                null === (RX = dX.current) || void 0 === RX || RX.preview(XX)
                              }), []),
                              PX = (0, fX.useMemo)((() => {
                                if (!RX.hasParticlePlayground) return [];
                                const XX = VC(aX.intro).find((XX => "names" === XX.kind && !XX.names.some((XX => null !== KC(XX.name)))));
                                return "names" === (null === XX || void 0 === XX ? void 0 : XX.kind) ? XX.names.map((XX => XX.name)) : []
                              }), [RX, aX]),
                              NX = (0, fX.useMemo)((() => {
                                if (!RX.hasTextPlayground) return [];
                                const XX = aX.sections.flatMap((XX => XX.blocks.flatMap((XX => {
                                  var RX;
                                  return (null !== (RX = BC(XX)) && void 0 !== RX ? RX : []).flatMap((XX => KR(XX.name) ? [XX.name] : []))
                                }))));
                                return [...new Set(XX)]
                              }), [RX, aX]),
                              eX = (0, fX.useMemo)((() => cX ? aX.sections.filter((XX => function(XX, RX) {
                                return !!XX.heading.text.toLowerCase().includes(RX) || XX.blocks.some((XX => (0, WX.i)(XX).toLowerCase().includes(RX)))
                              }(XX, cX))) : aX.sections), [aX, cX]),
                              bX = (0, fX.useMemo)((() => function(XX, RX) {
                                return "article" !== XX.layout ? RX.map((XX => ({
                                  anchor: XX.heading.anchor,
                                  text: XX.heading.text,
                                  level: 2
                                }))) : RX.flatMap((XX => {
                                  const RX = XX.blocks.flatMap((XX => "heading" === XX.kind && 3 === XX.level ? [{
                                    anchor: XX.anchor,
                                    text: XX.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: XX.heading.anchor,
                                    text: XX.heading.text,
                                    level: 2
                                  }, ...RX]
                                }))
                              }(RX, eX)), [RX, eX]);
                            return (0, fX.useEffect)((() => {
                              CX(bX)
                            }), [bX, CX]), (0, GX.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, GX.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, GX.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: aX.title || RX.title
                                }), (0, GX.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: RX.summary
                                }), (0, GX.jsx)(Ef, {
                                  page: RX
                                }), oX && (0, GX.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, GX.jsxs)("span", {
                                    children: [(0, GX.jsx)("strong", {
                                      children: aX.sections.length
                                    }), " ", Wn[RX.layout]]
                                  })
                                })]
                              }), "" === RX.slug && (0, GX.jsx)(Mf, {}), iX && (0, GX.jsx)(yf, {
                                kind: iX
                              }, iX), RX.hasParticlePlayground && (0, GX.jsx)(ca, {
                                ref: dX,
                                textures: PX
                              }), !LX && aX.intro.length > 0 && (0, GX.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: RX.gallery ? (0, GX.jsx)(Tf.Provider, {
                                  value: RX.hasParticlePlayground ? hX : null,
                                  children: (0, GX.jsx)(Bf, {
                                    kind: RX.gallery,
                                    content: aX,
                                    blocks: aX.intro
                                  })
                                }) : (0, GX.jsx)(PC, {
                                  blocks: ZC(aX.intro)
                                })
                              }), RX.hasTextPlayground && (0, GX.jsx)(Ja, {
                                fontAwesomeIcons: NX
                              }), RX.hasVoicePlayground && (0, GX.jsx)(ra, {}), RX.childPageIds && (0, GX.jsx)(Mf, {
                                cards: RX.childPageIds.map((XX => ({
                                  pageId: XX
                                }))),
                                label: RX.title
                              }), oX && (0, GX.jsx)(TC, {
                                className: "DocsFilterBar",
                                value: nX,
                                placeholder: `Filter ${aX.sections.length} ${Wn[RX.layout]}\u2026`,
                                label: `Filter ${Wn[RX.layout]}`,
                                onChange: AX,
                                count: cX ? {
                                  visible: eX.length,
                                  total: aX.sections.length
                                } : null
                              }), !LX && (0, GX.jsxs)("div", {
                                className: `DocsSections Layout-${RX.layout}`,
                                children: [eX.map((XX => (0, GX.jsx)(Zn, {
                                  page: RX,
                                  section: XX
                                }, XX.heading.anchor))), 0 === eX.length && (0, GX.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Wn[RX.layout], " match \u201c", nX, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const pn = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Bn(XX) {
                            let {
                              entry: RX,
                              isActive: CX,
                              onNavigate: fX,
                              label: aX,
                              children: AX
                            } = XX;
                            return (0, GX.jsx)("a", {
                              href: `#${RX.anchor}`,
                              "aria-label": aX,
                              className: nX()(`Level${RX.level}`, {
                                Active: CX
                              }),
                              "aria-current": CX ? "location" : void 0,
                              onClick: XX => {
                                XX.preventDefault(), fX(RX.anchor)
                              },
                              children: AX
                            })
                          }

                          function Vn(XX) {
                            let {
                              toc: RX,
                              activeAnchor: CX,
                              onNavigate: aX
                            } = XX;
                            const AX = Math.max(0, RX.findIndex((XX => XX.anchor === CX))),
                              oX = (0, fX.useRef)(null),
                              iX = (0, fX.useRef)(!1);
                            (0, fX.useEffect)((() => {
                              var XX, CX;
                              const fX = null === (XX = oX.current) || void 0 === XX ? void 0 : XX.closest(".DocsToc"),
                                aX = null === (CX = oX.current) || void 0 === CX ? void 0 : CX.querySelector(".DocsTimelineNotch.Active");
                              if (!fX || !aX) return;
                              let nX = 0;
                              if (AX === RX.length - 1) nX = fX.scrollHeight;
                              else if (AX > 0) {
                                const XX = fX.getBoundingClientRect(),
                                  RX = aX.getBoundingClientRect();
                                nX = fX.scrollTop + RX.top + RX.height / 2 - (XX.top + fX.clientHeight / 2)
                              }
                              fX.scrollTo({
                                top: nX,
                                behavior: iX.current ? "smooth" : "auto"
                              }), iX.current = !0
                            }), [AX, RX.length]);
                            const LX = [];
                            return RX.forEach(((XX, RX) => {
                              var CX, fX, aX;
                              const nX = function(XX) {
                                  const RX = XX.trim().match(pn);
                                  return RX ? {
                                    day: RX[1],
                                    month: `${RX[2]} ${RX[3]}`
                                  } : null
                                }(XX.text),
                                AX = null !== (CX = null === nX || void 0 === nX ? void 0 : nX.month) && void 0 !== CX ? CX : null;
                              null !== AX && (null === (fX = LX.at(-1)) || void 0 === fX ? void 0 : fX.month) === AX || LX.push({
                                month: AX,
                                entries: []
                              }), LX.at(-1).entries.push({
                                entry: XX,
                                day: null !== (aX = null === nX || void 0 === nX ? void 0 : nX.day) && void 0 !== aX ? aX : null,
                                index: RX
                              })
                            })), (0, GX.jsx)("ol", {
                              ref: oX,
                              className: "DocsTimeline",
                              children: LX.map((XX => {
                                let {
                                  month: RX,
                                  entries: CX
                                } = XX;
                                return (0, GX.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [RX && (0, GX.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: RX
                                  }), (0, GX.jsx)("ol", {
                                    children: CX.map((XX => {
                                      let {
                                        entry: RX,
                                        day: CX,
                                        index: fX
                                      } = XX;
                                      return (0, GX.jsx)("li", {
                                        className: nX()("DocsTimelineNotch", {
                                          Passed: fX < AX,
                                          Active: fX === AX
                                        }),
                                        children: (0, GX.jsx)(Bn, {
                                          entry: RX,
                                          isActive: fX === AX,
                                          onNavigate: aX,
                                          label: RX.text,
                                          children: (0, GX.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== CX && void 0 !== CX ? CX : RX.text
                                          })
                                        })
                                      }, RX.anchor)
                                    }))
                                  })]
                                }, CX[0].entry.anchor)
                              }))
                            })
                          }

                          function Mn(XX) {
                            let {
                              isChangelog: RX,
                              toc: CX,
                              activeAnchor: fX,
                              onNavigate: aX
                            } = XX;
                            return 0 === CX.length ? null : (0, GX.jsxs)(GX.Fragment, {
                              children: [(0, GX.jsx)("div", {
                                className: "DocsTocTitle",
                                children: RX ? "Updates" : "On this page"
                              }), RX ? (0, GX.jsx)(Vn, {
                                toc: CX,
                                activeAnchor: fX,
                                onNavigate: aX
                              }) : (0, GX.jsx)("ul", {
                                children: CX.map((XX => (0, GX.jsx)("li", {
                                  children: (0, GX.jsx)(Bn, {
                                    entry: XX,
                                    isActive: XX.anchor === fX,
                                    onNavigate: aX,
                                    children: XX.text.replace(/`/g, "")
                                  })
                                }, XX.anchor)))
                              })]
                            })
                          }
                          const Un = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            Fn = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            xn = 20,
                            yn = 10,
                            kn = 40,
                            mn = 120;
                          let vn;

                          function Kn(XX) {
                            const RX = XX.gallery;
                            if (!RX) return [];
                            if (eC(RX)) return function(XX) {
                              return QC(XX).entries.map((XX => XX.name))
                            }(RX).map((CX => ({
                              page: XX,
                              anchor: UC(RX, CX),
                              title: CX,
                              kind: Fn[RX],
                              text: "",
                              listedUnder: XX.title
                            })));
                            const CX = qX(XX);
                            return (0, WX.v)(CX).flatMap((fX => {
                              const aX = fX.heading ? `${XX.title} \u203a ${fX.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : XX.title;
                              return xC(RX, CX, fX.blocks).flatMap((CX => "names" !== CX.kind ? [] : CX.names.map((fX => {
                                const nX = CX.isSongs ? "Song" : Fn[RX];
                                return {
                                  page: XX,
                                  anchor: fX.anchor,
                                  title: fX.name,
                                  kind: nX,
                                  text: "",
                                  listedUnder: aX
                                }
                              }))))
                            }))
                          }

                          function qn(XX, RX, CX) {
                            const fX = XX.title.toLowerCase();
                            let aX = 0;
                            if (fX === RX) aX = 100;
                            else if (fX.startsWith(RX)) aX = 80;
                            else if (fX.includes(RX)) aX = 60;
                            else if (CX.every((XX => fX.includes(XX)))) aX = 45;
                            else {
                              if (!XX.text.toLowerCase().includes(RX)) return 0;
                              aX = 20
                            }
                            return aX - Math.min(fX.length / 10, 9) + ("Page" === XX.kind ? 8 : "Method" === XX.kind ? 3 : 0) - (XX.listedUnder ? xn : 0)
                          }

                          function Yn(XX, RX) {
                            const CX = XX.toLowerCase().indexOf(RX),
                              fX = Math.max(0, CX - mn / 3);
                            return `${fX>0?"\u2026":""}${XX.slice(fX,fX+mn)}${fX+mn<XX.length?"\u2026":""}`
                          }

                          function Dn(XX) {
                            let {
                              text: RX,
                              query: CX
                            } = XX;
                            const fX = CX ? RX.toLowerCase().indexOf(CX) : -1;
                            return -1 === fX ? (0, GX.jsx)(GX.Fragment, {
                              children: RX
                            }) : (0, GX.jsxs)(GX.Fragment, {
                              children: [RX.slice(0, fX), (0, GX.jsx)("mark", {
                                children: RX.slice(fX, fX + CX.length)
                              }), RX.slice(fX + CX.length)]
                            })
                          }

                          function In(XX) {
                            let {
                              basePath: RX,
                              onClose: CX
                            } = XX;
                            const aX = (0, oX.t)(),
                              [AX, iX] = (0, fX.useState)(""),
                              [LX, cX] = (0, fX.useState)(0),
                              dX = (0, fX.useRef)(null),
                              hX = (0, fX.useRef)(null),
                              PX = AX.trim().toLowerCase(),
                              NX = (0, fX.useMemo)((() => {
                                const XX = (vn || (vn = kX.flatMap((XX => {
                                  const RX = qX(XX);
                                  return [{
                                    page: XX,
                                    anchor: "",
                                    title: XX.title,
                                    kind: "Page",
                                    text: XX.summary
                                  }, ...RX.sections.flatMap((RX => {
                                    const CX = RX.blocks.filter((XX => "paragraph" === XX.kind)).map(WX.i).join(" ").replace(/[`*]/g, ""),
                                      fX = {
                                        page: XX,
                                        anchor: RX.heading.anchor,
                                        title: RX.heading.text.replace(/`/g, ""),
                                        kind: Un[XX.layout],
                                        text: CX
                                      },
                                      aX = RX.blocks.flatMap((RX => "article" === XX.layout && "heading" === RX.kind && 3 === RX.level ? [{
                                        page: XX,
                                        anchor: RX.anchor,
                                        title: RX.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: fX.title
                                      }] : []));
                                    return [fX, ...aX]
                                  })), ...Kn(XX)]
                                }))), vn);
                                if (!PX) return XX.filter((XX => "Page" === XX.kind));
                                const RX = PX.split(/\s+/);
                                let CX = 0;
                                return XX.map((XX => ({
                                  entry: XX,
                                  score: qn(XX, PX, RX)
                                }))).filter((XX => XX.score > 0)).sort(((XX, RX) => RX.score - XX.score)).filter((XX => !XX.entry.listedUnder || (CX++, CX <= yn))).slice(0, kn).map((XX => XX.entry))
                              }), [PX]);
                            (0, fX.useEffect)((() => {
                              cX(0)
                            }), [PX]), (0, fX.useEffect)((() => {
                              const XX = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === XX || void 0 === XX || XX.focus()
                              }
                            }), []), (0, fX.useEffect)((() => {
                              var XX, RX;
                              null === (XX = dX.current) || void 0 === XX || null === (RX = XX.querySelector(".Active")) || void 0 === RX || RX.scrollIntoView({
                                block: "nearest"
                              })
                            }), [LX]);
                            const bX = XX => {
                              aX(IX(RX, XX.page, XX.anchor)), CX()
                            };
                            return (0, GX.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: XX => {
                                XX.target === XX.currentTarget && CX()
                              },
                              children: (0, GX.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: XX => {
                                  XX.target !== hX.current && XX.preventDefault()
                                },
                                onKeyDown: XX => {
                                  if ("Escape" === XX.key) CX();
                                  else if ("Tab" === XX.key) {
                                    var RX;
                                    XX.preventDefault(), null === (RX = hX.current) || void 0 === RX || RX.focus()
                                  }
                                },
                                children: [(0, GX.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, GX.jsx)(eX, {
                                    name: "magnifying-glass"
                                  }), (0, GX.jsx)("input", {
                                    ref: hX,
                                    autoFocus: !0,
                                    value: AX,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": NX.length > 0 ? `DocsSearchResult-${LX}` : void 0,
                                    onChange: XX => {
                                      iX(XX.target.value)
                                    },
                                    onKeyDown: XX => {
                                      if ("ArrowDown" === XX.key || "ArrowUp" === XX.key) {
                                        XX.preventDefault();
                                        const RX = "ArrowDown" === XX.key ? 1 : -1;
                                        cX((LX + RX + NX.length) % Math.max(NX.length, 1))
                                      } else "Enter" === XX.key && NX[LX] && bX(NX[LX])
                                    }
                                  }), (0, GX.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, GX.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: dX,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!PX && (0, GX.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), NX.map(((XX, RX) => {
                                    var CX;
                                    return (0, GX.jsxs)("li", {
                                      id: `DocsSearchResult-${RX}`,
                                      role: "option",
                                      "aria-selected": RX === LX,
                                      className: nX()("DocsSearchResult", {
                                        Active: RX === LX
                                      }),
                                      onMouseMove: () => {
                                        cX(RX)
                                      },
                                      onClick: () => {
                                        bX(XX)
                                      },
                                      children: [(0, GX.jsx)(eX, {
                                        name: XX.page.icon
                                      }), (0, GX.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, GX.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, GX.jsx)(Dn, {
                                            text: XX.title,
                                            query: PX
                                          })
                                        }), XX.text && (0, GX.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, GX.jsx)(Dn, {
                                            text: Yn(XX.text, PX),
                                            query: PX
                                          })
                                        })]
                                      }), (0, GX.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === XX.kind ? "Page" : null !== (CX = XX.listedUnder) && void 0 !== CX ? CX : `${XX.kind} \xb7 ${XX.page.title}`
                                      })]
                                    }, `${XX.page.id}#${XX.anchor}`)
                                  })), PX && 0 === NX.length && (0, GX.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", AX, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function wn(XX, RX) {
                            if (RX < 10) return `${XX.toFixed(1)}s`;
                            const CX = Math.floor(XX);
                            return `${Math.floor(CX/60)}:${String(CX%60).padStart(2,"0")}`
                          }

                          function Hn() {
                            const XX = hf((XX => XX.track)),
                              RX = hf((XX => XX.volume)),
                              [CX, aX] = (0, fX.useState)(0),
                              AX = (0, fX.useRef)(Rf);
                            if ((0, fX.useEffect)((() => {
                                if (!XX) return;
                                if (aX(ef()), "playing" !== XX.status) return;
                                let RX = 0;
                                const CX = () => {
                                  aX(ef()), RX = requestAnimationFrame(CX)
                                };
                                return RX = requestAnimationFrame(CX), () => {
                                  cancelAnimationFrame(RX)
                                }
                              }), [XX]), !XX) return null;
                            const oX = "paused" !== XX.status,
                              iX = Math.min(CX, XX.duration);
                            return (0, GX.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, GX.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, GX.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": oX ? `Pause ${XX.name}` : `Play ${XX.name}`,
                                  onClick: Nf,
                                  children: (0, GX.jsx)(eX, {
                                    name: oX ? "pause" : "play"
                                  })
                                }), (0, GX.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, GX.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, GX.jsx)("code", {
                                      children: XX.name
                                    }), (0, GX.jsx)("span", {
                                      children: XX.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, GX.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, GX.jsx)("span", {
                                      children: wn(iX, XX.duration)
                                    }), (0, GX.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: XX.duration || 1,
                                      step: .01,
                                      value: iX,
                                      disabled: 0 === XX.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${wn(iX,XX.duration)} of ${wn(XX.duration,XX.duration)}`,
                                      onChange: XX => {
                                        const RX = Number(XX.target.value);
                                        ! function(XX) {
                                          var RX;
                                          Af = XX, null === (RX = af) || void 0 === RX || RX.seek(XX)
                                        }(RX), aX(RX)
                                      }
                                    }), (0, GX.jsx)("span", {
                                      children: XX.duration > 0 ? wn(XX.duration, XX.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, GX.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, GX.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === RX ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === RX ? bf(AX.current) : (AX.current = RX, bf(0))
                                    },
                                    children: (0, GX.jsx)(eX, {
                                      name: "volume",
                                      className: nX()({
                                        Muted: 0 === RX
                                      })
                                    })
                                  }), (0, GX.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: RX,
                                    "aria-label": "Volume",
                                    onChange: XX => {
                                      bf(Number(XX.target.value))
                                    }
                                  })]
                                }), (0, GX.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var RX;
                                    null === (RX = document.querySelector(`[data-docs-track="${CSS.escape(Cf(XX.name,XX.isSong))}"]`)) || void 0 === RX || RX.focus(), Qf()
                                  },
                                  children: (0, GX.jsx)(eX, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var sn = CX(34);
                          const On = "docsTheme",
                            gn = window.matchMedia("(prefers-color-scheme: light)");

                          function En(XX) {
                            let {
                              theme: RX,
                              onChange: CX
                            } = XX;
                            const fX = "dark" === RX ? "light" : "dark";
                            return (0, GX.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${fX} theme`,
                              title: `Switch to ${fX} theme`,
                              onClick: () => {
                                CX(fX)
                              },
                              children: (0, GX.jsx)(eX, {
                                name: "dark" === RX ? "moon" : "sun"
                              })
                            })
                          }
                          const tn = "https://github.com/Bloxdy/code-api",
                            rn = "https://discord.gg/playbloxd",
                            XA = 180,
                            RA = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function CA(XX) {
                            let {
                              basePath: RX,
                              activePageId: CX,
                              onNavigate: fX
                            } = XX;
                            return (0, GX.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: mX.map((XX => (0, GX.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, GX.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: XX.title
                                }), XX.pageIds.map((XX => {
                                  var aX;
                                  const oX = vX(XX);
                                  return (0, GX.jsxs)(AX.b, {
                                    to: IX(RX, oX),
                                    className: nX()("DocsNavLink", {
                                      Active: oX.id === CX
                                    }),
                                    "aria-current": oX.id === CX ? "page" : void 0,
                                    onClick: fX,
                                    children: [(0, GX.jsx)(eX, {
                                      name: oX.icon
                                    }), (0, GX.jsx)("span", {
                                      children: null !== (aX = oX.navTitle) && void 0 !== aX ? aX : oX.title
                                    })]
                                  }, oX.id)
                                }))]
                              }, XX.title)))
                            })
                          }

                          function fA(XX) {
                            let {
                              basePath: RX,
                              pageId: CX
                            } = XX;
                            const fX = mX.flatMap((XX => XX.pageIds)),
                              aX = fX.indexOf(CX),
                              nX = aX > 0 ? vX(fX[aX - 1]) : null,
                              oX = aX < fX.length - 1 ? vX(fX[aX + 1]) : null;
                            return (0, GX.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [nX ? (0, GX.jsxs)(AX.b, {
                                className: "DocsPagerLink Previous",
                                to: IX(RX, nX),
                                children: [(0, GX.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, GX.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: nX.title
                                })]
                              }) : (0, GX.jsx)("span", {}), oX && (0, GX.jsxs)(AX.b, {
                                className: "DocsPagerLink Next",
                                to: IX(RX, oX),
                                children: [(0, GX.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, GX.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: oX.title
                                })]
                              })]
                            })
                          }

                          function aA(XX) {
                            let {
                              basePath: RX,
                              embedded: CX = !1
                            } = XX;
                            const {
                              pageSlug: aX = ""
                            } = (0, oX.x)(), LX = (0, oX.r)(), cX = (0, oX.t)(), dX = (hX = aX, kX.find((XX => XX.slug === hX)));
                            var hX;
                            const [PX, NX] = function() {
                              const [XX, RX] = (0, fX.useState)((() => {
                                const XX = sn.k.getItem(On);
                                return "dark" === XX || "light" === XX ? XX : null
                              })), [CX, aX] = (0, fX.useState)(gn.matches ? "light" : "dark");
                              return (0, fX.useEffect)((() => {
                                const XX = () => {
                                  aX(gn.matches ? "light" : "dark")
                                };
                                return gn.addEventListener("change", XX), () => {
                                  gn.removeEventListener("change", XX)
                                }
                              }), []), [null !== XX && void 0 !== XX ? XX : CX, XX => {
                                sn.k.setItem(On, XX), RX(XX)
                              }]
                            }(), [bX, QX] = (0, fX.useState)(null), [TX, uX] = (0, fX.useState)(!1), [jX, SX] = (0, fX.useState)(!1), [zX, ZX] = (0, fX.useState)([]), JX = function(XX, RX) {
                              const [CX, aX] = (0, fX.useState)("");
                              return (0, fX.useEffect)((() => {
                                if (!RX) return;
                                let CX = 0;
                                const fX = () => {
                                    var fX, nX;
                                    CX = 0;
                                    const AX = RX.getBoundingClientRect().top + XA;
                                    let oX = null !== (fX = null === (nX = XX[0]) || void 0 === nX ? void 0 : nX.anchor) && void 0 !== fX ? fX : "";
                                    for (const RX of XX) {
                                      const XX = document.getElementById(RX.anchor);
                                      XX && XX.getBoundingClientRect().top <= AX && (oX = RX.anchor)
                                    }
                                    RX.scrollTop + RX.clientHeight >= RX.scrollHeight - 2 && RX.scrollTop > 0 && XX.length > 0 && (oX = XX[XX.length - 1].anchor), aX(oX)
                                  },
                                  nX = () => {
                                    CX || (CX = requestAnimationFrame(fX))
                                  };
                                return fX(), RX.addEventListener("scroll", nX, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(CX), RX.removeEventListener("scroll", nX)
                                }
                              }), [XX, RX]), CX
                            }(zX, bX), pX = "" === aX && LX.hash ? function(XX) {
                              const RX = (0, WX.q)(XX);
                              if (lX(vX("welcome"), RX)) return null;
                              const CX = Object.hasOwn(DX, RX) ? DX[RX] : null;
                              if (CX) return {
                                page: vX(CX.pageId),
                                anchor: CX.anchor
                              };
                              const fX = vX("readme");
                              return lX(fX, RX) ? {
                                page: fX,
                                anchor: RX
                              } : YX(`#${RX}`)
                            }(LX.hash) : null;
                            (0, fX.useEffect)((() => (iX.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              iX.d.set({
                                musicOnFromPage: !0
                              }), Qf()
                            })), []), (0, fX.useEffect)((() => {
                              const XX = XX => {
                                const RX = XX.target;
                                if (RX.closest(".DocsTextDialog")) return;
                                const CX = RX.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(RX.tagName);
                                "k" === XX.key && (XX.metaKey || XX.ctrlKey) || "/" === XX.key && !CX ? (XX.preventDefault(), SX(!0)) : "Escape" === XX.key && uX(!1)
                              };
                              return window.addEventListener("keydown", XX), () => {
                                window.removeEventListener("keydown", XX)
                              }
                            }), []);
                            const BX = (0, fX.useRef)(null);
                            (0, fX.useLayoutEffect)((() => {
                              var XX, RX;
                              if (!bX) return;
                              const CX = BX.current === LX.pathname;
                              BX.current = LX.pathname;
                              const fX = (0, WX.q)(LX.hash),
                                aX = fX ? document.getElementById(fX) : null;
                              if (null === (XX = bX.querySelector(".DocsTargeted")) || void 0 === XX || XX.classList.remove("DocsTargeted"), null === aX || void 0 === aX || null === (RX = aX.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === RX || RX.classList.add("DocsTargeted"), aX) {
                                var nX;
                                const XX = aX.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (nX = aX.closest(".DocsChangelogEntry")) && void 0 !== nX ? nX : aX).scrollIntoView({
                                  block: XX ? "center" : "start",
                                  behavior: CX ? "smooth" : "auto"
                                })
                              } else CX || bX.scrollTo({
                                top: 0
                              })
                            }), [bX, LX.pathname, LX.hash, LX.key]);
                            const VX = (0, fX.useCallback)((() => {
                                uX(!1)
                              }), []),
                              MX = (0, fX.useCallback)((XX => {
                                cX({
                                  hash: XX
                                })
                              }), [cX]);
                            if (pX) return (0, GX.jsx)(oX.b, {
                              replace: !0,
                              to: IX(RX, pX.page, pX.anchor)
                            });
                            if (!dX) return (0, GX.jsx)(oX.b, {
                              replace: !0,
                              to: RX
                            });
                            const UX = CX ? "div" : "main";
                            return (0, GX.jsx)(PR.Provider, {
                              value: RX,
                              children: (0, GX.jsx)(GR.Provider, {
                                value: bX,
                                children: (0, GX.jsxs)("div", {
                                  ref: QX,
                                  className: nX()("DocsSite", {
                                    Embedded: CX,
                                    NavOpen: TX
                                  }),
                                  "data-theme": PX,
                                  children: [(0, GX.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, GX.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": TX ? "Close menu" : "Open menu",
                                      "aria-expanded": TX,
                                      onClick: () => {
                                        uX(!TX)
                                      },
                                      children: (0, GX.jsx)(eX, {
                                        name: TX ? "cross" : "menu"
                                      })
                                    }), (0, GX.jsxs)(AX.b, {
                                      to: RX,
                                      className: "DocsBrand",
                                      children: [(0, GX.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, GX.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, GX.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, GX.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        SX(!0)
                                      },
                                      children: [(0, GX.jsx)(eX, {
                                        name: "magnifying-glass"
                                      }), (0, GX.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, GX.jsxs)("kbd", {
                                        children: [RA ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, GX.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, GX.jsxs)("a", {
                                        href: rn,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, GX.jsx)(eX, {
                                          name: "discord"
                                        }), (0, GX.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, GX.jsxs)("a", {
                                        href: tn,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, GX.jsx)(eX, {
                                          name: "external-link"
                                        }), (0, GX.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !CX && (0, GX.jsxs)(AX.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, GX.jsx)(eX, {
                                          name: "play"
                                        }), (0, GX.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, GX.jsx)(En, {
                                        theme: PX,
                                        onChange: NX
                                      })]
                                    })]
                                  }), (0, GX.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, GX.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, GX.jsx)(CA, {
                                        basePath: RX,
                                        activePageId: dX.id,
                                        onNavigate: VX
                                      })
                                    }), (0, GX.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: VX
                                    }), (0, GX.jsxs)(UX, {
                                      className: "DocsMain",
                                      children: [(0, GX.jsx)(Jn, {
                                        page: dX,
                                        onTocChange: ZX
                                      }, dX.id), (0, GX.jsx)(fA, {
                                        basePath: RX,
                                        pageId: dX.id
                                      })]
                                    }), (0, GX.jsx)("aside", {
                                      className: nX()("DocsToc", {
                                        Timeline: "changelog" === dX.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, GX.jsx)(Mn, {
                                        isChangelog: "changelog" === dX.layout,
                                        toc: zX,
                                        activeAnchor: JX,
                                        onNavigate: MX
                                      })
                                    })]
                                  }), (0, GX.jsx)(Hn, {}), jX && (0, GX.jsx)(In, {
                                    basePath: RX,
                                    onClose: () => {
                                      SX(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 5492: (XX, RX, CX) => {
                          CX.d(RX, {
                            A: () => hX,
                            d: () => fX,
                            h: () => AX,
                            i: () => eX,
                            l: () => NX,
                            n: () => oX,
                            q: () => aX,
                            t: () => nX,
                            v: () => GX,
                            z: () => PX
                          });
                          const fX = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function aX(XX) {
                            try {
                              return decodeURIComponent(XX.slice(1))
                            } catch {
                              return XX.slice(1)
                            }
                          }

                          function nX(XX) {
                            return XX.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const AX = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${fX.source}`, "g");

                          function oX(XX, RX) {
                            return 2 === XX.length ? RX.replace(/^ (.*) $/, "$1") : RX
                          }

                          function iX(XX) {
                            return "" === XX.trim()
                          }

                          function LX(XX) {
                            const RX = [];
                            for (const CX of XX.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) RX.length > 0 && RX[RX.length - 1].endsWith("\\") ? RX[RX.length - 1] += `|${CX}` : RX.push(CX);
                            return RX.map((XX => XX.trim().replaceAll("\\|", "|")))
                          }
                          const cX = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function dX(XX) {
                            const RX = [],
                              CX = [{
                                indent: -1,
                                items: RX
                              }];
                            let fX = null;
                            for (const aX of XX) {
                              const XX = aX.match(cX);
                              if (!XX) {
                                fX && (fX.text += ` ${aX.trim()}`);
                                continue
                              }
                              const RX = XX[1].replace(/\t/g, "  ").length;
                              for (; RX <= CX[CX.length - 1].indent;) CX.pop();
                              fX = {
                                text: XX[3].trim(),
                                children: []
                              }, CX[CX.length - 1].items.push(fX), CX.push({
                                indent: RX,
                                items: fX.children
                              })
                            }
                            return RX
                          }

                          function hX(XX) {
                            const RX = XX.replace(/\r\n/g, "\n").split("\n"),
                              CX = [];
                            let fX = 0;
                            for (; fX < RX.length;) {
                              const XX = RX[fX];
                              if (iX(XX)) {
                                fX++;
                                continue
                              }
                              const aX = XX.match(/^\s*```\s*(\w*)\s*$/);
                              if (aX) {
                                const XX = [];
                                for (fX++; fX < RX.length && !/^\s*```\s*$/.test(RX[fX]);) XX.push(RX[fX]), fX++;
                                fX++, CX.push({
                                  kind: "code",
                                  lang: aX[1] || "text",
                                  code: XX.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const AX = XX.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (AX) {
                                const XX = AX[2].trim();
                                CX.push({
                                  kind: "heading",
                                  level: AX[1].length,
                                  text: XX,
                                  anchor: nX(XX)
                                }), fX++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(XX)) {
                                CX.push({
                                  kind: "rule"
                                }), fX++;
                                continue
                              }
                              if (XX.trim().startsWith("|") && fX + 1 < RX.length && /^\s*\|[\s:|-]+\|\s*$/.test(RX[fX + 1])) {
                                const aX = LX(XX),
                                  nX = [];
                                for (fX += 2; fX < RX.length && RX[fX].trim().startsWith("|");) nX.push(LX(RX[fX])), fX++;
                                CX.push({
                                  kind: "table",
                                  header: aX,
                                  rows: nX
                                });
                                continue
                              }
                              if (XX.startsWith(">")) {
                                const XX = [];
                                for (; fX < RX.length && RX[fX].startsWith(">");) XX.push(RX[fX].replace(/^>\s?/, "")), fX++;
                                CX.push({
                                  kind: "quote",
                                  blocks: hX(XX.join("\n"))
                                });
                                continue
                              }
                              if (cX.test(XX)) {
                                const aX = [],
                                  nX = /^\s*\d+\./.test(XX);
                                for (; fX < RX.length && !iX(RX[fX]) && (cX.test(RX[fX]) || /^\s+\S/.test(RX[fX]));) aX.push(RX[fX]), fX++;
                                CX.push({
                                  kind: "list",
                                  ordered: nX,
                                  items: dX(aX)
                                });
                                continue
                              }
                              const oX = [];
                              for (; fX < RX.length && !iX(RX[fX]) && !/^\s*```/.test(RX[fX]) && !/^#{1,6}\s/.test(RX[fX]) && !RX[fX].startsWith(">") && !cX.test(RX[fX]) && (!RX[fX].trim().startsWith("|") || 0 !== oX.length);) oX.push(RX[fX].trim()), fX++;
                              0 === oX.length && (oX.push(RX[fX].trim()), fX++), CX.push({
                                kind: "paragraph",
                                text: oX.join(" ")
                              })
                            }
                            return CX
                          }

                          function PX(XX) {
                            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const CX = hX(XX);
                            let fX = "";
                            const aX = [],
                              nX = [],
                              AX = new Map;
                            for (const LX of CX) {
                              if ("heading" === LX.kind) {
                                var oX;
                                const XX = (null !== (oX = AX.get(LX.anchor)) && void 0 !== oX ? oX : 0) + 1;
                                AX.set(LX.anchor, XX), XX > 1 && (LX.anchor = `${LX.anchor}-${XX}`)
                              }
                              if ("heading" === LX.kind && 1 === LX.level && !fX) {
                                fX = LX.text;
                                continue
                              }
                              if ("heading" === LX.kind && LX.level <= RX) {
                                nX.push({
                                  heading: LX,
                                  blocks: []
                                });
                                continue
                              }
                              const XX = nX.at(-1);
                              XX ? XX.blocks.push(LX) : aX.push(LX)
                            }
                            const iX = XX => {
                              for (;
                                "rule" === (null === (RX = XX.at(-1)) || void 0 === RX ? void 0 : RX.kind);) {
                                var RX;
                                XX.pop()
                              }
                            };
                            iX(aX);
                            for (const LX of nX) iX(LX.blocks);
                            return {
                              title: fX,
                              intro: aX,
                              sections: nX
                            }
                          }

                          function GX(XX) {
                            return [{
                              heading: null,
                              blocks: XX.intro
                            }, ...XX.sections.map((XX => ({
                              heading: XX.heading,
                              blocks: XX.blocks
                            })))]
                          }

                          function NX(XX) {
                            return XX.flatMap((XX => "code" === XX.kind ? [XX] : "quote" === XX.kind ? NX(XX.blocks) : []))
                          }

                          function eX(XX) {
                            switch (XX.kind) {
                              case "heading":
                              case "paragraph":
                                return XX.text;
                              case "code":
                                return XX.code;
                              case "table":
                                return [XX.header, ...XX.rows].map((XX => XX.join(" "))).join(" ");
                              case "list": {
                                const RX = XX => XX.map((XX => `${XX.text} ${RX(XX.children)}`)).join(" ");
                                return RX(XX.items)
                              }
                              case "quote":
                                return XX.blocks.map(eX).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 5573: (XX, RX, CX) => {
                          CX.d(RX, {
                            c: () => oX
                          });
                          var fX = CX(58),
                            aX = CX(381),
                            nX = CX(2124),
                            AX = CX(1373);

                          function oX(XX) {
                            let {
                              text: RX
                            } = XX;
                            const CX = [];
                            let oX = "";
                            return (0, aX.pc)(RX).forEach(((XX, RX) => {
                              if ("string" === typeof XX || !(0, nX.c)(XX.icon)) return void(oX += "string" === typeof XX ? XX : XX.icon);
                              const aX = Math.max(0, oX.trimEnd().search(/\S{1,12}$/));
                              CX.push((0, AX.jsxs)(fX.Fragment, {
                                children: [oX.slice(0, aX), (0, AX.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [oX.slice(aX), (0, AX.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": XX.icon,
                                    children: (0, AX.jsx)(nX.b, {
                                      itemName: XX.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, RX)), oX = ""
                            })), CX.push(oX), (0, AX.jsx)(AX.Fragment, {
                              children: CX
                            })
                          }
                        }, 5514: (XX, RX, CX) => {
                          CX.d(RX, {
                            f: () => QX,
                            e: () => bX
                          });
                          var fX = CX(58),
                            aX = CX(1585),
                            nX = CX(2113),
                            AX = CX(5516),
                            oX = CX(1373);
                          const iX = (0, fX.memo)((function(XX) {
                            let {
                              initialParameters: RX
                            } = XX;
                            const CX = (0, fX.useRef)(null),
                              aX = (0, fX.useRef)(null),
                              iX = (0, fX.useRef)(0),
                              LX = (0, fX.useRef)(null),
                              cX = RX.description,
                              dX = RX.Bn,
                              {
                                scale: hX,
                                rotation: PX
                              } = null !== RX && void 0 !== RX ? RX : {},
                              GX = (0, AX.e)();
                            return (0, fX.useEffect)((() => {
                              const XX = GX.onFrame((() => {
                                const XX = GX.getState();
                                if (!XX.isActive || !CX.current || !aX.current) return;
                                const RX = XX.state;
                                if (CX.current.value = RX.progress, RX.clickCount > iX.current) {
                                  iX.current = RX.clickCount;
                                  const XX = aX.current;
                                  XX.classList.add("pulse"), LX.current = setTimeout((() => {
                                    XX.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(LX.current), XX()
                              }
                            }), [GX]), (0, oX.jsx)(oX.Fragment, {
                              children: (0, oX.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== hX && {
                                    "--scale": hX
                                  },
                                  ...null !== PX && {
                                    "--rotation": `${PX}deg`
                                  }
                                },
                                children: [(0, oX.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: CX
                                }), (0, oX.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: aX,
                                  children: (0, oX.jsx)(nX.e, {
                                    text: [{
                                      icon: dX
                                    }]
                                  })
                                }), (0, oX.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, oX.jsx)(nX.e, {
                                    text: cX
                                  })
                                })]
                              })
                            })
                          }));
                          var LX = CX(1189),
                            cX = CX.n(LX);
                          const dX = 2 * Math.PI * 90,
                            hX = (0, fX.memo)((function(XX) {
                              let {
                                initialParameters: RX
                              } = XX;
                              const CX = (0, fX.useRef)(null),
                                aX = (0, fX.useRef)(null),
                                iX = (0, fX.useRef)(null),
                                LX = RX.label,
                                hX = RX.icon,
                                PX = RX.Un,
                                {
                                  scale: GX,
                                  rotation: NX,
                                  Fn: eX
                                } = null !== RX && void 0 !== RX ? RX : {},
                                bX = (0, AX.e)();
                              return (0, fX.useEffect)((() => {
                                const XX = bX.onFrame((() => {
                                  var XX, RX;
                                  const fX = bX.getState();
                                  if (!fX.isActive || !aX.current) return;
                                  const nX = fX.state,
                                    AX = null !== (XX = nX.timeRemaining) && void 0 !== XX ? XX : 0,
                                    oX = null !== (RX = nX.Mn) && void 0 !== RX ? RX : 1,
                                    LX = dX * (1 - AX / oX);
                                  aX.current.style.strokeDashoffset = `${LX}`, CX.current && (CX.current.style.opacity = AX > 0 ? "1" : "0"), iX.current && PX && (iX.current.textContent = `${(AX/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  XX()
                                }
                              }), [bX, PX]), (0, oX.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: CX,
                                style: {
                                  ...null !== GX && {
                                    "--scale": GX
                                  },
                                  ...null !== NX && {
                                    "--rotation": `${NX}deg`
                                  }
                                },
                                children: [(0, oX.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, oX.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, oX.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, oX.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: dX,
                                      ref: aX
                                    })]
                                  }), (0, oX.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, oX.jsx)(nX.e, {
                                      text: [{
                                        icon: hX
                                      }],
                                      className: cX()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: eX
                                      })
                                    })
                                  })]
                                }), (0, oX.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, oX.jsx)(nX.e, {
                                    text: LX,
                                    className: "QTETimedClickLabelText"
                                  }), PX && (0, oX.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: iX
                                  })]
                                })]
                              })
                            })),
                            PX = (0, fX.memo)((function(XX) {
                              let {
                                initialParameters: RX
                              } = XX;
                              const CX = (0, fX.useRef)(null),
                                aX = (0, fX.useRef)(null),
                                iX = (0, fX.useRef)(null),
                                LX = (0, fX.useRef)(!1),
                                cX = RX.description,
                                dX = null === RX || void 0 === RX ? void 0 : RX.icon,
                                hX = (0, AX.e)();
                              return (0, fX.useEffect)((() => {
                                const XX = hX.onFrame((() => {
                                  const XX = hX.getState();
                                  if (!XX.isActive) return;
                                  const RX = XX.state;
                                  if (CX.current) {
                                    const XX = 100 * (RX.catchZonePosition - RX.yn / 2);
                                    CX.current.style.left = `${XX}%`, CX.current.style.width = 100 * RX.yn + "%", RX.isCatching !== LX.current && (LX.current = RX.isCatching, RX.isCatching ? CX.current.classList.add("catching") : CX.current.classList.remove("catching"))
                                  }
                                  aX.current && (aX.current.style.left = 100 * RX.moverPosition + "%"), iX.current && (iX.current.value = RX.progress)
                                }));
                                return () => {
                                  XX()
                                }
                              }), [hX]), (0, oX.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, oX.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, oX.jsx)(nX.e, {
                                    text: cX
                                  })
                                }), (0, oX.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: iX
                                }), (0, oX.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, oX.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: CX
                                  }), (0, oX.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: aX,
                                    children: (0, oX.jsx)("span", {
                                      children: dX && (0, oX.jsx)(nX.e, {
                                        text: [{
                                          icon: dX,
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
                          var GX = CX(685);
                          const NX = (0, fX.memo)((function(XX) {
                              let {
                                initialParameters: RX
                              } = XX;
                              const CX = (0, fX.useRef)(null),
                                aX = RX.label,
                                iX = RX.Dn,
                                {
                                  icon: LX,
                                  scale: cX,
                                  rotation: dX
                                } = null !== RX && void 0 !== RX ? RX : {},
                                hX = 100 * (.5 - iX / 2),
                                PX = 100 * iX,
                                NX = (0, AX.e)();
                              return (0, fX.useEffect)((() => {
                                const XX = NX.onFrame((() => {
                                  const XX = NX.getState();
                                  if (!XX.isActive || !CX.current) return;
                                  const RX = XX.state;
                                  CX.current.style.left = 100 * RX.markerPosition + "%"
                                }));
                                return () => {
                                  XX()
                                }
                              }), [NX]), (0, oX.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, GX.E)(cX) && {
                                    "--scale": cX
                                  },
                                  ...!(0, GX.E)(dX) && {
                                    "--rotation": `${dX}deg`
                                  }
                                },
                                children: [LX && (0, oX.jsx)(nX.e, {
                                  text: [{
                                    icon: LX
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, oX.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, oX.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${hX}%`,
                                      width: `${PX}%`
                                    }
                                  }), (0, oX.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: CX
                                  })]
                                }), (0, oX.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, oX.jsx)(nX.e, {
                                    text: aX
                                  })
                                })]
                              })
                            })),
                            eX = (0, fX.memo)((function(XX) {
                              let {
                                initialParameters: RX
                              } = XX;
                              const CX = (0, fX.useRef)(null),
                                [aX, iX] = (0, fX.useState)((() => new Array(RX.Hn).fill("pending"))),
                                [LX, cX] = (0, fX.useState)((() => {
                                  const XX = RX.En;
                                  return (0, GX.E)(XX) || XX <= 0 ? [] : new Array(XX).fill("pending")
                                })),
                                dX = RX.label,
                                {
                                  icon: hX
                                } = RX,
                                PX = (0, fX.useRef)(0),
                                NX = (0, fX.useRef)(0),
                                eX = (0, fX.useRef)([]),
                                bX = (0, AX.e)();
                              return (0, fX.useEffect)((() => {
                                const XX = bX.onFrame((() => {
                                  const XX = bX.getState();
                                  if (!XX.isActive || !CX.current) return;
                                  const RX = XX.state,
                                    fX = 30 + 60 * RX.outerCircleProgress;
                                  if (CX.current.setAttribute("r", String(fX)), !0 === RX.lastClickResult && RX.successes > PX.current) {
                                    CX.current.classList.remove("QTERhythmClickOuterCircle--miss"), CX.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const XX = setTimeout((() => {
                                      var XX;
                                      null === (XX = CX.current) || void 0 === XX || XX.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    eX.current.push(XX)
                                  } else if (!1 === RX.lastClickResult && RX.misses > NX.current) {
                                    CX.current.classList.remove("QTERhythmClickOuterCircle--hit"), CX.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const XX = setTimeout((() => {
                                      var XX;
                                      null === (XX = CX.current) || void 0 === XX || XX.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    eX.current.push(XX)
                                  }
                                  RX.successes === PX.current && RX.misses === NX.current || (PX.current = RX.successes, NX.current = RX.misses, iX((XX => {
                                    const CX = [...XX];
                                    for (let fX = 0; fX < RX.Hn; fX++) CX[fX] = fX < RX.successes ? "success" : "pending";
                                    return CX
                                  })), cX((XX => {
                                    if (0 === XX.length) return XX;
                                    const CX = [...XX];
                                    for (let fX = 0; fX < CX.length; fX++) CX[fX] = fX < RX.misses ? "miss" : "pending";
                                    return CX
                                  })))
                                }));
                                return () => {
                                  XX();
                                  for (const XX of eX.current) clearTimeout(XX);
                                  eX.current = []
                                }
                              }), [bX]), (0, oX.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, oX.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: aX.map(((XX, RX) => (0, oX.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === XX ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, RX)))
                                }), (0, oX.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, oX.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, oX.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, oX.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: CX
                                    })]
                                  }), hX && (0, oX.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, oX.jsx)(nX.e, {
                                      text: [{
                                        icon: hX
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), LX.length > 0 && (0, oX.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: LX.map(((XX, RX) => (0, oX.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === XX ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, RX)))
                                }), (0, oX.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, oX.jsx)(nX.e, {
                                    text: dX
                                  })
                                })]
                              })
                            }));

                          function bX(XX) {
                            let {
                              qte: RX
                            } = XX;
                            switch (RX.type) {
                              case "progressBar":
                                return (0, oX.jsx)(iX, {
                                  initialParameters: RX.parameters
                                });
                              case "timedClick":
                                return (0, oX.jsx)(hX, {
                                  initialParameters: RX.parameters
                                });
                              case "gravityBar":
                                return (0, oX.jsx)(PX, {
                                  initialParameters: RX.parameters
                                });
                              case "precisionBar":
                                return (0, oX.jsx)(NX, {
                                  initialParameters: RX.parameters
                                });
                              case "rhythmClick":
                                return (0, oX.jsx)(eX, {
                                  initialParameters: RX.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const QX = (0, fX.memo)((function() {
                            const [XX, RX] = (0, fX.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, aX.c)("qteStateUpdated", (XX => {
                              RX(XX)
                            })), XX.isActive && XX.type ? (0, oX.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, oX.jsx)(bX, {
                                qte: XX
                              })
                            }) : null
                          }))
                        }, 5516: (XX, RX, CX) => {
                          CX.d(RX, {
                            d: () => oX,
                            e: () => iX
                          });
                          var fX = CX(58),
                            aX = CX(1400),
                            nX = CX(5518);
                          const AX = {
                              getState: () => nX.d.getCurrentState(),
                              onFrame: aX.y
                            },
                            oX = (0, fX.createContext)(AX);

                          function iX() {
                            return (0, fX.useContext)(oX)
                          }
                        }, 5577: (XX, RX, CX) => {
                          CX.d(RX, {
                            c: () => xX,
                            g: () => FX
                          });
                          var fX = CX(5581),
                            aX = CX(381);
                          const nX = 120,
                            AX = 260,
                            oX = 1.15,
                            iX = 1.2,
                            LX = 2,
                            cX = 1.08,
                            dX = .8,
                            hX = .95,
                            PX = 8,
                            GX = "[\"')\\]\u300d\u300f\uff09]*",
                            NX = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${GX}$`),
                            eX = new RegExp(`[?\uff1f]${GX}$`),
                            bX = new RegExp(`[!\uff01]${GX}$`),
                            QX = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            TX = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            uX = new RegExp(`[${TX}]`),
                            jX = new RegExp(`[${TX}]|[^${TX}]+`, "g"),
                            SX = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function zX(XX) {
                            let RX = 2166136261;
                            for (let CX = 0; CX < XX.length; CX++) RX ^= XX.charCodeAt(CX), RX = Math.imul(RX, 16777619);
                            return (RX >>> 0) / 4294967295 * 2 - 1
                          }

                          function WX(XX) {
                            var RX;
                            if (uX.test(XX)) return 1;
                            const CX = XX.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              fX = CX.replace(/[^0-9]/g, "");
                            if (fX.length > 0 && !/\p{L}/u.test(CX)) return Math.min(fX.length, 4);
                            const aX = null !== (RX = CX.match(SX)) && void 0 !== RX ? RX : [];
                            if (0 === aX.length) {
                              var nX, AX;
                              const XX = null !== (nX = null === (AX = CX.match(/\p{L}/gu)) || void 0 === AX ? void 0 : AX.length) && void 0 !== nX ? nX : 0;
                              return 0 === XX ? 0 : Math.min(Math.max(1, Math.round(XX / 2.5)), PX)
                            }
                            const oX = CX.replace(/[^\p{L}]/gu, ""),
                              iX = aX.length > 1 && "e" === aX.at(-1) && oX.endsWith("e") && !oX.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(XX.replace(/[^\p{L}]/gu, ""));
                            return Math.min(aX.length - (iX ? 1 : 0), PX)
                          }

                          function ZX(XX) {
                            return XX.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function JX(XX) {
                            const RX = XX.replace(/[^\p{L}]/gu, "");
                            return RX.length >= 2 && RX === RX.toUpperCase() && RX !== RX.toLowerCase()
                          }

                          function pX(XX, RX) {
                            var CX;
                            const PX = RX && (0, fX.k)(RX),
                              GX = null !== (CX = null === PX || void 0 === PX ? void 0 : PX.syllableMs) && void 0 !== CX ? CX : fX.d,
                              TX = function(XX) {
                                const RX = [];
                                for (const fX of (0, aX.pc)(XX))
                                  if ("string" === typeof fX)
                                    for (const XX of fX.split(/(\s+)/)) {
                                      if ("" === XX) continue;
                                      if (/^\s+$/.test(XX)) {
                                        RX.push({
                                          kind: "space",
                                          text: XX
                                        });
                                        continue
                                      }
                                      if (!uX.test(XX)) {
                                        RX.push({
                                          kind: "word",
                                          text: XX,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let fX = !0;
                                      for (const aX of null !== (CX = XX.match(jX)) && void 0 !== CX ? CX : []) {
                                        var CX;
                                        const XX = RX.at(-1);
                                        fX || "word" !== (null === XX || void 0 === XX ? void 0 : XX.kind) || uX.test(aX) || /[\p{L}\p{N}]/u.test(aX) ? (fX || RX.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), RX.push({
                                          kind: "word",
                                          text: aX,
                                          delayMs: 0
                                        }), fX = !1) : XX.text += aX
                                      }
                                    } else RX.push({
                                      kind: "icon",
                                      text: fX.icon,
                                      delayMs: 0
                                    });
                                return RX
                              }(XX),
                              SX = [];
                            let pX = [];
                            for (const fX of TX) "space" !== fX.kind && (pX.push(fX), NX.test(fX.text) && (SX.push(pX), pX = []));
                            SX.push(pX);
                            const BX = [];
                            let VX = 0;
                            for (const fX of SX) {
                              var MX, UX;
                              const XX = null !== (MX = null === (UX = fX.at(-1)) || void 0 === UX ? void 0 : UX.text) && void 0 !== MX ? MX : "",
                                RX = eX.test(XX),
                                CX = bX.test(XX),
                                aX = fX.map((XX => "word" === XX.kind ? WX(XX.text) : 1)),
                                TX = aX.findLastIndex((XX => XX > 0));
                              for (const [eX, bX] of fX.entries()) {
                                const XX = "word" === bX.kind,
                                  fX = aX[eX];
                                bX.delayMs = VX;
                                for (let aX = 0; PX && aX < fX; aX++) {
                                  const {
                                    intonation: nX
                                  } = PX;
                                  let AX = TX > 0 ? -nX.declineSemitones * (eX / TX) : 0;
                                  AX += zX(`${ZX(bX.text)}|${aX}`) * nX.variationSemitones;
                                  const NX = Math.min(1, nX.variationSemitones);
                                  let QX = PX.glideSemitones,
                                    uX = 1;
                                  CX && (AX += nX.exclaimLiftSemitones, uX *= oX), RX && eX === TX && (AX += nX.questionRiseSemitones * (fX > 1 ? .5 + .5 * aX / (fX - 1) : 1), aX === fX - 1 && (QX = Math.abs(QX) + nX.questionRiseSemitones / 2)), XX && JX(bX.text) && (AX += LX * NX, uX *= iX), fX > 1 && 0 === aX && (AX += dX * NX, uX *= cX), BX.push({
                                    atMs: VX + aX * GX,
                                    semitones: AX,
                                    glideSemitones: QX,
                                    durationMs: aX < fX - 1 ? Math.min(PX.durationMs, GX * hX) : PX.durationMs,
                                    level: uX
                                  })
                                }
                                VX += fX * GX + (NX.test(bX.text) ? AX : QX.test(bX.text) ? nX : 0)
                              }
                            }
                            return {
                              pieces: TX.map((XX => "space" === XX.kind ? XX : "icon" === XX.kind ? {
                                kind: "icon",
                                icon: XX.text,
                                delayMs: XX.delayMs
                              } : {
                                kind: "word",
                                text: XX.text,
                                delayMs: XX.delayMs
                              })),
                              blips: BX
                            }
                          }
                          var BX = CX(1275),
                            VX = CX(1335),
                            MX = CX(2148);

                          function UX(XX) {
                            if ("string" === typeof XX) return XX;
                            const RX = VX.d.get().getCurrentLanguageCode();
                            return (0, BX.r)(RX, XX.translationKey, (0, BX.q)(XX.params, MX.d.shown))
                          }

                          function FX(XX) {
                            const RX = void 0 === XX.voice ? null : (0, fX.m)(XX.voice),
                              CX = RX && (0, fX.k)(RX);
                            return {
                              plan: pX(UX(XX.line), CX),
                              synth: CX
                            }
                          }

                          function xX(XX) {
                            const RX = [];
                            let CX = [];
                            for (const [aX, nX] of XX.entries()) {
                              var fX;
                              "space" === nX.kind && (" " !== nX.text || "icon" !== (null === (fX = XX[aX + 1]) || void 0 === fX ? void 0 : fX.kind)) ? (CX.length > 0 && RX.push(CX), RX.push([nX]), CX = []) : CX.push(nX)
                            }
                            return CX.length > 0 && RX.push(CX), RX
                          }
                        }, 5590: (XX, RX, CX) => {
                          CX.d(RX, {
                            c: () => cX,
                            f: () => dX
                          });
                          var fX = CX(5599),
                            aX = CX(23);
                          const nX = .25,
                            AX = .85,
                            oX = .02,
                            iX = .01;

                          function LX(XX, RX, CX, fX, aX, nX, oX) {
                            const {
                              waveform: iX,
                              pitchHz: LX,
                              attackMs: cX,
                              releaseMs: dX,
                              lowpassHz: hX
                            } = CX, PX = aX + fX.durationMs / 1e3, GX = LX * 2 ** (fX.semitones / 12), NX = XX.createOscillator();
                            NX.type = iX, NX.frequency.setValueAtTime(GX, aX), NX.frequency.exponentialRampToValueAtTime(GX * 2 ** (fX.glideSemitones / 12), PX);
                            const eX = aX + Math.min(cX, fX.durationMs) / 1e3,
                              bX = XX.createGain();
                            bX.gain.setValueAtTime(0, aX), bX.gain.linearRampToValueAtTime(nX, eX), bX.gain.linearRampToValueAtTime(nX * AX, Math.max(eX, PX - dX / 1e3)), bX.gain.linearRampToValueAtTime(0, PX);
                            const QX = [NX];
                            if (null !== hX) {
                              const RX = XX.createBiquadFilter();
                              RX.type = "lowpass", RX.frequency.value = hX, QX.push(RX)
                            }
                            QX.push(bX, RX);
                            for (let AX = 1; AX < QX.length; AX++) QX[AX - 1].connect(QX[AX]);
                            return NX.onended = () => {
                              for (const XX of QX.slice(0, -1)) XX.disconnect();
                              oX()
                            }, NX.start(aX), NX.stop(PX), NX
                          }

                          function cX(XX, RX, CX, fX, aX, AX) {
                            if (0 === fX.length) return AX(), () => {};
                            const cX = nX * CX.volume * aX,
                              dX = XX.createGain();
                            dX.connect(RX);
                            const hX = XX.currentTime + oX,
                              PX = new Set;
                            for (const nX of fX) {
                              const RX = LX(XX, dX, CX, nX, hX + nX.atMs / 1e3, cX * nX.level, (() => {
                                PX.delete(RX), 0 === PX.size && (dX.disconnect(), AX())
                              }));
                              PX.add(RX)
                            }
                            return () => {
                              const RX = XX.currentTime;
                              dX.gain.setTargetAtTime(0, RX, iX);
                              for (const XX of PX) try {
                                XX.stop(RX + 5 * iX)
                              } catch {}
                            }
                          }

                          function dX(XX, RX) {
                            var CX;
                            const nX = fX.Howler.ctx,
                              AX = fX.Howler.masterGain;
                            if (!nX || !AX || !aX.d.get("soundOnFromAd")) return () => {};
                            const oX = fX.Howler;
                            return null === (CX = oX._autoResume) || void 0 === CX || CX.call(oX), cX(nX, AX, XX, RX, aX.d.get("soundVolume"), (() => {
                              var XX;
                              null === (XX = oX._autoSuspend) || void 0 === XX || XX.call(oX)
                            }))
                          }
                        }, 5567: (XX, RX, CX) => {
                          CX.d(RX, {
                            c: () => oX,
                            e: () => aX,
                            g: () => iX,
                            j: () => AX,
                            m: () => nX
                          });
                          var fX = CX(5559);
                          const aX = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            nX = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            AX = `${fX.j} lists every page of the Bloxd Code API docs.`;

                          function oX(XX, RX) {
                            return `${XX.url}${encodeURIComponent(RX.toWellFormed())}`
                          }

                          function iX(XX) {
                            const RX = oX(aX, XX);
                            return RX.length <= 3e4 ? {
                              url: RX,
                              sendsPrompt: !0
                            } : {
                              url: new URL(aX.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 5599: (XX, RX, CX) => {
                          CX.r(RX), CX.d(RX, {
                            Howl: () => aX.Howl,
                            Howler: () => aX.Howler,
                            musicOutput: () => eX,
                            readyAudioContext: () => bX
                          });
                          var fX, aX = CX(5602),
                            nX = CX(4674),
                            AX = CX(5350);
                          const oX = aX.Howler;

                          function iX() {
                            var XX, RX;
                            if (oX.ctx || !oX.usingWebAudio || "undefined" === typeof AudioContext || !(0, AX.i)()) return;
                            const CX = navigator.audioSession;
                            let fX;
                            "auto" === (null === CX || void 0 === CX ? void 0 : CX.type) && (CX.type = "ambient");
                            try {
                              fX = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const aX = fX.createGain();
                            aX.gain.setValueAtTime(oX._muted ? 0 : null !== (XX = oX._volume) && void 0 !== XX ? XX : 1, fX.currentTime), aX.connect(fX.destination), oX.ctx = fX, oX.masterGain = aX, null === (RX = oX._setup) || void 0 === RX || RX.call(oX)
                          }
                          oX._mobileUnloaded = !0;
                          const LX = oX.volume.bind(aX.Howler);
                          oX.volume = function() {
                            return iX(), LX(...arguments)
                          };
                          const cX = oX.mute.bind(aX.Howler);
                          oX.mute = XX => (iX(), cX(XX));
                          const dX = aX.Howl.prototype,
                            hX = dX.init;

                          function PX() {
                            for (; oX._html5AudioPool.length < oX.html5PoolSize;) {
                              const XX = new Audio;
                              XX._unlocked = !0, oX._releaseHtml5Audio(XX)
                            }
                            for (const RX of oX._howls)
                              if (!RX._webAudio)
                                for (const CX of RX._getSoundIds()) {
                                  var XX;
                                  const fX = null === (XX = RX._soundById(CX)) || void 0 === XX ? void 0 : XX._node;
                                  fX && !fX._unlocked && (fX._unlocked = !0, fX.load())
                                }
                          }
                          dX.init = function(XX) {
                            return iX(), hX.call(this, XX)
                          }, (0, AX.i)() && (oX._unlockAudio = () => {
                            const XX = oX.ctx;
                            if (oX._audioUnlocked || !XX) return;
                            oX.autoUnlock = !1;
                            const RX = XX.createBuffer(1, 1, 22050);
                            oX._scratchBuffer = RX;
                            const CX = new AbortController;
                            let fX = "afterPaint";
                            const aX = () => {
                                var fX;
                                if (oX._audioUnlocked) return;
                                null === (fX = oX._autoResume) || void 0 === fX || fX.call(oX);
                                const aX = XX.createBufferSource();
                                aX.buffer = RX, aX.connect(XX.destination), aX.start(0), XX.resume().catch((() => {})), aX.onended = () => {
                                  aX.disconnect(0), oX._audioUnlocked = !0, CX.abort();
                                  for (const XX of oX._howls) XX._emit("unlock")
                                }
                              },
                              iX = () => {
                                PX(), aX()
                              },
                              LX = RX => {
                                if (PX(), "inTap" === fX) {
                                  if ("running" === XX.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aX()
                                } else "afterPaint" === fX && (fX = "queued", (0, nX.b)(RX.timeStamp, (() => {
                                  fX = "inTap", aX()
                                })))
                              };
                            for (const nX of ["touchstart", "touchend"]) document.addEventListener(nX, iX, {
                              capture: !0,
                              signal: CX.signal
                            });
                            for (const nX of AX.d) document.addEventListener(nX, LX, {
                              capture: !0,
                              signal: CX.signal
                            })
                          });
                          let GX = 0;
                          const NX = null === (fX = oX._autoSuspend) || void 0 === fX ? void 0 : fX.bind(aX.Howler);

                          function eX() {
                            bX();
                            const {
                              ctx: XX,
                              masterGain: RX
                            } = oX;
                            return XX && RX ? {
                              ctx: XX,
                              destination: RX,
                              holdAwake: XX => {
                                var RX, CX;
                                (GX += XX ? 1 : -1, XX) ? null === (RX = oX._autoResume) || void 0 === RX || RX.call(oX): null === (CX = oX._autoSuspend) || void 0 === CX || CX.call(oX)
                              },
                              wake: () => {
                                var RX;
                                "running" !== XX.state && (null === (RX = oX._autoResume) || void 0 === RX || RX.call(oX), XX.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function bX() {
                            var XX;
                            (oX.volume(), oX.ctx && oX.autoUnlock) && (null === (XX = oX._unlockAudio) || void 0 === XX || XX.call(oX))
                          }
                          NX && (oX._autoSuspend = () => GX > 0 ? aX.Howler : NX())
                        }, 5605: (XX, RX, CX) => {
                          function fX(XX) {
                            return {
                              notAfter: XX
                            }
                          }
                          CX.d(RX, {
                            b: () => iX,
                            f: () => LX,
                            g: () => oX,
                            k: () => fX,
                            n: () => aX,
                            p: () => nX,
                            r: () => AX,
                            v: () => cX,
                            z: () => dX
                          });
                          const aX = fX("\\w$."),
                            nX = fX("\\w.,");

                          function AX(XX) {
                            return RX => iX(RX, XX)
                          }

                          function oX(XX) {
                            return RX => !XX.test(RX.input.slice(0, RX.index))
                          }

                          function iX(XX, RX) {
                            return XX.index > 0 && new RegExp(`[${RX}]`).test(XX.input[XX.index - 1])
                          }

                          function LX(XX, RX, CX) {
                            return function(XX) {
                              return void 0 !== XX && "function" !== typeof XX
                            }(CX) ? function(XX, RX, CX) {
                              const fX = RX.flags.replace(/[gy]/g, ""),
                                aX = new RegExp(`[^${CX}](?:${RX.source})`, `${fX}g`),
                                nX = [],
                                AX = CX => {
                                  const fX = CX.index + CX[0].length;
                                  return ("" === CX[0] ? hX(XX, RX, fX) : fX) - 1
                                },
                                oX = new RegExp(`(?:${RX.source})`, `${fX}y`).exec(XX);
                              if (oX) {
                                if (nX.push(oX), !RX.global) return nX;
                                aX.lastIndex = AX(oX)
                              }
                              for (let iX = aX.exec(XX); iX; iX = aX.exec(XX)) {
                                const CX = hX(XX, RX, iX.index) - iX.index;
                                if (iX[0] = iX[0].slice(CX), iX.index += CX, nX.push(iX), !RX.global) break;
                                aX.lastIndex = AX(iX)
                              }
                              return nX
                            }(XX, RX, CX.notAfter) : function(XX, RX, CX) {
                              const fX = new RegExp(RX.source, `${RX.flags.replace(/[gy]/g,"")}g`),
                                aX = [];
                              for (let nX = fX.exec(XX); nX; nX = fX.exec(XX))
                                if (!CX || CX(nX)) {
                                  if (aX.push(nX), !RX.global) break;
                                  "" === nX[0] && (fX.lastIndex = hX(XX, RX, fX.lastIndex))
                                } else fX.lastIndex = hX(XX, RX, nX.index);
                              return aX
                            }(XX, RX, CX)
                          }

                          function cX(XX, RX, CX, fX) {
                            let aX = "",
                              nX = 0;
                            for (const AX of LX(XX, RX, CX)) aX += XX.slice(nX, AX.index) + fX(AX), nX = AX.index + AX[0].length;
                            return aX + XX.slice(nX)
                          }

                          function dX(XX, RX, CX) {
                            const fX = [];
                            let aX = 0;
                            for (const nX of LX(XX, RX, CX)) fX.push(XX.slice(aX, nX.index)), aX = nX.index + nX[0].length;
                            return [...fX, XX.slice(aX)]
                          }

                          function hX(XX, RX, CX) {
                            var fX;
                            return CX + (RX.unicode && (null !== (fX = XX.codePointAt(CX)) && void 0 !== fX ? fX : 0) > 65535 ? 2 : 1)
                          }
                        }, 5559: (XX, RX, CX) => {
                          CX.d(RX, {
                            d: () => aX,
                            e: () => iX,
                            f: () => nX,
                            j: () => AX,
                            l: () => oX,
                            m: () => eX,
                            o: () => cX,
                            s: () => dX,
                            t: () => NX,
                            u: () => PX
                          });
                          var fX = CX(1748);
                          const aX = 24e3,
                            nX = "/docs/llms.txt",
                            AX = `${fX.e}${nX}`,
                            oX = "/llms.txt",
                            iX = "/docs/llms-full.txt";

                          function LX(XX) {
                            return XX || "index"
                          }

                          function cX(XX) {
                            return `/docs/${LX(XX)}.md`
                          }

                          function dX(XX, RX) {
                            return `/docs/${LX(XX)}/${RX+1}.md`
                          }
                          const hX = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function PX(XX) {
                            const RX = hX.exec(XX);
                            return null === RX ? null : {
                              name: RX[1],
                              part: void 0 === RX[2] ? null : Number(RX[2])
                            }
                          }
                          const GX = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function NX(XX) {
                            const RX = GX.exec(XX);
                            if (null === RX) return null;
                            const [, CX = "", fX] = RX;
                            return void 0 === fX ? cX(CX) : dX(CX, Number(fX) - 1)
                          }

                          function eX(XX) {
                            return `/docsHtml/${LX(XX)}.html`
                          }
                        }, 5581: (XX, RX, CX) => {
                          CX.d(RX, {
                            d: () => aX,
                            e: () => fX,
                            i: () => nX,
                            k: () => iX,
                            m: () => AX
                          });
                          const fX = ["sine", "triangle", "square", "sawtooth"],
                            aX = 55,
                            nX = {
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

                          function AX(XX) {
                            return "string" !== typeof XX ? XX : Object.hasOwn(nX, XX) ? nX[XX] : null
                          }

                          function oX(XX, RX, CX) {
                            return Math.min(CX, Math.max(RX, XX))
                          }

                          function iX(XX) {
                            const RX = oX(XX.durationMs, 10, 500),
                              CX = oX(XX.attackMs, 0, RX),
                              {
                                intonation: aX
                              } = XX;
                            return {
                              waveform: fX.includes(XX.waveform) ? XX.waveform : "sine",
                              pitchHz: oX(XX.pitchHz, 20, 4e3),
                              glideSemitones: oX(XX.glideSemitones, -24, 24),
                              durationMs: RX,
                              attackMs: CX,
                              releaseMs: oX(XX.releaseMs, 0, RX - CX),
                              lowpassHz: null === XX.lowpassHz ? null : oX(XX.lowpassHz, 20, 2e4),
                              volume: oX(XX.volume, 0, 2),
                              intonation: {
                                variationSemitones: oX(aX.variationSemitones, 0, 6),
                                declineSemitones: oX(aX.declineSemitones, 0, 12),
                                questionRiseSemitones: oX(aX.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: oX(aX.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: oX(XX.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const XX in modules) Object.freeze(modules[XX]);