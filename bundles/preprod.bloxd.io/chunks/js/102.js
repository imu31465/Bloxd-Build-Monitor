export const id = 102;
export const ids = [102, 118];
export const modules = {
    6332: (UU, oU, yU) => {
      yU.d(oU, {
        d: () => CU,
        g: () => wU
      });
      var qU = yU(1350),
        RU = yU.n(qU),
        DU = yU(68),
        VU = yU(1440),
        kU = yU(6335),
        MU = yU(2306),
        ZU = yU(3761),
        nU = yU(6340),
        TU = yU(1548);
      const hU = new WeakMap;
      let PU = 0;

      function pU(UU) {
        let oU = hU.get(UU);
        return void 0 === oU && (oU = PU++, hU.set(UU, oU)), oU
      }

      function mU(UU) {
        let {
          piece: oU
        } = UU;
        return "space" === oU.kind ? (0, TU.jsx)(TU.Fragment, {
          children: oU.text
        }) : (0, TU.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${oU.delayMs}ms`
          },
          children: (0, TU.jsx)(kU.b, {
            text: "icon" === oU.kind ? `[[${oU.icon}]]` : oU.text
          })
        })
      }

      function CU(UU) {
        let {
          display: oU
        } = UU;
        const {
          selectedLanguage: yU
        } = (0, VU.J)(), qU = (0, DU.useMemo)((() => (0, nU.e)((0, nU.f)(oU).plan.pieces)), [oU, yU.code]);
        return (0, TU.jsxs)("div", {
          className: RU()("Dialogue", {
            DialogueAnimateIn: !1 !== oU.animateIn
          }),
          children: [oU.speakerName && (0, TU.jsx)(MU.c, {
            text: oU.speakerName,
            className: "DialogueSpeaker"
          }), (0, TU.jsx)("p", {
            className: "DialogueLine",
            children: qU.map(((UU, oU) => 1 === UU.length && "space" === UU[0].kind ? UU[0].text : (0, TU.jsx)("span", {
              className: "DialogueGlue",
              children: UU.map(((UU, oU) => (0, TU.jsx)(mU, {
                piece: UU
              }, oU)))
            }, oU)))
          })]
        })
      }
      const wU = (0, DU.memo)((function() {
        const UU = (0, ZU.g)("dialogue");
        return (0, TU.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: UU && (0, TU.jsx)(CU, {
            display: UU
          }, pU(UU))
        })
      }))
    },
    6225: (UU, oU, yU) => {
        yU.r(oU), yU.d(oU, {
          default: () => oV
        });
        var qU = yU(68),
          RU = yU(1350),
          DU = yU.n(RU),
          VU = yU(1872),
          kU = yU(1877),
          MU = yU(21),
          ZU = yU(76),
          nU = yU(6233),
          TU = yU(6238),
          hU = yU(6240),
          PU = yU(5667),
          pU = yU(1548);
        const mU = "/textures/docs/icons";

        function CU(UU) {
          let {
            name: oU,
            isTinted: yU,
            className: qU,
            style: RU
          } = UU;
          const VU = `${mU}/${oU}.png`;
          return yU ? (0, pU.jsxs)("span", {
            className: DU()("DocsPixelIcon", "Tinted", qU),
            "aria-hidden": "true",
            style: RU,
            children: [(0, pU.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${VU}")`,
                WebkitMaskImage: `url("${VU}")`
              }
            }), (0, pU.jsx)("img", {
              src: VU,
              alt: ""
            })]
          }) : (0, pU.jsx)("img", {
            className: DU()("DocsPixelIcon", qU),
            src: VU,
            alt: "",
            "aria-hidden": "true",
            style: RU
          })
        }
        const wU = 1500;

        function KU() {
          const [UU, oU] = (0, qU.useState)(null);
          (0, qU.useEffect)((() => {
            if (null === UU) return;
            const yU = setTimeout((() => {
              oU(null)
            }), wU);
            return () => {
              clearTimeout(yU)
            }
          }), [UU]);
          return [UU, UU => {
            (0, PU.b)(UU).then((() => {
              oU({
                text: UU,
                failed: !1
              })
            }), (yU => {
              console.error("Could not copy to the clipboard", yU), oU({
                text: UU,
                failed: !0
              })
            }))
          }]
        }

        function FU(UU) {
          let {
            text: oU,
            label: yU,
            className: qU
          } = UU;
          const [RU, VU] = KU(), kU = !1 === (null === RU || void 0 === RU ? void 0 : RU.failed);
          return (0, pU.jsxs)("button", {
            type: "button",
            className: DU()("DocsCopyButton", qU, {
              Copied: kU
            }),
            title: "Copy to clipboard",
            "aria-label": yU ? void 0 : `Copy ${oU}`,
            onClick: UU => {
              UU.stopPropagation(), VU(oU)
            },
            children: [(0, pU.jsx)(CU, {
              name: kU ? "check" : "copy"
            }), yU && (0, pU.jsx)("span", {
              children: kU ? "Copied" : null !== RU && void 0 !== RU && RU.failed ? "Copy failed" : yU
            })]
          })
        }
        nU.e.registerLanguage("javascript", TU.d), nU.e.registerLanguage("typescript", hU.d);
        const eU = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          lU = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          sU = 24;

        function rU(UU) {
          let {
            code: oU,
            lang: yU,
            compact: RU = !1
          } = UU;
          const VU = (0, qU.useMemo)((() => function(UU, oU) {
              const yU = eU[oU];
              return yU ? nU.e.highlight(UU, {
                language: yU
              }).value : UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(oU, yU)), [oU, yU]),
            kU = oU.split("\n").length,
            MU = !RU && kU > sU + 6,
            [ZU, TU] = (0, qU.useState)(!1),
            hU = eU[yU];
          return (0, pU.jsxs)("div", {
            className: DU()("DocsCodeBlock", {
              Compact: RU,
              Collapsed: MU && !ZU
            }),
            children: [!RU && (0, pU.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, pU.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: hU ? lU[hU] : "Text"
              }), (0, pU.jsx)(FU, {
                text: oU,
                label: "Copy"
              })]
            }), (0, pU.jsx)("pre", {
              children: (0, pU.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: VU
                }
              })
            }), MU && (0, pU.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": ZU,
              onClick: () => {
                TU(!ZU)
              },
              children: [(0, pU.jsx)(CU, {
                name: ZU ? "chevron-up" : "chevron-down"
              }), ZU ? "Show less" : `Show all ${kU} lines`]
            })]
          })
        }
        var aU = yU(6252);
        var OU = yU(6242);
        const JU = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function GU(UU) {
          const oU = new Map;
          let yU, qU = [],
            RU = !1;
          const DU = () => {
            yU && oU.set(yU.name, yU.lines.join("\n").trimEnd())
          };
          for (const VU of UU.split("\n")) {
            const UU = VU.match(JU);
            RU || VU.startsWith("/*") ? (RU || (DU(), yU = void 0), qU.push(VU), RU = !VU.includes("*/")) : UU ? (DU(), yU = {
              name: UU[1],
              lines: [...qU, VU]
            }, qU = []) : yU && (VU.startsWith(" ") || VU.startsWith("\t") || /^[}\])|]/.test(VU)) ? yU.lines.push(VU) : yU && "" !== VU.trim() && (DU(), yU = void 0)
          }
          return DU(), oU
        }

        function YU(UU) {
          return "methods" === UU || "callbacks" === UU || "settings" === UU
        }
        const QU = {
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
              setterSnippet: (UU, oU) => `api.setClientOption(playerId, "${UU}", ${oU})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (UU, oU) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${UU}", ${oU})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (UU, oU) => `api.setMobSetting(mobId, "${UU}", ${oU})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (UU, oU) => `api.setVehicleSetting(vehicleId, "${UU}", ${oU})`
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
          AU = {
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

        function HU(UU) {
          return UU.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function bU(UU) {
          let oU = !1;
          return UU.split("\n").map((UU => (UU.startsWith("```") && (oU = !oU), !oU && /^#{3,} /.test(UU) ? UU.slice(1) : UU))).join("\n")
        }

        function xU(UU) {
          return "readme" === UU ? "getting-started" : HU(UU)
        }
        const NU = "## Glossary of Referenced Types";
        const zU = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...OU.e.flatMap((UU => {
            const oU = {
              id: UU.id,
              slug: xU(UU.id),
              title: UU.title,
              markdown: UU.content,
              ...QU[UU.id]
            };
            if ("readme" === UU.id) return function(UU) {
              const oU = UU.markdown.indexOf(NU),
                yU = UU.markdown.indexOf("\n```", oU),
                qU = UU.markdown.indexOf("\n```", yU + 1);
              if (-1 === oU || -1 === yU || -1 === qU) throw new Error(`Getting started has no "${NU}" section with a code block`);
              const RU = UU.markdown.slice(oU + 31, yU).trim(),
                DU = [...GU(UU.markdown.slice(UU.markdown.indexOf("\n", yU + 1) + 1, qU))].map((UU => {
                  let [oU, yU] = UU;
                  return `## ${oU}\n\n\`\`\`ts\n${yU}\n\`\`\`\n`
                })),
                VU = UU.markdown.slice(UU.markdown.indexOf("\n", qU + 1) + 1);
              return [{
                ...UU,
                markdown: `${UU.markdown.slice(0,oU)}${VU}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${RU}\n\n${DU.join("\n")}`
              }]
            }(oU);
            if ("howTo" === UU.id) {
              const {
                parent: UU,
                guides: yU
              } = function(UU) {
                const [oU, ...yU] = UU.markdown.split(/^(?=## )/m), qU = [oU], RU = [];
                for (const VU of yU) {
                  var DU;
                  const oU = VU.indexOf("\n"),
                    yU = VU.slice(3, oU).trim(),
                    kU = VU.slice(oU + 1);
                  if (!kU.includes("```")) {
                    qU.push(VU);
                    continue
                  }
                  const MU = null !== (DU = AU[yU]) && void 0 !== DU ? DU : {
                    icon: "lightbulb",
                    summary: `How to use ${yU.toLowerCase()} in World Code.`
                  };
                  RU.push({
                    id: `${UU.id}${yU.split(/[^A-Za-z0-9]+/).map((UU=>UU.charAt(0).toUpperCase()+UU.slice(1))).join("")}`,
                    slug: `${UU.slug}-${HU(yU)}`,
                    title: yU,
                    layout: "article",
                    sourceAnchor: (0, aU.p)(yU),
                    markdown: `# ${yU}\n\n${bU(kU)}`,
                    ...MU
                  })
                }
                return {
                  parent: {
                    ...UU,
                    markdown: qU.join(""),
                    childPageIds: RU.map((UU => UU.id))
                  },
                  guides: RU
                }
              }(oU);
              return [UU, ...yU]
            }
            return [oU]
          }))],
          vU = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...zU.filter((UU => void 0 !== UU.sourceAnchor)).map((UU => UU.id))]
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

        function tU(UU) {
          return zU.find((oU => oU.id === UU))
        }
        const gU = new Map;

        function LU(UU) {
          let oU = gU.get(UU.id);
          return oU || (oU = (0, aU.t)(UU.markdown, "changelog" === UU.layout ? 3 : 2), gU.set(UU.id, oU)), oU
        }

        function IU(UU, oU) {
          return LU(UU).sections.some((UU => UU.heading.anchor === oU || UU.blocks.some((UU => "heading" === UU.kind && UU.anchor === oU))))
        }

        function BU(UU) {
          const [oU, ...yU] = UU.replace(/^#/, "").split("-"), qU = zU.find((UU => UU.id === oU));
          if (!qU) return null;
          const RU = yU.length > 0 ? (0, aU.p)(yU.join("-")) : "";
          for (const VU of null !== (DU = qU.childPageIds) && void 0 !== DU ? DU : []) {
            var DU;
            const UU = tU(VU);
            if (UU.sourceAnchor === RU) return {
              page: UU,
              anchor: ""
            };
            if (IU(UU, RU)) return {
              page: UU,
              anchor: RU
            }
          }
          return {
            page: qU,
            anchor: RU
          }
        }
        const jU = {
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

        function SU(UU, oU) {
          let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const qU = oU.slug ? `${UU}/${oU.slug}` : UU;
          return yU ? `${qU}#${yU}` : qU
        }
        var dU = yU(6261);
        const uU = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          XU = new Set(["GameApi", "Console", "_TypeOf"]),
          EU = 4;

        function WU(UU) {
          let oU = UU.length;
          for (; oU > 0 && "" === UU[oU - 1].trim();) oU--;
          return UU.slice(0, oU)
        }

        function cU(UU) {
          var oU;
          const yU = WU(UU);
          if (null === (oU = yU.at(-1)) || void 0 === oU || !oU.trimEnd().endsWith("*/")) return {
            lines: yU,
            doc: ""
          };
          const qU = yU.findLastIndex((UU => UU.startsWith("/**")));
          return -1 === qU ? {
            lines: yU,
            doc: ""
          } : {
            lines: WU(yU.slice(0, qU)),
            doc: yU.slice(qU).join("\n")
          }
        }

        function iU(UU) {
          var oU;
          const yU = UU.split("\n"),
            qU = yU.flatMap(((UU, oU) => uU.test(UU) ? [oU] : []));
          let RU = cU(yU.slice(0, null !== (oU = qU[0]) && void 0 !== oU ? oU : yU.length)).doc;
          return qU.map(((UU, oU) => {
            var DU;
            const VU = cU(yU.slice(UU, null !== (DU = qU[oU + 1]) && void 0 !== DU ? DU : yU.length)),
              kU = {
                name: yU[UU].match(uU)[1],
                doc: RU,
                lines: VU.lines
              };
            return RU = VU.doc, kU
          }))
        }

        function fU(UU) {
          var oU;
          const yU = UU.match(/^readonly \[([\s\S]*)\]$/);
          return yU ? null !== (oU = yU[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== oU ? oU : [] : null
        }

        function Uo(UU) {
          if (!UU.startsWith("{") || !UU.endsWith("}")) return null;
          const oU = {
              keys: [],
              values: []
            },
            yU = UU => {
              const yU = UU.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              yU && (oU.keys.push(yU[1].startsWith('"') ? yU[1] : `"${yU[1]}"`), oU.values.push(yU[2].trim()))
            };
          let qU = 0,
            RU = "";
          for (const DU of UU.slice(1, -1)) "{[(".includes(DU) ? qU++ : "}])".includes(DU) && qU--, ";" === DU && 0 === qU ? (yU(RU), RU = "") : RU += DU;
          return yU(RU), oU
        }

        function oo(UU) {
          return UU.length > EU ? `\n\t| ${UU.join("\n\t| ")}` : UU.join(" | ")
        }

        function yo(UU, oU) {
          const yU = function(UU, oU) {
            return UU.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((UU, yU) => {
              var qU;
              const RU = null === (qU = oU.get(yU)) || void 0 === qU ? void 0 : qU.object;
              return RU ? oo(RU.values) : UU
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((UU, yU) => {
              var qU, RU;
              const DU = null === (qU = oU.get(yU)) || void 0 === qU || null === (RU = qU.object) || void 0 === RU ? void 0 : RU.values.map(fU);
              return null !== DU && void 0 !== DU && DU.every((UU => null !== UU)) ? oo([...new Set(DU.flat())]) : UU
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((UU, yU) => {
              var qU;
              const RU = null === (qU = oU.get(yU)) || void 0 === qU ? void 0 : qU.members;
              return RU ? oo(RU) : UU
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((UU, yU) => {
              var qU;
              const RU = null === (qU = oU.get(yU)) || void 0 === qU ? void 0 : qU.object;
              return RU ? oo(RU.keys) : UU
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((UU, yU) => {
              var qU, RU;
              return null !== (qU = null === (RU = oU.get(yU)) || void 0 === RU ? void 0 : RU.text) && void 0 !== qU ? qU : UU
            }))
          }(UU.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), oU);
          return [UU.doc, yU].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function qo(UU) {
          const oU = iU(UU),
            yU = function(UU) {
              const oU = new Map,
                yU = UU.find((UU => "_TypeOf" === UU.name));
              let qU = null;
              const RU = () => {
                if (qU) {
                  const UU = qU.lines.join("\n");
                  oU.set(qU.name, {
                    text: UU,
                    members: fU(UU),
                    object: Uo(UU)
                  })
                }
              };
              for (const DU of yU.lines.slice(1, -1)) {
                const UU = DU.match(/^\t([\w$]+): (.+)$/);
                UU ? (RU(), qU = {
                  name: UU[1],
                  lines: [UU[2]]
                }) : qU && qU.lines.push(DU.replace(/^\t/, ""))
              }
              return RU(), oU
            }(oU),
            qU = new Map;
          for (const RU of oU) XU.has(RU.name) || qU.has(RU.name) || qU.set(RU.name, yo(RU, yU));
          return qU
        }
        let Ro, Do, Vo;

        function ko() {
          return Do ??= function(UU) {
            const oU = iU(UU).find((UU => "GameApi" === UU.name)),
              yU = new Map,
              qU = oU.lines;
            for (let DU = 0; DU < qU.length; DU++) {
              var RU;
              if (!qU[DU].trimStart().startsWith("/**")) continue;
              const UU = DU;
              for (; DU < qU.length && !qU[DU].includes("*/");) DU++;
              const oU = null === (RU = qU[DU + 1]) || void 0 === RU ? void 0 : RU.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!oU) continue;
              let VU = null;
              const kU = [];
              let MU = "description",
                ZU = !1;
              for (const yU of qU.slice(UU, DU + 1).join("\n").split("\n").map((UU => UU.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const UU = yU.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                UU ? (VU = UU[1].trim(), MU = "deprecation") : yU.startsWith("@") ? (MU = "otherTag", ZU = !0) : "" === yU.trim() ? ZU || (MU = "description", kU.push(yU)) : "deprecation" !== MU || /^[A-Z]/.test(yU.trim()) ? "otherTag" !== MU && (MU = "description", kU.push(yU)) : VU = `${VU} ${yU.trim()}`.trim()
              }
              yU.set(oU[1], {
                deprecation: VU,
                description: kU.join("\n").trim()
              })
            }
            return yU
          }(dU.default), Do
        }

        function Mo() {
          if (!Vo) {
            Vo = new Map;
            for (const UU of zU) {
              const oU = (0, aU.q)(LU(UU)).flatMap((UU => UU.blocks));
              for (const UU of (0, aU.l)(oU))
                if ("ts" === UU.lang || "typescript" === UU.lang)
                  for (const [oU, yU] of GU(UU.code)) Vo.set(oU, yU)
            }
            for (const [UU, oU] of(Ro ??= qo(dU.default), Ro)) Vo.has(UU) || Vo.set(UU, oU)
          }
          return Vo
        }
        const Zo = {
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
        let no;

        function To() {
          if (!no) {
            no = new Map;
            for (const UU of zU)
              if (YU(UU.layout))
                for (const oU of LU(UU).sections) no.has(oU.heading.text) || no.set(oU.heading.text, {
                  pageId: UU.id,
                  anchor: oU.heading.anchor
                })
          }
          return no
        }

        function ho(UU) {
          const oU = UU.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return oU ? To().get(oU[1]) : void 0
        }
        var Po = yU(1541);
        const po = (0, qU.createContext)("/docs"),
          mo = (0, qU.createContext)(null),
          Co = (0, qU.createContext)(!1),
          wo = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Ko(UU) {
          const oU = UU.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return oU ? oU[1] : null
        }

        function Fo(UU) {
          let {
            colour: oU
          } = UU;
          return (0, pU.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: oU
            },
            "aria-hidden": "true"
          })
        }

        function eo(UU) {
          const oU = [];
          let yU = 0;
          for (const qU of UU.matchAll(wo)) oU.push(UU.slice(yU, qU.index), (0, pU.jsx)(Fo, {
            colour: qU[0]
          }), qU[0]), yU = qU.index + qU[0].length;
          return oU.push(UU.slice(yU)), oU
        }

        function so(UU) {
          let {
            href: oU,
            children: yU
          } = UU;
          const RU = (0, qU.useContext)(po);
          if (oU.startsWith("#")) {
            const UU = BU(oU);
            if (UU) return (0, pU.jsx)(VU.b, {
              to: SU(RU, UU.page, UU.anchor),
              children: (0, pU.jsx)(Co.Provider, {
                value: !0,
                children: yU
              })
            })
          }
          return (0, pU.jsx)("a", {
            href: oU,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, pU.jsx)(Co.Provider, {
              value: !0,
              children: yU
            })
          })
        }

        function ro(UU) {
          let {
            code: oU
          } = UU;
          const yU = (0, qU.useContext)(po);
          if ((0, qU.useContext)(Co)) return (0, pU.jsx)("code", {
            className: "DocsInlineCode",
            children: oU
          });
          if (Mo().has(oU)) return (0, pU.jsx)(Go, {
            type: oU
          });
          const RU = ho(oU);
          if (RU) return (0, pU.jsx)(VU.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: SU(yU, tU(RU.pageId), RU.anchor),
            children: oU
          });
          const DU = Ko(oU);
          return (0, pU.jsxs)("code", {
            className: "DocsInlineCode",
            children: [DU && (0, pU.jsx)(Fo, {
              colour: DU
            }), oU]
          })
        }

        function ao(UU) {
          let {
            text: oU
          } = UU;
          const yU = [];
          let RU = 0;
          for (const qU of oU.matchAll(aU.g)) {
            qU.index > RU && yU.push(...eo(oU.slice(RU, qU.index)));
            const [, UU, DU, VU, kU, MU] = qU;
            UU ? yU.push((0, pU.jsx)(ro, {
              code: (0, aU.n)(UU, DU)
            })) : VU ? yU.push((0, pU.jsx)("strong", {
              children: (0, pU.jsx)(ao, {
                text: VU
              })
            })) : yU.push((0, pU.jsx)(so, {
              href: MU,
              children: (0, pU.jsx)(ao, {
                text: kU
              })
            })), RU = qU.index + qU[0].length
          }
          return RU < oU.length && yU.push(...eo(oU.slice(RU))), (0, pU.jsx)(pU.Fragment, {
            children: yU.map(((UU, oU) => (0, pU.jsx)(qU.Fragment, {
              children: UU
            }, oU)))
          })
        }
        const Oo = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Jo = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Go(UU) {
          let {
            type: oU
          } = UU;
          const yU = Mo(),
            RU = [];
          for (const qU of oU.trim().matchAll(Oo)) {
            const [UU, oU, DU, VU, kU] = qU;
            oU ? RU.push((0, pU.jsx)("span", {
              className: "DocsTypeString",
              children: UU
            })) : DU && yU.has(DU) ? RU.push((0, pU.jsx)(Ho, {
              name: DU,
              definition: yU.get(DU)
            })) : DU ? RU.push((0, pU.jsx)("span", {
              className: Jo.has(DU) ? "DocsTypeKeyword" : "DocsTypeName",
              children: UU
            })) : VU ? RU.push((0, pU.jsx)("span", {
              className: "DocsTypeNumber",
              children: UU
            })) : kU ? RU.push(" ") : RU.push((0, pU.jsx)("span", {
              className: "DocsTypePunctuation",
              children: UU
            }))
          }
          return (0, pU.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: RU.map(((UU, oU) => (0, pU.jsx)(qU.Fragment, {
              children: UU
            }, oU)))
          })
        }
        const Yo = 480,
          Qo = 6;
        let Ao = 0;

        function Ho(UU) {
          let {
            name: oU,
            definition: yU
          } = UU;
          const RU = (0, qU.useContext)(po),
            DU = Zo[oU],
            kU = (0, qU.useRef)(null),
            MU = (0, qU.useRef)(null),
            nU = (0, qU.useRef)(null),
            [TU, hU] = (0, qU.useState)(!1),
            [PU, mU] = (0, qU.useState)(null),
            wU = (0, qU.useRef)(),
            KU = (0, qU.useContext)(mo),
            [FU] = (0, qU.useState)((() => "DocsTypePopover-" + Ao++)),
            eU = () => {
              clearTimeout(wU.current), hU(!0)
            },
            lU = () => {
              clearTimeout(wU.current), wU.current = setTimeout((() => {
                hU(!1)
              }), 120)
            };
          return (0, qU.useEffect)((() => {
            if (!TU) return;
            const UU = UU => {
              if ("Escape" === UU.key) {
                var oU, yU;
                if (null !== (oU = MU.current) && void 0 !== oU && oU.contains(document.activeElement)) null === (yU = kU.current) || void 0 === yU || yU.focus();
                hU(!1)
              }
            };
            return document.addEventListener("keydown", UU), () => {
              document.removeEventListener("keydown", UU)
            }
          }), [TU]), (0, qU.useEffect)((() => () => {
            clearTimeout(wU.current)
          }), []), (0, qU.useLayoutEffect)((() => {
            if (!TU || !kU.current || !MU.current) return void mU(null);
            const UU = kU.current.getBoundingClientRect(),
              oU = MU.current.offsetHeight,
              yU = Math.min(Yo, window.innerWidth - 32),
              qU = Math.min(Math.max(16, UU.left), window.innerWidth - yU - 16),
              RU = UU.bottom + Qo + oU < window.innerHeight;
            mU({
              left: qU,
              top: RU ? UU.bottom + Qo : Math.max(16, UU.top - Qo - oU)
            })
          }), [TU]), (0, pU.jsxs)(pU.Fragment, {
            children: [(0, pU.jsx)("button", {
              type: "button",
              ref: kU,
              className: "DocsTypeLink",
              "aria-expanded": TU,
              "aria-describedby": TU ? FU : void 0,
              onMouseEnter: eU,
              onMouseLeave: lU,
              onFocus: eU,
              onBlur: lU,
              onKeyDown: UU => {
                "Tab" === UU.key && !UU.shiftKey && nU.current && (UU.preventDefault(), nU.current.focus())
              },
              onClick: eU,
              children: oU
            }), TU && (0, ZU.createPortal)((0, pU.jsxs)("span", {
              ref: MU,
              id: FU,
              className: "DocsTypePopover",
              role: "tooltip",
              style: PU ? {
                left: PU.left,
                top: PU.top,
                maxWidth: Yo
              } : {
                visibility: "hidden"
              },
              onMouseEnter: eU,
              onMouseLeave: lU,
              onFocus: eU,
              onBlur: lU,
              children: [(0, pU.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, pU.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: oU
                }), DU && (0, pU.jsxs)(VU.b, {
                  ref: nU,
                  className: "DocsTypePopoverLink",
                  to: SU(RU, tU(DU)),
                  onClick: () => {
                    hU(!1)
                  },
                  onKeyDown: UU => {
                    if ("Tab" === UU.key) {
                      var oU;
                      if (UU.preventDefault(), UU.shiftKey || !kU.current || ! function(UU, oU) {
                          const yU = [...document.querySelectorAll(Po.b)],
                            qU = yU.slice(yU.indexOf(UU) + 1).find((UU => UU.getClientRects().length > 0 && !(null !== oU && void 0 !== oU && oU.contains(UU))));
                          return null === qU || void 0 === qU || qU.focus(), void 0 !== qU
                        }(kU.current, MU.current)) null === (oU = kU.current) || void 0 === oU || oU.focus();
                      UU.shiftKey || hU(!1)
                    }
                  },
                  children: [tU(DU).title, (0, pU.jsx)(CU, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, pU.jsx)(rU, {
                lang: "ts",
                code: yU,
                compact: !0
              })]
            }), null !== KU && void 0 !== KU ? KU : document.body)]
          })
        }
        var bo = yU(224),
          xo = yU(6265),
          No = yU(6270),
          zo = yU(6277);
        const vo = {
          progressBar: {
            Hq: 30,
            bq: .075,
            xq: 5,
            Nq: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            zq: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            tq: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            gq: !0,
            scale: 3,
            rotation: 15,
            Lq: !1
          },
          gravityBar: {
            Hq: 30,
            Bq: .25,
            jq: 3,
            Sq: .8,
            gravity: 1,
            dq: 1.5,
            uq: 8,
            Xq: 4,
            Nq: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Wq: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            iq: 5,
            fq: 1200,
            UR: .15,
            oR: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var to = yU(390),
          go = yU(2411);

        function Lo(UU) {
          return UU.startsWith("fa-")
        }
        const Io = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Bo = {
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

        function jo(UU) {
          return "string" === typeof UU ? "text" : "entityName" in UU || "translationKey" in UU ? "other" : (0, to.Gb)(UU) ? "progressBar" : (0, to.Db)(UU) ? "keyBinding" : "icon" in UU ? "icon" : "str" in UU && "string" === typeof UU.str ? "text" : "other"
        }
        const So = [{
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
          uo = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...So],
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
                options: go.h
              },
              isRequired: !0
            }, ...So],
            other: []
          };

        function Xo(UU) {
          return "string" === typeof UU ? {
            str: UU
          } : UU
        }

        function Eo(UU, oU) {
          let yU = Xo(UU);
          for (const qU of oU) yU = yU && "object" === typeof yU ? yU[qU] : void 0;
          return yU
        }

        function Wo(UU, oU, yU) {
          const qU = (UU, RU) => {
            var DU;
            const VU = oU[RU],
              kU = {
                ...UU
              };
            if (RU === oU.length - 1) return void 0 === yU ? delete kU[VU] : kU[VU] = yU, kU;
            const MU = qU(null !== (DU = UU[VU]) && void 0 !== DU ? DU : {}, RU + 1);
            return 0 === Object.keys(MU).length ? delete kU[VU] : kU[VU] = MU, kU
          };
          return function(UU) {
            const oU = Object.keys(UU);
            return "string" === typeof UU.str && 1 === oU.length ? UU.str : UU
          }(qU(Xo(UU), 0))
        }

        function co(UU, oU) {
          const yU = jo(UU),
            qU = uo[yU].find((UU => UU.path.join(".") === oU.join("."))),
            RU = null !== qU && void 0 !== qU && qU.isRequired && "other" !== yU ? Eo(Bo[yU], oU) : void 0;
          return Wo(UU, oU, RU)
        }

        function io(UU) {
          switch (jo(UU)) {
            case "text":
              return String(Eo(UU, ["str"]));
            case "icon":
              return String(Eo(UU, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Eo(UU,["progress"])))}%`;
            case "keyBinding":
              return String(Eo(UU, ["action"]));
            case "other":
              return JSON.stringify(UU)
          }
        }
        const fo = /^[A-Za-z_$][\w$]*$/;

        function Uy(UU) {
          if (Array.isArray(UU)) return `[${UU.map(Uy).join(", ")}]`;
          if (UU && "object" === typeof UU) {
            const oU = Object.entries(UU).map((UU => {
              let [oU, yU] = UU;
              return `${fo.test(oU)?oU:JSON.stringify(oU)}: ${Uy(yU)}`
            }));
            return 0 === oU.length ? "{}" : `{ ${oU.join(", ")} }`
          }
          return JSON.stringify(UU)
        }

        function oy(UU) {
          const oU = UU.map(Uy),
            yU = `[${oU.join(", ")}]`;
          return yU.length <= 60 ? yU : `[\n${oU.map((UU=>`    ${UU},`)).join("\n")}\n]`
        }
        const yy = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function qy(UU) {
          let oU = "";
          for (let RU = 0; RU < UU.length; RU++) {
            const DU = UU[RU];
            if ("\\" === DU) {
              var yU;
              const qU = null !== (yU = UU[RU + 1]) && void 0 !== yU ? yU : "";
              oU += "'" === qU ? "'" : DU + qU, RU++
            } else if ('"' === DU) oU += '\\"';
            else {
              var qU;
              oU += null !== (qU = yy[DU]) && void 0 !== qU ? qU : DU
            }
          }
          return `"${oU}"`
        }

        function Ry(UU) {
          if ("string" === typeof UU) return !0;
          if (!UU || "object" !== typeof UU || Array.isArray(UU)) return !1;
          const oU = UU;
          return "ProgressBar" === oU.type ? "number" === typeof oU.progress : "StyledKeyBinding" === oU.type ? go.h.includes(oU.action) : "string" === typeof oU.icon || "string" === typeof oU.str || "string" === typeof oU.entityName || "string" === typeof oU.translationKey
        }

        function Dy(UU) {
          let oU;
          try {
            oU = function(UU) {
              let oU = "",
                yU = "",
                qU = 0;
              const RU = () => {
                oU += yU.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), yU = ""
              };
              for (; qU < UU.length;) {
                const DU = UU.slice(qU).search(/["'`]|\/\//);
                if (-1 === DU) {
                  yU += UU.slice(qU);
                  break
                }
                yU += UU.slice(qU, qU + DU);
                const VU = qU + DU,
                  kU = UU[VU];
                if ("/" === kU) {
                  const oU = UU.indexOf("\n", VU);
                  qU = -1 === oU ? UU.length : oU;
                  continue
                }
                if (RU(), "`" === kU) throw new Error("Use quotes rather than template strings.");
                let MU = VU + 1;
                for (; MU < UU.length && UU[MU] !== kU;) MU += "\\" === UU[MU] ? 2 : 1;
                if (MU >= UU.length) throw new Error("A string is missing its closing quote.");
                const ZU = UU.slice(VU + 1, MU);
                oU += qy(ZU), qU = MU + 1
              }
              return RU(), JSON.parse(oU)
            }(UU.trim())
          } catch (qU) {
            return {
              parts: null,
              error: qU instanceof SyntaxError ? "This isn't a valid array yet." : qU.message
            }
          }
          if (!Array.isArray(oU)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const yU = oU.findIndex((UU => !Ry(UU)));
          return -1 !== yU ? {
            parts: null,
            error: `Part ${yU+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: oU,
            error: null
          }
        }
        const Vy = 1 / bo.f.clientTicksPerSecond,
          ky = 700,
          My = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Zy = {
            progressBar: vo.progressBar.zq,
            timedClick: vo.timedClick.icon,
            gravityBar: vo.gravityBar.icon,
            precisionBar: vo.precisionBar.icon,
            rhythmClick: vo.rhythmClick.icon
          };

        function ny(UU) {
          let {
            type: oU
          } = UU;
          const [yU, RU] = (0, qU.useState)("ready"), [VU, kU] = (0, qU.useState)(1), [MU, ZU] = (0, qU.useState)(!0), nU = (0, qU.useRef)(null), TU = (0, qU.useRef)(null), hU = (0, qU.useRef)(null), PU = (0, qU.useRef)(new Set), mU = (0, qU.useRef)(!1), wU = Zy[oU], KU = (0, qU.useMemo)((() => ({
            getState: () => {
              var UU, oU;
              return null !== (UU = null === (oU = hU.current) || void 0 === oU ? void 0 : oU.getState()) && void 0 !== UU ? UU : My
            },
            onFrame: UU => (PU.current.add(UU), () => {
              PU.current.delete(UU)
            })
          })), []);
          (0, qU.useEffect)((() => {
            const UU = nU.current,
              oU = TU.current;
            if (!UU || !oU) return;
            const yU = new ResizeObserver((() => {
              kU(UU.clientWidth / Math.max(1, oU.offsetWidth))
            }));
            return yU.observe(UU), () => {
              yU.disconnect()
            }
          }), []), (0, qU.useEffect)((() => {
            var UU;
            if ("playing" !== yU) return;
            let qU = !1;
            const DU = new zo.g[oU](vo[oU], (UU => {
              qU = !0, ZU(!1), RU(UU ? "succeeded" : "failed")
            }), (() => {}));
            hU.current = DU;
            let VU = 0,
              kU = performance.now(),
              MU = requestAnimationFrame((function UU(oU) {
                for (VU += Math.min(.25, (oU - kU) / 1e3), kU = oU; VU >= Vy && !qU;) VU -= Vy, DU.handleTick(Vy);
                for (const yU of PU.current) yU();
                qU || (MU = requestAnimationFrame(UU))
              }));
            return null === (UU = nU.current) || void 0 === UU || UU.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(MU), DU.tearDown(), hU.current = null, mU.current = !1
            }
          }), [yU, oU]), (0, qU.useEffect)((() => {
            if (MU) return;
            const UU = setTimeout((() => {
              ZU(!0)
            }), ky);
            return () => {
              clearTimeout(UU)
            }
          }), [MU]);
          const FU = UU => {
            var oU;
            "playing" === yU && mU.current !== UU && (mU.current = UU, null === (oU = hU.current) || void 0 === oU || oU.handleMouseInput(UU))
          };
          return (0, pU.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, pU.jsxs)("div", {
              ref: nU,
              className: DU()("DocsQteStage", {
                Playing: "playing" === yU
              }),
              tabIndex: "playing" === yU ? 0 : -1,
              role: "playing" === yU ? "button" : void 0,
              "aria-label": "playing" === yU ? `${oU} quick time event: click or press Space` : void 0,
              onPointerDown: UU => {
                0 === UU.button && FU(!0)
              },
              onPointerUp: () => {
                FU(!1)
              },
              onPointerLeave: () => {
                FU(!1)
              },
              onPointerCancel: () => {
                FU(!1)
              },
              onKeyDown: UU => {
                "playing" !== yU || " " !== UU.key && "Enter" !== UU.key || (UU.preventDefault(), FU(!0))
              },
              onKeyUp: UU => {
                "playing" !== yU || " " !== UU.key && "Enter" !== UU.key || FU(!1)
              },
              children: [(0, pU.jsx)("div", {
                ref: TU,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${VU})`
                },
                children: "playing" === yU && (0, pU.jsx)(No.c.Provider, {
                  value: KU,
                  children: (0, pU.jsx)(xo.b, {
                    qte: {
                      type: oU,
                      parameters: vo[oU]
                    }
                  })
                })
              }), "playing" !== yU && (0, pU.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== yU && (0, pU.jsxs)("div", {
                  className: DU()("DocsQteResult", "succeeded" === yU ? "Succeeded" : "Failed"),
                  children: [(0, pU.jsx)(CU, {
                    name: "succeeded" === yU ? "check" : "cross",
                    isTinted: !0
                  }), (0, pU.jsx)("span", {
                    children: "succeeded" === yU ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, pU.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !MU,
                  onClick: () => {
                    RU("playing")
                  },
                  children: [(0, pU.jsx)(CU, {
                    name: "ready" === yU ? "play" : "replay"
                  }), (0, pU.jsx)("span", {
                    children: "ready" === yU ? `Try ${oU}` : "Play again"
                  })]
                })]
              })]
            }), wU && !Lo(wU) && (0, pU.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, pU.jsx)("code", {
                children: wU
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Ty(UU) {
          let {
            level: oU,
            text: yU,
            anchor: qU,
            className: RU
          } = UU;
          const VU = `h${Math.min(oU,6)}`;
          return (0, pU.jsxs)(VU, {
                id: qU,
                className: DU()("DocsHeading", RU),
                children: [(0, pU.jsx)(ao, {
                      text: yU
                    }), (0, pU.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${qU}`,
                        "aria-label": `Link to ${yU.replace(/`/g,"")}`,children:"#"})]})}function hy(UU){let{items:oU,ordered:yU}=UU;const qU=yU?"ol":"ul";return(0,pU.jsx)(qU,{className:"DocsList",children:oU.map(((UU,oU)=>(0,pU.jsxs)("li",{children:[(0,pU.jsx)(ao,{text:UU.text}),UU.children.length>0&&(0,pU.jsx)(hy,{items:UU.children,ordered:yU})]},oU)))})}function Py(UU){const oU=UU[0],yU="paragraph"===(null===oU||void 0===oU?void 0:oU.kind)?oU.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(yU)?"warning":/^\*\*(tip|prefer)/.test(yU)?"tip":"note"}function py(UU){let{block:oU}=UU;switch(oU.kind){case"heading":return(0,pU.jsx)(Ty,{level:oU.level,text:oU.text,anchor:oU.anchor});case"paragraph":return(0,pU.jsx)("p",{children:(0,pU.jsx)(ao,{text:oU.text})});case"code":{const UU="ts"===oU.lang?function(UU){const oU=UU.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return oU&&Object.hasOwn(vo,oU[1])?oU[1]:null}(oU.code):null;return(0,pU.jsxs)(pU.Fragment,{children:[(0,pU.jsx)(rU,{code:oU.code,lang:oU.lang}),UU&&(0,pU.jsx)(ny,{type:UU})]})}case"table":return(0,pU.jsx)("div",{className:"DocsTableScroll",children:(0,pU.jsxs)("table",{className:"DocsTable",children:[(0,pU.jsx)("thead",{children:(0,pU.jsx)("tr",{children:oU.header.map(((UU,oU)=>(0,pU.jsx)("th",{children:(0,pU.jsx)(ao,{text:UU})},oU)))})}),(0,pU.jsx)("tbody",{children:oU.rows.map(((UU,oU)=>(0,pU.jsx)("tr",{children:UU.map(((UU,oU)=>(0,pU.jsx)("td",{children:(0,pU.jsx)(ao,{text:UU})},oU)))},oU)))})]})});case"list":return(0,pU.jsx)(hy,{items:oU.items,ordered:oU.ordered});case"quote":return(0,pU.jsx)("aside",{className:DU()("DocsCallout",Py(oU.blocks)),children:(0,pU.jsx)(my,{blocks:oU.blocks})});case"rule":return(0,pU.jsx)("hr",{className:"DocsRule"})}}function my(UU){let{blocks:oU}=UU;return(0,pU.jsx)(pU.Fragment,{children:oU.map(((UU,oU)=>(0,pU.jsx)(py,{block:UU},oU)))})}var Cy=yU(6245),wy=yU(6247);function Ky(UU){return"blocks"===UU||"items"===UU}const Fy=new Map;function ey(UU){let oU=Fy.get(UU);return oU||(oU=function(UU){const oU={entries:[],legend:[],notes:[],examples:[]};let yU=!1;for(const DU of UU.split(/\r?\n/).slice(1)){if(DU.startsWith("#")){const UU=DU.replace(/^# ?/,""),qU=UU.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);qU?oU.legend.push({code:qU[1],meaning:qU[2],usage:qU[3].trim()}):/^Examples:/.test(UU.trim())?yU=!0:yU&&UU.trim()?oU.examples.push(UU.trim()):UU.trim()&&!/^\s/.test(UU)&&oU.notes.push(UU.trim());continue}const UU=DU.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var qU,RU;UU&&oU.entries.push({name:UU[1],variants:null!==(qU=null===(RU=UU[2])||void 0===RU?void 0:RU.split(","))&&void 0!==qU?qU:[]})}return oU}("blocks"===UU?Cy:wy),Fy.set(UU,oU)),oU}function ly(UU){let{className:oU,value:yU,placeholder:qU,label:RU,onChange:DU,count:VU,children:kU}=UU;return(0,pU.jsxs)("div",{className:oU,children:[(0,pU.jsx)(CU,{name:"magnifying-glass"}),(0,pU.jsx)("input",{type:"search",value:yU,placeholder:qU,"aria-label":RU,onChange:UU=>{DU(UU.target.value)}}),kU,VU&&(0,pU.jsxs)("span",{className:"DocsFilterCount",children:[VU.visible," of ",VU.total]})]})}var sy=yU(1721);function ry(UU){const oU=UU.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return oU?oU[2]:null}function ay(UU){return"paragraph"===UU.kind&&""===UU.text.trim()}function Oy(UU){const oU={name:UU.heading.text,description:[],params:[],returns:null};let yU="description";for(const RU of UU.blocks)if(!ay(RU))if("heading"===RU.kind&&/^Parameters:?$/.test(RU.text))yU="params";else if("heading"===RU.kind&&/^Returns:?$/.test(RU.text))yU="returns",oU.returns={type:"",description:[]};else if("params"!==yU||"table"!==RU.kind){if("returns"===yU&&"paragraph"===RU.kind&&""===oU.returns.type){const UU=ry(RU.text);if(null!==UU){oU.returns.type=UU.replaceAll("\\|","|");continue}}"returns"===yU?oU.returns.description.push(RU):oU.description.push(RU)}else for(const[UU,yU,DU]of RU.rows){var qU;oU.params.push({name:UU,type:null!==(qU=ry(yU))&&void 0!==qU?qU:yU,description:null!==DU&&void 0!==DU?DU:""})}return oU}const Jy=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Gy(UU){return UU.filter((UU=>!ay(UU)))}const Yy=/^[\w][\w .'&!:()-]*$/,Qy=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Ay(UU){var oU;if("code"===UU.kind&&"text"===UU.lang){const oU=UU.code.split("\n").map((UU=>UU.trim())).filter(Boolean);return oU.length>0&&oU.every((UU=>Yy.test(UU)))?oU.map((UU=>({name:UU}))):null}return"paragraph"===UU.kind&&Qy.test(UU.text.trim())?[...UU.text.matchAll(/`([ ^ `]+)` / g)].flatMap((UU => UU[1].split(/,\s*/).map((UU => ({
                              name: UU.trim()
                            }))))): "table" === UU.kind && null !== (oU = UU.header[0]) && void 0 !== oU && oU.startsWith("Song") ? UU.rows.map((UU => {
                              let [oU, yU] = UU;
                              return {
                                name: oU.replace(/`/g, ""),
                                caption: yU
                              }
                            })) : null
                          }

                          function Hy(UU) {
                            const oU = [];
                            for (const yU of UU) {
                              const UU = Ay(yU),
                                qU = oU.at(-1),
                                RU = "table" === yU.kind;
                              UU ? "names" === (null === qU || void 0 === qU ? void 0 : qU.kind) && qU.isSongs === RU ? qU.names.push(...UU) : oU.push({
                                kind: "names",
                                names: UU,
                                isSongs: RU
                              }) : oU.push({
                                kind: "block",
                                block: yU
                              })
                            }
                            return oU
                          }
                          const by = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function xy(UU, oU) {
                            return `${by[UU]}-${(0,aU.p)(oU)}`
                          }
                          const Ny = new WeakMap;

                          function zy(UU, oU, yU) {
                            let qU = Ny.get(oU);
                            if (!qU) {
                              qU = new Map;
                              const yU = new Set;
                              for (const RU of (0, aU.q)(oU)) {
                                const oU = Hy(Gy(RU.blocks)).map((oU => {
                                  if ("block" === oU.kind) return oU;
                                  return {
                                    kind: "names",
                                    names: oU.names.map((oU => {
                                      var qU, DU;
                                      const VU = xy(UU, oU.name);
                                      let kU = VU;
                                      for (let UU = 2; yU.has(kU); UU++) kU = `${VU}-${UU}`;
                                      return yU.add(kU), {
                                        ...oU,
                                        anchor: kU,
                                        heading: null !== (qU = null === (DU = RU.heading) || void 0 === DU ? void 0 : DU.text) && void 0 !== qU ? qU : ""
                                      }
                                    })),
                                    isSongs: oU.isSongs
                                  }
                                }));
                                qU.set(RU.blocks, oU)
                              }
                              Ny.set(oU, qU)
                            }
                            const RU = qU.get(yU);
                            if (!RU) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return RU
                          }
                          const vy = "/textures/docs/skinPreviews",
                            ty = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var gy = yU(3347),
                            Ly = yU(3363);

                          function Iy(UU) {
                            return Object.hasOwn(gy.h, UU) ? gy.h[UU] : null
                          }
                          const By = {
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
                            blendMode: Ly.f.Standard
                          };

                          function jy(UU, oU, yU) {
                            return oU + (yU - oU) * UU()
                          }

                          function Sy(UU, oU, yU) {
                            return UU + (oU - UU) * yU
                          }

                          function dy(UU) {
                            return UU.length > 0 && "timeFraction" in UU[0]
                          }

                          function uy(UU, oU) {
                            if (0 === UU.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!dy(UU.colorGradients)) {
                              const yU = UU.colorGradients,
                                {
                                  color: qU
                                } = yU[Math.floor(oU() * yU.length) % yU.length];
                              return [{
                                at: 0,
                                colour: [qU[0] / 255, qU[1] / 255, qU[2] / 255, 1]
                              }]
                            }
                            return [...UU.colorGradients].sort(((UU, oU) => UU.timeFraction - oU.timeFraction)).map((UU => {
                              var yU, qU, RU;
                              const DU = UU.minColor,
                                VU = null !== (yU = UU.maxColor) && void 0 !== yU ? yU : DU,
                                kU = oU(),
                                MU = [Sy(DU[0], VU[0], kU) / 255, Sy(DU[1], VU[1], kU) / 255, Sy(DU[2], VU[2], kU) / 255, Sy(null !== (qU = DU[3]) && void 0 !== qU ? qU : 1, null !== (RU = VU[3]) && void 0 !== RU ? RU : 1, kU)];
                              return {
                                at: UU.timeFraction,
                                colour: MU
                              }
                            }))
                          }

                          function Xy(UU, oU, yU, qU) {
                            const RU = jy(qU, UU.minEmitPower, UU.maxEmitPower),
                              DU = oU => jy(qU, Math.min(UU.dir1[oU], UU.dir2[oU]), Math.max(UU.dir1[oU], UU.dir2[oU])) * RU,
                              VU = [...UU.velocityGradients].sort(((UU, oU) => UU.timeFraction - oU.timeFraction)).map((UU => ({
                                at: UU.timeFraction,
                                factor: jy(qU, UU.factor, UU.factor2)
                              })));
                            return {
                              pos: [jy(qU, oU[0], yU[0]), jy(qU, oU[1], yU[1]), jy(qU, oU[2], yU[2])],
                              dir: [DU(0), DU(1), DU(2)],
                              age: 0,
                              life: jy(qU, UU.minLifeTime, UU.maxLifeTime),
                              size: jy(qU, UU.minSize, UU.maxSize),
                              colours: uy(UU, qU),
                              velocityFactors: VU
                            }
                          }

                          function Ey(UU, oU, yU, qU) {
                            if (oU < UU[0].at) return yU(Math.min(1, UU.length - 1));
                            for (let RU = 0; RU < UU.length - 1; RU++)
                              if (oU <= UU[RU + 1].at) {
                                const DU = UU[RU + 1].at - UU[RU].at;
                                return qU(yU(RU), yU(RU + 1), DU > 0 ? (oU - UU[RU].at) / DU : 1)
                              } return yU(UU.length - 1)
                          }

                          function Wy(UU) {
                            return Ey(UU.colours, UU.age / UU.life, (oU => UU.colours[oU].colour), ((UU, oU, yU) => [Sy(UU[0], oU[0], yU), Sy(UU[1], oU[1], yU), Sy(UU[2], oU[2], yU), Sy(UU[3], oU[3], yU)]))
                          }

                          function cy(UU, oU, yU) {
                            if (UU.age += yU, UU.age >= UU.life) return !1;
                            const qU = function(UU) {
                              return 0 === UU.velocityFactors.length ? 1 : Ey(UU.velocityFactors, UU.age / UU.life, (oU => UU.velocityFactors[oU].factor), Sy)
                            }(UU) * yU;
                            for (let DU = 0; DU < 3; DU++) {
                              var RU;
                              UU.pos[DU] += UU.dir[DU] * qU, UU.dir[DU] += (null !== (RU = oU[DU]) && void 0 !== RU ? RU : 0) * yU
                            }
                            return !0
                          }

                          function iy(UU) {
                            return String(Math.round(1e6 * UU) / 1e6)
                          }

                          function fy(UU) {
                            return `[${UU.map(iy).join(", ")}]`
                          }

                          function Uq(UU, oU) {
                            const yU = `${oU}    `;
                            return `[\n${(dy(UU)?UU.map((UU=>{const oU=[`${yU}    timeFraction: ${iy(UU.timeFraction)},`,`${yU}    minColor: ${fy(UU.minColor)},`];return UU.maxColor&&oU.push(`${yU}    maxColor: ${fy(UU.maxColor)},`),`${yU}{\n${oU.join("\n")}\n${yU}},`})):UU.map((UU=>`
                            $ {
                              yU
                            } {
                              color: $ {
                                fy(UU.color)
                              }
                            }, `))).join("\n")}\n${oU}]`
                          }
                          const oq = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            yq = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const qq = .6;

                          function Rq(UU, oU) {
                            return `${oU?"song":"sound"}:${UU}`
                          }
                          let Dq = {
                              track: null,
                              volume: qq
                            },
                            Vq = null,
                            kq = 0,
                            Mq = 0;
                          const Zq = new Set;

                          function nq(UU) {
                            Dq = {
                              ...Dq,
                              ...UU
                            }, Zq.forEach((UU => {
                              UU()
                            }))
                          }

                          function Tq(UU) {
                            Dq.track && nq({
                              track: {
                                ...Dq.track,
                                ...UU
                              }
                            })
                          }

                          function hq(UU) {
                            const [oU, yU] = (0, qU.useState)((() => UU(Dq))), RU = (0, qU.useRef)(UU);
                            return RU.current = UU, (0, qU.useEffect)((() => {
                              const UU = () => {
                                yU((() => RU.current(Dq)))
                              };
                              return Zq.add(UU), UU(), () => {
                                Zq.delete(UU)
                              }
                            }), []), oU
                          }

                          function Pq() {
                            kq++;
                            const UU = Vq;
                            Vq = null, null === UU || void 0 === UU || UU.stop()
                          }

                          function pq(UU, oU) {
                            let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Pq();
                            const RU = kq,
                              {
                                track: DU
                              } = Dq,
                              VU = DU && DU.name === UU && DU.isSong === oU ? DU.duration : 0;
                            Mq = qU, nq({
                              track: {
                                name: UU,
                                isSong: oU,
                                status: "loading",
                                duration: VU
                              }
                            }), Promise.all([yU.e(280), yU.e(310)]).then((() => yU(43200))).then((yU => {
                              let {
                                playDocsSound: DU
                              } = yU;
                              RU === kq && (Vq = DU(UU, oU, Dq.volume, qU, {
                                onPlay: UU => {
                                  RU === kq && Tq({
                                    status: "playing",
                                    duration: UU
                                  })
                                },
                                onEnd: UU => {
                                  var oU, yU;
                                  RU === kq && (Vq = null, UU ? nq({
                                    track: null
                                  }) : (Mq = null !== (oU = null === (yU = Dq.track) || void 0 === yU ? void 0 : yU.duration) && void 0 !== oU ? oU : 0, Tq({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((oU => {
                              console.error(`Could not play docs sound ${UU}`, oU), RU === kq && nq({
                                track: null
                              })
                            }))
                          }

                          function mq() {
                            const {
                              track: UU
                            } = Dq;
                            if (!UU) return;
                            if ("playing" === UU.status && Vq) return Mq = Vq.SF(), Vq.pause(), void Tq({
                              status: "paused"
                            });
                            if ("loading" === UU.status) return Pq(), void Tq({
                              status: "paused"
                            });
                            if (Vq) return void Vq.resume();
                            const oU = UU.duration > 0 && Mq >= UU.duration - .05;
                            pq(UU.name, UU.isSong, oU ? 0 : Mq)
                          }

                          function Cq() {
                            var UU;
                            return Vq && "playing" === (null === (UU = Dq.track) || void 0 === UU ? void 0 : UU.status) ? Vq.SF() : Mq
                          }

                          function wq(UU) {
                            var oU;
                            null === (oU = Vq) || void 0 === oU || oU.setVolume(UU), nq({
                              volume: UU
                            })
                          }

                          function Kq() {
                            Pq(), Mq = 0, nq({
                              track: null
                            })
                          }
                          const Fq = (0, qU.createContext)(null);
                          let eq = null;

                          function lq() {
                            const [UU, oU] = (0, qU.useState)(null);
                            return (0, qU.useEffect)((() => {
                              let UU = !1;
                              return eq ??= Promise.all([yU.e(90), yU.e(94), yU.e(91), yU.e(95), yU.e(92), yU.e(93), yU.e(222), yU.e(39), yU.e(284)]).then((() => yU(43197))), eq.then((yU => {
                                UU || oU(yU)
                              }), (UU => {
                                console.error("Could not load the docs gallery's textures", UU), eq = null
                              })), () => {
                                UU = !0
                              }
                            }), []), UU
                          }
                          const sq = 24,
                            rq = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function aq(UU, oU) {
                            const yU = "skins" === UU ? function(UU, oU) {
                              const yU = ty.find((oU => UU.startsWith(oU.heading)));
                              return yU ? function(UU, oU) {
                                return `${UU}-${oU}`
                              }(yU.prefix, oU) : null
                            }(oU.heading, oU.name) : null;
                            return null === yU ? null : `${vy}/${yU}.webp`
                          }

                          function Oq(UU) {
                            let {
                              kind: oU,
                              entry: yU,
                              assets: RU,
                              renderedUrl: VU
                            } = UU;
                            const {
                              name: kU
                            } = yU, [MU, ZU] = (0, qU.useState)(!1);
                            if ("icons" === oU && Lo(kU)) return (0, pU.jsx)(sy.c, {
                              className: "DocsTileIcon",
                              name: kU
                            });
                            let nU = null;
                            var TU;
                            if ("icons" === oU) nU = null !== (TU = null === RU || void 0 === RU ? void 0 : RU.getIngameIconUrl(kU)) && void 0 !== TU ? TU : null;
                            else if ("particles" === oU) {
                              var hU, PU, mU;
                              nU = null !== (hU = null === RU || void 0 === RU ? void 0 : RU.getParticleTextureUrl(null !== (PU = null === (mU = Iy(kU)) || void 0 === mU ? void 0 : mU.texture) && void 0 !== PU ? PU : kU)) && void 0 !== hU ? hU : null
                            } else "skins" === oU && (nU = null !== VU && void 0 !== VU ? VU : rq.test(kU) ? `/textures/charSkins/previews/${kU}_preview.png` : null);
                            return !nU || MU ? (0, pU.jsx)(CU, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === oU ? "person" : "image"
                            }) : (0, pU.jsx)("img", {
                              className: DU()("DocsTileImage", {
                                Pixelated: "skins" !== oU
                              }),
                              src: nU,
                              srcSet: nU === VU ? `${nU} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${nU}`), ZU(!0)
                              }
                            })
                          }

                          function Jq(UU) {
                            let {
                              entry: oU,
                              isSong: yU
                            } = UU;
                            const qU = hq((UU => {
                                let {
                                  track: qU
                                } = UU;
                                return (null === qU || void 0 === qU ? void 0 : qU.name) === oU.name && qU.isSong === yU ? qU.status : null
                              })),
                              RU = null !== qU && "paused" !== qU;
                            return (0, pU.jsxs)("button", {
                              type: "button",
                              id: oU.anchor,
                              className: DU()("DocsSoundTile", {
                                Playing: RU
                              }),
                              "data-docs-track": Rq(oU.name, yU),
                              "aria-label": RU ? `Pause ${oU.name}` : `Play ${oU.name}`,
                              onClick: () => {
                                null !== qU ? mq() : pq(oU.name, yU)
                              },
                              children: [(0, pU.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, pU.jsx)(CU, {
                                  name: RU ? "pause" : "play"
                                })
                              }), (0, pU.jsx)("code", {
                                className: "DocsSoundName",
                                children: oU.name
                              }), oU.caption && (0, pU.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: oU.caption
                              })]
                            })
                          }

                          function Gq(UU) {
                            let {
                              kind: oU,
                              names: yU,
                              isSongs: RU
                            } = UU;
                            const VU = lq(),
                              [kU, MU] = KU(),
                              ZU = !1 === (null === kU || void 0 === kU ? void 0 : kU.failed) ? kU.text : null,
                              nU = (0, qU.useContext)(Fq),
                              [TU, hU] = (0, qU.useState)(""),
                              PU = TU.trim().toLowerCase(),
                              mU = PU ? yU.filter((UU => UU.name.toLowerCase().includes(PU))) : yU;
                            return (0, pU.jsxs)("div", {
                              className: "DocsGallery",
                              children: [yU.length > sq && (0, pU.jsx)(ly, {
                                className: "DocsGalleryFilter",
                                value: TU,
                                placeholder: `Filter ${yU.length} names\u2026`,
                                label: "Filter names",
                                onChange: hU,
                                count: PU ? {
                                  visible: mU.length,
                                  total: yU.length
                                } : null
                              }), (0, pU.jsx)("div", {
                                className: DU()("DocsGalleryGrid", `Kind-${oU}`, {
                                  Songs: RU
                                }),
                                children: mU.map((UU => {
                                  if ("sounds" === oU) return (0, pU.jsx)(Jq, {
                                    entry: UU,
                                    isSong: RU
                                  }, UU.anchor);
                                  if (nU && "particles" === oU && Iy(UU.name)) return (0, pU.jsxs)("button", {
                                    type: "button",
                                    id: UU.anchor,
                                    className: DU()("DocsTile Previewable", {
                                      Copied: ZU === UU.name
                                    }),
                                    title: `Play "${UU.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      nU(UU.name), MU(UU.name)
                                    },
                                    children: [(0, pU.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, pU.jsx)(Oq, {
                                        kind: oU,
                                        entry: UU,
                                        assets: VU,
                                        renderedUrl: null
                                      }), (0, pU.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, pU.jsx)(CU, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, pU.jsx)("span", {
                                      className: "DocsTileName",
                                      children: ZU === UU.name ? "Copied!" : UU.name
                                    })]
                                  }, UU.anchor);
                                  const yU = aq(oU, UU);
                                  return (0, pU.jsxs)("button", {
                                    type: "button",
                                    id: UU.anchor,
                                    className: DU()("DocsTile", {
                                      Copied: ZU === UU.name
                                    }),
                                    title: `Copy "${UU.name}"`,
                                    onClick: () => {
                                      MU(UU.name)
                                    },
                                    children: [(0, pU.jsx)("span", {
                                      className: DU()("DocsTilePreview", {
                                        Rendered: null !== yU
                                      }),
                                      children: (0, pU.jsx)(Oq, {
                                        kind: oU,
                                        entry: UU,
                                        assets: VU,
                                        renderedUrl: yU
                                      })
                                    }), (0, pU.jsx)("span", {
                                      className: "DocsTileName",
                                      children: ZU === UU.name ? "Copied!" : UU.name
                                    })]
                                  }, UU.anchor)
                                }))
                              })]
                            })
                          }

                          function Yq(UU) {
                            let {
                              kind: oU,
                              content: yU,
                              blocks: qU
                            } = UU;
                            return (0, pU.jsx)(pU.Fragment, {
                              children: zy(oU, yU, qU).map(((UU, yU) => "block" === UU.kind ? (0, pU.jsx)(py, {
                                block: UU.block
                              }, yU) : (0, pU.jsx)(Gq, {
                                kind: oU,
                                names: UU.names,
                                isSongs: UU.isSongs
                              }, yU)))
                            })
                          }
                          const Qq = [{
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

                          function Aq(UU) {
                            let {
                              cards: oU = Qq,
                              label: yU = "Start here"
                            } = UU;
                            const RU = (0, qU.useContext)(po);
                            return (0, pU.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": yU,
                              children: oU.map((UU => {
                                let {
                                  pageId: oU,
                                  countNoun: yU
                                } = UU;
                                const qU = tU(oU);
                                return (0, pU.jsxs)(VU.b, {
                                  to: SU(RU, qU),
                                  className: "DocsLandingCard",
                                  children: [(0, pU.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, pU.jsx)(CU, {
                                      name: qU.icon
                                    })
                                  }), (0, pU.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: qU.title
                                  }), (0, pU.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: qU.summary
                                  }), yU && (0, pU.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [LU(qU).sections.length, " ", yU]
                                  })]
                                }, oU)
                              }))
                            })
                          }
                          const Hq = 240;

                          function bq(UU) {
                            let {
                              faces: oU
                            } = UU;
                            return (0, pU.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, pU.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${oU.top}")`
                                }
                              }), (0, pU.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${oU.left}")`
                                }
                              }), (0, pU.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${oU.right}")`
                                }
                              })]
                            })
                          }

                          function xq(UU) {
                            let {
                              src: oU
                            } = UU;
                            const [yU, RU] = (0, qU.useState)(!1);
                            return yU ? null : (0, pU.jsx)("img", {
                              src: oU,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${oU}`), RU(!0)
                              }
                            })
                          }

                          function Nq(UU) {
                            let {
                              kind: oU
                            } = UU;
                            const yU = ey(oU),
                              RU = lq(),
                              VU = (0, kU.s)(),
                              [MU, ZU] = (0, qU.useState)(""),
                              [nU, TU] = (0, qU.useState)(null),
                              [hU, PU] = (0, qU.useState)(Hq),
                              [mU, wU] = (0, qU.useState)(null),
                              KU = (0, qU.useRef)(null),
                              eU = MU.trim().toLowerCase();
                            (0, qU.useEffect)((() => {
                              const UU = (0, aU.o)(VU.hash),
                                qU = yU.entries.find((yU => xy(oU, yU.name) === UU));
                              if (qU) KU.current = qU.name, ZU(qU.name), TU(null), wU(qU.name);
                              else if (null !== KU.current) {
                                const UU = KU.current;
                                KU.current = null, ZU((oU => oU === UU ? "" : oU)), wU(null)
                              }
                            }), [yU, oU, VU.hash, VU.key]), (0, qU.useEffect)((() => {
                              var UU;
                              null !== mU && (null === (UU = document.getElementById(xy(oU, mU))) || void 0 === UU || UU.scrollIntoView({
                                block: "center"
                              }))
                            }), [oU, mU]);
                            const lU = yU.entries.filter((UU => (!eU || UU.name.toLowerCase().includes(eU)) && (!nU || UU.variants.includes(nU))));
                            return (0, pU.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [yU.notes.length > 0 && (0, pU.jsx)("div", {
                                className: "DocsProse",
                                children: yU.notes.map((UU => (0, pU.jsx)("p", {
                                  children: UU
                                }, UU)))
                              }), yU.legend.length > 0 && (0, pU.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, pU.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, pU.jsx)("thead", {
                                    children: (0, pU.jsxs)("tr", {
                                      children: [(0, pU.jsx)("th", {
                                        children: "Code"
                                      }), (0, pU.jsx)("th", {
                                        children: "Variant"
                                      }), (0, pU.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, pU.jsx)("tbody", {
                                    children: yU.legend.map((UU => (0, pU.jsxs)("tr", {
                                      children: [(0, pU.jsx)("td", {
                                        children: (0, pU.jsx)("button", {
                                          type: "button",
                                          className: DU()("DocsVariantChip", {
                                            Active: nU === UU.code
                                          }),
                                          "aria-pressed": nU === UU.code,
                                          title: `Show only ${oU} with ${UU.meaning} variants`,
                                          onClick: () => {
                                            TU(nU === UU.code ? null : UU.code)
                                          },
                                          children: UU.code
                                        })
                                      }), (0, pU.jsx)("td", {
                                        children: UU.meaning
                                      }), (0, pU.jsx)("td", {
                                        children: (0, pU.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: UU.usage
                                        })
                                      })]
                                    }, UU.code)))
                                  })]
                                })
                              }), yU.examples.length > 0 && (0, pU.jsx)(rU, {
                                lang: "text",
                                code: yU.examples.join("\n")
                              }), (0, pU.jsx)(ly, {
                                className: "DocsFilterBar",
                                value: MU,
                                placeholder: `Search ${yU.entries.length} ${oU}\u2026`,
                                label: `Search ${oU}`,
                                onChange: UU => {
                                  ZU(UU), PU(Hq)
                                },
                                count: eU || nU ? {
                                  visible: lU.length,
                                  total: yU.entries.length
                                } : null,
                                children: nU && (0, pU.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    TU(null)
                                  },
                                  children: [nU, " ", (0, pU.jsx)(CU, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, pU.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: lU.slice(0, hU).map((UU => {
                                  const yU = "blocks" === oU ? null === RU || void 0 === RU ? void 0 : RU.getBlockFaces(UU.name) : null,
                                    qU = RU && !yU ? RU.getItemTextureUrl(UU.name) : null;
                                  return (0, pU.jsxs)("div", {
                                    id: xy(oU, UU.name),
                                    className: DU()("DocsCatalogueTile", {
                                      Linked: UU.name === mU
                                    }),
                                    children: [(0, pU.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [yU && (0, pU.jsx)(bq, {
                                        faces: yU
                                      }), qU && (0, pU.jsx)(xq, {
                                        src: qU
                                      })]
                                    }), (0, pU.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: UU.name
                                    }), UU.variants.length > 0 && (0, pU.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: UU.variants.map((UU => (0, pU.jsx)("span", {
                                        children: UU
                                      }, UU)))
                                    }), (0, pU.jsx)(FU, {
                                      text: UU.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, UU.name)
                                }))
                              }), lU.length > hU && (0, pU.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  PU(lU.length)
                                },
                                children: ["Show all ", lU.length]
                              }), 0 === lU.length && (0, pU.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", oU, " match."]
                              })]
                            })
                          }
                          var zq = yU(6320),
                            vq = yU(1940);
                          const tq = .95 * zq.d;

                          function gq(UU) {
                            return /^\s*```/.test(UU)
                          }

                          function Lq(UU, oU) {
                            const yU = [
                              []
                            ];
                            let qU = !1;
                            for (const RU of UU.split("\n")) !qU && oU(RU) && yU.at(-1).length > 0 && yU.push([]), gq(RU) && (qU = !qU), yU.at(-1).push(RU);
                            return yU.map((UU => UU.join("\n").trim())).filter(Boolean)
                          }

                          function Iq(UU, oU) {
                            const yU = `${"#".repeat(oU)} `,
                              qU = [];
                            let RU = !1;
                            for (const DU of UU.split("\n")) gq(DU) ? RU = !RU : !RU && DU.startsWith(yU) && qU.push(DU.slice(yU.length).trim());
                            return qU
                          }

                          function Bq(UU) {
                            return UU.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class jq {
                            constructor(UU, oU) {
                              this.origin = oU, this.pages = void 0, this.partPaths = new Map;
                              const yU = UU.map((UU => {
                                const oU = oU => this.resolveLinks(UU, oU).length,
                                  yU = function(UU, oU) {
                                    const yU = UU.map((UU => oU(UU.markdown) + 2)),
                                      qU = yU.reduce(((UU, oU) => UU + oU), 0),
                                      RU = qU / Math.ceil(qU / tq),
                                      DU = [];
                                    let VU = 0;
                                    return UU.forEach(((UU, oU) => {
                                      const qU = yU[oU];
                                      (0 === DU.length || VU + qU > tq || VU + qU / 2 > RU) && (DU.push([]), VU = 0), DU.at(-1).push(UU), VU += qU
                                    })), DU
                                  }(function(UU, oU) {
                                    return Lq(UU, (UU => UU.startsWith("## "))).flatMap((UU => {
                                      var yU;
                                      const qU = null !== (yU = Iq(UU, 2)[0]) && void 0 !== yU ? yU : "";
                                      if (oU(UU) <= tq) return [{
                                        markdown: UU,
                                        section: qU
                                      }];
                                      let RU = !1,
                                        DU = "";
                                      return Lq(UU, (UU => {
                                        const oU = RU && "" !== UU.trim();
                                        return RU = "" === UU.trim(), oU
                                      })).map((UU => {
                                        var oU;
                                        const yU = Iq(UU, 3),
                                          RU = UU.startsWith("### ") ? yU[0] : DU;
                                        return DU = null !== (oU = yU.at(-1)) && void 0 !== oU ? oU : DU, {
                                          markdown: UU,
                                          section: qU || RU
                                        }
                                      }))
                                    }))
                                  }(Bq(UU), oU), oU);
                                return {
                                  page: UU,
                                  groups: yU.length > 1 ? yU : []
                                }
                              }));
                              for (const {
                                  page: qU,
                                  groups: RU
                                }
                                of yU) RU.forEach(((UU, oU) => {
                                const yU = (0, zq.v)(qU.slug, oU);
                                for (const RU of UU.flatMap((UU => [...Iq(UU.markdown, 2), ...Iq(UU.markdown, 3)]))) {
                                  const UU = `${qU.id}#${(0,aU.p)(RU)}`;
                                  this.partPaths.has(UU) || this.partPaths.set(UU, yU)
                                }
                              }));
                              this.pages = yU.map((UU => {
                                let {
                                  page: oU,
                                  groups: yU
                                } = UU;
                                return {
                                  page: oU,
                                  path: (0, zq.u)(oU.slug),
                                  markdown: `# ${oU.title}\n\n${this.resolveLinks(oU,Bq(oU))}\n`,
                                  parts: yU.map(((UU, qU) => this.renderPart(oU, UU, qU, yU.length)))
                                }
                              }))
                            }
                            url(UU) {
                              return `${this.origin}${UU}`
                            }
                            getPage(UU) {
                              return this.pages.find((oU => oU.page.id === UU))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((UU => (UU.parts.length > 0 ? UU.parts : [{
                                path: UU.path,
                                label: "",
                                markdown: UU.markdown
                              }]).filter((UU => UU.markdown.length > zq.d))))
                            }
                            markdownUrl(UU, oU) {
                              const yU = oU && this.partPaths.get(`${UU.id}#${oU}`) || (0, zq.u)(UU.slug);
                              return this.url(oU ? `${yU}#${oU}` : yU)
                            }
                            resolveLinks(UU, oU) {
                              return oU.replace(/\]\((#[^)]+)\)/g, ((oU, yU) => {
                                var qU;
                                const RU = null !== (qU = BU(yU)) && void 0 !== qU ? qU : this.samePageTarget(UU, yU);
                                return RU ? `](${this.markdownUrl(RU.page,RU.anchor)})` : oU
                              }))
                            }
                            samePageTarget(UU, oU) {
                              const yU = (0, aU.p)(oU.slice(1));
                              return IU(UU, yU) ? {
                                page: UU,
                                anchor: yU
                              } : null
                            }
                            renderPart(UU, oU, yU, qU) {
                              const RU = function(UU) {
                                  const oU = UU.map((UU => UU.section)).filter(Boolean);
                                  if (0 === oU.length) return "";
                                  const yU = oU[0],
                                    qU = oU.at(-1);
                                  return yU === qU ? yU : `${yU} to ${qU}`
                                }(oU),
                                DU = oU.map((UU => UU.markdown)).join("\n\n"),
                                VU = RU ? `It covers ${RU}. ` : "",
                                kU = `Part ${yU+1} of ${qU} of [${UU.title}](${this.url((0,zq.u)(UU.slug))}). ${VU}[llms.txt](${this.url(zq.j)}) lists every part.`;
                              return {
                                path: (0, zq.v)(UU.slug, yU),
                                label: RU,
                                markdown: `# ${UU.title}, part ${yU+1} of ${qU}\n\n${kU}\n\n${this.resolveLinks(UU,DU)}\n`
                              }
                            }
                            llmsTxt(UU) {
                              const oU = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Sq(zq.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const yU of vU) {
                                oU.push("", `## ${yU.title}`, "");
                                for (const UU of yU.pageIds) {
                                  const yU = this.getPage(UU),
                                    {
                                      page: qU,
                                      parts: RU
                                    } = yU,
                                    DU = `About ${Sq(yU.markdown.length)} tokens${RU.length>0?`, in ${RU.length} parts:`:"."}`;
                                  oU.push(`- [${qU.title}](${this.url(yU.path)}): ${qU.summary} ${DU}`), RU.forEach(((UU, yU) => {
                                    oU.push(`  - [Part ${yU+1}${UU.label?`: ${UU.label}`:""}](${this.url(UU.path)})`)
                                  }))
                                }
                              }
                              return oU.push("", "## Optional", "", `- [Every page in one file](${this.url(zq.g)}): About ${Sq(UU.length)} tokens, for a model with a large context window.`, ""), oU.join("\n")
                            }
                            llmsFullTxt() {
                              return vU.flatMap((UU => UU.pageIds.map((UU => this.getPage(UU).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const UU = this.llmsFullTxt(),
                                oU = this.llmsTxt(UU),
                                yU = new Map([
                                  [zq.o, oU],
                                  [zq.j, oU],
                                  [zq.g, UU]
                                ]);
                              for (const qU of this.pages) {
                                yU.set(qU.path, qU.markdown);
                                for (const UU of qU.parts) yU.set(UU.path, UU.markdown)
                              }
                              return yU
                            }
                          }

                          function Sq(UU) {
                            return `${Math.max(1,Math.round(UU/4e3))}K`
                          }
                          let dq = null;

                          function uq() {
                            return dq ??= new jq(zU, vq.b), dq
                          }
                          var Xq = yU(6325);
                          const Eq = [Xq.g, Xq.l];

                          function Wq(UU) {
                            return uq().getPage(UU.id).parts.length > 0 ? `Read ${zq.k}, then the parts of the Bloxd Code API's ${UU.title} page it lists, so I can ask questions about it.` : `Read ${vq.b}${(0,zq.u)(UU.slug)} so I can ask questions about it. ${Xq.k}`
                          }

                          function cq(UU) {
                            let {
                              page: oU
                            } = UU;
                            const [yU, qU] = KU();
                            return (0, pU.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, pU.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  qU(uq().getPage(oU.id).markdown)
                                },
                                children: [(0, pU.jsx)(CU, {
                                  name: !1 === (null === yU || void 0 === yU ? void 0 : yU.failed) ? "check" : "copy"
                                }), (0, pU.jsx)("span", {
                                  children: yU ? yU.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Eq.map((UU => (0, pU.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Xq.d)(UU, Wq(oU)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, pU.jsx)(CU, {
                                  name: "external-link"
                                }), (0, pU.jsxs)("span", {
                                  children: ["Open in ", UU.name]
                                })]
                              }, UU.name)))]
                            })
                          }

                          function iq(UU) {
                            return `#${[0,1,2].map((oU=>Math.round(Math.min(255,Math.max(0,UU[oU]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function fq(UU) {
                            return [parseInt(UU.slice(1, 3), 16), parseInt(UU.slice(3, 5), 16), parseInt(UU.slice(5, 7), 16)]
                          }

                          function UR(UU) {
                            let {
                              label: oU,
                              min: yU,
                              max: qU,
                              step: RU,
                              low: DU,
                              high: VU,
                              onChange: kU
                            } = UU;
                            return (0, pU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, pU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, pU.jsx)("span", {
                                  children: oU
                                }), (0, pU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: DU === VU ? DU : `${DU}\u2013${VU}`
                                })]
                              }), (0, pU.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, pU.jsx)("input", {
                                  type: "range",
                                  min: yU,
                                  max: qU,
                                  step: RU,
                                  value: Math.min(qU, DU),
                                  "aria-label": `Minimum ${oU.toLowerCase()}`,
                                  onChange: UU => {
                                    const oU = Number(UU.target.value);
                                    kU(oU, Math.max(oU, VU))
                                  }
                                }), (0, pU.jsx)("input", {
                                  type: "range",
                                  min: yU,
                                  max: qU,
                                  step: RU,
                                  value: Math.min(qU, VU),
                                  "aria-label": `Maximum ${oU.toLowerCase()}`,
                                  onChange: UU => {
                                    const oU = Number(UU.target.value);
                                    kU(Math.min(oU, DU), oU)
                                  }
                                })]
                              })]
                            })
                          }

                          function oR(UU) {
                            let {
                              label: oU,
                              min: yU,
                              max: qU,
                              step: RU,
                              value: DU,
                              onChange: VU,
                              format: kU = String
                            } = UU;
                            return (0, pU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, pU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, pU.jsx)("span", {
                                  children: oU
                                }), (0, pU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: kU(DU)
                                })]
                              }), (0, pU.jsx)("input", {
                                type: "range",
                                min: yU,
                                max: qU,
                                step: RU,
                                value: Math.min(qU, Math.max(yU, DU)),
                                "aria-label": oU,
                                onChange: UU => {
                                  VU(Number(UU.target.value))
                                }
                              })]
                            })
                          }

                          function yR(UU) {
                            let {
                              opts: oU,
                              onChange: yU
                            } = UU;
                            const qU = oU.colorGradients;
                            if (!dy(qU)) return (0, pU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, pU.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, pU.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, pU.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: qU.map(((UU, oU) => (0, pU.jsx)("input", {
                                  type: "color",
                                  value: iq(UU.color),
                                  "aria-label": `Colour ${oU+1}`,
                                  onChange: UU => {
                                    const RU = [...qU];
                                    RU[oU] = {
                                      color: fq(UU.target.value)
                                    }, yU(RU)
                                  }
                                }, oU)))
                              })]
                            });
                            const RU = (UU, oU) => {
                              const RU = [...qU];
                              RU[UU] = oU, yU(RU)
                            };
                            return (0, pU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, pU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, pU.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, pU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), qU.map(((UU, oU) => {
                                var yU;
                                const qU = null !== (yU = UU.maxColor) && void 0 !== yU ? yU : UU.minColor;
                                return (0, pU.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, pU.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * UU.timeFraction), "%"]
                                  }), (0, pU.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${iq(UU.minColor)}, ${iq(qU)})`
                                    }
                                  }), (0, pU.jsx)("input", {
                                    type: "color",
                                    value: iq(UU.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*UU.timeFraction)}%`,
                                    onChange: yU => {
                                      RU(oU, {
                                        ...UU,
                                        minColor: [...fq(yU.target.value), UU.minColor[3]]
                                      })
                                    }
                                  }), (0, pU.jsx)("input", {
                                    type: "color",
                                    value: iq(qU),
                                    "aria-label": `Maximum colour at ${Math.round(100*UU.timeFraction)}%`,
                                    onChange: yU => {
                                      RU(oU, {
                                        ...UU,
                                        maxColor: [...fq(yU.target.value), qU[3]]
                                      })
                                    }
                                  })]
                                }, oU)
                              }))]
                            })
                          }
                          const qR = [-.5, -.5, -.5],
                            RR = [.5, .5, .5],
                            DR = [0, 1, 2, 3, 4, 5, 6, 7].map((UU => [1 & UU ? RR[0] : qR[0], 2 & UU ? RR[1] : qR[1], 4 & UU ? RR[2] : qR[2]]));class VR {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(UU, oU, yU, qU) {
                              const RU = Math.round(31 * oU),
                                DU = Math.round(31 * yU),
                                VU = Math.round(31 * qU),
                                kU = `${RU}|${DU}|${VU}`;
                              let MU = this.tints.get(UU);
                              (!MU || MU.size > 2e3) && (MU = new Map, this.tints.set(UU, MU));
                              let ZU = MU.get(kU);
                              if (ZU) return ZU;
                              ZU = document.createElement("canvas"), ZU.width = UU.naturalWidth || 16, ZU.height = UU.naturalHeight || 16;
                              const nU = ZU.getContext("2d");
                              return nU ? (nU.imageSmoothingEnabled = !1, nU.drawImage(UU, 0, 0, ZU.width, ZU.height), nU.globalCompositeOperation = "multiply", nU.fillStyle = `rgb(${RU/31*255}, ${DU/31*255}, ${VU/31*255})`, nU.fillRect(0, 0, ZU.width, ZU.height), nU.globalCompositeOperation = "destination-in", nU.drawImage(UU, 0, 0, ZU.width, ZU.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), MU.set(kU, ZU), ZU
                            }
                          }

                          function kR(UU) {
                            let {
                              opts: oU,
                              textureUrl: yU,
                              burst: RU,
                              paused: DU
                            } = UU;
                            const VU = (0, qU.useRef)(null),
                              kU = (0, qU.useRef)(oU);
                            kU.current = oU;
                            const MU = (0, qU.useRef)(DU);
                            MU.current = DU;
                            const ZU = (0, qU.useRef)(null),
                              nU = (0, qU.useRef)(null),
                              TU = (0, qU.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(UU) {
                                let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const yU = [-.5, -.5, -.5],
                                  qU = [.5, .5, .5];
                                let RU = .5;
                                for (let DU = 0; DU < 40; DU++) {
                                  const DU = Xy(UU, yU, qU, oU),
                                    VU = Math.max(DU.life / 30, .001);
                                  for (; cy(DU, UU.gravity, VU);) RU = Math.max(RU, Math.hypot(DU.pos[0], DU.pos[1], DU.pos[2]) + DU.size / 2)
                                }
                                return RU
                              }(oU)))), [oU]),
                              hU = (0, qU.useRef)(TU);
                            return hU.current = TU, (0, qU.useEffect)((() => {
                              if (ZU.current = null, !yU) return;
                              const UU = new Image;
                              let oU = !1;
                              return UU.onload = () => {
                                oU || (ZU.current = UU)
                              }, UU.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${yU}`)
                              }, UU.src = yU, () => {
                                oU = !0
                              }
                            }), [yU]), (0, qU.useEffect)((() => {
                              var UU;
                              null === (UU = nU.current) || void 0 === UU || UU.call(nU)
                            }), [oU, RU]), (0, qU.useEffect)((() => {
                              const UU = VU.current,
                                oU = null === UU || void 0 === UU ? void 0 : UU.getContext("2d");
                              if (!UU || !oU) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const yU = new VR;
                              let qU = [],
                                RU = 0,
                                DU = -.7,
                                TU = hU.current,
                                PU = performance.now(),
                                pU = 0,
                                mU = !0,
                                CU = null;
                              const wU = () => {
                                const UU = kU.current,
                                  oU = Math.min(400, Math.max(0, Math.ceil(UU.manualEmitCount)));
                                qU = [];
                                for (let yU = 0; yU < oU; yU++) qU.push(Xy(UU, qR, RR, Math.random));
                                RU = 0
                              };
                              nU.current = wU, wU();
                              const KU = VU => {
                                pU = requestAnimationFrame(KU);
                                const nU = Math.min(.05, (VU - PU) / 1e3);
                                if (PU = VU, !mU) return;
                                const FU = window.devicePixelRatio || 1,
                                  eU = Math.round(UU.clientWidth * FU),
                                  lU = Math.round(UU.clientHeight * FU);
                                if (0 === eU || 0 === lU) return;
                                UU.width === eU && UU.height === lU || (UU.width = eU, UU.height = lU);
                                const sU = kU.current;
                                null === CU && (DU += .18 * nU), TU += (hU.current - TU) * Math.min(1, 4 * nU);
                                const rU = .6 * nU;
                                qU = qU.filter((UU => cy(UU, sU.gravity, rU))), 0 !== qU.length || MU.current || (RU += nU, RU > .6 && wU());
                                const aU = function(UU, oU, yU, qU) {
                                  const RU = 3.2 * qU,
                                    DU = .44 * Math.min(UU, oU) * RU / qU,
                                    VU = Math.cos(yU),
                                    kU = Math.sin(yU),
                                    MU = Math.cos(.42),
                                    ZU = Math.sin(.42);
                                  return (yU, qU, nU) => {
                                    const TU = yU * kU + nU * VU,
                                      hU = RU - (qU * ZU + TU * MU);
                                    if (hU < .05) return null;
                                    const PU = DU / hU;
                                    return {
                                      x: UU / 2 + (yU * VU - nU * kU) * PU,
                                      y: oU / 2 - (qU * MU - TU * ZU) * PU,
                                      scale: PU,
                                      depth: hU
                                    }
                                  }
                                }(eU, lU, DU, TU);
                                ! function(UU, oU, yU, qU, RU) {
                                  const DU = UU.createLinearGradient(0, 0, 0, yU);
                                  DU.addColorStop(0, "#23262d"), DU.addColorStop(1, "#16181c"), UU.globalCompositeOperation = "source-over", UU.globalAlpha = 1, UU.fillStyle = DU, UU.fillRect(0, 0, oU, yU);
                                  const VU = (oU, yU) => {
                                      const RU = qU(oU[0], oU[1], oU[2]),
                                        DU = qU(yU[0], yU[1], yU[2]);
                                      RU && DU && (UU.beginPath(), UU.moveTo(RU.x, RU.y), UU.lineTo(DU.x, DU.y), UU.stroke())
                                    },
                                    kU = Math.ceil(RU) + 1,
                                    MU = qR[1];
                                  UU.lineWidth = 1, UU.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let ZU = -kU; ZU <= kU; ZU++) VU([ZU + .5, MU, .5 - kU], [ZU + .5, MU, kU + .5]), VU([.5 - kU, MU, ZU + .5], [kU + .5, MU, ZU + .5]);
                                  UU.strokeStyle = "rgba(255, 255, 255, 0.28)", UU.setLineDash([4, 4]);
                                  for (const ZU of DR)
                                    for (const UU of DR) {
                                      const oU = [0, 1, 2].filter((oU => ZU[oU] !== UU[oU]));
                                      1 === oU.length && ZU[oU[0]] < UU[oU[0]] && VU(ZU, UU)
                                    }
                                  UU.setLineDash([])
                                }(oU, eU, lU, aU, TU);
                                const OU = ZU.current,
                                  JU = qU.map((UU => ({
                                    particle: UU,
                                    at: aU(UU.pos[0], UU.pos[1], UU.pos[2])
                                  }))).filter((UU => null !== UU.at)).sort(((UU, oU) => oU.at.depth - UU.at.depth));
                                oU.imageSmoothingEnabled = !1;
                                for (const UU of function(UU) {
                                    switch (UU) {
                                      case Ly.f.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Ly.f.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Ly.f.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Ly.f.MultiplyAdd:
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
                                  oU.globalCompositeOperation = UU.operation;
                                  for (const {
                                      particle: qU,
                                      at: RU
                                    }
                                    of JU) {
                                    const [DU, VU, kU, MU] = Wy(qU), ZU = Math.max(1, qU.size * RU.scale);
                                    oU.globalAlpha = UU.usesAlpha ? Math.min(1, Math.max(0, MU)) : 1, OU ? oU.drawImage(yU.get(OU, DU, VU, kU), RU.x - ZU / 2, RU.y - ZU / 2, ZU, ZU) : (oU.fillStyle = `rgb(${255*DU}, ${255*VU}, ${255*kU})`, oU.fillRect(RU.x - ZU / 2, RU.y - ZU / 2, ZU, ZU))
                                  }
                                }
                                oU.globalCompositeOperation = "source-over", oU.globalAlpha = 1
                              };
                              pU = requestAnimationFrame(KU);
                              const FU = new IntersectionObserver((UU => {
                                let [oU] = UU;
                                mU = oU.isIntersecting
                              }));
                              FU.observe(UU);
                              const eU = oU => {
                                  CU = oU.clientX, UU.setPointerCapture(oU.pointerId)
                                },
                                lU = UU => {
                                  null !== CU && (DU += .01 * (UU.clientX - CU), CU = UU.clientX)
                                },
                                sU = () => {
                                  CU = null
                                };
                              return UU.addEventListener("pointerdown", eU), UU.addEventListener("pointermove", lU), UU.addEventListener("pointerup", sU), UU.addEventListener("pointercancel", sU), () => {
                                cancelAnimationFrame(pU), FU.disconnect(), nU.current = null, UU.removeEventListener("pointerdown", eU), UU.removeEventListener("pointermove", lU), UU.removeEventListener("pointerup", sU), UU.removeEventListener("pointercancel", sU)
                              }
                            }), []), (0, pU.jsx)("canvas", {
                              ref: VU,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${oU.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const MR = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            ZR = [{
                              mode: Ly.f.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Ly.f.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Ly.f.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Ly.f.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Ly.f.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            nR = (0, qU.forwardRef)((function(UU, oU) {
                              var yU, RU;
                              let {
                                textures: VU
                              } = UU;
                              const kU = lq(),
                                MU = (0, qU.useRef)(null),
                                [ZU, nU] = (0, qU.useState)(By),
                                [TU, hU] = (0, qU.useState)("example"),
                                [PU, mU] = (0, qU.useState)(0),
                                [wU, KU] = (0, qU.useState)(!1),
                                eU = UU => {
                                  const oU = "example" === UU ? By : Iy(UU);
                                  oU && (nU(oU), hU(UU))
                                };
                              (0, qU.useImperativeHandle)(oU, (() => ({
                                preview: UU => {
                                  var oU;
                                  eU(UU), null === (oU = MU.current) || void 0 === oU || oU.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const lU = UU => {
                                  nU({
                                    ...ZU,
                                    ...UU
                                  }), hU(null)
                                },
                                sU = function(UU, oU) {
                                  if (null !== oU) return `${oq}    presetId: "${oU}",\n${yq}\n})`;
                                  const yU = UU.velocityGradients.map((UU => `        {\n            timeFraction: ${iy(UU.timeFraction)},\n            factor: ${iy(UU.factor)},\n            factor2: ${iy(UU.factor2)},\n        },`)),
                                    qU = [`    dir1: ${fy(UU.dir1)},`, `    dir2: ${fy(UU.dir2)},`, yq, `    texture: "${UU.texture}",`, `    minLifeTime: ${iy(UU.minLifeTime)},`, `    maxLifeTime: ${iy(UU.maxLifeTime)},`, `    minEmitPower: ${iy(UU.minEmitPower)},`, `    maxEmitPower: ${iy(UU.maxEmitPower)},`, `    minSize: ${iy(UU.minSize)},`, `    maxSize: ${iy(UU.maxSize)},`, `    manualEmitCount: ${iy(UU.manualEmitCount)},`, `    gravity: ${fy(UU.gravity)},`, `    colorGradients: ${Uq(UU.colorGradients,"    ")},`, `    velocityGradients: ${yU.length>0?`[\n${yU.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${iy(UU.blendMode)},`];
                                  return void 0 !== UU.hideDist && qU.push(`    hideDist: ${iy(UU.hideDist)},`), `${oq}${qU.join("\n")}\n})`
                                }(ZU, null === TU || "example" === TU ? null : TU),
                                aU = VU.includes(ZU.texture) ? VU : [...VU, ZU.texture];
                              return (0, pU.jsxs)("section", {
                                ref: MU,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, pU.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, pU.jsxs)("div", {
                                    children: [(0, pU.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, pU.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, pU.jsx)(FU, {
                                    text: sU,
                                    label: "Copy code"
                                  })]
                                }), (0, pU.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, pU.jsx)("button", {
                                    type: "button",
                                    className: DU()("DocsVariantChip", {
                                      Active: "example" === TU
                                    }),
                                    onClick: () => {
                                      eU("example")
                                    },
                                    children: "Example"
                                  }), MR.filter((UU => null !== Iy(UU))).map((UU => (0, pU.jsx)("button", {
                                    type: "button",
                                    className: DU()("DocsVariantChip", {
                                      Active: TU === UU
                                    }),
                                    onClick: () => {
                                      eU(UU)
                                    },
                                    children: UU
                                  }, UU))), (0, pU.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== TU && void 0 !== TU ? TU : "custom",
                                    "aria-label": "Preset",
                                    onChange: UU => {
                                      eU(UU.target.value)
                                    },
                                    children: [(0, pU.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === TU && (0, pU.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), gy.e.map((UU => (0, pU.jsx)("option", {
                                      value: UU,
                                      children: UU
                                    }, UU)))]
                                  })]
                                }), (0, pU.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, pU.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, pU.jsx)(kR, {
                                      opts: ZU,
                                      textureUrl: null !== (yU = null === kU || void 0 === kU ? void 0 : kU.getParticleTextureUrl(ZU.texture)) && void 0 !== yU ? yU : null,
                                      burst: PU,
                                      paused: wU
                                    }), (0, pU.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, pU.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          mU(PU + 1)
                                        },
                                        children: [(0, pU.jsx)(CU, {
                                          name: "replay"
                                        }), (0, pU.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, pU.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": wU,
                                        onClick: () => {
                                          KU(!wU)
                                        },
                                        children: [(0, pU.jsx)(CU, {
                                          name: wU ? "play" : "pause"
                                        }), (0, pU.jsx)("span", {
                                          children: wU ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, pU.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, pU.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, pU.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, pU.jsx)("span", {
                                          children: "Texture"
                                        }), (0, pU.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: ZU.texture
                                        })]
                                      }), (0, pU.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: aU.map((UU => {
                                          var oU;
                                          const yU = null !== (oU = null === kU || void 0 === kU ? void 0 : kU.getParticleTextureUrl(UU)) && void 0 !== oU ? oU : null;
                                          return (0, pU.jsx)("button", {
                                            type: "button",
                                            className: DU()("DocsParticleTexture", {
                                              Active: ZU.texture === UU
                                            }),
                                            title: UU,
                                            "aria-label": UU,
                                            "aria-pressed": ZU.texture === UU,
                                            onClick: () => {
                                              lU({
                                                texture: UU
                                              })
                                            },
                                            children: yU ? (0, pU.jsx)("img", {
                                              src: yU,
                                              alt: ""
                                            }) : (0, pU.jsx)(CU, {
                                              name: "image"
                                            })
                                          }, UU)
                                        }))
                                      })]
                                    }), (0, pU.jsx)(oR, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: ZU.manualEmitCount,
                                      onChange: UU => {
                                        lU({
                                          manualEmitCount: UU
                                        })
                                      }
                                    }), (0, pU.jsx)(UR, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: ZU.minLifeTime,
                                      high: ZU.maxLifeTime,
                                      onChange: (UU, oU) => {
                                        lU({
                                          minLifeTime: UU,
                                          maxLifeTime: oU
                                        })
                                      }
                                    }), (0, pU.jsx)(UR, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: ZU.minEmitPower,
                                      high: ZU.maxEmitPower,
                                      onChange: (UU, oU) => {
                                        lU({
                                          minEmitPower: UU,
                                          maxEmitPower: oU
                                        })
                                      }
                                    }), (0, pU.jsx)(UR, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: ZU.minSize,
                                      high: ZU.maxSize,
                                      onChange: (UU, oU) => {
                                        lU({
                                          minSize: UU,
                                          maxSize: oU
                                        })
                                      }
                                    }), (0, pU.jsx)(oR, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (RU = ZU.gravity[1]) && void 0 !== RU ? RU : 0,
                                      onChange: UU => {
                                        var oU, yU;
                                        lU({
                                          gravity: [null !== (oU = ZU.gravity[0]) && void 0 !== oU ? oU : 0, UU, null !== (yU = ZU.gravity[2]) && void 0 !== yU ? yU : 0]
                                        })
                                      }
                                    }), (0, pU.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, pU.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, pU.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, pU.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: ZU.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: UU => {
                                          lU({
                                            blendMode: Number(UU.target.value)
                                          })
                                        },
                                        children: ZR.map((UU => {
                                          let {
                                            mode: oU,
                                            label: yU
                                          } = UU;
                                          return (0, pU.jsx)("option", {
                                            value: oU,
                                            children: yU
                                          }, oU)
                                        }))
                                      })]
                                    }), (0, pU.jsx)(yR, {
                                      opts: ZU,
                                      onChange: UU => {
                                        lU({
                                          colorGradients: UU
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, pU.jsx)(rU, {
                                  code: sU,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var TR = yU(5848),
                            hR = yU(2306);

                          function PR(UU, oU) {
                            return UU ? TR.e.includes(oU) ? UU.getIngameIconUrl(oU) : UU.getItemIconUrl(oU) : null
                          }

                          function pR(UU) {
                            var oU, yU, qU;
                            let {
                              part: RU,
                              assets: VU
                            } = UU;
                            const kU = PR(VU, RU.icon),
                              MU = null !== (oU = null === (yU = RU.style) || void 0 === yU ? void 0 : yU.fontSize) && void 0 !== oU ? oU : "1.8em",
                              ZU = (0, to._b)(RU.style);
                            return (0, pU.jsxs)("span", {
                              className: DU()("DocsBloxdTextIcon", {
                                Missing: !kU
                              }),
                              style: {
                                width: MU,
                                height: MU,
                                opacity: null === (qU = RU.style) || void 0 === qU ? void 0 : qU.opacity
                              },
                              title: kU ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [kU && ZU && (0, pU.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: ZU,
                                  maskImage: `url("${kU}")`,
                                  WebkitMaskImage: `url("${kU}")`
                                }
                              }), kU ? (0, pU.jsx)("img", {
                                src: kU,
                                alt: "",
                                className: DU()({
                                  Tinted: ZU
                                })
                              }) : (0, pU.jsx)(CU, {
                                name: "image"
                              })]
                            })
                          }

                          function mR(UU) {
                            let {
                              parts: oU,
                              className: yU
                            } = UU;
                            const qU = lq(),
                              RU = [];
                            let VU = [];
                            const kU = UU => {
                              VU.length > 0 && (RU.push((0, pU.jsx)(hR.c, {
                                text: VU
                              }, `run-${UU}`)), VU = [])
                            };
                            return oU.forEach(((UU, oU) => {
                              "icon" !== jo(UU) || Lo(UU.icon) ? VU.push(UU) : (kU(oU), RU.push((0, pU.jsx)(pR, {
                                part: UU,
                                assets: qU
                              }, `icon-${oU}`)))
                            })), kU(oU.length), (0, pU.jsx)("div", {
                              className: DU()("DocsStyledTextPreview", yU),
                              children: RU
                            })
                          }
                          const CR = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let wR = null;

                          function KR(UU) {
                            if (wR ??= document.createElement("canvas").getContext("2d"), !wR) return "#000000";
                            wR.fillStyle = "#000000", wR.fillStyle = UU;
                            const oU = wR.fillStyle;
                            return oU.startsWith("#") ? oU : "#000000"
                          }

                          function FR(UU) {
                            let {
                              value: oU,
                              label: yU,
                              onChange: qU
                            } = UU;
                            return (0, pU.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, pU.jsx)("input", {
                                type: "color",
                                value: KR(oU),
                                "aria-label": `${yU} picker`,
                                onChange: UU => {
                                  qU(UU.target.value)
                                }
                              }), (0, pU.jsx)("input", {
                                type: "text",
                                value: oU,
                                placeholder: "#ffb914 or gold",
                                "aria-label": yU,
                                spellCheck: !1,
                                onChange: UU => {
                                  qU(UU.target.value)
                                }
                              })]
                            })
                          }

                          function eR(UU) {
                            let {
                              value: oU,
                              fontAwesomeIcons: yU,
                              onChange: RU
                            } = UU;
                            const VU = lq(),
                              [kU, MU] = (0, qU.useState)(Lo(oU) ? "fontAwesome" : "bloxd"),
                              [ZU, nU] = (0, qU.useState)(""),
                              TU = ZU.trim().toLowerCase(),
                              hU = "bloxd" === kU ? TR.e : yU,
                              PU = TU ? hU.filter((UU => UU.toLowerCase().includes(TU))) : hU;
                            return (0, pU.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, pU.jsx)("input", {
                                type: "text",
                                value: oU,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: UU => {
                                  RU(UU.target.value)
                                }
                              }), (0, pU.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, pU.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((UU => (0, pU.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": kU === UU,
                                    className: DU()("DocsVariantChip", {
                                      Active: kU === UU
                                    }),
                                    onClick: () => {
                                      MU(UU)
                                    },
                                    children: "bloxd" === UU ? `Bloxd icons (${TR.e.length})` : `Font Awesome (${yU.length})`
                                  }, UU))), (0, pU.jsx)("input", {
                                    type: "search",
                                    value: ZU,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: UU => {
                                      nU(UU.target.value)
                                    }
                                  })
                                ]
                              }), (0, pU.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [PU.map((UU => {
                                  const yU = "bloxd" === kU ? PR(VU, UU) : null;
                                  return (0, pU.jsx)("button", {
                                    type: "button",
                                    title: UU,
                                    "aria-label": UU,
                                    "aria-pressed": UU === oU,
                                    className: DU()("DocsIconPickerOption", {
                                      Active: UU === oU
                                    }),
                                    onClick: () => {
                                      RU(UU)
                                    },
                                    children: "fontAwesome" === kU ? (0, pU.jsx)(sy.c, {
                                      name: UU
                                    }) : yU ? (0, pU.jsx)("img", {
                                      src: yU,
                                      alt: ""
                                    }) : (0, pU.jsx)(CU, {
                                      name: "image"
                                    })
                                  }, UU)
                                })), 0 === PU.length && (0, pU.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", ZU, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function lR(UU) {
                            let {
                              property: oU,
                              value: yU,
                              fontAwesomeIcons: qU,
                              onChange: RU
                            } = UU;
                            const {
                              field: DU,
                              label: VU
                            } = oU, kU = UU => "" !== UU || oU.isRequired ? UU : void 0;
                            switch (DU.kind) {
                              case "text":
                                return DU.multiline ? (0, pU.jsx)("textarea", {
                                  value: String(null !== yU && void 0 !== yU ? yU : ""),
                                  rows: 2,
                                  "aria-label": VU,
                                  onChange: UU => {
                                    RU(UU.target.value)
                                  }
                                }) : (0, pU.jsx)("input", {
                                  type: "text",
                                  value: String(null !== yU && void 0 !== yU ? yU : ""),
                                  "aria-label": VU,
                                  onChange: UU => {
                                    RU(kU(UU.target.value))
                                  }
                                });
                              case "size":
                                return (0, pU.jsx)("input", {
                                  type: "text",
                                  value: String(null !== yU && void 0 !== yU ? yU : ""),
                                  placeholder: oU.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": VU,
                                  spellCheck: !1,
                                  onChange: UU => {
                                    RU(kU(UU.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, pU.jsx)(FR, {
                                  value: String(null !== yU && void 0 !== yU ? yU : ""),
                                  label: VU,
                                  onChange: UU => {
                                    RU(kU(UU))
                                  }
                                });
                              case "colours": {
                                const UU = Array.isArray(yU) ? yU : [],
                                  oU = UU => {
                                    RU(UU.length > 0 ? UU : void 0)
                                  };
                                return (0, pU.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [UU.map(((yU, qU) => (0, pU.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, pU.jsx)(FR, {
                                      value: yU,
                                      label: `${VU} ${qU+1}`,
                                      onChange: yU => {
                                        oU(UU.map(((UU, oU) => oU === qU ? yU : UU)))
                                      }
                                    }), (0, pU.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${qU+1}`,
                                      onClick: () => {
                                        oU(UU.filter(((UU, oU) => oU !== qU)))
                                      },
                                      children: (0, pU.jsx)(CU, {
                                        name: "cross"
                                      })
                                    })]
                                  }, qU))), (0, pU.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var yU;
                                      oU([...UU, null !== (yU = UU.at(-1)) && void 0 !== yU ? yU : "#ffffff"])
                                    },
                                    children: [(0, pU.jsx)(CU, {
                                      name: "plus"
                                    }), 0 === UU.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var MU;
                                const UU = "number" === typeof yU ? yU : Number(null !== (MU = oU.defaultText) && void 0 !== MU ? MU : 0);
                                return (0, pU.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, pU.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: UU,
                                    "aria-label": VU,
                                    onChange: UU => {
                                      RU(Number(UU.target.value))
                                    }
                                  }), (0, pU.jsx)("output", {
                                    children: UU.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, pU.jsxs)("select", {
                                  value: String(null !== yU && void 0 !== yU ? yU : ""),
                                  "aria-label": VU,
                                  onChange: UU => {
                                    RU(kU(UU.target.value))
                                  },
                                  children: [!oU.isRequired && (0, pU.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", oU.defaultText, ")"]
                                  }), DU.options.map((UU => (0, pU.jsx)("option", {
                                    value: UU,
                                    children: UU
                                  }, UU)))]
                                });
                              case "icon":
                                return (0, pU.jsx)(eR, {
                                  value: String(null !== yU && void 0 !== yU ? yU : ""),
                                  fontAwesomeIcons: qU,
                                  onChange: RU
                                })
                            }
                          }

                          function sR(UU) {
                            let oU;
                            try {
                              oU = JSON.parse(UU)
                            } catch (yU) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${yU.message}`
                              }
                            }
                            return Ry(oU) ? {
                              part: oU,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function rR(UU) {
                            let {
                              parts: oU,
                              index: yU,
                              fontAwesomeIcons: RU,
                              onChange: DU,
                              pB: VU,
                              onClose: kU
                            } = UU;
                            const MU = (0, qU.useContext)(mo),
                              nU = (0, qU.useRef)(null),
                              TU = oU[yU],
                              hU = jo(TU),
                              [PU, mU] = (0, qU.useState)((() => JSON.stringify(TU, null, 2))),
                              wU = (0, qU.useMemo)((() => "other" === hU ? sR(PU).error : null), [hU, PU]);
                            (0, qU.useEffect)((() => {
                              var UU;
                              null === (UU = nU.current) || void 0 === UU || UU.focus()
                            }), []);
                            const KU = (0, pU.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: UU => {
                                UU.target === UU.currentTarget && kU()
                              },
                              children: (0, pU.jsxs)("div", {
                                ref: nU,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${yU+1}: ${Io[hU]}`,
                                tabIndex: -1,
                                onKeyDown: UU => {
                                  "Escape" === UU.key ? (UU.stopPropagation(), kU()) : "Tab" === UU.key && nU.current && function(UU, oU) {
                                    const yU = Array.from(UU.querySelectorAll(Po.b)),
                                      qU = yU[0],
                                      RU = yU.at(-1);
                                    if (!qU || !RU) return;
                                    const DU = document.activeElement;
                                    !oU.shiftKey || DU !== qU && DU !== UU ? oU.shiftKey || DU !== RU || (oU.preventDefault(), qU.focus()) : (oU.preventDefault(), RU.focus())
                                  }(nU.current, UU)
                                },
                                children: [(0, pU.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, pU.jsxs)("div", {
                                    children: [(0, pU.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", yU + 1]
                                    }), (0, pU.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Io[hU]
                                    })]
                                  }), (0, pU.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: kU,
                                    children: (0, pU.jsx)(CU, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, pU.jsx)(mR, {
                                  parts: oU,
                                  className: "DocsTextDialogPreview"
                                }), (0, pU.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === hU ? (0, pU.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, pU.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, pU.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: PU,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: UU => {
                                        mU(UU.target.value);
                                        const oU = sR(UU.target.value);
                                        null !== oU.part && DU(oU.part)
                                      }
                                    }), wU && (0, pU.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: wU
                                    })]
                                  }) : uo[hU].map((UU => {
                                    const oU = Eo(TU, UU.path),
                                      yU = UU.isRequired ? JSON.stringify(co(TU, UU.path)) === JSON.stringify(TU) : void 0 === oU;
                                    return (0, pU.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, pU.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, pU.jsx)("span", {
                                          children: UU.label
                                        }), (0, pU.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: yU,
                                          "aria-label": `Reset ${UU.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            DU(co(TU, UU.path))
                                          },
                                          children: [(0, pU.jsx)(CU, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, pU.jsx)(lR, {
                                        property: UU,
                                        value: oU,
                                        fontAwesomeIcons: RU,
                                        onChange: oU => {
                                          DU(Wo(TU, UU.path, oU))
                                        }
                                      }), !UU.isRequired && (0, pU.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", UU.defaultText]
                                      })]
                                    }, UU.path.join("."))
                                  }))
                                }), (0, pU.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, pU.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: VU,
                                    children: [(0, pU.jsx)(CU, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, pU.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: kU,
                                    children: "Done"
                                  })]
                                }), (0, pU.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: CR.map((UU => (0, pU.jsx)("option", {
                                    value: UU
                                  }, UU)))
                                })]
                              })
                            });
                            return MU ? (0, ZU.createPortal)(KU, MU) : KU
                          }
                          const aR = [{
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
                            OR = Object.keys(Bo);

                          function JR(UU) {
                            let {
                              fontAwesomeIcons: oU
                            } = UU;
                            const [yU, RU] = (0, qU.useState)(aR[0].parts), [VU, kU] = (0, qU.useState)((() => oy(aR[0].parts))), [MU, ZU] = (0, qU.useState)(null), [nU, TU] = (0, qU.useState)(!1), [hU, PU] = (0, qU.useState)(null), [mU, wU] = (0, qU.useState)(!1), [KU, FU] = (0, qU.useState)(null), eU = (0, qU.useRef)(null), lU = oy(yU);
                            (0, qU.useLayoutEffect)((() => {
                              var UU;
                              if (!KU) return;
                              const oU = UU => {
                                  var oU;
                                  return null === (oU = eU.current) || void 0 === oU ? void 0 : oU.querySelector(`[data-focus-key="${UU}"]`)
                                },
                                yU = oU(KU.key);
                              null === (UU = yU && !yU.disabled ? yU : oU(KU.fallback)) || void 0 === UU || UU.focus(), FU(null)
                            }), [KU]);
                            const sU = UU => {
                                RU(UU), kU(oy(UU)), ZU(null)
                              },
                              aU = UU => {
                                sU(yU.filter(((oU, yU) => yU !== UU))), FU({
                                  key: `edit-${Math.min(UU,yU.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              OU = (UU, oU) => {
                                const qU = [...yU],
                                  [RU] = qU.splice(UU, 1);
                                qU.splice(UU + oU, 0, RU), sU(qU);
                                FU({
                                  key: `${oU<0?"up":"down"}-${UU+oU}`,
                                  fallback: `edit-${UU+oU}`
                                })
                              };
                            return (0, pU.jsxs)("section", {
                              ref: eU,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, pU.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, pU.jsxs)("div", {
                                  children: [(0, pU.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, pU.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, pU.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: aR.map((UU => (0, pU.jsx)("button", {
                                  type: "button",
                                  className: DU()("DocsVariantChip", {
                                    Active: lU === oy(UU.parts)
                                  }),
                                  onClick: () => {
                                    sU(UU.parts)
                                  },
                                  children: UU.label
                                }, UU.label)))
                              }), (0, pU.jsx)(mR, {
                                parts: yU,
                                className: "DocsTextEditorPreview"
                              }), (0, pU.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, pU.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, pU.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, pU.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [yU.map(((UU, oU) => {
                                      const qU = jo(UU);
                                      return (0, pU.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, pU.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${oU}`,
                                          "aria-label": `Edit part ${oU+1}, ${Io[qU]}`,
                                          onClick: () => {
                                            PU(oU)
                                          },
                                          children: [(0, pU.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Io[qU]
                                          }), (0, pU.jsx)(mR, {
                                            parts: [UU],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== qU && (0, pU.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: io(UU)
                                          })]
                                        }), (0, pU.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, pU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${oU+1} up`,
                                            "data-focus-key": `up-${oU}`,
                                            disabled: 0 === oU,
                                            onClick: () => {
                                              OU(oU, -1)
                                            },
                                            children: (0, pU.jsx)(CU, {
                                              name: "chevron-up"
                                            })
                                          }), (0, pU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${oU+1} down`,
                                            "data-focus-key": `down-${oU}`,
                                            disabled: oU === yU.length - 1,
                                            onClick: () => {
                                              OU(oU, 1)
                                            },
                                            children: (0, pU.jsx)(CU, {
                                              name: "chevron-down"
                                            })
                                          }), (0, pU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${oU+1}`,
                                            onClick: () => {
                                              aU(oU)
                                            },
                                            children: (0, pU.jsx)(CU, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, oU)
                                    })), 0 === yU.length && (0, pU.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, pU.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: UU => {
                                      "Escape" === UU.key && mU && (UU.stopPropagation(), wU(!1), FU({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, pU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": mU,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        wU(!mU)
                                      },
                                      children: [(0, pU.jsx)(CU, {
                                        name: "plus"
                                      }), "Add a part", (0, pU.jsx)(CU, {
                                        name: mU ? "chevron-up" : "chevron-down"
                                      })]
                                    }), mU && (0, pU.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: OR.map((UU => (0, pU.jsx)("li", {
                                        children: (0, pU.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (UU => {
                                              sU([...yU, Bo[UU]]), wU(!1), PU(yU.length)
                                            })(UU)
                                          },
                                          children: Io[UU]
                                        })
                                      }, UU)))
                                    })]
                                  })]
                                }), (0, pU.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, pU.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, pU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": nU,
                                      onClick: () => {
                                        TU(!nU)
                                      },
                                      children: [(0, pU.jsx)(CU, {
                                        name: nU ? "check" : "pencil"
                                      }), nU ? "Done" : "Edit"]
                                    })]
                                  }), nU ? (0, pU.jsxs)(pU.Fragment, {
                                    children: [(0, pU.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: VU,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: UU => {
                                        kU(UU.target.value);
                                        const oU = Dy(UU.target.value);
                                        ZU(oU.error), oU.parts && RU(oU.parts)
                                      }
                                    }), MU && (0, pU.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: MU
                                    })]
                                  }) : (0, pU.jsx)(rU, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${lU})`
                                  })]
                                })]
                              }), null !== hU && hU < yU.length && (0, pU.jsx)(rR, {
                                parts: yU,
                                index: hU,
                                fontAwesomeIcons: oU,
                                onChange: UU => {
                                  ((UU, oU) => {
                                    sU(yU.map(((yU, qU) => qU === UU ? oU : yU)))
                                  })(hU, UU)
                                },
                                pB: () => {
                                  aU(hU), PU(null)
                                },
                                onClose: () => {
                                  PU(null), FU({
                                    key: `edit-${hU}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var GR = yU(6342),
                            YR = yU(6332),
                            QR = yU(6340),
                            AR = yU(6349);
                          const HR = 40,
                            bR = 800,
                            xR = 150,
                            NR = 8e3,
                            zR = 2e3;

                          function vR(UU, oU) {
                            return 12 * Math.log2(oU / UU)
                          }

                          function tR(UU, oU) {
                            return Math.round(UU * 2 ** (oU / 12) * 10) / 10
                          }

                          function gR(UU) {
                            return `${UU} ms`
                          }

                          function LR(UU) {
                            return `${UU} st`
                          }
                          const IR = [{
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

                          function BR(UU) {
                            let {
                              synth: oU,
                              onChange: yU
                            } = UU;
                            const qU = (0, GR.i)(oU);
                            return (0, pU.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, pU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, pU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, pU.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, pU.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, pU.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, pU.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: GR.g.map((UU => (0, pU.jsx)("button", {
                                      type: "button",
                                      className: DU()("DocsVariantChip", {
                                        Active: oU.waveform === UU
                                      }),
                                      "aria-pressed": oU.waveform === UU,
                                      onClick: () => {
                                        yU({
                                          waveform: UU
                                        })
                                      },
                                      children: UU
                                    }, UU)))
                                  })]
                                }), (0, pU.jsx)(oR, {
                                  label: "Pitch",
                                  min: 0,
                                  max: vR(HR, bR),
                                  step: .1,
                                  value: vR(HR, oU.pitchHz),
                                  format: () => `${oU.pitchHz} Hz`,
                                  onChange: UU => {
                                    yU({
                                      pitchHz: tR(HR, UU)
                                    })
                                  }
                                }), (0, pU.jsx)(oR, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: oU.syllableMs,
                                  format: gR,
                                  onChange: UU => {
                                    yU({
                                      syllableMs: UU
                                    })
                                  }
                                }), (0, pU.jsx)(oR, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: oU.volume,
                                  onChange: UU => {
                                    yU({
                                      volume: UU
                                    })
                                  }
                                })]
                              }), (0, pU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, pU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, pU.jsx)(oR, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: oU.durationMs,
                                  format: gR,
                                  onChange: UU => {
                                    yU({
                                      durationMs: UU
                                    })
                                  }
                                }), (0, pU.jsx)(oR, {
                                  label: "Fade in",
                                  min: 0,
                                  max: qU.durationMs,
                                  step: 1,
                                  value: qU.attackMs,
                                  format: gR,
                                  onChange: UU => {
                                    yU({
                                      attackMs: UU
                                    })
                                  }
                                }), (0, pU.jsx)(oR, {
                                  label: "Fade out",
                                  min: 0,
                                  max: qU.durationMs - qU.attackMs,
                                  step: 1,
                                  value: qU.releaseMs,
                                  format: gR,
                                  onChange: UU => {
                                    yU({
                                      releaseMs: UU
                                    })
                                  }
                                }), (0, pU.jsx)(oR, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: oU.glideSemitones,
                                  format: LR,
                                  onChange: UU => {
                                    yU({
                                      glideSemitones: UU
                                    })
                                  }
                                }), (0, pU.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, pU.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== oU.lowpassHz,
                                    onChange: UU => {
                                      yU({
                                        lowpassHz: UU.target.checked ? zR : null
                                      })
                                    }
                                  }), (0, pU.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== oU.lowpassHz && (0, pU.jsx)(oR, {
                                  label: "Filter",
                                  min: 0,
                                  max: vR(xR, NR),
                                  step: .1,
                                  value: vR(xR, oU.lowpassHz),
                                  format: () => `${oU.lowpassHz} Hz`,
                                  onChange: UU => {
                                    yU({
                                      lowpassHz: tR(xR, UU)
                                    })
                                  }
                                })]
                              }), (0, pU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, pU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), IR.map((UU => {
                                  let {
                                    key: qU,
                                    label: RU,
                                    max: DU
                                  } = UU;
                                  return (0, pU.jsx)(oR, {
                                    label: RU,
                                    min: 0,
                                    max: DU,
                                    step: .1,
                                    value: oU.intonation[qU],
                                    format: LR,
                                    onChange: UU => {
                                      yU({
                                        intonation: {
                                          ...oU.intonation,
                                          [qU]: UU
                                        }
                                      })
                                    }
                                  }, qU)
                                }))]
                              })]
                            })
                          }
                          const jR = Object.keys(GR.h),
                            SR = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function dR(UU) {
                            var oU;
                            const yU = JSON.stringify((0, GR.i)(UU));
                            return null !== (oU = jR.find((UU => JSON.stringify((0, GR.i)(GR.h[UU])) === yU))) && void 0 !== oU ? oU : null
                          }

                          function uR(UU) {
                            let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof UU || null === UU) return JSON.stringify(UU);
                            return `{\n${Object.entries(UU).map((UU=>{let[yU,qU]=UU;return`${oU}    ${yU}: ${uR(qU,`${oU}    `)},`})).join("\n")}\n${oU}}`
                          }

                          function XR(UU, oU, yU) {
                            const qU = dR(UU),
                              RU = [`    line: ${JSON.stringify(oU)},`];
                            return yU && RU.push(`    speakerName: ${JSON.stringify(yU)},`), RU.push("    voice,"), `const voice = ${qU?JSON.stringify(qU):uR((0,GR.i)(UU))}\n\napi.setClientOption(playerId, "dialogue", {\n${RU.join("\n")}\n})`
                          }
                          const ER = 400,
                            WR = 90;
                          let cR = null;

                          function iR(UU, oU, yU) {
                            return cR ??= new AudioContext, cR.resume(), (0, AR.c)(cR, cR.destination, UU, oU, yU, (() => {}))
                          }

                          function fR() {
                            const [UU, oU] = (0, qU.useState)(GR.h.regular), [yU, RU] = (0, qU.useState)(SR[0]), [VU, kU] = (0, qU.useState)("Innkeeper"), [MU, ZU] = (0, qU.useState)(0), nU = hq((UU => UU.volume)), TU = (0, qU.useRef)(null), hU = (0, qU.useRef)(0), PU = (0, qU.useRef)(0), mU = () => {
                              var UU;
                              null === (UU = TU.current) || void 0 === UU || UU.call(TU), TU.current = null
                            };
                            (0, qU.useEffect)((() => () => {
                              var UU;
                              null === (UU = TU.current) || void 0 === UU || UU.call(TU), window.clearTimeout(hU.current)
                            }), []);
                            const wU = (0, qU.useMemo)((() => ({
                                line: yU,
                                speakerName: VU || void 0,
                                voice: UU
                              })), [yU, VU, UU]),
                              KU = (0, qU.useRef)(wU);
                            KU.current = wU;
                            const eU = dR(UU),
                              lU = UU => {
                                window.clearTimeout(hU.current), mU();
                                const {
                                  plan: oU,
                                  synth: yU
                                } = (0, QR.f)(UU);
                                yU && (TU.current = iR(yU, oU.blips, nU)), ZU((UU => UU + 1))
                              },
                              sU = XR(UU, yU, VU);
                            return (0, pU.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, pU.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, pU.jsxs)("div", {
                                  children: [(0, pU.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, pU.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, pU.jsx)(FU, {
                                  text: sU,
                                  label: "Copy code"
                                })]
                              }), (0, pU.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [jR.map((UU => (0, pU.jsx)("button", {
                                  type: "button",
                                  className: DU()("DocsVariantChip", {
                                    Active: eU === UU
                                  }),
                                  "aria-pressed": eU === UU,
                                  onClick: () => {
                                    (UU => {
                                      const yU = GR.h[UU];
                                      oU(yU), lU({
                                        ...wU,
                                        voice: yU
                                      })
                                    })(UU)
                                  },
                                  children: UU
                                }, UU))), !eU && (0, pU.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, pU.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, pU.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, pU.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, pU.jsx)(YR.d, {
                                      display: wU
                                    }, MU)
                                  }), (0, pU.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: UU => {
                                      UU.preventDefault(), lU(wU)
                                    },
                                    children: [(0, pU.jsx)("input", {
                                      value: yU,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: UU => {
                                        RU(UU.target.value)
                                      }
                                    }), (0, pU.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, pU.jsx)(CU, {
                                        name: "play"
                                      }), (0, pU.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, pU.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: SR.map((UU => (0, pU.jsx)("button", {
                                      type: "button",
                                      className: DU()("DocsVariantChip", {
                                        Active: yU === UU
                                      }),
                                      onClick: () => {
                                        var oU;
                                        RU(oU = UU), lU({
                                          ...wU,
                                          line: oU
                                        })
                                      },
                                      children: UU
                                    }, UU)))
                                  }), (0, pU.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, pU.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, pU.jsx)("input", {
                                      value: VU,
                                      placeholder: "No name",
                                      onChange: UU => {
                                        kU(UU.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, pU.jsx)(BR, {
                                  synth: UU,
                                  onChange: yU => {
                                    const qU = {
                                      ...UU,
                                      ...yU
                                    };
                                    oU(qU);
                                    const RU = {
                                        ...wU,
                                        voice: qU
                                      },
                                      DU = performance.now();
                                    if (DU - PU.current >= WR) {
                                      PU.current = DU, mU();
                                      const UU = (0, QR.f)(RU).plan.blips[0];
                                      UU && (TU.current = iR((0, GR.i)(qU), [{
                                        ...UU,
                                        atMs: 0
                                      }], nU))
                                    }
                                    window.clearTimeout(hU.current), hU.current = window.setTimeout((() => {
                                      lU(KU.current)
                                    }), ER)
                                  }
                                })]
                              }), (0, pU.jsx)(rU, {
                                code: sU,
                                lang: "ts"
                              })]
                            })
                          }
                          var UD = yU(6361);
                          const oD = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            yD = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            qD = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${yD}`, "g"), UD.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, UD.m]
                            ];

                          function RD(UU) {
                            return `${UU.pageId}#${UU.anchor}`
                          }
                          let DD, VD, kD;

                          function MD(UU) {
                            const oU = (0, aU.k)(UU),
                              yU = new Set;
                            for (const [, , qU] of oU.matchAll(aU.c)) {
                              const UU = qU.startsWith("#") ? BU(qU) : null,
                                oU = UU ? RD({
                                  pageId: UU.page.id,
                                  anchor: UU.anchor
                                }) : null;
                              null !== oU && (DD || (DD = new Set(zU.flatMap((UU => YU(UU.layout) ? LU(UU).sections.map((oU => RD({
                                pageId: UU.id,
                                anchor: oU.heading.anchor
                              }))) : [])))), DD).has(oU) && yU.add(oU)
                            }
                            for (const [, , qU] of oU.matchAll(oD)) {
                              const UU = ho(qU);
                              UU && yU.add(RD(UU))
                            }
                            return yU
                          }

                          function ZD(UU, oU) {
                            const yU = new Set,
                              qU = function(UU) {
                                return UU.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(UU);
                            for (const [, RU] of qU.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) yU.add(RU);
                            for (const [RU, DU] of qD)
                              for (const [, UU] of(0, UD.g)(qU, RU, DU)) oU.has(UU) && yU.add(UU);
                            return yU
                          }

                          function nD(UU, oU, yU, qU) {
                            const RU = UU.get(oU);
                            RU ? !qU && RU.some((UU => UU.pageId === yU.pageId)) || RU.push(yU) : UU.set(oU, [yU])
                          }
                          const TD = /^[A-Za-z_$][\w$]*$/;

                          function hD(UU) {
                            return TD.test(UU.name) ? UU.name : "options"
                          }

                          function PD(UU, oU) {
                            const yU = UU.params.map(hD).join(", ");
                            return oU ? `${UU.name} = (${yU}) => {\n\t\n}` : `api.${UU.name}(${yU})`
                          }

                          function pD(UU) {
                            let {
                              method: oU,
                              isCallback: yU
                            } = UU;
                            return (0, pU.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, pU.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [yU ? (0, pU.jsxs)(pU.Fragment, {
                                  children: [(0, pU.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: oU.name
                                  }), (0, pU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, pU.jsxs)(pU.Fragment, {
                                  children: [(0, pU.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, pU.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: oU.name
                                  }), (0, pU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), oU.params.map(((UU, yU) => (0, pU.jsxs)(qU.Fragment, {
                                  children: [yU > 0 && (0, pU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, pU.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${oU.name}-${hD(UU)}`,
                                    children: UU.name
                                  })]
                                }, UU.name))), (0, pU.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: yU ? ") => " : ")"
                                }), yU && !oU.returns && (0, pU.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), oU.returns && oU.returns.type && (0, pU.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!yU && (0, pU.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, pU.jsx)(Go, {
                                  type: oU.returns.type
                                })]
                              })]
                            })
                          }

                          function mD(UU) {
                            let {
                              title: oU,
                              references: yU
                            } = UU;
                            const RU = (0, qU.useContext)(po);
                            return (0, pU.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, pU.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: oU
                              }), yU.map((UU => (0, pU.jsx)(VU.b, {
                                to: SU(RU, tU(UU.pageId), UU.anchor),
                                children: UU.label
                              }, `${UU.pageId}#${UU.anchor}`)))]
                            })
                          }

                          function CD(UU) {
                            var oU, yU;
                            let {
                              pageId: qU,
                              anchor: RU
                            } = UU;
                            const DU = RD({
                                pageId: qU,
                                anchor: RU
                              }),
                              VU = null !== (oU = function() {
                                if (!kD) {
                                  kD = new Map;
                                  const qU = new Set(zU.filter((UU => "callbacks" === UU.layout)).flatMap((UU => LU(UU).sections.map((UU => UU.heading.text)))));
                                  for (const RU of zU)
                                    if ("article" === RU.layout || "snippets" === RU.layout)
                                      for (const DU of (0, aU.q)(LU(RU)))
                                        for (const {
                                            code: VU
                                          }
                                          of(0, aU.l)(DU.blocks))
                                          for (const kU of ZD(VU, qU)) {
                                            const qU = To().get(kU);
                                            if (qU) {
                                              var UU, oU, yU;
                                              const VU = {
                                                pageId: RU.id,
                                                anchor: null !== (UU = null === (oU = DU.heading) || void 0 === oU ? void 0 : oU.anchor) && void 0 !== UU ? UU : "",
                                                label: null !== (yU = RU.navTitle) && void 0 !== yU ? yU : RU.title
                                              };
                                              nD(kD, RD(qU), VU, !1)
                                            }
                                          }
                                }
                                return kD
                              }().get(DU)) && void 0 !== oU ? oU : [],
                              kU = null !== (yU = function() {
                                if (!VD) {
                                  VD = new Map;
                                  const UU = tU("changelog");
                                  for (const oU of LU(UU).sections) {
                                    const yU = new Set(oU.blocks.flatMap((UU => [...MD(UU)])));
                                    for (const qU of yU) {
                                      const yU = {
                                        pageId: UU.id,
                                        anchor: oU.heading.anchor,
                                        label: oU.heading.text
                                      };
                                      nD(VD, qU, yU, !0)
                                    }
                                  }
                                }
                                return VD
                              }().get(DU)) && void 0 !== yU ? yU : [];
                            return 0 === VU.length && 0 === kU.length ? null : (0, pU.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [VU.length > 0 && (0, pU.jsx)(mD, {
                                title: "Used in",
                                references: VU
                              }), kU.length > 0 && (0, pU.jsx)(mD, {
                                title: "Changelog",
                                references: kU
                              })]
                            })
                          }

                          function wD(UU) {
                            let {
                              method: oU,
                              pageId: yU,
                              anchor: qU,
                              isCallback: RU
                            } = UU;
                            const DU = RU ? void 0 : ko().get(oU.name),
                              VU = oU.description.length > 0 || null === DU || void 0 === DU || !DU.description ? oU.description : (0, aU.w)(DU.description);
                            return (0, pU.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, pU.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, pU.jsx)(Ty, {
                                  level: 2,
                                  text: oU.name,
                                  anchor: qU,
                                  className: "DocsCardTitle"
                                }), (0, pU.jsx)(FU, {
                                  text: PD(oU, RU),
                                  label: RU ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, pU.jsx)(pD, {
                                method: oU,
                                isCallback: RU
                              }), DU && null !== DU.deprecation && (0, pU.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, pU.jsx)("strong", {
                                  children: "Deprecated"
                                }), DU.deprecation && (0, pU.jsxs)(pU.Fragment, {
                                  children: [": ", (0, pU.jsx)(ao, {
                                    text: (kU = DU.deprecation, (0, UD.u)(kU, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, UD.j)("`\\w"), (UU => {
                                      let [oU] = UU;
                                      return To().has(oU) ? `\`${oU}\`` : oU
                                    })))
                                  })]
                                })]
                              }), VU.length > 0 && (0, pU.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, pU.jsx)(my, {
                                  blocks: VU
                                })
                              }), oU.params.length > 0 && (0, pU.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, pU.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, pU.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: oU.params.map((UU => (0, pU.jsxs)("div", {
                                    id: `${oU.name}-${hD(UU)}`,
                                    className: "DocsParam",
                                    children: [(0, pU.jsxs)("dt", {
                                      children: [(0, pU.jsx)("code", {
                                        className: "DocsParamName",
                                        children: UU.name
                                      }), (0, pU.jsx)(Go, {
                                        type: UU.type
                                      })]
                                    }), UU.description && (0, pU.jsx)("dd", {
                                      children: (0, pU.jsx)(ao, {
                                        text: UU.description
                                      })
                                    })]
                                  }, UU.name)))
                                })]
                              }), oU.returns && (oU.returns.type || oU.returns.description.length > 0) && (0, pU.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, pU.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, pU.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [oU.returns.type && (0, pU.jsx)(Go, {
                                    type: oU.returns.type
                                  }), oU.returns.description.length > 0 && (0, pU.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, pU.jsx)(my, {
                                      blocks: oU.returns.description
                                    })
                                  })]
                                })]
                              }), (0, pU.jsx)(CD, {
                                pageId: yU,
                                anchor: qU
                              })]
                            });
                            var kU
                          }

                          function KD(UU) {
                            var oU;
                            return null !== UU.defaultValue && "undefined" !== UU.defaultValue ? UU.defaultValue : null !== (oU = UU.example) && void 0 !== oU ? oU : "value"
                          }

                          function FD(UU) {
                            let {
                              setting: oU,
                              pageId: yU,
                              anchor: qU,
                              setterSnippet: RU
                            } = UU;
                            const DU = null === oU.defaultValue ? null : Ko(oU.defaultValue);
                            return (0, pU.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, pU.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, pU.jsx)(Ty, {
                                  level: 2,
                                  text: oU.name,
                                  anchor: qU,
                                  className: "DocsCardTitle"
                                }), (0, pU.jsx)(FU, {
                                  text: RU(oU.name, KD(oU)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, pU.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, pU.jsxs)("div", {
                                  children: [(0, pU.jsx)("dt", {
                                    children: "Type"
                                  }), (0, pU.jsx)("dd", {
                                    children: (0, pU.jsx)(Go, {
                                      type: oU.type
                                    })
                                  })]
                                }), null !== oU.defaultValue && (0, pU.jsxs)("div", {
                                  children: [(0, pU.jsx)("dt", {
                                    children: "Default"
                                  }), (0, pU.jsx)("dd", {
                                    children: (0, pU.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [DU && (0, pU.jsx)(Fo, {
                                        colour: DU
                                      }), oU.defaultValue]
                                    })
                                  })]
                                }), null !== oU.example && (0, pU.jsxs)("div", {
                                  children: [(0, pU.jsx)("dt", {
                                    children: "Example"
                                  }), (0, pU.jsx)("dd", {
                                    children: (0, pU.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: oU.example
                                    })
                                  })]
                                })]
                              }), oU.description.length > 0 && (0, pU.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, pU.jsx)(my, {
                                  blocks: oU.description
                                })
                              }), (0, pU.jsx)(CD, {
                                pageId: yU,
                                anchor: qU
                              })]
                            })
                          }

                          function eD(UU) {
                            let {
                              section: oU
                            } = UU;
                            return (0, pU.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, pU.jsx)(Ty, {
                                level: 2,
                                text: oU.heading.text,
                                anchor: oU.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, pU.jsx)("div", {
                                className: "DocsProse",
                                children: (0, pU.jsx)(my, {
                                  blocks: oU.blocks
                                })
                              })]
                            })
                          }

                          function lD(UU) {
                            let {
                              section: oU
                            } = UU;
                            return (0, pU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, pU.jsx)(Ty, {
                                level: oU.heading.level,
                                text: oU.heading.text,
                                anchor: oU.heading.anchor
                              }), (0, pU.jsx)(my, {
                                blocks: oU.blocks
                              })]
                            })
                          }
                          const sD = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function rD(UU) {
                            let {
                              page: oU,
                              section: yU
                            } = UU;
                            if ("methods" === oU.layout || "callbacks" === oU.layout) return (0, pU.jsx)(wD, {
                              method: Oy(yU),
                              pageId: oU.id,
                              anchor: yU.heading.anchor,
                              isCallback: "callbacks" === oU.layout
                            });
                            if ("settings" === oU.layout) {
                              const UU = function(UU) {
                                const oU = {
                                  name: UU.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const qU of UU.blocks) {
                                  var yU;
                                  if (ay(qU)) continue;
                                  const UU = "paragraph" === qU.kind ? qU.text.match(Jy) : null;
                                  if (!UU) {
                                    oU.description.push(qU);
                                    continue
                                  }
                                  const RU = null !== (yU = ry(UU[2])) && void 0 !== yU ? yU : UU[2];
                                  "Type" === UU[1] ? oU.type = RU : "Default" === UU[1] ? oU.defaultValue = RU : "" !== RU && (oU.example = RU)
                                }
                                return oU.type ? oU : null
                              }(yU);
                              if (UU) return (0, pU.jsx)(FD, {
                                setting: UU,
                                pageId: oU.id,
                                anchor: yU.heading.anchor,
                                setterSnippet: oU.setterSnippet
                              })
                            }
                            return "snippets" === oU.layout ? (0, pU.jsx)(eD, {
                              section: yU
                            }) : "changelog" === oU.layout ? (0, pU.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, pU.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, pU.jsx)(Ty, {
                                  level: 2,
                                  text: yU.heading.text,
                                  anchor: yU.heading.anchor
                                })
                              }), (0, pU.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, pU.jsx)(my, {
                                  blocks: Gy(yU.blocks)
                                })
                              })]
                            }) : oU.gallery ? (0, pU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, pU.jsx)(Ty, {
                                level: yU.heading.level,
                                text: yU.heading.text,
                                anchor: yU.heading.anchor
                              }), (0, pU.jsx)(Yq, {
                                kind: oU.gallery,
                                content: LU(oU),
                                blocks: yU.blocks
                              })]
                            }) : (0, pU.jsx)(lD, {
                              section: yU
                            })
                          }

                          function aD(UU) {
                            let {
                              page: oU,
                              onTocChange: yU
                            } = UU;
                            const RU = LU(oU),
                              [DU, VU] = (0, qU.useState)(""),
                              kU = "article" !== oU.layout,
                              MU = Ky(oU.gallery) ? oU.gallery : null,
                              ZU = null !== MU,
                              nU = DU.trim().toLowerCase(),
                              TU = (0, qU.useRef)(null),
                              hU = (0, qU.useCallback)((UU => {
                                var oU;
                                null === (oU = TU.current) || void 0 === oU || oU.preview(UU)
                              }), []),
                              PU = (0, qU.useMemo)((() => {
                                if (!oU.hasParticlePlayground) return [];
                                const UU = Hy(RU.intro).find((UU => "names" === UU.kind && !UU.names.some((UU => null !== Iy(UU.name)))));
                                return "names" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.names.map((UU => UU.name)) : []
                              }), [oU, RU]),
                              mU = (0, qU.useMemo)((() => {
                                if (!oU.hasTextPlayground) return [];
                                const UU = RU.sections.flatMap((UU => UU.blocks.flatMap((UU => {
                                  var oU;
                                  return (null !== (oU = Ay(UU)) && void 0 !== oU ? oU : []).flatMap((UU => Lo(UU.name) ? [UU.name] : []))
                                }))));
                                return [...new Set(UU)]
                              }), [oU, RU]),
                              CU = (0, qU.useMemo)((() => nU ? RU.sections.filter((UU => function(UU, oU) {
                                return !!UU.heading.text.toLowerCase().includes(oU) || UU.blocks.some((UU => (0, aU.k)(UU).toLowerCase().includes(oU)))
                              }(UU, nU))) : RU.sections), [RU, nU]),
                              wU = (0, qU.useMemo)((() => function(UU, oU) {
                                return "article" !== UU.layout ? oU.map((UU => ({
                                  anchor: UU.heading.anchor,
                                  text: UU.heading.text,
                                  level: 2
                                }))) : oU.flatMap((UU => {
                                  const oU = UU.blocks.flatMap((UU => "heading" === UU.kind && 3 === UU.level ? [{
                                    anchor: UU.anchor,
                                    text: UU.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: UU.heading.anchor,
                                    text: UU.heading.text,
                                    level: 2
                                  }, ...oU]
                                }))
                              }(oU, CU)), [oU, CU]);
                            return (0, qU.useEffect)((() => {
                              yU(wU)
                            }), [wU, yU]), (0, pU.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, pU.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, pU.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: RU.title || oU.title
                                }), (0, pU.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: oU.summary
                                }), (0, pU.jsx)(cq, {
                                  page: oU
                                }), kU && (0, pU.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, pU.jsxs)("span", {
                                    children: [(0, pU.jsx)("strong", {
                                      children: RU.sections.length
                                    }), " ", sD[oU.layout]]
                                  })
                                })]
                              }), "" === oU.slug && (0, pU.jsx)(Aq, {}), MU && (0, pU.jsx)(Nq, {
                                kind: MU
                              }, MU), oU.hasParticlePlayground && (0, pU.jsx)(nR, {
                                ref: TU,
                                textures: PU
                              }), !ZU && RU.intro.length > 0 && (0, pU.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: oU.gallery ? (0, pU.jsx)(Fq.Provider, {
                                  value: oU.hasParticlePlayground ? hU : null,
                                  children: (0, pU.jsx)(Yq, {
                                    kind: oU.gallery,
                                    content: RU,
                                    blocks: RU.intro
                                  })
                                }) : (0, pU.jsx)(my, {
                                  blocks: Gy(RU.intro)
                                })
                              }), oU.hasTextPlayground && (0, pU.jsx)(JR, {
                                fontAwesomeIcons: mU
                              }), oU.hasVoicePlayground && (0, pU.jsx)(fR, {}), oU.childPageIds && (0, pU.jsx)(Aq, {
                                cards: oU.childPageIds.map((UU => ({
                                  pageId: UU
                                }))),
                                label: oU.title
                              }), kU && (0, pU.jsx)(ly, {
                                className: "DocsFilterBar",
                                value: DU,
                                placeholder: `Filter ${RU.sections.length} ${sD[oU.layout]}\u2026`,
                                label: `Filter ${sD[oU.layout]}`,
                                onChange: VU,
                                count: nU ? {
                                  visible: CU.length,
                                  total: RU.sections.length
                                } : null
                              }), !ZU && (0, pU.jsxs)("div", {
                                className: `DocsSections Layout-${oU.layout}`,
                                children: [CU.map((UU => (0, pU.jsx)(rD, {
                                  page: oU,
                                  section: UU
                                }, UU.heading.anchor))), 0 === CU.length && (0, pU.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", sD[oU.layout], " match \u201c", DU, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const OD = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function JD(UU) {
                            let {
                              entry: oU,
                              isActive: yU,
                              onNavigate: qU,
                              label: RU,
                              children: VU
                            } = UU;
                            return (0, pU.jsx)("a", {
                              href: `#${oU.anchor}`,
                              "aria-label": RU,
                              className: DU()(`Level${oU.level}`, {
                                Active: yU
                              }),
                              "aria-current": yU ? "location" : void 0,
                              onClick: UU => {
                                UU.preventDefault(), qU(oU.anchor)
                              },
                              children: VU
                            })
                          }

                          function GD(UU) {
                            let {
                              toc: oU,
                              activeAnchor: yU,
                              onNavigate: RU
                            } = UU;
                            const VU = Math.max(0, oU.findIndex((UU => UU.anchor === yU))),
                              kU = (0, qU.useRef)(null),
                              MU = (0, qU.useRef)(!1);
                            (0, qU.useEffect)((() => {
                              var UU, yU;
                              const qU = null === (UU = kU.current) || void 0 === UU ? void 0 : UU.closest(".DocsToc"),
                                RU = null === (yU = kU.current) || void 0 === yU ? void 0 : yU.querySelector(".DocsTimelineNotch.Active");
                              if (!qU || !RU) return;
                              let DU = 0;
                              if (VU === oU.length - 1) DU = qU.scrollHeight;
                              else if (VU > 0) {
                                const UU = qU.getBoundingClientRect(),
                                  oU = RU.getBoundingClientRect();
                                DU = qU.scrollTop + oU.top + oU.height / 2 - (UU.top + qU.clientHeight / 2)
                              }
                              qU.scrollTo({
                                top: DU,
                                behavior: MU.current ? "smooth" : "auto"
                              }), MU.current = !0
                            }), [VU, oU.length]);
                            const ZU = [];
                            return oU.forEach(((UU, oU) => {
                              var yU, qU, RU;
                              const DU = function(UU) {
                                  const oU = UU.trim().match(OD);
                                  return oU ? {
                                    day: oU[1],
                                    month: `${oU[2]} ${oU[3]}`
                                  } : null
                                }(UU.text),
                                VU = null !== (yU = null === DU || void 0 === DU ? void 0 : DU.month) && void 0 !== yU ? yU : null;
                              null !== VU && (null === (qU = ZU.at(-1)) || void 0 === qU ? void 0 : qU.month) === VU || ZU.push({
                                month: VU,
                                entries: []
                              }), ZU.at(-1).entries.push({
                                entry: UU,
                                day: null !== (RU = null === DU || void 0 === DU ? void 0 : DU.day) && void 0 !== RU ? RU : null,
                                index: oU
                              })
                            })), (0, pU.jsx)("ol", {
                              ref: kU,
                              className: "DocsTimeline",
                              children: ZU.map((UU => {
                                let {
                                  month: oU,
                                  entries: yU
                                } = UU;
                                return (0, pU.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [oU && (0, pU.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: oU
                                  }), (0, pU.jsx)("ol", {
                                    children: yU.map((UU => {
                                      let {
                                        entry: oU,
                                        day: yU,
                                        index: qU
                                      } = UU;
                                      return (0, pU.jsx)("li", {
                                        className: DU()("DocsTimelineNotch", {
                                          Passed: qU < VU,
                                          Active: qU === VU
                                        }),
                                        children: (0, pU.jsx)(JD, {
                                          entry: oU,
                                          isActive: qU === VU,
                                          onNavigate: RU,
                                          label: oU.text,
                                          children: (0, pU.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== yU && void 0 !== yU ? yU : oU.text
                                          })
                                        })
                                      }, oU.anchor)
                                    }))
                                  })]
                                }, yU[0].entry.anchor)
                              }))
                            })
                          }

                          function YD(UU) {
                            let {
                              isChangelog: oU,
                              toc: yU,
                              activeAnchor: qU,
                              onNavigate: RU
                            } = UU;
                            return 0 === yU.length ? null : (0, pU.jsxs)(pU.Fragment, {
                              children: [(0, pU.jsx)("div", {
                                className: "DocsTocTitle",
                                children: oU ? "Updates" : "On this page"
                              }), oU ? (0, pU.jsx)(GD, {
                                toc: yU,
                                activeAnchor: qU,
                                onNavigate: RU
                              }) : (0, pU.jsx)("ul", {
                                children: yU.map((UU => (0, pU.jsx)("li", {
                                  children: (0, pU.jsx)(JD, {
                                    entry: UU,
                                    isActive: UU.anchor === qU,
                                    onNavigate: RU,
                                    children: UU.text.replace(/`/g, "")
                                  })
                                }, UU.anchor)))
                              })]
                            })
                          }
                          const QD = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            AD = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            HD = 20,
                            bD = 10,
                            xD = 40,
                            ND = 120;
                          let zD;

                          function vD(UU) {
                            const oU = UU.gallery;
                            if (!oU) return [];
                            if (Ky(oU)) return function(UU) {
                              return ey(UU).entries.map((UU => UU.name))
                            }(oU).map((yU => ({
                              page: UU,
                              anchor: xy(oU, yU),
                              title: yU,
                              kind: AD[oU],
                              text: "",
                              listedUnder: UU.title
                            })));
                            const yU = LU(UU);
                            return (0, aU.q)(yU).flatMap((qU => {
                              const RU = qU.heading ? `${UU.title} \u203a ${qU.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : UU.title;
                              return zy(oU, yU, qU.blocks).flatMap((yU => "names" !== yU.kind ? [] : yU.names.map((qU => {
                                const DU = yU.isSongs ? "Song" : AD[oU];
                                return {
                                  page: UU,
                                  anchor: qU.anchor,
                                  title: qU.name,
                                  kind: DU,
                                  text: "",
                                  listedUnder: RU
                                }
                              }))))
                            }))
                          }

                          function tD(UU, oU, yU) {
                            const qU = UU.title.toLowerCase();
                            let RU = 0;
                            if (qU === oU) RU = 100;
                            else if (qU.startsWith(oU)) RU = 80;
                            else if (qU.includes(oU)) RU = 60;
                            else if (yU.every((UU => qU.includes(UU)))) RU = 45;
                            else {
                              if (!UU.text.toLowerCase().includes(oU)) return 0;
                              RU = 20
                            }
                            return RU - Math.min(qU.length / 10, 9) + ("Page" === UU.kind ? 8 : "Method" === UU.kind ? 3 : 0) - (UU.listedUnder ? HD : 0)
                          }

                          function gD(UU, oU) {
                            const yU = UU.toLowerCase().indexOf(oU),
                              qU = Math.max(0, yU - ND / 3);
                            return `${qU>0?"\u2026":""}${UU.slice(qU,qU+ND)}${qU+ND<UU.length?"\u2026":""}`
                          }

                          function LD(UU) {
                            let {
                              text: oU,
                              query: yU
                            } = UU;
                            const qU = yU ? oU.toLowerCase().indexOf(yU) : -1;
                            return -1 === qU ? (0, pU.jsx)(pU.Fragment, {
                              children: oU
                            }) : (0, pU.jsxs)(pU.Fragment, {
                              children: [oU.slice(0, qU), (0, pU.jsx)("mark", {
                                children: oU.slice(qU, qU + yU.length)
                              }), oU.slice(qU + yU.length)]
                            })
                          }

                          function ID(UU) {
                            let {
                              basePath: oU,
                              onClose: yU
                            } = UU;
                            const RU = (0, kU.v)(),
                              [VU, MU] = (0, qU.useState)(""),
                              [ZU, nU] = (0, qU.useState)(0),
                              TU = (0, qU.useRef)(null),
                              hU = (0, qU.useRef)(null),
                              PU = VU.trim().toLowerCase(),
                              mU = (0, qU.useMemo)((() => {
                                const UU = (zD || (zD = zU.flatMap((UU => {
                                  const oU = LU(UU);
                                  return [{
                                    page: UU,
                                    anchor: "",
                                    title: UU.title,
                                    kind: "Page",
                                    text: UU.summary
                                  }, ...oU.sections.flatMap((oU => {
                                    const yU = oU.blocks.filter((UU => "paragraph" === UU.kind)).map(aU.k).join(" ").replace(/[`*]/g, ""),
                                      qU = {
                                        page: UU,
                                        anchor: oU.heading.anchor,
                                        title: oU.heading.text.replace(/`/g, ""),
                                        kind: QD[UU.layout],
                                        text: yU
                                      },
                                      RU = oU.blocks.flatMap((oU => "article" === UU.layout && "heading" === oU.kind && 3 === oU.level ? [{
                                        page: UU,
                                        anchor: oU.anchor,
                                        title: oU.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: qU.title
                                      }] : []));
                                    return [qU, ...RU]
                                  })), ...vD(UU)]
                                }))), zD);
                                if (!PU) return UU.filter((UU => "Page" === UU.kind));
                                const oU = PU.split(/\s+/);
                                let yU = 0;
                                return UU.map((UU => ({
                                  entry: UU,
                                  score: tD(UU, PU, oU)
                                }))).filter((UU => UU.score > 0)).sort(((UU, oU) => oU.score - UU.score)).filter((UU => !UU.entry.listedUnder || (yU++, yU <= bD))).slice(0, xD).map((UU => UU.entry))
                              }), [PU]);
                            (0, qU.useEffect)((() => {
                              nU(0)
                            }), [PU]), (0, qU.useEffect)((() => {
                              const UU = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === UU || void 0 === UU || UU.focus()
                              }
                            }), []), (0, qU.useEffect)((() => {
                              var UU, oU;
                              null === (UU = TU.current) || void 0 === UU || null === (oU = UU.querySelector(".Active")) || void 0 === oU || oU.scrollIntoView({
                                block: "nearest"
                              })
                            }), [ZU]);
                            const wU = UU => {
                              RU(SU(oU, UU.page, UU.anchor)), yU()
                            };
                            return (0, pU.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: UU => {
                                UU.target === UU.currentTarget && yU()
                              },
                              children: (0, pU.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: UU => {
                                  UU.target !== hU.current && UU.preventDefault()
                                },
                                onKeyDown: UU => {
                                  if ("Escape" === UU.key) yU();
                                  else if ("Tab" === UU.key) {
                                    var oU;
                                    UU.preventDefault(), null === (oU = hU.current) || void 0 === oU || oU.focus()
                                  }
                                },
                                children: [(0, pU.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, pU.jsx)(CU, {
                                    name: "magnifying-glass"
                                  }), (0, pU.jsx)("input", {
                                    ref: hU,
                                    autoFocus: !0,
                                    value: VU,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": mU.length > 0 ? `DocsSearchResult-${ZU}` : void 0,
                                    onChange: UU => {
                                      MU(UU.target.value)
                                    },
                                    onKeyDown: UU => {
                                      if ("ArrowDown" === UU.key || "ArrowUp" === UU.key) {
                                        UU.preventDefault();
                                        const oU = "ArrowDown" === UU.key ? 1 : -1;
                                        nU((ZU + oU + mU.length) % Math.max(mU.length, 1))
                                      } else "Enter" === UU.key && mU[ZU] && wU(mU[ZU])
                                    }
                                  }), (0, pU.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, pU.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: TU,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!PU && (0, pU.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), mU.map(((UU, oU) => {
                                    var yU;
                                    return (0, pU.jsxs)("li", {
                                      id: `DocsSearchResult-${oU}`,
                                      role: "option",
                                      "aria-selected": oU === ZU,
                                      className: DU()("DocsSearchResult", {
                                        Active: oU === ZU
                                      }),
                                      onMouseMove: () => {
                                        nU(oU)
                                      },
                                      onClick: () => {
                                        wU(UU)
                                      },
                                      children: [(0, pU.jsx)(CU, {
                                        name: UU.page.icon
                                      }), (0, pU.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, pU.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, pU.jsx)(LD, {
                                            text: UU.title,
                                            query: PU
                                          })
                                        }), UU.text && (0, pU.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, pU.jsx)(LD, {
                                            text: gD(UU.text, PU),
                                            query: PU
                                          })
                                        })]
                                      }), (0, pU.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === UU.kind ? "Page" : null !== (yU = UU.listedUnder) && void 0 !== yU ? yU : `${UU.kind} \xb7 ${UU.page.title}`
                                      })]
                                    }, `${UU.page.id}#${UU.anchor}`)
                                  })), PU && 0 === mU.length && (0, pU.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", VU, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function BD(UU, oU) {
                            if (oU < 10) return `${UU.toFixed(1)}s`;
                            const yU = Math.floor(UU);
                            return `${Math.floor(yU/60)}:${String(yU%60).padStart(2,"0")}`
                          }

                          function jD() {
                            const UU = hq((UU => UU.track)),
                              oU = hq((UU => UU.volume)),
                              [yU, RU] = (0, qU.useState)(0),
                              VU = (0, qU.useRef)(qq);
                            if ((0, qU.useEffect)((() => {
                                if (!UU) return;
                                if (RU(Cq()), "playing" !== UU.status) return;
                                let oU = 0;
                                const yU = () => {
                                  RU(Cq()), oU = requestAnimationFrame(yU)
                                };
                                return oU = requestAnimationFrame(yU), () => {
                                  cancelAnimationFrame(oU)
                                }
                              }), [UU]), !UU) return null;
                            const kU = "paused" !== UU.status,
                              MU = Math.min(yU, UU.duration);
                            return (0, pU.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, pU.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, pU.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": kU ? `Pause ${UU.name}` : `Play ${UU.name}`,
                                  onClick: mq,
                                  children: (0, pU.jsx)(CU, {
                                    name: kU ? "pause" : "play"
                                  })
                                }), (0, pU.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, pU.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, pU.jsx)("code", {
                                      children: UU.name
                                    }), (0, pU.jsx)("span", {
                                      children: UU.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, pU.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, pU.jsx)("span", {
                                      children: BD(MU, UU.duration)
                                    }), (0, pU.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: UU.duration || 1,
                                      step: .01,
                                      value: MU,
                                      disabled: 0 === UU.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${BD(MU,UU.duration)} of ${BD(UU.duration,UU.duration)}`,
                                      onChange: UU => {
                                        const oU = Number(UU.target.value);
                                        ! function(UU) {
                                          var oU;
                                          Mq = UU, null === (oU = Vq) || void 0 === oU || oU.seek(UU)
                                        }(oU), RU(oU)
                                      }
                                    }), (0, pU.jsx)("span", {
                                      children: UU.duration > 0 ? BD(UU.duration, UU.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, pU.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, pU.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === oU ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === oU ? wq(VU.current) : (VU.current = oU, wq(0))
                                    },
                                    children: (0, pU.jsx)(CU, {
                                      name: "volume",
                                      className: DU()({
                                        Muted: 0 === oU
                                      })
                                    })
                                  }), (0, pU.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: oU,
                                    "aria-label": "Volume",
                                    onChange: UU => {
                                      wq(Number(UU.target.value))
                                    }
                                  })]
                                }), (0, pU.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var oU;
                                    null === (oU = document.querySelector(`[data-docs-track="${CSS.escape(Rq(UU.name,UU.isSong))}"]`)) || void 0 === oU || oU.focus(), Kq()
                                  },
                                  children: (0, pU.jsx)(CU, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var SD = yU(38);
                          const dD = "docsTheme",
                            uD = window.matchMedia("(prefers-color-scheme: light)");

                          function XD(UU) {
                            let {
                              theme: oU,
                              onChange: yU
                            } = UU;
                            const qU = "dark" === oU ? "light" : "dark";
                            return (0, pU.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${qU} theme`,
                              title: `Switch to ${qU} theme`,
                              onClick: () => {
                                yU(qU)
                              },
                              children: (0, pU.jsx)(CU, {
                                name: "dark" === oU ? "moon" : "sun"
                              })
                            })
                          }
                          const ED = "https://github.com/Bloxdy/code-api",
                            WD = "https://discord.gg/playbloxd",
                            cD = 180,
                            iD = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function fD(UU) {
                            let {
                              basePath: oU,
                              activePageId: yU,
                              onNavigate: qU
                            } = UU;
                            return (0, pU.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: vU.map((UU => (0, pU.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, pU.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: UU.title
                                }), UU.pageIds.map((UU => {
                                  var RU;
                                  const kU = tU(UU);
                                  return (0, pU.jsxs)(VU.b, {
                                    to: SU(oU, kU),
                                    className: DU()("DocsNavLink", {
                                      Active: kU.id === yU
                                    }),
                                    "aria-current": kU.id === yU ? "page" : void 0,
                                    onClick: qU,
                                    children: [(0, pU.jsx)(CU, {
                                      name: kU.icon
                                    }), (0, pU.jsx)("span", {
                                      children: null !== (RU = kU.navTitle) && void 0 !== RU ? RU : kU.title
                                    })]
                                  }, kU.id)
                                }))]
                              }, UU.title)))
                            })
                          }

                          function UV(UU) {
                            let {
                              basePath: oU,
                              pageId: yU
                            } = UU;
                            const qU = vU.flatMap((UU => UU.pageIds)),
                              RU = qU.indexOf(yU),
                              DU = RU > 0 ? tU(qU[RU - 1]) : null,
                              kU = RU < qU.length - 1 ? tU(qU[RU + 1]) : null;
                            return (0, pU.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [DU ? (0, pU.jsxs)(VU.b, {
                                className: "DocsPagerLink Previous",
                                to: SU(oU, DU),
                                children: [(0, pU.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, pU.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: DU.title
                                })]
                              }) : (0, pU.jsx)("span", {}), kU && (0, pU.jsxs)(VU.b, {
                                className: "DocsPagerLink Next",
                                to: SU(oU, kU),
                                children: [(0, pU.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, pU.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: kU.title
                                })]
                              })]
                            })
                          }

                          function oV(UU) {
                            let {
                              basePath: oU,
                              embedded: yU = !1
                            } = UU;
                            const {
                              pageSlug: RU = ""
                            } = (0, kU.x)(), ZU = (0, kU.s)(), nU = (0, kU.v)(), TU = (hU = RU, zU.find((UU => UU.slug === hU)));
                            var hU;
                            const [PU, mU] = function() {
                              const [UU, oU] = (0, qU.useState)((() => {
                                const UU = SD.k.getItem(dD);
                                return "dark" === UU || "light" === UU ? UU : null
                              })), [yU, RU] = (0, qU.useState)(uD.matches ? "light" : "dark");
                              return (0, qU.useEffect)((() => {
                                const UU = () => {
                                  RU(uD.matches ? "light" : "dark")
                                };
                                return uD.addEventListener("change", UU), () => {
                                  uD.removeEventListener("change", UU)
                                }
                              }), []), [null !== UU && void 0 !== UU ? UU : yU, UU => {
                                SD.k.setItem(dD, UU), oU(UU)
                              }]
                            }(), [wU, KU] = (0, qU.useState)(null), [FU, eU] = (0, qU.useState)(!1), [lU, sU] = (0, qU.useState)(!1), [rU, OU] = (0, qU.useState)([]), JU = function(UU, oU) {
                              const [yU, RU] = (0, qU.useState)("");
                              return (0, qU.useEffect)((() => {
                                if (!oU) return;
                                let yU = 0;
                                const qU = () => {
                                    var qU, DU;
                                    yU = 0;
                                    const VU = oU.getBoundingClientRect().top + cD;
                                    let kU = null !== (qU = null === (DU = UU[0]) || void 0 === DU ? void 0 : DU.anchor) && void 0 !== qU ? qU : "";
                                    for (const oU of UU) {
                                      const UU = document.getElementById(oU.anchor);
                                      UU && UU.getBoundingClientRect().top <= VU && (kU = oU.anchor)
                                    }
                                    oU.scrollTop + oU.clientHeight >= oU.scrollHeight - 2 && oU.scrollTop > 0 && UU.length > 0 && (kU = UU[UU.length - 1].anchor), RU(kU)
                                  },
                                  DU = () => {
                                    yU || (yU = requestAnimationFrame(qU))
                                  };
                                return qU(), oU.addEventListener("scroll", DU, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(yU), oU.removeEventListener("scroll", DU)
                                }
                              }), [UU, oU]), yU
                            }(rU, wU), GU = "" === RU && ZU.hash ? function(UU) {
                              const oU = (0, aU.o)(UU);
                              if (IU(tU("welcome"), oU)) return null;
                              const yU = Object.hasOwn(jU, oU) ? jU[oU] : null;
                              if (yU) return {
                                page: tU(yU.pageId),
                                anchor: yU.anchor
                              };
                              const qU = tU("readme");
                              return IU(qU, oU) ? {
                                page: qU,
                                anchor: oU
                              } : BU(`#${oU}`)
                            }(ZU.hash) : null;
                            (0, qU.useEffect)((() => (MU.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              MU.e.set({
                                musicOnFromPage: !0
                              }), Kq()
                            })), []), (0, qU.useEffect)((() => {
                              const UU = UU => {
                                const oU = UU.target;
                                if (oU.closest(".DocsTextDialog")) return;
                                const yU = oU.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(oU.tagName);
                                "k" === UU.key && (UU.metaKey || UU.ctrlKey) || "/" === UU.key && !yU ? (UU.preventDefault(), sU(!0)) : "Escape" === UU.key && eU(!1)
                              };
                              return window.addEventListener("keydown", UU), () => {
                                window.removeEventListener("keydown", UU)
                              }
                            }), []);
                            const YU = (0, qU.useRef)(null);
                            (0, qU.useLayoutEffect)((() => {
                              var UU, oU;
                              if (!wU) return;
                              const yU = YU.current === ZU.pathname;
                              YU.current = ZU.pathname;
                              const qU = (0, aU.o)(ZU.hash),
                                RU = qU ? document.getElementById(qU) : null;
                              if (null === (UU = wU.querySelector(".DocsTargeted")) || void 0 === UU || UU.classList.remove("DocsTargeted"), null === RU || void 0 === RU || null === (oU = RU.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === oU || oU.classList.add("DocsTargeted"), RU) {
                                var DU;
                                const UU = RU.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (DU = RU.closest(".DocsChangelogEntry")) && void 0 !== DU ? DU : RU).scrollIntoView({
                                  block: UU ? "center" : "start",
                                  behavior: yU ? "smooth" : "auto"
                                })
                              } else yU || wU.scrollTo({
                                top: 0
                              })
                            }), [wU, ZU.pathname, ZU.hash, ZU.key]);
                            const QU = (0, qU.useCallback)((() => {
                                eU(!1)
                              }), []),
                              AU = (0, qU.useCallback)((UU => {
                                nU({
                                  hash: UU
                                })
                              }), [nU]);
                            if (GU) return (0, pU.jsx)(kU.d, {
                              replace: !0,
                              to: SU(oU, GU.page, GU.anchor)
                            });
                            if (!TU) return (0, pU.jsx)(kU.d, {
                              replace: !0,
                              to: oU
                            });
                            const HU = yU ? "div" : "main";
                            return (0, pU.jsx)(po.Provider, {
                              value: oU,
                              children: (0, pU.jsx)(mo.Provider, {
                                value: wU,
                                children: (0, pU.jsxs)("div", {
                                  ref: KU,
                                  className: DU()("DocsSite", {
                                    Embedded: yU,
                                    NavOpen: FU
                                  }),
                                  "data-theme": PU,
                                  children: [(0, pU.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, pU.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": FU ? "Close menu" : "Open menu",
                                      "aria-expanded": FU,
                                      onClick: () => {
                                        eU(!FU)
                                      },
                                      children: (0, pU.jsx)(CU, {
                                        name: FU ? "cross" : "menu"
                                      })
                                    }), (0, pU.jsxs)(VU.b, {
                                      to: oU,
                                      className: "DocsBrand",
                                      children: [(0, pU.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, pU.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, pU.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, pU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        sU(!0)
                                      },
                                      children: [(0, pU.jsx)(CU, {
                                        name: "magnifying-glass"
                                      }), (0, pU.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, pU.jsxs)("kbd", {
                                        children: [iD ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, pU.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, pU.jsxs)("a", {
                                        href: WD,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, pU.jsx)(CU, {
                                          name: "discord"
                                        }), (0, pU.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, pU.jsxs)("a", {
                                        href: ED,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, pU.jsx)(CU, {
                                          name: "external-link"
                                        }), (0, pU.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !yU && (0, pU.jsxs)(VU.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, pU.jsx)(CU, {
                                          name: "play"
                                        }), (0, pU.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, pU.jsx)(XD, {
                                        theme: PU,
                                        onChange: mU
                                      })]
                                    })]
                                  }), (0, pU.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, pU.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, pU.jsx)(fD, {
                                        basePath: oU,
                                        activePageId: TU.id,
                                        onNavigate: QU
                                      })
                                    }), (0, pU.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: QU
                                    }), (0, pU.jsxs)(HU, {
                                      className: "DocsMain",
                                      children: [(0, pU.jsx)(aD, {
                                        page: TU,
                                        onTocChange: OU
                                      }, TU.id), (0, pU.jsx)(UV, {
                                        basePath: oU,
                                        pageId: TU.id
                                      })]
                                    }), (0, pU.jsx)("aside", {
                                      className: DU()("DocsToc", {
                                        Timeline: "changelog" === TU.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, pU.jsx)(YD, {
                                        isChangelog: "changelog" === TU.layout,
                                        toc: rU,
                                        activeAnchor: JU,
                                        onNavigate: AU
                                      })
                                    })]
                                  }), (0, pU.jsx)(jD, {}), lU && (0, pU.jsx)(ID, {
                                    basePath: oU,
                                    onClose: () => {
                                      sU(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6335: (UU, oU, yU) => {
                          yU.d(oU, {
                            b: () => kU
                          });
                          var qU = yU(68),
                            RU = yU(390),
                            DU = yU(2325),
                            VU = yU(1548);

                          function kU(UU) {
                            let {
                              text: oU
                            } = UU;
                            const yU = [];
                            let kU = "";
                            return (0, RU.hc)(oU).forEach(((UU, oU) => {
                              if ("string" === typeof UU || !(0, DU.f)(UU.icon)) return void(kU += "string" === typeof UU ? UU : UU.icon);
                              const RU = Math.max(0, kU.trimEnd().search(/\S{1,12}$/));
                              yU.push((0, VU.jsxs)(qU.Fragment, {
                                children: [kU.slice(0, RU), (0, VU.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [kU.slice(RU), (0, VU.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": UU.icon,
                                    children: (0, VU.jsx)(DU.d, {
                                      itemName: UU.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, oU)), kU = ""
                            })), yU.push(kU), (0, VU.jsx)(VU.Fragment, {
                              children: yU
                            })
                          }
                        }, 6265: (UU, oU, yU) => {
                          yU.d(oU, {
                            c: () => KU,
                            b: () => wU
                          });
                          var qU = yU(68),
                            RU = yU(1793),
                            DU = yU(2306),
                            VU = yU(6270),
                            kU = yU(1548);
                          const MU = (0, qU.memo)((function(UU) {
                            let {
                              initialParameters: oU
                            } = UU;
                            const yU = (0, qU.useRef)(null),
                              RU = (0, qU.useRef)(null),
                              MU = (0, qU.useRef)(0),
                              ZU = (0, qU.useRef)(null),
                              nU = oU.description,
                              TU = oU.zq,
                              {
                                scale: hU,
                                rotation: PU
                              } = null !== oU && void 0 !== oU ? oU : {},
                              pU = (0, VU.d)();
                            return (0, qU.useEffect)((() => {
                              const UU = pU.onFrame((() => {
                                const UU = pU.getState();
                                if (!UU.isActive || !yU.current || !RU.current) return;
                                const oU = UU.state;
                                if (yU.current.value = oU.progress, oU.clickCount > MU.current) {
                                  MU.current = oU.clickCount;
                                  const UU = RU.current;
                                  UU.classList.add("pulse"), ZU.current = setTimeout((() => {
                                    UU.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(ZU.current), UU()
                              }
                            }), [pU]), (0, kU.jsx)(kU.Fragment, {
                              children: (0, kU.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== hU && {
                                    "--scale": hU
                                  },
                                  ...null !== PU && {
                                    "--rotation": `${PU}deg`
                                  }
                                },
                                children: [(0, kU.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: yU
                                }), (0, kU.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: RU,
                                  children: (0, kU.jsx)(DU.c, {
                                    text: [{
                                      icon: TU
                                    }]
                                  })
                                }), (0, kU.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, kU.jsx)(DU.c, {
                                    text: nU
                                  })
                                })]
                              })
                            })
                          }));
                          var ZU = yU(1350),
                            nU = yU.n(ZU);
                          const TU = 2 * Math.PI * 90,
                            hU = (0, qU.memo)((function(UU) {
                              let {
                                initialParameters: oU
                              } = UU;
                              const yU = (0, qU.useRef)(null),
                                RU = (0, qU.useRef)(null),
                                MU = (0, qU.useRef)(null),
                                ZU = oU.label,
                                hU = oU.icon,
                                PU = oU.gq,
                                {
                                  scale: pU,
                                  rotation: mU,
                                  Lq: CU
                                } = null !== oU && void 0 !== oU ? oU : {},
                                wU = (0, VU.d)();
                              return (0, qU.useEffect)((() => {
                                const UU = wU.onFrame((() => {
                                  var UU, oU;
                                  const qU = wU.getState();
                                  if (!qU.isActive || !RU.current) return;
                                  const DU = qU.state,
                                    VU = null !== (UU = DU.timeRemaining) && void 0 !== UU ? UU : 0,
                                    kU = null !== (oU = DU.tq) && void 0 !== oU ? oU : 1,
                                    ZU = TU * (1 - VU / kU);
                                  RU.current.style.strokeDashoffset = `${ZU}`, yU.current && (yU.current.style.opacity = VU > 0 ? "1" : "0"), MU.current && PU && (MU.current.textContent = `${(VU/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  UU()
                                }
                              }), [wU, PU]), (0, kU.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: yU,
                                style: {
                                  ...null !== pU && {
                                    "--scale": pU
                                  },
                                  ...null !== mU && {
                                    "--rotation": `${mU}deg`
                                  }
                                },
                                children: [(0, kU.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, kU.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, kU.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, kU.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: TU,
                                      ref: RU
                                    })]
                                  }), (0, kU.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, kU.jsx)(DU.c, {
                                      text: [{
                                        icon: hU
                                      }],
                                      className: nU()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: CU
                                      })
                                    })
                                  })]
                                }), (0, kU.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, kU.jsx)(DU.c, {
                                    text: ZU,
                                    className: "QTETimedClickLabelText"
                                  }), PU && (0, kU.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: MU
                                  })]
                                })]
                              })
                            })),
                            PU = (0, qU.memo)((function(UU) {
                              let {
                                initialParameters: oU
                              } = UU;
                              const yU = (0, qU.useRef)(null),
                                RU = (0, qU.useRef)(null),
                                MU = (0, qU.useRef)(null),
                                ZU = (0, qU.useRef)(!1),
                                nU = oU.description,
                                TU = null === oU || void 0 === oU ? void 0 : oU.icon,
                                hU = (0, VU.d)();
                              return (0, qU.useEffect)((() => {
                                const UU = hU.onFrame((() => {
                                  const UU = hU.getState();
                                  if (!UU.isActive) return;
                                  const oU = UU.state;
                                  if (yU.current) {
                                    const UU = 100 * (oU.catchZonePosition - oU.Bq / 2);
                                    yU.current.style.left = `${UU}%`, yU.current.style.width = 100 * oU.Bq + "%", oU.isCatching !== ZU.current && (ZU.current = oU.isCatching, oU.isCatching ? yU.current.classList.add("catching") : yU.current.classList.remove("catching"))
                                  }
                                  RU.current && (RU.current.style.left = 100 * oU.moverPosition + "%"), MU.current && (MU.current.value = oU.progress)
                                }));
                                return () => {
                                  UU()
                                }
                              }), [hU]), (0, kU.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, kU.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, kU.jsx)(DU.c, {
                                    text: nU
                                  })
                                }), (0, kU.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: MU
                                }), (0, kU.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, kU.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: yU
                                  }), (0, kU.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: RU,
                                    children: (0, kU.jsx)("span", {
                                      children: TU && (0, kU.jsx)(DU.c, {
                                        text: [{
                                          icon: TU,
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
                          var pU = yU(734);
                          const mU = (0, qU.memo)((function(UU) {
                              let {
                                initialParameters: oU
                              } = UU;
                              const yU = (0, qU.useRef)(null),
                                RU = oU.label,
                                MU = oU.Wq,
                                {
                                  icon: ZU,
                                  scale: nU,
                                  rotation: TU
                                } = null !== oU && void 0 !== oU ? oU : {},
                                hU = 100 * (.5 - MU / 2),
                                PU = 100 * MU,
                                mU = (0, VU.d)();
                              return (0, qU.useEffect)((() => {
                                const UU = mU.onFrame((() => {
                                  const UU = mU.getState();
                                  if (!UU.isActive || !yU.current) return;
                                  const oU = UU.state;
                                  yU.current.style.left = 100 * oU.markerPosition + "%"
                                }));
                                return () => {
                                  UU()
                                }
                              }), [mU]), (0, kU.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, pU.P)(nU) && {
                                    "--scale": nU
                                  },
                                  ...!(0, pU.P)(TU) && {
                                    "--rotation": `${TU}deg`
                                  }
                                },
                                children: [ZU && (0, kU.jsx)(DU.c, {
                                  text: [{
                                    icon: ZU
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, kU.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, kU.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${hU}%`,
                                      width: `${PU}%`
                                    }
                                  }), (0, kU.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: yU
                                  })]
                                }), (0, kU.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, kU.jsx)(DU.c, {
                                    text: RU
                                  })
                                })]
                              })
                            })),
                            CU = (0, qU.memo)((function(UU) {
                              let {
                                initialParameters: oU
                              } = UU;
                              const yU = (0, qU.useRef)(null),
                                [RU, MU] = (0, qU.useState)((() => new Array(oU.iq).fill("pending"))),
                                [ZU, nU] = (0, qU.useState)((() => {
                                  const UU = oU.oR;
                                  return (0, pU.P)(UU) || UU <= 0 ? [] : new Array(UU).fill("pending")
                                })),
                                TU = oU.label,
                                {
                                  icon: hU
                                } = oU,
                                PU = (0, qU.useRef)(0),
                                mU = (0, qU.useRef)(0),
                                CU = (0, qU.useRef)([]),
                                wU = (0, VU.d)();
                              return (0, qU.useEffect)((() => {
                                const UU = wU.onFrame((() => {
                                  const UU = wU.getState();
                                  if (!UU.isActive || !yU.current) return;
                                  const oU = UU.state,
                                    qU = 30 + 60 * oU.outerCircleProgress;
                                  if (yU.current.setAttribute("r", String(qU)), !0 === oU.lastClickResult && oU.successes > PU.current) {
                                    yU.current.classList.remove("QTERhythmClickOuterCircle--miss"), yU.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const UU = setTimeout((() => {
                                      var UU;
                                      null === (UU = yU.current) || void 0 === UU || UU.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    CU.current.push(UU)
                                  } else if (!1 === oU.lastClickResult && oU.misses > mU.current) {
                                    yU.current.classList.remove("QTERhythmClickOuterCircle--hit"), yU.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const UU = setTimeout((() => {
                                      var UU;
                                      null === (UU = yU.current) || void 0 === UU || UU.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    CU.current.push(UU)
                                  }
                                  oU.successes === PU.current && oU.misses === mU.current || (PU.current = oU.successes, mU.current = oU.misses, MU((UU => {
                                    const yU = [...UU];
                                    for (let qU = 0; qU < oU.iq; qU++) yU[qU] = qU < oU.successes ? "success" : "pending";
                                    return yU
                                  })), nU((UU => {
                                    if (0 === UU.length) return UU;
                                    const yU = [...UU];
                                    for (let qU = 0; qU < yU.length; qU++) yU[qU] = qU < oU.misses ? "miss" : "pending";
                                    return yU
                                  })))
                                }));
                                return () => {
                                  UU();
                                  for (const UU of CU.current) clearTimeout(UU);
                                  CU.current = []
                                }
                              }), [wU]), (0, kU.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, kU.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: RU.map(((UU, oU) => (0, kU.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === UU ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, oU)))
                                }), (0, kU.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, kU.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, kU.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, kU.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: yU
                                    })]
                                  }), hU && (0, kU.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, kU.jsx)(DU.c, {
                                      text: [{
                                        icon: hU
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), ZU.length > 0 && (0, kU.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: ZU.map(((UU, oU) => (0, kU.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === UU ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, oU)))
                                }), (0, kU.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, kU.jsx)(DU.c, {
                                    text: TU
                                  })
                                })]
                              })
                            }));

                          function wU(UU) {
                            let {
                              qte: oU
                            } = UU;
                            switch (oU.type) {
                              case "progressBar":
                                return (0, kU.jsx)(MU, {
                                  initialParameters: oU.parameters
                                });
                              case "timedClick":
                                return (0, kU.jsx)(hU, {
                                  initialParameters: oU.parameters
                                });
                              case "gravityBar":
                                return (0, kU.jsx)(PU, {
                                  initialParameters: oU.parameters
                                });
                              case "precisionBar":
                                return (0, kU.jsx)(mU, {
                                  initialParameters: oU.parameters
                                });
                              case "rhythmClick":
                                return (0, kU.jsx)(CU, {
                                  initialParameters: oU.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const KU = (0, qU.memo)((function() {
                            const [UU, oU] = (0, qU.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, RU.i)("qteStateUpdated", (UU => {
                              oU(UU)
                            })), UU.isActive && UU.type ? (0, kU.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, kU.jsx)(wU, {
                                qte: UU
                              })
                            }) : null
                          }))
                        }, 6270: (UU, oU, yU) => {
                          yU.d(oU, {
                            c: () => kU,
                            d: () => MU
                          });
                          var qU = yU(68),
                            RU = yU(1569),
                            DU = yU(6277);
                          const VU = {
                              getState: () => DU.e.getCurrentState(),
                              onFrame: RU.M
                            },
                            kU = (0, qU.createContext)(VU);

                          function MU() {
                            return (0, qU.useContext)(kU)
                          }
                        }, 6340: (UU, oU, yU) => {
                          yU.d(oU, {
                            e: () => xU,
                            f: () => bU
                          });
                          var qU = yU(6342),
                            RU = yU(390);
                          const DU = 120,
                            VU = 260,
                            kU = 1.15,
                            MU = 1.2,
                            ZU = 2,
                            nU = 1.08,
                            TU = .8,
                            hU = .95,
                            PU = 8,
                            pU = "[\"')\\]\u300d\u300f\uff09]*",
                            mU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${pU}$`),
                            CU = new RegExp(`[?\uff1f]${pU}$`),
                            wU = new RegExp(`[!\uff01]${pU}$`),
                            KU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            FU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            eU = new RegExp(`[${FU}]`),
                            lU = new RegExp(`[${FU}]|[^${FU}]+`, "g"),
                            sU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function rU(UU) {
                            let oU = 2166136261;
                            for (let yU = 0; yU < UU.length; yU++) oU ^= UU.charCodeAt(yU), oU = Math.imul(oU, 16777619);
                            return (oU >>> 0) / 4294967295 * 2 - 1
                          }

                          function aU(UU) {
                            var oU;
                            if (eU.test(UU)) return 1;
                            const yU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              qU = yU.replace(/[^0-9]/g, "");
                            if (qU.length > 0 && !/\p{L}/u.test(yU)) return Math.min(qU.length, 4);
                            const RU = null !== (oU = yU.match(sU)) && void 0 !== oU ? oU : [];
                            if (0 === RU.length) {
                              var DU, VU;
                              const UU = null !== (DU = null === (VU = yU.match(/\p{L}/gu)) || void 0 === VU ? void 0 : VU.length) && void 0 !== DU ? DU : 0;
                              return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), PU)
                            }
                            const kU = yU.replace(/[^\p{L}]/gu, ""),
                              MU = RU.length > 1 && "e" === RU.at(-1) && kU.endsWith("e") && !kU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
                            return Math.min(RU.length - (MU ? 1 : 0), PU)
                          }

                          function OU(UU) {
                            return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function JU(UU) {
                            const oU = UU.replace(/[^\p{L}]/gu, "");
                            return oU.length >= 2 && oU === oU.toUpperCase() && oU !== oU.toLowerCase()
                          }

                          function GU(UU, oU) {
                            var yU;
                            const PU = oU && (0, qU.i)(oU),
                              pU = null !== (yU = null === PU || void 0 === PU ? void 0 : PU.syllableMs) && void 0 !== yU ? yU : qU.c,
                              FU = function(UU) {
                                const oU = [];
                                for (const qU of (0, RU.hc)(UU))
                                  if ("string" === typeof qU)
                                    for (const UU of qU.split(/(\s+)/)) {
                                      if ("" === UU) continue;
                                      if (/^\s+$/.test(UU)) {
                                        oU.push({
                                          kind: "space",
                                          text: UU
                                        });
                                        continue
                                      }
                                      if (!eU.test(UU)) {
                                        oU.push({
                                          kind: "word",
                                          text: UU,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let qU = !0;
                                      for (const RU of null !== (yU = UU.match(lU)) && void 0 !== yU ? yU : []) {
                                        var yU;
                                        const UU = oU.at(-1);
                                        qU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || eU.test(RU) || /[\p{L}\p{N}]/u.test(RU) ? (qU || oU.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), oU.push({
                                          kind: "word",
                                          text: RU,
                                          delayMs: 0
                                        }), qU = !1) : UU.text += RU
                                      }
                                    } else oU.push({
                                      kind: "icon",
                                      text: qU.icon,
                                      delayMs: 0
                                    });
                                return oU
                              }(UU),
                              sU = [];
                            let GU = [];
                            for (const qU of FU) "space" !== qU.kind && (GU.push(qU), mU.test(qU.text) && (sU.push(GU), GU = []));
                            sU.push(GU);
                            const YU = [];
                            let QU = 0;
                            for (const qU of sU) {
                              var AU, HU;
                              const UU = null !== (AU = null === (HU = qU.at(-1)) || void 0 === HU ? void 0 : HU.text) && void 0 !== AU ? AU : "",
                                oU = CU.test(UU),
                                yU = wU.test(UU),
                                RU = qU.map((UU => "word" === UU.kind ? aU(UU.text) : 1)),
                                FU = RU.findLastIndex((UU => UU > 0));
                              for (const [CU, wU] of qU.entries()) {
                                const UU = "word" === wU.kind,
                                  qU = RU[CU];
                                wU.delayMs = QU;
                                for (let RU = 0; PU && RU < qU; RU++) {
                                  const {
                                    intonation: DU
                                  } = PU;
                                  let VU = FU > 0 ? -DU.declineSemitones * (CU / FU) : 0;
                                  VU += rU(`${OU(wU.text)}|${RU}`) * DU.variationSemitones;
                                  const mU = Math.min(1, DU.variationSemitones);
                                  let KU = PU.glideSemitones,
                                    eU = 1;
                                  yU && (VU += DU.exclaimLiftSemitones, eU *= kU), oU && CU === FU && (VU += DU.questionRiseSemitones * (qU > 1 ? .5 + .5 * RU / (qU - 1) : 1), RU === qU - 1 && (KU = Math.abs(KU) + DU.questionRiseSemitones / 2)), UU && JU(wU.text) && (VU += ZU * mU, eU *= MU), qU > 1 && 0 === RU && (VU += TU * mU, eU *= nU), YU.push({
                                    atMs: QU + RU * pU,
                                    semitones: VU,
                                    glideSemitones: KU,
                                    durationMs: RU < qU - 1 ? Math.min(PU.durationMs, pU * hU) : PU.durationMs,
                                    level: eU
                                  })
                                }
                                QU += qU * pU + (mU.test(wU.text) ? VU : KU.test(wU.text) ? DU : 0)
                              }
                            }
                            return {
                              pieces: FU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
                                kind: "icon",
                                icon: UU.text,
                                delayMs: UU.delayMs
                              } : {
                                kind: "word",
                                text: UU.text,
                                delayMs: UU.delayMs
                              })),
                              blips: YU
                            }
                          }
                          var YU = yU(1440),
                            QU = yU(1510),
                            AU = yU(2343);

                          function HU(UU) {
                            if ("string" === typeof UU) return UU;
                            const oU = QU.e.get().getCurrentLanguageCode();
                            return (0, YU.u)(oU, UU.translationKey, (0, YU.q)(UU.params, AU.c.shown))
                          }

                          function bU(UU) {
                            const oU = void 0 === UU.voice ? null : (0, qU.l)(UU.voice),
                              yU = oU && (0, qU.i)(oU);
                            return {
                              plan: GU(HU(UU.line), yU),
                              synth: yU
                            }
                          }

                          function xU(UU) {
                            const oU = [];
                            let yU = [];
                            for (const [RU, DU] of UU.entries()) {
                              var qU;
                              "space" === DU.kind && (" " !== DU.text || "icon" !== (null === (qU = UU[RU + 1]) || void 0 === qU ? void 0 : qU.kind)) ? (yU.length > 0 && oU.push(yU), oU.push([DU]), yU = []) : yU.push(DU)
                            }
                            return yU.length > 0 && oU.push(yU), oU
                          }
                        }, 6349: (UU, oU, yU) => {
                          yU.d(oU, {
                            c: () => nU,
                            d: () => TU
                          });
                          var qU = yU(6353),
                            RU = yU(21);
                          const DU = .25,
                            VU = .85,
                            kU = .02,
                            MU = .01;

                          function ZU(UU, oU, yU, qU, RU, DU, kU) {
                            const {
                              waveform: MU,
                              pitchHz: ZU,
                              attackMs: nU,
                              releaseMs: TU,
                              lowpassHz: hU
                            } = yU, PU = RU + qU.durationMs / 1e3, pU = ZU * 2 ** (qU.semitones / 12), mU = UU.createOscillator();
                            mU.type = MU, mU.frequency.setValueAtTime(pU, RU), mU.frequency.exponentialRampToValueAtTime(pU * 2 ** (qU.glideSemitones / 12), PU);
                            const CU = RU + Math.min(nU, qU.durationMs) / 1e3,
                              wU = UU.createGain();
                            wU.gain.setValueAtTime(0, RU), wU.gain.linearRampToValueAtTime(DU, CU), wU.gain.linearRampToValueAtTime(DU * VU, Math.max(CU, PU - TU / 1e3)), wU.gain.linearRampToValueAtTime(0, PU);
                            const KU = [mU];
                            if (null !== hU) {
                              const oU = UU.createBiquadFilter();
                              oU.type = "lowpass", oU.frequency.value = hU, KU.push(oU)
                            }
                            KU.push(wU, oU);
                            for (let VU = 1; VU < KU.length; VU++) KU[VU - 1].connect(KU[VU]);
                            return mU.onended = () => {
                              for (const UU of KU.slice(0, -1)) UU.disconnect();
                              kU()
                            }, mU.start(RU), mU.stop(PU), mU
                          }

                          function nU(UU, oU, yU, qU, RU, VU) {
                            if (0 === qU.length) return VU(), () => {};
                            const nU = DU * yU.volume * RU,
                              TU = UU.createGain();
                            TU.connect(oU);
                            const hU = UU.currentTime + kU,
                              PU = new Set;
                            for (const DU of qU) {
                              const oU = ZU(UU, TU, yU, DU, hU + DU.atMs / 1e3, nU * DU.level, (() => {
                                PU.delete(oU), 0 === PU.size && (TU.disconnect(), VU())
                              }));
                              PU.add(oU)
                            }
                            return () => {
                              const oU = UU.currentTime;
                              TU.gain.setTargetAtTime(0, oU, MU);
                              for (const UU of PU) try {
                                UU.stop(oU + 5 * MU)
                              } catch {}
                            }
                          }

                          function TU(UU, oU) {
                            var yU;
                            const DU = qU.Howler.ctx,
                              VU = qU.Howler.masterGain;
                            if (!DU || !VU || !RU.e.get("soundOnFromAd")) return () => {};
                            const kU = qU.Howler;
                            return null === (yU = kU._autoResume) || void 0 === yU || yU.call(kU), nU(DU, VU, UU, oU, RU.e.get("soundVolume"), (() => {
                              var UU;
                              null === (UU = kU._autoSuspend) || void 0 === UU || UU.call(kU)
                            }))
                          }
                        }, 6325: (UU, oU, yU) => {
                          yU.d(oU, {
                            d: () => kU,
                            g: () => RU,
                            j: () => MU,
                            k: () => VU,
                            l: () => DU
                          });
                          var qU = yU(6320);
                          const RU = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            DU = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            VU = `${qU.k} lists every page of the Bloxd Code API docs.`;

                          function kU(UU, oU) {
                            return `${UU.url}${encodeURIComponent(oU.toWellFormed())}`
                          }

                          function MU(UU) {
                            const oU = kU(RU, UU);
                            return oU.length <= 3e4 ? {
                              url: oU,
                              sendsPrompt: !0
                            } : {
                              url: new URL(RU.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6353: (UU, oU, yU) => {
                          yU.r(oU), yU.d(oU, {
                            Howl: () => RU.Howl,
                            Howler: () => RU.Howler,
                            musicOutput: () => FU,
                            readyAudioContext: () => eU,
                            whenAudioOutput: () => mU
                          });
                          var qU, RU = yU(6356),
                            DU = yU(5298),
                            VU = yU(6045);
                          const kU = RU.Howler;

                          function MU() {
                            var UU, oU;
                            if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
                            const yU = navigator.audioSession;
                            let qU;
                            "auto" === (null === yU || void 0 === yU ? void 0 : yU.type) && (yU.type = "ambient");
                            try {
                              qU = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const RU = qU.createGain();
                            RU.gain.setValueAtTime(kU._muted ? 0 : null !== (UU = kU._volume) && void 0 !== UU ? UU : 1, qU.currentTime), RU.connect(qU.destination), kU.ctx = qU, kU.masterGain = RU, null === (oU = kU._setup) || void 0 === oU || oU.call(kU)
                          }
                          kU._mobileUnloaded = !0;
                          const ZU = kU.volume.bind(RU.Howler);
                          kU.volume = function() {
                            return MU(), ZU(...arguments)
                          };
                          const nU = kU.mute.bind(RU.Howler);
                          kU.mute = UU => (MU(), nU(UU));
                          const TU = RU.Howl.prototype,
                            hU = TU.init;
                          TU.init = function(UU) {
                            return MU(), hU.call(this, UU)
                          };
                          let PU = [];
                          const pU = kU._setup;

                          function mU(UU) {
                            kU.ctx && kU.masterGain ? UU() : PU.push(UU)
                          }

                          function CU() {
                            for (; kU._html5AudioPool.length < kU.html5PoolSize;) {
                              const UU = new Audio;
                              UU._unlocked = !0, kU._releaseHtml5Audio(UU)
                            }
                            for (const oU of kU._howls)
                              if (!oU._webAudio)
                                for (const yU of oU._getSoundIds()) {
                                  var UU;
                                  const qU = null === (UU = oU._soundById(yU)) || void 0 === UU ? void 0 : UU._node;
                                  qU && !qU._unlocked && (qU._unlocked = !0, qU.load())
                                }
                          }
                          kU._setup = function() {
                            if (null === pU || void 0 === pU || pU.call(this), kU.ctx && kU.masterGain && PU.length > 0) {
                              const oU = PU;
                              PU = [];
                              for (const yU of oU) try {
                                yU()
                              } catch (UU) {
                                console.error("Audio output waiter failed", UU)
                              }
                            }
                          }, (0, VU.l)() && (kU._unlockAudio = () => {
                            const UU = kU.ctx;
                            if (kU._audioUnlocked || !UU) return;
                            kU.autoUnlock = !1;
                            const oU = UU.createBuffer(1, 1, 22050);
                            kU._scratchBuffer = oU;
                            const yU = new AbortController;
                            let qU = "afterPaint";
                            const RU = () => {
                                var qU;
                                if (kU._audioUnlocked) return;
                                null === (qU = kU._autoResume) || void 0 === qU || qU.call(kU);
                                const RU = UU.createBufferSource();
                                RU.buffer = oU, RU.connect(UU.destination), RU.start(0), UU.resume().catch((() => {})), RU.onended = () => {
                                  RU.disconnect(0), kU._audioUnlocked = !0, yU.abort();
                                  for (const UU of kU._howls) UU._emit("unlock")
                                }
                              },
                              MU = () => {
                                CU(), RU()
                              },
                              ZU = oU => {
                                if (CU(), "inTap" === qU) {
                                  if ("running" === UU.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), RU()
                                } else "afterPaint" === qU && (qU = "queued", (0, DU.c)(oU.timeStamp, (() => {
                                  qU = "inTap", RU()
                                })))
                              };
                            for (const DU of ["touchstart", "touchend"]) document.addEventListener(DU, MU, {
                              capture: !0,
                              signal: yU.signal
                            });
                            for (const DU of VU.e) document.addEventListener(DU, ZU, {
                              capture: !0,
                              signal: yU.signal
                            })
                          });
                          let wU = 0;
                          const KU = null === (qU = kU._autoSuspend) || void 0 === qU ? void 0 : qU.bind(RU.Howler);

                          function FU() {
                            eU();
                            const {
                              ctx: UU,
                              masterGain: oU
                            } = kU;
                            return UU && oU ? {
                              ctx: UU,
                              destination: oU,
                              holdAwake: UU => {
                                var oU, yU;
                                (wU += UU ? 1 : -1, UU) ? null === (oU = kU._autoResume) || void 0 === oU || oU.call(kU): null === (yU = kU._autoSuspend) || void 0 === yU || yU.call(kU)
                              },
                              wake: () => {
                                var oU;
                                "running" !== UU.state && (null === (oU = kU._autoResume) || void 0 === oU || oU.call(kU), UU.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function eU() {
                            var UU;
                            (kU.volume(), kU.ctx && kU.autoUnlock) && (null === (UU = kU._unlockAudio) || void 0 === UU || UU.call(kU))
                          }
                          KU && (kU._autoSuspend = () => wU > 0 ? RU.Howler : KU())
                        }, 6252: (UU, oU, yU) => {
                          yU.d(oU, {
                            c: () => qU,
                            g: () => VU,
                            k: () => CU,
                            l: () => mU,
                            n: () => kU,
                            o: () => RU,
                            p: () => DU,
                            q: () => pU,
                            t: () => PU,
                            w: () => hU
                          });
                          const qU = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function RU(UU) {
                            try {
                              return decodeURIComponent(UU.slice(1))
                            } catch {
                              return UU.slice(1)
                            }
                          }

                          function DU(UU) {
                            return UU.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const VU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${qU.source}`, "g");

                          function kU(UU, oU) {
                            return 2 === UU.length ? oU.replace(/^ (.*) $/, "$1") : oU
                          }

                          function MU(UU) {
                            return "" === UU.trim()
                          }

                          function ZU(UU) {
                            const oU = [];
                            for (const yU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) oU.length > 0 && oU[oU.length - 1].endsWith("\\") ? oU[oU.length - 1] += `|${yU}` : oU.push(yU);
                            return oU.map((UU => UU.trim().replaceAll("\\|", "|")))
                          }
                          const nU = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function TU(UU) {
                            const oU = [],
                              yU = [{
                                indent: -1,
                                items: oU
                              }];
                            let qU = null;
                            for (const RU of UU) {
                              const UU = RU.match(nU);
                              if (!UU) {
                                qU && (qU.text += ` ${RU.trim()}`);
                                continue
                              }
                              const oU = UU[1].replace(/\t/g, "  ").length;
                              for (; oU <= yU[yU.length - 1].indent;) yU.pop();
                              qU = {
                                text: UU[3].trim(),
                                children: []
                              }, yU[yU.length - 1].items.push(qU), yU.push({
                                indent: oU,
                                items: qU.children
                              })
                            }
                            return oU
                          }

                          function hU(UU) {
                            const oU = UU.replace(/\r\n/g, "\n").split("\n"),
                              yU = [];
                            let qU = 0;
                            for (; qU < oU.length;) {
                              const UU = oU[qU];
                              if (MU(UU)) {
                                qU++;
                                continue
                              }
                              const RU = UU.match(/^\s*```\s*(\w*)\s*$/);
                              if (RU) {
                                const UU = [];
                                for (qU++; qU < oU.length && !/^\s*```\s*$/.test(oU[qU]);) UU.push(oU[qU]), qU++;
                                qU++, yU.push({
                                  kind: "code",
                                  lang: RU[1] || "text",
                                  code: UU.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const VU = UU.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (VU) {
                                const UU = VU[2].trim();
                                yU.push({
                                  kind: "heading",
                                  level: VU[1].length,
                                  text: UU,
                                  anchor: DU(UU)
                                }), qU++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(UU)) {
                                yU.push({
                                  kind: "rule"
                                }), qU++;
                                continue
                              }
                              if (UU.trim().startsWith("|") && qU + 1 < oU.length && /^\s*\|[\s:|-]+\|\s*$/.test(oU[qU + 1])) {
                                const RU = ZU(UU),
                                  DU = [];
                                for (qU += 2; qU < oU.length && oU[qU].trim().startsWith("|");) DU.push(ZU(oU[qU])), qU++;
                                yU.push({
                                  kind: "table",
                                  header: RU,
                                  rows: DU
                                });
                                continue
                              }
                              if (UU.startsWith(">")) {
                                const UU = [];
                                for (; qU < oU.length && oU[qU].startsWith(">");) UU.push(oU[qU].replace(/^>\s?/, "")), qU++;
                                yU.push({
                                  kind: "quote",
                                  blocks: hU(UU.join("\n"))
                                });
                                continue
                              }
                              if (nU.test(UU)) {
                                const RU = [],
                                  DU = /^\s*\d+\./.test(UU);
                                for (; qU < oU.length && !MU(oU[qU]) && (nU.test(oU[qU]) || /^\s+\S/.test(oU[qU]));) RU.push(oU[qU]), qU++;
                                yU.push({
                                  kind: "list",
                                  ordered: DU,
                                  items: TU(RU)
                                });
                                continue
                              }
                              const kU = [];
                              for (; qU < oU.length && !MU(oU[qU]) && !/^\s*```/.test(oU[qU]) && !/^#{1,6}\s/.test(oU[qU]) && !oU[qU].startsWith(">") && !nU.test(oU[qU]) && (!oU[qU].trim().startsWith("|") || 0 !== kU.length);) kU.push(oU[qU].trim()), qU++;
                              0 === kU.length && (kU.push(oU[qU].trim()), qU++), yU.push({
                                kind: "paragraph",
                                text: kU.join(" ")
                              })
                            }
                            return yU
                          }

                          function PU(UU) {
                            let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const yU = hU(UU);
                            let qU = "";
                            const RU = [],
                              DU = [],
                              VU = new Map;
                            for (const ZU of yU) {
                              if ("heading" === ZU.kind) {
                                var kU;
                                const UU = (null !== (kU = VU.get(ZU.anchor)) && void 0 !== kU ? kU : 0) + 1;
                                VU.set(ZU.anchor, UU), UU > 1 && (ZU.anchor = `${ZU.anchor}-${UU}`)
                              }
                              if ("heading" === ZU.kind && 1 === ZU.level && !qU) {
                                qU = ZU.text;
                                continue
                              }
                              if ("heading" === ZU.kind && ZU.level <= oU) {
                                DU.push({
                                  heading: ZU,
                                  blocks: []
                                });
                                continue
                              }
                              const UU = DU.at(-1);
                              UU ? UU.blocks.push(ZU) : RU.push(ZU)
                            }
                            const MU = UU => {
                              for (;
                                "rule" === (null === (oU = UU.at(-1)) || void 0 === oU ? void 0 : oU.kind);) {
                                var oU;
                                UU.pop()
                              }
                            };
                            MU(RU);
                            for (const ZU of DU) MU(ZU.blocks);
                            return {
                              title: qU,
                              intro: RU,
                              sections: DU
                            }
                          }

                          function pU(UU) {
                            return [{
                              heading: null,
                              blocks: UU.intro
                            }, ...UU.sections.map((UU => ({
                              heading: UU.heading,
                              blocks: UU.blocks
                            })))]
                          }

                          function mU(UU) {
                            return UU.flatMap((UU => "code" === UU.kind ? [UU] : "quote" === UU.kind ? mU(UU.blocks) : []))
                          }

                          function CU(UU) {
                            switch (UU.kind) {
                              case "heading":
                              case "paragraph":
                                return UU.text;
                              case "code":
                                return UU.code;
                              case "table":
                                return [UU.header, ...UU.rows].map((UU => UU.join(" "))).join(" ");
                              case "list": {
                                const oU = UU => UU.map((UU => `${UU.text} ${oU(UU.children)}`)).join(" ");
                                return oU(UU.items)
                              }
                              case "quote":
                                return UU.blocks.map(CU).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6320: (UU, oU, yU) => {
                          yU.d(oU, {
                            B: () => PU,
                            d: () => RU,
                            g: () => MU,
                            j: () => DU,
                            k: () => VU,
                            o: () => kU,
                            r: () => CU,
                            u: () => nU,
                            v: () => TU,
                            z: () => mU
                          });
                          var qU = yU(1940);
                          const RU = 24e3,
                            DU = "/docs/llms.txt",
                            VU = `${qU.b}${DU}`,
                            kU = "/llms.txt",
                            MU = "/docs/llms-full.txt";

                          function ZU(UU) {
                            return UU || "index"
                          }

                          function nU(UU) {
                            return `/docs/${ZU(UU)}.md`
                          }

                          function TU(UU, oU) {
                            return `/docs/${ZU(UU)}/${oU+1}.md`
                          }
                          const hU = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function PU(UU) {
                            const oU = hU.exec(UU);
                            return null === oU ? null : {
                              name: oU[1],
                              part: void 0 === oU[2] ? null : Number(oU[2])
                            }
                          }
                          const pU = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function mU(UU) {
                            const oU = pU.exec(UU);
                            if (null === oU) return null;
                            const [, yU = "", qU] = oU;
                            return void 0 === qU ? nU(yU) : TU(yU, Number(qU) - 1)
                          }

                          function CU(UU) {
                            return `/docsHtml/${ZU(UU)}.html`
                          }
                        }, 6361: (UU, oU, yU) => {
                          function qU(UU) {
                            return {
                              notAfter: UU
                            }
                          }
                          yU.d(oU, {
                            d: () => MU,
                            g: () => ZU,
                            i: () => kU,
                            j: () => qU,
                            m: () => RU,
                            q: () => DU,
                            t: () => VU,
                            u: () => nU,
                            v: () => TU
                          });
                          const RU = qU("\\w$."),
                            DU = qU("\\w.,");

                          function VU(UU) {
                            return oU => MU(oU, UU)
                          }

                          function kU(UU) {
                            return oU => !UU.test(oU.input.slice(0, oU.index))
                          }

                          function MU(UU, oU) {
                            return UU.index > 0 && new RegExp(`[${oU}]`).test(UU.input[UU.index - 1])
                          }

                          function ZU(UU, oU, yU) {
                            return function(UU) {
                              return void 0 !== UU && "function" !== typeof UU
                            }(yU) ? function(UU, oU, yU) {
                              const qU = oU.flags.replace(/[gy]/g, ""),
                                RU = new RegExp(`[^${yU}](?:${oU.source})`, `${qU}g`),
                                DU = [],
                                VU = yU => {
                                  const qU = yU.index + yU[0].length;
                                  return ("" === yU[0] ? hU(UU, oU, qU) : qU) - 1
                                },
                                kU = new RegExp(`(?:${oU.source})`, `${qU}y`).exec(UU);
                              if (kU) {
                                if (DU.push(kU), !oU.global) return DU;
                                RU.lastIndex = VU(kU)
                              }
                              for (let MU = RU.exec(UU); MU; MU = RU.exec(UU)) {
                                const yU = hU(UU, oU, MU.index) - MU.index;
                                if (MU[0] = MU[0].slice(yU), MU.index += yU, DU.push(MU), !oU.global) break;
                                RU.lastIndex = VU(MU)
                              }
                              return DU
                            }(UU, oU, yU.notAfter) : function(UU, oU, yU) {
                              const qU = new RegExp(oU.source, `${oU.flags.replace(/[gy]/g,"")}g`),
                                RU = [];
                              for (let DU = qU.exec(UU); DU; DU = qU.exec(UU))
                                if (!yU || yU(DU)) {
                                  if (RU.push(DU), !oU.global) break;
                                  "" === DU[0] && (qU.lastIndex = hU(UU, oU, qU.lastIndex))
                                } else qU.lastIndex = hU(UU, oU, DU.index);
                              return RU
                            }(UU, oU, yU)
                          }

                          function nU(UU, oU, yU, qU) {
                            let RU = "",
                              DU = 0;
                            for (const VU of ZU(UU, oU, yU)) RU += UU.slice(DU, VU.index) + qU(VU), DU = VU.index + VU[0].length;
                            return RU + UU.slice(DU)
                          }

                          function TU(UU, oU, yU) {
                            const qU = [];
                            let RU = 0;
                            for (const DU of ZU(UU, oU, yU)) qU.push(UU.slice(RU, DU.index)), RU = DU.index + DU[0].length;
                            return [...qU, UU.slice(RU)]
                          }

                          function hU(UU, oU, yU) {
                            var qU;
                            return yU + (oU.unicode && (null !== (qU = UU.codePointAt(yU)) && void 0 !== qU ? qU : 0) > 65535 ? 2 : 1)
                          }
                        }, 6342: (UU, oU, yU) => {
                          yU.d(oU, {
                            c: () => RU,
                            g: () => qU,
                            h: () => DU,
                            i: () => MU,
                            l: () => VU
                          });
                          const qU = ["sine", "triangle", "square", "sawtooth"],
                            RU = 55,
                            DU = {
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

                          function VU(UU) {
                            return "string" !== typeof UU ? UU : Object.hasOwn(DU, UU) ? DU[UU] : null
                          }

                          function kU(UU, oU, yU) {
                            return Math.min(yU, Math.max(oU, UU))
                          }

                          function MU(UU) {
                            const oU = kU(UU.durationMs, 10, 500),
                              yU = kU(UU.attackMs, 0, oU),
                              {
                                intonation: RU
                              } = UU;
                            return {
                              waveform: qU.includes(UU.waveform) ? UU.waveform : "sine",
                              pitchHz: kU(UU.pitchHz, 20, 4e3),
                              glideSemitones: kU(UU.glideSemitones, -24, 24),
                              durationMs: oU,
                              attackMs: yU,
                              releaseMs: kU(UU.releaseMs, 0, oU - yU),
                              lowpassHz: null === UU.lowpassHz ? null : kU(UU.lowpassHz, 20, 2e4),
                              volume: kU(UU.volume, 0, 2),
                              intonation: {
                                variationSemitones: kU(RU.variationSemitones, 0, 6),
                                declineSemitones: kU(RU.declineSemitones, 0, 12),
                                questionRiseSemitones: kU(RU.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: kU(RU.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: kU(UU.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const UU in modules) Object.freeze(modules[UU]);