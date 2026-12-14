export const id = 109;
export const ids = [109, 127];
export const modules = {
    7162: (TT, wT, NT) => {
        NT.r(wT), NT.d(wT, {
          default: () => Nx
        });
        var dT = NT(78),
          yT = NT(1318),
          rT = NT.n(yT),
          xT = NT(1897),
          YT = NT(1901),
          GT = NT(26),
          oT = NT(93),
          VT = NT(7164),
          hT = NT(7177),
          mT = NT(7185),
          WT = NT(5037),
          BT = NT(1513);
        const FT = "/textures/docs/icons";

        function RT(TT) {
          let {
            name: wT,
            isTinted: NT,
            className: dT,
            style: yT
          } = TT;
          const xT = `${FT}/${wT}.png`;
          return NT ? (0, BT.jsxs)("span", {
            className: rT()("DocsPixelIcon", "Tinted", dT),
            "aria-hidden": "true",
            style: yT,
            children: [(0, BT.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${xT}")`,
                WebkitMaskImage: `url("${xT}")`
              }
            }), (0, BT.jsx)("img", {
              src: xT,
              alt: ""
            })]
          }) : (0, BT.jsx)("img", {
            className: rT()("DocsPixelIcon", dT),
            src: xT,
            alt: "",
            "aria-hidden": "true",
            style: yT
          })
        }
        const ST = 1500;

        function AT() {
          const [TT, wT] = (0, dT.useState)(null);
          (0, dT.useEffect)((() => {
            if (null === TT) return;
            const NT = setTimeout((() => {
              wT(null)
            }), ST);
            return () => {
              clearTimeout(NT)
            }
          }), [TT]);
          return [TT, TT => {
            (0, WT.g)(TT).then((() => {
              wT({
                text: TT,
                failed: !1
              })
            }), (NT => {
              console.error("Could not copy to the clipboard", NT), wT({
                text: TT,
                failed: !0
              })
            }))
          }]
        }

        function DT(TT) {
          let {
            text: wT,
            label: NT,
            className: dT
          } = TT;
          const [yT, xT] = AT(), YT = !1 === (null === yT || void 0 === yT ? void 0 : yT.failed);
          return (0, BT.jsxs)("button", {
            type: "button",
            className: rT()("DocsCopyButton", dT, {
              Copied: YT
            }),
            title: "Copy to clipboard",
            "aria-label": NT ? void 0 : `Copy ${wT}`,
            onClick: TT => {
              TT.stopPropagation(), xT(wT)
            },
            children: [(0, BT.jsx)(RT, {
              name: YT ? "check" : "copy"
            }), NT && (0, BT.jsx)("span", {
              children: YT ? "Copied" : null !== yT && void 0 !== yT && yT.failed ? "Copy failed" : NT
            })]
          })
        }
        VT.b.registerLanguage("javascript", hT.c), VT.b.registerLanguage("typescript", mT.b);
        const MT = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          uT = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          fT = 24;

        function kT(TT) {
          let {
            code: wT,
            lang: NT,
            compact: yT = !1
          } = TT;
          const xT = (0, dT.useMemo)((() => function(TT, wT) {
              const NT = MT[wT];
              return NT ? VT.b.highlight(TT, {
                language: NT
              }).value : TT.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(wT, NT)), [wT, NT]),
            YT = wT.split("\n").length,
            GT = !yT && YT > fT + 6,
            [oT, hT] = (0, dT.useState)(!1),
            mT = MT[NT];
          return (0, BT.jsxs)("div", {
            className: rT()("DocsCodeBlock", {
              Compact: yT,
              Collapsed: GT && !oT
            }),
            children: [!yT && (0, BT.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, BT.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: mT ? uT[mT] : "Text"
              }), (0, BT.jsx)(DT, {
                text: wT,
                label: "Copy"
              })]
            }), (0, BT.jsx)("pre", {
              children: (0, BT.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: xT
                }
              })
            }), GT && (0, BT.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": oT,
              onClick: () => {
                hT(!oT)
              },
              children: [(0, BT.jsx)(RT, {
                name: oT ? "chevron-up" : "chevron-down"
              }), oT ? "Show less" : `Show all ${YT} lines`]
            })]
          })
        }
        var XT = NT(7210);
        var UT = NT(7190);
        const lT = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function bT(TT) {
          const wT = new Map;
          let NT, dT = [],
            yT = !1;
          const rT = () => {
            NT && wT.set(NT.name, NT.lines.join("\n").trimEnd())
          };
          for (const xT of TT.split("\n")) {
            const TT = xT.match(lT);
            yT || xT.startsWith("/*") ? (yT || (rT(), NT = void 0), dT.push(xT), yT = !xT.includes("*/")) : TT ? (rT(), NT = {
              name: TT[1],
              lines: [...dT, xT]
            }, dT = []) : NT && (xT.startsWith(" ") || xT.startsWith("\t") || /^[}\])|]/.test(xT)) ? NT.lines.push(xT) : NT && "" !== xT.trim() && (rT(), NT = void 0)
          }
          return rT(), wT
        }

        function gT(TT) {
          return "methods" === TT || "callbacks" === TT || "settings" === TT
        }
        const eT = {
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
              setterSnippet: (TT, wT) => `api.setClientOption(playerId, "${TT}", ${wT})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (TT, wT) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${TT}", ${wT})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (TT, wT) => `api.setMobSetting(mobId, "${TT}", ${wT})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (TT, wT) => `api.setVehicleSetting(vehicleId, "${TT}", ${wT})`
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
          LT = {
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

        function ET(TT) {
          return TT.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function iT(TT) {
          let wT = !1;
          return TT.split("\n").map((TT => (TT.startsWith("```") && (wT = !wT), !wT && /^#{3,} /.test(TT) ? TT.slice(1) : TT))).join("\n")
        }

        function cT(TT) {
          return "readme" === TT ? "getting-started" : ET(TT)
        }
        const KT = "## Glossary of Referenced Types";
        const jT = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...UT.b.flatMap((TT => {
            const wT = {
              id: TT.id,
              slug: cT(TT.id),
              title: TT.title,
              markdown: TT.content,
              ...eT[TT.id]
            };
            if ("readme" === TT.id) return function(TT) {
              const wT = TT.markdown.indexOf(KT),
                NT = TT.markdown.indexOf("\n```", wT),
                dT = TT.markdown.indexOf("\n```", NT + 1);
              if (-1 === wT || -1 === NT || -1 === dT) throw new Error(`Getting started has no "${KT}" section with a code block`);
              const yT = TT.markdown.slice(wT + 31, NT).trim(),
                rT = [...bT(TT.markdown.slice(TT.markdown.indexOf("\n", NT + 1) + 1, dT))].map((TT => {
                  let [wT, NT] = TT;
                  return `## ${wT}\n\n\`\`\`ts\n${NT}\n\`\`\`\n`
                })),
                xT = TT.markdown.slice(TT.markdown.indexOf("\n", dT + 1) + 1);
              return [{
                ...TT,
                markdown: `${TT.markdown.slice(0,wT)}${xT}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${yT}\n\n${rT.join("\n")}`
              }]
            }(wT);
            if ("howTo" === TT.id) {
              const {
                parent: TT,
                guides: NT
              } = function(TT) {
                const [wT, ...NT] = TT.markdown.split(/^(?=## )/m), dT = [wT], yT = [];
                for (const xT of NT) {
                  var rT;
                  const wT = xT.indexOf("\n"),
                    NT = xT.slice(3, wT).trim(),
                    YT = xT.slice(wT + 1);
                  if (!YT.includes("```")) {
                    dT.push(xT);
                    continue
                  }
                  const GT = null !== (rT = LT[NT]) && void 0 !== rT ? rT : {
                    icon: "lightbulb",
                    summary: `How to use ${NT.toLowerCase()} in World Code.`
                  };
                  yT.push({
                    id: `${TT.id}${NT.split(/[^A-Za-z0-9]+/).map((TT=>TT.charAt(0).toUpperCase()+TT.slice(1))).join("")}`,
                    slug: `${TT.slug}-${ET(NT)}`,
                    title: NT,
                    layout: "article",
                    sourceAnchor: (0, XT.p)(NT),
                    markdown: `# ${NT}\n\n${iT(YT)}`,
                    ...GT
                  })
                }
                return {
                  parent: {
                    ...TT,
                    markdown: dT.join(""),
                    childPageIds: yT.map((TT => TT.id))
                  },
                  guides: yT
                }
              }(wT);
              return [TT, ...NT]
            }
            return [wT]
          }))],
          PT = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...jT.filter((TT => void 0 !== TT.sourceAnchor)).map((TT => TT.id))]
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

        function qT(TT) {
          return jT.find((wT => wT.id === TT))
        }
        const zT = new Map;

        function sT(TT) {
          let wT = zT.get(TT.id);
          return wT || (wT = (0, XT.w)(TT.markdown, "changelog" === TT.layout ? 3 : 2), zT.set(TT.id, wT)), wT
        }

        function aT(TT, wT) {
          return sT(TT).sections.some((TT => TT.heading.anchor === wT || TT.blocks.some((TT => "heading" === TT.kind && TT.anchor === wT))))
        }

        function pT(TT) {
          const [wT, ...NT] = TT.replace(/^#/, "").split("-"), dT = jT.find((TT => TT.id === wT));
          if (!dT) return null;
          const yT = NT.length > 0 ? (0, XT.p)(NT.join("-")) : "";
          for (const xT of null !== (rT = dT.childPageIds) && void 0 !== rT ? rT : []) {
            var rT;
            const TT = qT(xT);
            if (TT.sourceAnchor === yT) return {
              page: TT,
              anchor: ""
            };
            if (aT(TT, yT)) return {
              page: TT,
              anchor: yT
            }
          }
          return {
            page: dT,
            anchor: yT
          }
        }
        const nT = {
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

        function vT(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const dT = wT.slug ? `${TT}/${wT.slug}` : TT;
          return NT ? `${dT}#${NT}` : dT
        }
        var JT = NT(7214);
        const OT = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          CT = new Set(["GameApi", "Console", "_TypeOf"]),
          ZT = 4;

        function IT(TT) {
          let wT = TT.length;
          for (; wT > 0 && "" === TT[wT - 1].trim();) wT--;
          return TT.slice(0, wT)
        }

        function tT(TT) {
          var wT;
          const NT = IT(TT);
          if (null === (wT = NT.at(-1)) || void 0 === wT || !wT.trimEnd().endsWith("*/")) return {
            lines: NT,
            doc: ""
          };
          const dT = NT.findLastIndex((TT => TT.startsWith("/**")));
          return -1 === dT ? {
            lines: NT,
            doc: ""
          } : {
            lines: IT(NT.slice(0, dT)),
            doc: NT.slice(dT).join("\n")
          }
        }

        function QT(TT) {
          var wT;
          const NT = TT.split("\n"),
            dT = NT.flatMap(((TT, wT) => OT.test(TT) ? [wT] : []));
          let yT = tT(NT.slice(0, null !== (wT = dT[0]) && void 0 !== wT ? wT : NT.length)).doc;
          return dT.map(((TT, wT) => {
            var rT;
            const xT = tT(NT.slice(TT, null !== (rT = dT[wT + 1]) && void 0 !== rT ? rT : NT.length)),
              YT = {
                name: NT[TT].match(OT)[1],
                doc: yT,
                lines: xT.lines
              };
            return yT = xT.doc, YT
          }))
        }

        function HT(TT) {
          var wT;
          const NT = TT.match(/^readonly \[([\s\S]*)\]$/);
          return NT ? null !== (wT = NT[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== wT ? wT : [] : null
        }

        function Tw(TT) {
          if (!TT.startsWith("{") || !TT.endsWith("}")) return null;
          const wT = {
              keys: [],
              values: []
            },
            NT = TT => {
              const NT = TT.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              NT && (wT.keys.push(NT[1].startsWith('"') ? NT[1] : `"${NT[1]}"`), wT.values.push(NT[2].trim()))
            };
          let dT = 0,
            yT = "";
          for (const rT of TT.slice(1, -1)) "{[(".includes(rT) ? dT++ : "}])".includes(rT) && dT--, ";" === rT && 0 === dT ? (NT(yT), yT = "") : yT += rT;
          return NT(yT), wT
        }

        function ww(TT) {
          return TT.length > ZT ? `\n\t| ${TT.join("\n\t| ")}` : TT.join(" | ")
        }

        function Nw(TT, wT) {
          const NT = function(TT, wT) {
            return TT.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((TT, NT) => {
              var dT;
              const yT = null === (dT = wT.get(NT)) || void 0 === dT ? void 0 : dT.object;
              return yT ? ww(yT.values) : TT
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((TT, NT) => {
              var dT, yT;
              const rT = null === (dT = wT.get(NT)) || void 0 === dT || null === (yT = dT.object) || void 0 === yT ? void 0 : yT.values.map(HT);
              return null !== rT && void 0 !== rT && rT.every((TT => null !== TT)) ? ww([...new Set(rT.flat())]) : TT
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((TT, NT) => {
              var dT;
              const yT = null === (dT = wT.get(NT)) || void 0 === dT ? void 0 : dT.members;
              return yT ? ww(yT) : TT
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((TT, NT) => {
              var dT;
              const yT = null === (dT = wT.get(NT)) || void 0 === dT ? void 0 : dT.object;
              return yT ? ww(yT.keys) : TT
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((TT, NT) => {
              var dT, yT;
              return null !== (dT = null === (yT = wT.get(NT)) || void 0 === yT ? void 0 : yT.text) && void 0 !== dT ? dT : TT
            }))
          }(TT.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), wT);
          return [TT.doc, NT].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function dw(TT) {
          const wT = QT(TT),
            NT = function(TT) {
              const wT = new Map,
                NT = TT.find((TT => "_TypeOf" === TT.name));
              let dT = null;
              const yT = () => {
                if (dT) {
                  const TT = dT.lines.join("\n");
                  wT.set(dT.name, {
                    text: TT,
                    members: HT(TT),
                    object: Tw(TT)
                  })
                }
              };
              for (const rT of NT.lines.slice(1, -1)) {
                const TT = rT.match(/^\t([\w$]+): (.+)$/);
                TT ? (yT(), dT = {
                  name: TT[1],
                  lines: [TT[2]]
                }) : dT && dT.lines.push(rT.replace(/^\t/, ""))
              }
              return yT(), wT
            }(wT),
            dT = new Map;
          for (const yT of wT) CT.has(yT.name) || dT.has(yT.name) || dT.set(yT.name, Nw(yT, NT));
          return dT
        }
        let yw, rw, xw;

        function Yw() {
          return rw ??= function(TT) {
            const wT = QT(TT).find((TT => "GameApi" === TT.name)),
              NT = new Map,
              dT = wT.lines;
            for (let rT = 0; rT < dT.length; rT++) {
              var yT;
              if (!dT[rT].trimStart().startsWith("/**")) continue;
              const TT = rT;
              for (; rT < dT.length && !dT[rT].includes("*/");) rT++;
              const wT = null === (yT = dT[rT + 1]) || void 0 === yT ? void 0 : yT.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!wT) continue;
              let xT = null;
              const YT = [];
              let GT = "description",
                oT = !1;
              for (const NT of dT.slice(TT, rT + 1).join("\n").split("\n").map((TT => TT.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const TT = NT.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                TT ? (xT = TT[1].trim(), GT = "deprecation") : NT.startsWith("@") ? (GT = "otherTag", oT = !0) : "" === NT.trim() ? oT || (GT = "description", YT.push(NT)) : "deprecation" !== GT || /^[A-Z]/.test(NT.trim()) ? "otherTag" !== GT && (GT = "description", YT.push(NT)) : xT = `${xT} ${NT.trim()}`.trim()
              }
              NT.set(wT[1], {
                deprecation: xT,
                description: YT.join("\n").trim()
              })
            }
            return NT
          }(JT.default), rw
        }

        function Gw() {
          if (!xw) {
            xw = new Map;
            for (const TT of jT) {
              const wT = (0, XT.s)(sT(TT)).flatMap((TT => TT.blocks));
              for (const TT of (0, XT.j)(wT))
                if ("ts" === TT.lang || "typescript" === TT.lang)
                  for (const [wT, NT] of bT(TT.code)) xw.set(wT, NT)
            }
            for (const [TT, wT] of(yw ??= dw(JT.default), yw)) xw.has(TT) || xw.set(TT, wT)
          }
          return xw
        }
        const ow = {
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
        let Vw;

        function hw() {
          if (!Vw) {
            Vw = new Map;
            for (const TT of jT)
              if (gT(TT.layout))
                for (const wT of sT(TT).sections) Vw.has(wT.heading.text) || Vw.set(wT.heading.text, {
                  pageId: TT.id,
                  anchor: wT.heading.anchor
                })
          }
          return Vw
        }

        function mw(TT) {
          const wT = TT.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return wT ? hw().get(wT[1]) : void 0
        }
        var Ww = NT(1528);
        const Bw = (0, dT.createContext)("/docs"),
          Fw = (0, dT.createContext)(null),
          Rw = (0, dT.createContext)(!1),
          Sw = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Aw(TT) {
          const wT = TT.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return wT ? wT[1] : null
        }

        function Dw(TT) {
          let {
            colour: wT
          } = TT;
          return (0, BT.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: wT
            },
            "aria-hidden": "true"
          })
        }

        function Mw(TT) {
          const wT = [];
          let NT = 0;
          for (const dT of TT.matchAll(Sw)) wT.push(TT.slice(NT, dT.index), (0, BT.jsx)(Dw, {
            colour: dT[0]
          }), dT[0]), NT = dT.index + dT[0].length;
          return wT.push(TT.slice(NT)), wT
        }

        function uw(TT) {
          let {
            href: wT,
            children: NT
          } = TT;
          const yT = (0, dT.useContext)(Bw);
          if (wT.startsWith("#")) {
            const TT = pT(wT);
            if (TT) return (0, BT.jsx)(xT.e, {
              to: vT(yT, TT.page, TT.anchor),
              children: (0, BT.jsx)(Rw.Provider, {
                value: !0,
                children: NT
              })
            })
          }
          return (0, BT.jsx)("a", {
            href: wT,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, BT.jsx)(Rw.Provider, {
              value: !0,
              children: NT
            })
          })
        }

        function fw(TT) {
          let {
            code: wT
          } = TT;
          const NT = (0, dT.useContext)(Bw);
          if ((0, dT.useContext)(Rw)) return (0, BT.jsx)("code", {
            className: "DocsInlineCode",
            children: wT
          });
          if (Gw().has(wT)) return (0, BT.jsx)(lw, {
            type: wT
          });
          const yT = mw(wT);
          if (yT) return (0, BT.jsx)(xT.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: vT(NT, qT(yT.pageId), yT.anchor),
            children: wT
          });
          const rT = Aw(wT);
          return (0, BT.jsxs)("code", {
            className: "DocsInlineCode",
            children: [rT && (0, BT.jsx)(Dw, {
              colour: rT
            }), wT]
          })
        }

        function kw(TT) {
          let {
            text: wT
          } = TT;
          const NT = [];
          let yT = 0;
          for (const dT of wT.matchAll(XT.g)) {
            dT.index > yT && NT.push(...Mw(wT.slice(yT, dT.index)));
            const [, TT, rT, xT, YT, GT] = dT;
            TT ? NT.push((0, BT.jsx)(fw, {
              code: (0, XT.l)(TT, rT)
            })) : xT ? NT.push((0, BT.jsx)("strong", {
              children: (0, BT.jsx)(kw, {
                text: xT
              })
            })) : NT.push((0, BT.jsx)(uw, {
              href: GT,
              children: (0, BT.jsx)(kw, {
                text: YT
              })
            })), yT = dT.index + dT[0].length
          }
          return yT < wT.length && NT.push(...Mw(wT.slice(yT))), (0, BT.jsx)(BT.Fragment, {
            children: NT.map(((TT, wT) => (0, BT.jsx)(dT.Fragment, {
              children: TT
            }, wT)))
          })
        }
        const Xw = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Uw = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function lw(TT) {
          let {
            type: wT
          } = TT;
          const NT = Gw(),
            yT = [];
          for (const dT of wT.trim().matchAll(Xw)) {
            const [TT, wT, rT, xT, YT] = dT;
            wT ? yT.push((0, BT.jsx)("span", {
              className: "DocsTypeString",
              children: TT
            })) : rT && NT.has(rT) ? yT.push((0, BT.jsx)(Lw, {
              name: rT,
              definition: NT.get(rT)
            })) : rT ? yT.push((0, BT.jsx)("span", {
              className: Uw.has(rT) ? "DocsTypeKeyword" : "DocsTypeName",
              children: TT
            })) : xT ? yT.push((0, BT.jsx)("span", {
              className: "DocsTypeNumber",
              children: TT
            })) : YT ? yT.push(" ") : yT.push((0, BT.jsx)("span", {
              className: "DocsTypePunctuation",
              children: TT
            }))
          }
          return (0, BT.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: yT.map(((TT, wT) => (0, BT.jsx)(dT.Fragment, {
              children: TT
            }, wT)))
          })
        }
        const bw = 480,
          gw = 6;
        let ew = 0;

        function Lw(TT) {
          let {
            name: wT,
            definition: NT
          } = TT;
          const yT = (0, dT.useContext)(Bw),
            rT = ow[wT],
            YT = (0, dT.useRef)(null),
            GT = (0, dT.useRef)(null),
            VT = (0, dT.useRef)(null),
            [hT, mT] = (0, dT.useState)(!1),
            [WT, FT] = (0, dT.useState)(null),
            ST = (0, dT.useRef)(),
            AT = (0, dT.useContext)(Fw),
            [DT] = (0, dT.useState)((() => "DocsTypePopover-" + ew++)),
            MT = () => {
              clearTimeout(ST.current), mT(!0)
            },
            uT = () => {
              clearTimeout(ST.current), ST.current = setTimeout((() => {
                mT(!1)
              }), 120)
            };
          return (0, dT.useEffect)((() => {
            if (!hT) return;
            const TT = TT => {
              if ("Escape" === TT.key) {
                var wT, NT;
                if (null !== (wT = GT.current) && void 0 !== wT && wT.contains(document.activeElement)) null === (NT = YT.current) || void 0 === NT || NT.focus();
                mT(!1)
              }
            };
            return document.addEventListener("keydown", TT), () => {
              document.removeEventListener("keydown", TT)
            }
          }), [hT]), (0, dT.useEffect)((() => () => {
            clearTimeout(ST.current)
          }), []), (0, dT.useLayoutEffect)((() => {
            if (!hT || !YT.current || !GT.current) return void FT(null);
            const TT = YT.current.getBoundingClientRect(),
              wT = GT.current.offsetHeight,
              NT = Math.min(bw, window.innerWidth - 32),
              dT = Math.min(Math.max(16, TT.left), window.innerWidth - NT - 16),
              yT = TT.bottom + gw + wT < window.innerHeight;
            FT({
              left: dT,
              top: yT ? TT.bottom + gw : Math.max(16, TT.top - gw - wT)
            })
          }), [hT]), (0, BT.jsxs)(BT.Fragment, {
            children: [(0, BT.jsx)("button", {
              type: "button",
              ref: YT,
              className: "DocsTypeLink",
              "aria-expanded": hT,
              "aria-describedby": hT ? DT : void 0,
              onMouseEnter: MT,
              onMouseLeave: uT,
              onFocus: MT,
              onBlur: uT,
              onKeyDown: TT => {
                "Tab" === TT.key && !TT.shiftKey && VT.current && (TT.preventDefault(), VT.current.focus())
              },
              onClick: MT,
              children: wT
            }), hT && (0, oT.createPortal)((0, BT.jsxs)("span", {
              ref: GT,
              id: DT,
              className: "DocsTypePopover",
              role: "tooltip",
              style: WT ? {
                left: WT.left,
                top: WT.top,
                maxWidth: bw
              } : {
                visibility: "hidden"
              },
              onMouseEnter: MT,
              onMouseLeave: uT,
              onFocus: MT,
              onBlur: uT,
              children: [(0, BT.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, BT.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: wT
                }), rT && (0, BT.jsxs)(xT.e, {
                  ref: VT,
                  className: "DocsTypePopoverLink",
                  to: vT(yT, qT(rT)),
                  onClick: () => {
                    mT(!1)
                  },
                  onKeyDown: TT => {
                    if ("Tab" === TT.key) {
                      var wT;
                      if (TT.preventDefault(), TT.shiftKey || !YT.current || ! function(TT, wT) {
                          const NT = [...document.querySelectorAll(Ww.c)],
                            dT = NT.slice(NT.indexOf(TT) + 1).find((TT => TT.getClientRects().length > 0 && !(null !== wT && void 0 !== wT && wT.contains(TT))));
                          return null === dT || void 0 === dT || dT.focus(), void 0 !== dT
                        }(YT.current, GT.current)) null === (wT = YT.current) || void 0 === wT || wT.focus();
                      TT.shiftKey || mT(!1)
                    }
                  },
                  children: [qT(rT).title, (0, BT.jsx)(RT, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, BT.jsx)(kT, {
                lang: "ts",
                code: NT,
                compact: !0
              })]
            }), null !== AT && void 0 !== AT ? AT : document.body)]
          })
        }
        var Ew = NT(884),
          iw = NT(7217),
          Kw = NT(7225),
          jw = NT(7230);
        const Pw = {
          progressBar: {
            Tr: 30,
            wr: .075,
            Nr: 5,
            dr: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            yr: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Yr: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Gr: !0,
            scale: 3,
            rotation: 15,
            Vr: !1
          },
          gravityBar: {
            Tr: 30,
            mr: .25,
            Wr: 3,
            Br: .8,
            gravity: 1,
            Fr: 1.5,
            Rr: 8,
            Sr: 4,
            dr: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Dr: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            ur: 5,
            kr: 1200,
            Xr: .15,
            Ur: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var qw = NT(425),
          zw = NT(2470);

        function sw(TT) {
          return TT.startsWith("fa-")
        }
        const aw = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          pw = {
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

        function nw(TT) {
          return "string" === typeof TT ? "text" : "entityName" in TT || "translationKey" in TT ? "other" : (0, qw.qb)(TT) ? "progressBar" : (0, qw.mb)(TT) ? "keyBinding" : "icon" in TT ? "icon" : "str" in TT && "string" === typeof TT.str ? "text" : "other"
        }
        const vw = [{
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
          Jw = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...vw],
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
                options: zw.n
              },
              isRequired: !0
            }, ...vw],
            other: []
          };

        function Ow(TT) {
          return "string" === typeof TT ? {
            str: TT
          } : TT
        }

        function Cw(TT, wT) {
          let NT = Ow(TT);
          for (const dT of wT) NT = NT && "object" === typeof NT ? NT[dT] : void 0;
          return NT
        }

        function Zw(TT, wT, NT) {
          const dT = (TT, yT) => {
            var rT;
            const xT = wT[yT],
              YT = {
                ...TT
              };
            if (yT === wT.length - 1) return void 0 === NT ? delete YT[xT] : YT[xT] = NT, YT;
            const GT = dT(null !== (rT = TT[xT]) && void 0 !== rT ? rT : {}, yT + 1);
            return 0 === Object.keys(GT).length ? delete YT[xT] : YT[xT] = GT, YT
          };
          return function(TT) {
            const wT = Object.keys(TT);
            return "string" === typeof TT.str && 1 === wT.length ? TT.str : TT
          }(dT(Ow(TT), 0))
        }

        function Iw(TT, wT) {
          const NT = nw(TT),
            dT = Jw[NT].find((TT => TT.path.join(".") === wT.join("."))),
            yT = null !== dT && void 0 !== dT && dT.isRequired && "other" !== NT ? Cw(pw[NT], wT) : void 0;
          return Zw(TT, wT, yT)
        }

        function tw(TT) {
          switch (nw(TT)) {
            case "text":
              return String(Cw(TT, ["str"]));
            case "icon":
              return String(Cw(TT, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Cw(TT,["progress"])))}%`;
            case "keyBinding":
              return String(Cw(TT, ["action"]));
            case "other":
              return JSON.stringify(TT)
          }
        }
        const Qw = /^[A-Za-z_$][\w$]*$/;

        function Hw(TT) {
          if (Array.isArray(TT)) return `[${TT.map(Hw).join(", ")}]`;
          if (TT && "object" === typeof TT) {
            const wT = Object.entries(TT).map((TT => {
              let [wT, NT] = TT;
              return `${Qw.test(wT)?wT:JSON.stringify(wT)}: ${Hw(NT)}`
            }));
            return 0 === wT.length ? "{}" : `{ ${wT.join(", ")} }`
          }
          return JSON.stringify(TT)
        }

        function TN(TT) {
          const wT = TT.map(Hw),
            NT = `[${wT.join(", ")}]`;
          return NT.length <= 60 ? NT : `[\n${wT.map((TT=>`    ${TT},`)).join("\n")}\n]`
        }
        const wN = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function NN(TT) {
          let wT = "";
          for (let yT = 0; yT < TT.length; yT++) {
            const rT = TT[yT];
            if ("\\" === rT) {
              var NT;
              const dT = null !== (NT = TT[yT + 1]) && void 0 !== NT ? NT : "";
              wT += "'" === dT ? "'" : rT + dT, yT++
            } else if ('"' === rT) wT += '\\"';
            else {
              var dT;
              wT += null !== (dT = wN[rT]) && void 0 !== dT ? dT : rT
            }
          }
          return `"${wT}"`
        }

        function dN(TT) {
          if ("string" === typeof TT) return !0;
          if (!TT || "object" !== typeof TT || Array.isArray(TT)) return !1;
          const wT = TT;
          return "ProgressBar" === wT.type ? "number" === typeof wT.progress : "StyledKeyBinding" === wT.type ? zw.n.includes(wT.action) : "string" === typeof wT.icon || "string" === typeof wT.str || "string" === typeof wT.entityName || "string" === typeof wT.translationKey
        }

        function yN(TT) {
          let wT;
          try {
            wT = function(TT) {
              let wT = "",
                NT = "",
                dT = 0;
              const yT = () => {
                wT += NT.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), NT = ""
              };
              for (; dT < TT.length;) {
                const rT = TT.slice(dT).search(/["'`]|\/\//);
                if (-1 === rT) {
                  NT += TT.slice(dT);
                  break
                }
                NT += TT.slice(dT, dT + rT);
                const xT = dT + rT,
                  YT = TT[xT];
                if ("/" === YT) {
                  const wT = TT.indexOf("\n", xT);
                  dT = -1 === wT ? TT.length : wT;
                  continue
                }
                if (yT(), "`" === YT) throw new Error("Use quotes rather than template strings.");
                let GT = xT + 1;
                for (; GT < TT.length && TT[GT] !== YT;) GT += "\\" === TT[GT] ? 2 : 1;
                if (GT >= TT.length) throw new Error("A string is missing its closing quote.");
                const oT = TT.slice(xT + 1, GT);
                wT += NN(oT), dT = GT + 1
              }
              return yT(), JSON.parse(wT)
            }(TT.trim())
          } catch (dT) {
            return {
              parts: null,
              error: dT instanceof SyntaxError ? "This isn't a valid array yet." : dT.message
            }
          }
          if (!Array.isArray(wT)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const NT = wT.findIndex((TT => !dN(TT)));
          return -1 !== NT ? {
            parts: null,
            error: `Part ${NT+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: wT,
            error: null
          }
        }
        const rN = 1 / Ew.e.clientTicksPerSecond,
          xN = 700,
          YN = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          GN = {
            progressBar: Pw.progressBar.yr,
            timedClick: Pw.timedClick.icon,
            gravityBar: Pw.gravityBar.icon,
            precisionBar: Pw.precisionBar.icon,
            rhythmClick: Pw.rhythmClick.icon
          };

        function oN(TT) {
          let {
            type: wT
          } = TT;
          const [NT, yT] = (0, dT.useState)("ready"), [xT, YT] = (0, dT.useState)(1), [GT, oT] = (0, dT.useState)(!0), VT = (0, dT.useRef)(null), hT = (0, dT.useRef)(null), mT = (0, dT.useRef)(null), WT = (0, dT.useRef)(new Set), FT = (0, dT.useRef)(!1), ST = GN[wT], AT = (0, dT.useMemo)((() => ({
            getState: () => {
              var TT, wT;
              return null !== (TT = null === (wT = mT.current) || void 0 === wT ? void 0 : wT.getState()) && void 0 !== TT ? TT : YN
            },
            onFrame: TT => (WT.current.add(TT), () => {
              WT.current.delete(TT)
            })
          })), []);
          (0, dT.useEffect)((() => {
            const TT = VT.current,
              wT = hT.current;
            if (!TT || !wT) return;
            const NT = new ResizeObserver((() => {
              YT(TT.clientWidth / Math.max(1, wT.offsetWidth))
            }));
            return NT.observe(TT), () => {
              NT.disconnect()
            }
          }), []), (0, dT.useEffect)((() => {
            var TT;
            if ("playing" !== NT) return;
            let dT = !1;
            const rT = new jw.e[wT](Pw[wT], (TT => {
              dT = !0, oT(!1), yT(TT ? "succeeded" : "failed")
            }), (() => {}));
            mT.current = rT;
            let xT = 0,
              YT = performance.now(),
              GT = requestAnimationFrame((function TT(wT) {
                for (xT += Math.min(.25, (wT - YT) / 1e3), YT = wT; xT >= rN && !dT;) xT -= rN, rT.handleTick(rN);
                for (const NT of WT.current) NT();
                dT || (GT = requestAnimationFrame(TT))
              }));
            return null === (TT = VT.current) || void 0 === TT || TT.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(GT), rT.tearDown(), mT.current = null, FT.current = !1
            }
          }), [NT, wT]), (0, dT.useEffect)((() => {
            if (GT) return;
            const TT = setTimeout((() => {
              oT(!0)
            }), xN);
            return () => {
              clearTimeout(TT)
            }
          }), [GT]);
          const DT = TT => {
            var wT;
            "playing" === NT && FT.current !== TT && (FT.current = TT, null === (wT = mT.current) || void 0 === wT || wT.handleMouseInput(TT))
          };
          return (0, BT.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, BT.jsxs)("div", {
              ref: VT,
              className: rT()("DocsQteStage", {
                Playing: "playing" === NT
              }),
              tabIndex: "playing" === NT ? 0 : -1,
              role: "playing" === NT ? "button" : void 0,
              "aria-label": "playing" === NT ? `${wT} quick time event: click or press Space` : void 0,
              onPointerDown: TT => {
                0 === TT.button && DT(!0)
              },
              onPointerUp: () => {
                DT(!1)
              },
              onPointerLeave: () => {
                DT(!1)
              },
              onPointerCancel: () => {
                DT(!1)
              },
              onKeyDown: TT => {
                "playing" !== NT || " " !== TT.key && "Enter" !== TT.key || (TT.preventDefault(), DT(!0))
              },
              onKeyUp: TT => {
                "playing" !== NT || " " !== TT.key && "Enter" !== TT.key || DT(!1)
              },
              children: [(0, BT.jsx)("div", {
                ref: hT,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${xT})`
                },
                children: "playing" === NT && (0, BT.jsx)(Kw.d.Provider, {
                  value: AT,
                  children: (0, BT.jsx)(iw.c, {
                    qte: {
                      type: wT,
                      parameters: Pw[wT]
                    }
                  })
                })
              }), "playing" !== NT && (0, BT.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== NT && (0, BT.jsxs)("div", {
                  className: rT()("DocsQteResult", "succeeded" === NT ? "Succeeded" : "Failed"),
                  children: [(0, BT.jsx)(RT, {
                    name: "succeeded" === NT ? "check" : "cross",
                    isTinted: !0
                  }), (0, BT.jsx)("span", {
                    children: "succeeded" === NT ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, BT.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !GT,
                  onClick: () => {
                    yT("playing")
                  },
                  children: [(0, BT.jsx)(RT, {
                    name: "ready" === NT ? "play" : "replay"
                  }), (0, BT.jsx)("span", {
                    children: "ready" === NT ? `Try ${wT}` : "Play again"
                  })]
                })]
              })]
            }), ST && !sw(ST) && (0, BT.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, BT.jsx)("code", {
                children: ST
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function VN(TT) {
          let {
            level: wT,
            text: NT,
            anchor: dT,
            className: yT
          } = TT;
          const xT = `h${Math.min(wT,6)}`;
          return (0, BT.jsxs)(xT, {
                id: dT,
                className: rT()("DocsHeading", yT),
                children: [(0, BT.jsx)(kw, {
                      text: NT
                    }), (0, BT.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${dT}`,
                        "aria-label": `Link to ${NT.replace(/`/g,"")}`,children:"#"})]})}function hN(TT){let{items:wT,ordered:NT}=TT;const dT=NT?"ol":"ul";return(0,BT.jsx)(dT,{className:"DocsList",children:wT.map(((TT,wT)=>(0,BT.jsxs)("li",{children:[(0,BT.jsx)(kw,{text:TT.text}),TT.children.length>0&&(0,BT.jsx)(hN,{items:TT.children,ordered:NT})]},wT)))})}function mN(TT){const wT=TT[0],NT="paragraph"===(null===wT||void 0===wT?void 0:wT.kind)?wT.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(NT)?"warning":/^\*\*(tip|prefer)/.test(NT)?"tip":"note"}function WN(TT){let{block:wT}=TT;switch(wT.kind){case"heading":return(0,BT.jsx)(VN,{level:wT.level,text:wT.text,anchor:wT.anchor});case"paragraph":return(0,BT.jsx)("p",{children:(0,BT.jsx)(kw,{text:wT.text})});case"code":{const TT="ts"===wT.lang?function(TT){const wT=TT.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return wT&&Object.hasOwn(Pw,wT[1])?wT[1]:null}(wT.code):null;return(0,BT.jsxs)(BT.Fragment,{children:[(0,BT.jsx)(kT,{code:wT.code,lang:wT.lang}),TT&&(0,BT.jsx)(oN,{type:TT})]})}case"table":return(0,BT.jsx)("div",{className:"DocsTableScroll",children:(0,BT.jsxs)("table",{className:"DocsTable",children:[(0,BT.jsx)("thead",{children:(0,BT.jsx)("tr",{children:wT.header.map(((TT,wT)=>(0,BT.jsx)("th",{children:(0,BT.jsx)(kw,{text:TT})},wT)))})}),(0,BT.jsx)("tbody",{children:wT.rows.map(((TT,wT)=>(0,BT.jsx)("tr",{children:TT.map(((TT,wT)=>(0,BT.jsx)("td",{children:(0,BT.jsx)(kw,{text:TT})},wT)))},wT)))})]})});case"list":return(0,BT.jsx)(hN,{items:wT.items,ordered:wT.ordered});case"quote":return(0,BT.jsx)("aside",{className:rT()("DocsCallout",mN(wT.blocks)),children:(0,BT.jsx)(BN,{blocks:wT.blocks})});case"rule":return(0,BT.jsx)("hr",{className:"DocsRule"})}}function BN(TT){let{blocks:wT}=TT;return(0,BT.jsx)(BT.Fragment,{children:wT.map(((TT,wT)=>(0,BT.jsx)(WN,{block:TT},wT)))})}var FN=NT(7193),RN=NT(7202);function SN(TT){return"blocks"===TT||"items"===TT}const AN=new Map;function DN(TT){let wT=AN.get(TT);return wT||(wT=function(TT){const wT={entries:[],legend:[],notes:[],examples:[]};let NT=!1;for(const rT of TT.split(/\r?\n/).slice(1)){if(rT.startsWith("#")){const TT=rT.replace(/^# ?/,""),dT=TT.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);dT?wT.legend.push({code:dT[1],meaning:dT[2],usage:dT[3].trim()}):/^Examples:/.test(TT.trim())?NT=!0:NT&&TT.trim()?wT.examples.push(TT.trim()):TT.trim()&&!/^\s/.test(TT)&&wT.notes.push(TT.trim());continue}const TT=rT.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var dT,yT;TT&&wT.entries.push({name:TT[1],variants:null!==(dT=null===(yT=TT[2])||void 0===yT?void 0:yT.split(","))&&void 0!==dT?dT:[]})}return wT}("blocks"===TT?FN:RN),AN.set(TT,wT)),wT}function MN(TT){let{className:wT,value:NT,placeholder:dT,label:yT,onChange:rT,count:xT,children:YT}=TT;return(0,BT.jsxs)("div",{className:wT,children:[(0,BT.jsx)(RT,{name:"magnifying-glass"}),(0,BT.jsx)("input",{type:"search",value:NT,placeholder:dT,"aria-label":yT,onChange:TT=>{rT(TT.target.value)}}),YT,xT&&(0,BT.jsxs)("span",{className:"DocsFilterCount",children:[xT.visible," of ",xT.total]})]})}var uN=NT(1763);function fN(TT){const wT=TT.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return wT?wT[2]:null}function kN(TT){return"paragraph"===TT.kind&&""===TT.text.trim()}function XN(TT){const wT={name:TT.heading.text,description:[],params:[],returns:null};let NT="description";for(const yT of TT.blocks)if(!kN(yT))if("heading"===yT.kind&&/^Parameters:?$/.test(yT.text))NT="params";else if("heading"===yT.kind&&/^Returns:?$/.test(yT.text))NT="returns",wT.returns={type:"",description:[]};else if("params"!==NT||"table"!==yT.kind){if("returns"===NT&&"paragraph"===yT.kind&&""===wT.returns.type){const TT=fN(yT.text);if(null!==TT){wT.returns.type=TT.replaceAll("\\|","|");continue}}"returns"===NT?wT.returns.description.push(yT):wT.description.push(yT)}else for(const[TT,NT,rT]of yT.rows){var dT;wT.params.push({name:TT,type:null!==(dT=fN(NT))&&void 0!==dT?dT:NT,description:null!==rT&&void 0!==rT?rT:""})}return wT}const UN=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function lN(TT){return TT.filter((TT=>!kN(TT)))}const bN=/^[\w][\w .'&!:()-]*$/,gN=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function eN(TT){var wT;if("code"===TT.kind&&"text"===TT.lang){const wT=TT.code.split("\n").map((TT=>TT.trim())).filter(Boolean);return wT.length>0&&wT.every((TT=>bN.test(TT)))?wT.map((TT=>({name:TT}))):null}return"paragraph"===TT.kind&&gN.test(TT.text.trim())?[...TT.text.matchAll(/`([ ^ `]+)` / g)].flatMap((TT => TT[1].split(/,\s*/).map((TT => ({
                              name: TT.trim()
                            }))))): "table" === TT.kind && null !== (wT = TT.header[0]) && void 0 !== wT && wT.startsWith("Song") ? TT.rows.map((TT => {
                              let [wT, NT] = TT;
                              return {
                                name: wT.replace(/`/g, ""),
                                caption: NT
                              }
                            })) : null
                          }

                          function LN(TT) {
                            const wT = [];
                            for (const NT of TT) {
                              const TT = eN(NT),
                                dT = wT.at(-1),
                                yT = "table" === NT.kind;
                              TT ? "names" === (null === dT || void 0 === dT ? void 0 : dT.kind) && dT.isSongs === yT ? dT.names.push(...TT) : wT.push({
                                kind: "names",
                                names: TT,
                                isSongs: yT
                              }) : wT.push({
                                kind: "block",
                                block: NT
                              })
                            }
                            return wT
                          }
                          const EN = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function iN(TT, wT) {
                            return `${EN[TT]}-${(0,XT.p)(wT)}`
                          }
                          const cN = new WeakMap;

                          function KN(TT, wT, NT) {
                            let dT = cN.get(wT);
                            if (!dT) {
                              dT = new Map;
                              const NT = new Set;
                              for (const yT of (0, XT.s)(wT)) {
                                const wT = LN(lN(yT.blocks)).map((wT => {
                                  if ("block" === wT.kind) return wT;
                                  return {
                                    kind: "names",
                                    names: wT.names.map((wT => {
                                      var dT, rT;
                                      const xT = iN(TT, wT.name);
                                      let YT = xT;
                                      for (let TT = 2; NT.has(YT); TT++) YT = `${xT}-${TT}`;
                                      return NT.add(YT), {
                                        ...wT,
                                        anchor: YT,
                                        heading: null !== (dT = null === (rT = yT.heading) || void 0 === rT ? void 0 : rT.text) && void 0 !== dT ? dT : ""
                                      }
                                    })),
                                    isSongs: wT.isSongs
                                  }
                                }));
                                dT.set(yT.blocks, wT)
                              }
                              cN.set(wT, dT)
                            }
                            const yT = dT.get(NT);
                            if (!yT) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return yT
                          }
                          const jN = "/textures/docs/skinPreviews",
                            PN = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var qN = NT(3765),
                            zN = NT(3777);

                          function sN(TT) {
                            return Object.hasOwn(qN.e, TT) ? qN.e[TT] : null
                          }
                          const aN = {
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
                            blendMode: zN.g.Standard
                          };

                          function pN(TT, wT, NT) {
                            return wT + (NT - wT) * TT()
                          }

                          function nN(TT, wT, NT) {
                            return TT + (wT - TT) * NT
                          }

                          function vN(TT) {
                            return TT.length > 0 && "timeFraction" in TT[0]
                          }

                          function JN(TT, wT) {
                            if (0 === TT.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!vN(TT.colorGradients)) {
                              const NT = TT.colorGradients,
                                {
                                  color: dT
                                } = NT[Math.floor(wT() * NT.length) % NT.length];
                              return [{
                                at: 0,
                                colour: [dT[0] / 255, dT[1] / 255, dT[2] / 255, 1]
                              }]
                            }
                            return [...TT.colorGradients].sort(((TT, wT) => TT.timeFraction - wT.timeFraction)).map((TT => {
                              var NT, dT, yT;
                              const rT = TT.minColor,
                                xT = null !== (NT = TT.maxColor) && void 0 !== NT ? NT : rT,
                                YT = wT(),
                                GT = [nN(rT[0], xT[0], YT) / 255, nN(rT[1], xT[1], YT) / 255, nN(rT[2], xT[2], YT) / 255, nN(null !== (dT = rT[3]) && void 0 !== dT ? dT : 1, null !== (yT = xT[3]) && void 0 !== yT ? yT : 1, YT)];
                              return {
                                at: TT.timeFraction,
                                colour: GT
                              }
                            }))
                          }

                          function ON(TT, wT, NT, dT) {
                            const yT = pN(dT, TT.minEmitPower, TT.maxEmitPower),
                              rT = wT => pN(dT, Math.min(TT.dir1[wT], TT.dir2[wT]), Math.max(TT.dir1[wT], TT.dir2[wT])) * yT,
                              xT = [...TT.velocityGradients].sort(((TT, wT) => TT.timeFraction - wT.timeFraction)).map((TT => ({
                                at: TT.timeFraction,
                                factor: pN(dT, TT.factor, TT.factor2)
                              })));
                            return {
                              pos: [pN(dT, wT[0], NT[0]), pN(dT, wT[1], NT[1]), pN(dT, wT[2], NT[2])],
                              dir: [rT(0), rT(1), rT(2)],
                              age: 0,
                              life: pN(dT, TT.minLifeTime, TT.maxLifeTime),
                              size: pN(dT, TT.minSize, TT.maxSize),
                              colours: JN(TT, dT),
                              velocityFactors: xT
                            }
                          }

                          function CN(TT, wT, NT, dT) {
                            if (wT < TT[0].at) return NT(Math.min(1, TT.length - 1));
                            for (let yT = 0; yT < TT.length - 1; yT++)
                              if (wT <= TT[yT + 1].at) {
                                const rT = TT[yT + 1].at - TT[yT].at;
                                return dT(NT(yT), NT(yT + 1), rT > 0 ? (wT - TT[yT].at) / rT : 1)
                              } return NT(TT.length - 1)
                          }

                          function ZN(TT) {
                            return CN(TT.colours, TT.age / TT.life, (wT => TT.colours[wT].colour), ((TT, wT, NT) => [nN(TT[0], wT[0], NT), nN(TT[1], wT[1], NT), nN(TT[2], wT[2], NT), nN(TT[3], wT[3], NT)]))
                          }

                          function IN(TT, wT, NT) {
                            if (TT.age += NT, TT.age >= TT.life) return !1;
                            const dT = function(TT) {
                              return 0 === TT.velocityFactors.length ? 1 : CN(TT.velocityFactors, TT.age / TT.life, (wT => TT.velocityFactors[wT].factor), nN)
                            }(TT) * NT;
                            for (let rT = 0; rT < 3; rT++) {
                              var yT;
                              TT.pos[rT] += TT.dir[rT] * dT, TT.dir[rT] += (null !== (yT = wT[rT]) && void 0 !== yT ? yT : 0) * NT
                            }
                            return !0
                          }

                          function tN(TT) {
                            return String(Math.round(1e6 * TT) / 1e6)
                          }

                          function QN(TT) {
                            return `[${TT.map(tN).join(", ")}]`
                          }

                          function HN(TT, wT) {
                            const NT = `${wT}    `;
                            return `[\n${(vN(TT)?TT.map((TT=>{const wT=[`${NT}    timeFraction: ${tN(TT.timeFraction)},`,`${NT}    minColor: ${QN(TT.minColor)},`];return TT.maxColor&&wT.push(`${NT}    maxColor: ${QN(TT.maxColor)},`),`${NT}{\n${wT.join("\n")}\n${NT}},`})):TT.map((TT=>`
                            $ {
                              NT
                            } {
                              color: $ {
                                QN(TT.color)
                              }
                            }, `))).join("\n")}\n${wT}]`
                          }
                          const Td = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            wd = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Nd = .6;

                          function dd(TT, wT) {
                            return `${wT?"song":"sound"}:${TT}`
                          }
                          let yd = {
                              track: null,
                              volume: Nd
                            },
                            rd = null,
                            xd = 0,
                            Yd = 0;
                          const Gd = new Set;

                          function od(TT) {
                            yd = {
                              ...yd,
                              ...TT
                            }, Gd.forEach((TT => {
                              TT()
                            }))
                          }

                          function Vd(TT) {
                            yd.track && od({
                              track: {
                                ...yd.track,
                                ...TT
                              }
                            })
                          }

                          function hd(TT) {
                            const [wT, NT] = (0, dT.useState)((() => TT(yd))), yT = (0, dT.useRef)(TT);
                            return yT.current = TT, (0, dT.useEffect)((() => {
                              const TT = () => {
                                NT((() => yT.current(yd)))
                              };
                              return Gd.add(TT), TT(), () => {
                                Gd.delete(TT)
                              }
                            }), []), wT
                          }

                          function md() {
                            xd++;
                            const TT = rd;
                            rd = null, null === TT || void 0 === TT || TT.stop()
                          }

                          function Wd(TT, wT) {
                            let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            md();
                            const yT = xd,
                              {
                                track: rT
                              } = yd,
                              xT = rT && rT.name === TT && rT.isSong === wT ? rT.duration : 0;
                            Yd = dT, od({
                              track: {
                                name: TT,
                                isSong: wT,
                                status: "loading",
                                duration: xT
                              }
                            }), Promise.all([NT.e(239), NT.e(311)]).then((() => NT(41095))).then((NT => {
                              let {
                                playDocsSound: rT
                              } = NT;
                              yT === xd && (rd = rT(TT, wT, yd.volume, dT, {
                                onPlay: TT => {
                                  yT === xd && Vd({
                                    status: "playing",
                                    duration: TT
                                  })
                                },
                                onEnd: TT => {
                                  var wT, NT;
                                  yT === xd && (rd = null, TT ? od({
                                    track: null
                                  }) : (Yd = null !== (wT = null === (NT = yd.track) || void 0 === NT ? void 0 : NT.duration) && void 0 !== wT ? wT : 0, Vd({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((wT => {
                              console.error(`Could not play docs sound ${TT}`, wT), yT === xd && od({
                                track: null
                              })
                            }))
                          }

                          function Bd() {
                            const {
                              track: TT
                            } = yd;
                            if (!TT) return;
                            if ("playing" === TT.status && rd) return Yd = rd.XM(), rd.pause(), void Vd({
                              status: "paused"
                            });
                            if ("loading" === TT.status) return md(), void Vd({
                              status: "paused"
                            });
                            if (rd) return void rd.resume();
                            const wT = TT.duration > 0 && Yd >= TT.duration - .05;
                            Wd(TT.name, TT.isSong, wT ? 0 : Yd)
                          }

                          function Fd() {
                            var TT;
                            return rd && "playing" === (null === (TT = yd.track) || void 0 === TT ? void 0 : TT.status) ? rd.XM() : Yd
                          }

                          function Rd(TT) {
                            var wT;
                            null === (wT = rd) || void 0 === wT || wT.setVolume(TT), od({
                              volume: TT
                            })
                          }

                          function Sd() {
                            md(), Yd = 0, od({
                              track: null
                            })
                          }
                          const Ad = (0, dT.createContext)(null);
                          let Dd = null;

                          function Md() {
                            const [TT, wT] = (0, dT.useState)(null);
                            return (0, dT.useEffect)((() => {
                              let TT = !1;
                              return Dd ??= Promise.all([NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(242), NT.e(40), NT.e(310)]).then((() => NT(41047))), Dd.then((NT => {
                                TT || wT(NT)
                              }), (TT => {
                                console.error("Could not load the docs gallery's textures", TT), Dd = null
                              })), () => {
                                TT = !0
                              }
                            }), []), TT
                          }
                          const ud = 24,
                            fd = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function kd(TT, wT) {
                            const NT = "skins" === TT ? function(TT, wT) {
                              const NT = PN.find((wT => TT.startsWith(wT.heading)));
                              return NT ? function(TT, wT) {
                                return `${TT}-${wT}`
                              }(NT.prefix, wT) : null
                            }(wT.heading, wT.name) : null;
                            return null === NT ? null : `${jN}/${NT}.webp`
                          }

                          function Xd(TT) {
                            let {
                              kind: wT,
                              entry: NT,
                              assets: yT,
                              renderedUrl: xT
                            } = TT;
                            const {
                              name: YT
                            } = NT, [GT, oT] = (0, dT.useState)(!1);
                            if ("icons" === wT && sw(YT)) return (0, BT.jsx)(uN.d, {
                              className: "DocsTileIcon",
                              name: YT
                            });
                            let VT = null;
                            var hT;
                            if ("icons" === wT) VT = null !== (hT = null === yT || void 0 === yT ? void 0 : yT.getIngameIconUrl(YT)) && void 0 !== hT ? hT : null;
                            else if ("particles" === wT) {
                              var mT, WT, FT;
                              VT = null !== (mT = null === yT || void 0 === yT ? void 0 : yT.getParticleTextureUrl(null !== (WT = null === (FT = sN(YT)) || void 0 === FT ? void 0 : FT.texture) && void 0 !== WT ? WT : YT)) && void 0 !== mT ? mT : null
                            } else "skins" === wT && (VT = null !== xT && void 0 !== xT ? xT : fd.test(YT) ? `/textures/charSkins/previews/${YT}_preview.png` : null);
                            return !VT || GT ? (0, BT.jsx)(RT, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === wT ? "person" : "image"
                            }) : (0, BT.jsx)("img", {
                              className: rT()("DocsTileImage", {
                                Pixelated: "skins" !== wT
                              }),
                              src: VT,
                              srcSet: VT === xT ? `${VT} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${VT}`), oT(!0)
                              }
                            })
                          }

                          function Ud(TT) {
                            let {
                              entry: wT,
                              isSong: NT
                            } = TT;
                            const dT = hd((TT => {
                                let {
                                  track: dT
                                } = TT;
                                return (null === dT || void 0 === dT ? void 0 : dT.name) === wT.name && dT.isSong === NT ? dT.status : null
                              })),
                              yT = null !== dT && "paused" !== dT;
                            return (0, BT.jsxs)("button", {
                              type: "button",
                              id: wT.anchor,
                              className: rT()("DocsSoundTile", {
                                Playing: yT
                              }),
                              "data-docs-track": dd(wT.name, NT),
                              "aria-label": yT ? `Pause ${wT.name}` : `Play ${wT.name}`,
                              onClick: () => {
                                null !== dT ? Bd() : Wd(wT.name, NT)
                              },
                              children: [(0, BT.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, BT.jsx)(RT, {
                                  name: yT ? "pause" : "play"
                                })
                              }), (0, BT.jsx)("code", {
                                className: "DocsSoundName",
                                children: wT.name
                              }), wT.caption && (0, BT.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: wT.caption
                              })]
                            })
                          }

                          function ld(TT) {
                            let {
                              kind: wT,
                              names: NT,
                              isSongs: yT
                            } = TT;
                            const xT = Md(),
                              [YT, GT] = AT(),
                              oT = !1 === (null === YT || void 0 === YT ? void 0 : YT.failed) ? YT.text : null,
                              VT = (0, dT.useContext)(Ad),
                              [hT, mT] = (0, dT.useState)(""),
                              WT = hT.trim().toLowerCase(),
                              FT = WT ? NT.filter((TT => TT.name.toLowerCase().includes(WT))) : NT;
                            return (0, BT.jsxs)("div", {
                              className: "DocsGallery",
                              children: [NT.length > ud && (0, BT.jsx)(MN, {
                                className: "DocsGalleryFilter",
                                value: hT,
                                placeholder: `Filter ${NT.length} names\u2026`,
                                label: "Filter names",
                                onChange: mT,
                                count: WT ? {
                                  visible: FT.length,
                                  total: NT.length
                                } : null
                              }), (0, BT.jsx)("div", {
                                className: rT()("DocsGalleryGrid", `Kind-${wT}`, {
                                  Songs: yT
                                }),
                                children: FT.map((TT => {
                                  if ("sounds" === wT) return (0, BT.jsx)(Ud, {
                                    entry: TT,
                                    isSong: yT
                                  }, TT.anchor);
                                  if (VT && "particles" === wT && sN(TT.name)) return (0, BT.jsxs)("button", {
                                    type: "button",
                                    id: TT.anchor,
                                    className: rT()("DocsTile Previewable", {
                                      Copied: oT === TT.name
                                    }),
                                    title: `Play "${TT.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      VT(TT.name), GT(TT.name)
                                    },
                                    children: [(0, BT.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, BT.jsx)(Xd, {
                                        kind: wT,
                                        entry: TT,
                                        assets: xT,
                                        renderedUrl: null
                                      }), (0, BT.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, BT.jsx)(RT, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, BT.jsx)("span", {
                                      className: "DocsTileName",
                                      children: oT === TT.name ? "Copied!" : TT.name
                                    })]
                                  }, TT.anchor);
                                  const NT = kd(wT, TT);
                                  return (0, BT.jsxs)("button", {
                                    type: "button",
                                    id: TT.anchor,
                                    className: rT()("DocsTile", {
                                      Copied: oT === TT.name
                                    }),
                                    title: `Copy "${TT.name}"`,
                                    onClick: () => {
                                      GT(TT.name)
                                    },
                                    children: [(0, BT.jsx)("span", {
                                      className: rT()("DocsTilePreview", {
                                        Rendered: null !== NT
                                      }),
                                      children: (0, BT.jsx)(Xd, {
                                        kind: wT,
                                        entry: TT,
                                        assets: xT,
                                        renderedUrl: NT
                                      })
                                    }), (0, BT.jsx)("span", {
                                      className: "DocsTileName",
                                      children: oT === TT.name ? "Copied!" : TT.name
                                    })]
                                  }, TT.anchor)
                                }))
                              })]
                            })
                          }

                          function bd(TT) {
                            let {
                              kind: wT,
                              content: NT,
                              blocks: dT
                            } = TT;
                            return (0, BT.jsx)(BT.Fragment, {
                              children: KN(wT, NT, dT).map(((TT, NT) => "block" === TT.kind ? (0, BT.jsx)(WN, {
                                block: TT.block
                              }, NT) : (0, BT.jsx)(ld, {
                                kind: wT,
                                names: TT.names,
                                isSongs: TT.isSongs
                              }, NT)))
                            })
                          }
                          const gd = [{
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

                          function ed(TT) {
                            let {
                              cards: wT = gd,
                              label: NT = "Start here"
                            } = TT;
                            const yT = (0, dT.useContext)(Bw);
                            return (0, BT.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": NT,
                              children: wT.map((TT => {
                                let {
                                  pageId: wT,
                                  countNoun: NT
                                } = TT;
                                const dT = qT(wT);
                                return (0, BT.jsxs)(xT.e, {
                                  to: vT(yT, dT),
                                  className: "DocsLandingCard",
                                  children: [(0, BT.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, BT.jsx)(RT, {
                                      name: dT.icon
                                    })
                                  }), (0, BT.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: dT.title
                                  }), (0, BT.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: dT.summary
                                  }), NT && (0, BT.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [sT(dT).sections.length, " ", NT]
                                  })]
                                }, wT)
                              }))
                            })
                          }
                          const Ld = 240;

                          function Ed(TT) {
                            let {
                              faces: wT
                            } = TT;
                            return (0, BT.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, BT.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${wT.top}")`
                                }
                              }), (0, BT.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${wT.left}")`
                                }
                              }), (0, BT.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${wT.right}")`
                                }
                              })]
                            })
                          }

                          function cd(TT) {
                            let {
                              src: wT
                            } = TT;
                            const [NT, yT] = (0, dT.useState)(!1);
                            return NT ? null : (0, BT.jsx)("img", {
                              src: wT,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${wT}`), yT(!0)
                              }
                            })
                          }

                          function Kd(TT) {
                            let {
                              kind: wT
                            } = TT;
                            const NT = DN(wT),
                              yT = Md(),
                              xT = (0, YT.z)(),
                              [GT, oT] = (0, dT.useState)(""),
                              [VT, hT] = (0, dT.useState)(null),
                              [mT, WT] = (0, dT.useState)(Ld),
                              [FT, ST] = (0, dT.useState)(null),
                              AT = (0, dT.useRef)(null),
                              MT = GT.trim().toLowerCase();
                            (0, dT.useEffect)((() => {
                              const TT = (0, XT.o)(xT.hash),
                                dT = NT.entries.find((NT => iN(wT, NT.name) === TT));
                              if (dT) AT.current = dT.name, oT(dT.name), hT(null), ST(dT.name);
                              else if (null !== AT.current) {
                                const TT = AT.current;
                                AT.current = null, oT((wT => wT === TT ? "" : wT)), ST(null)
                              }
                            }), [NT, wT, xT.hash, xT.key]), (0, dT.useEffect)((() => {
                              var TT;
                              null !== FT && (null === (TT = document.getElementById(iN(wT, FT))) || void 0 === TT || TT.scrollIntoView({
                                block: "center"
                              }))
                            }), [wT, FT]);
                            const uT = NT.entries.filter((TT => (!MT || TT.name.toLowerCase().includes(MT)) && (!VT || TT.variants.includes(VT))));
                            return (0, BT.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [NT.notes.length > 0 && (0, BT.jsx)("div", {
                                className: "DocsProse",
                                children: NT.notes.map((TT => (0, BT.jsx)("p", {
                                  children: TT
                                }, TT)))
                              }), NT.legend.length > 0 && (0, BT.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, BT.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, BT.jsx)("thead", {
                                    children: (0, BT.jsxs)("tr", {
                                      children: [(0, BT.jsx)("th", {
                                        children: "Code"
                                      }), (0, BT.jsx)("th", {
                                        children: "Variant"
                                      }), (0, BT.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, BT.jsx)("tbody", {
                                    children: NT.legend.map((TT => (0, BT.jsxs)("tr", {
                                      children: [(0, BT.jsx)("td", {
                                        children: (0, BT.jsx)("button", {
                                          type: "button",
                                          className: rT()("DocsVariantChip", {
                                            Active: VT === TT.code
                                          }),
                                          "aria-pressed": VT === TT.code,
                                          title: `Show only ${wT} with ${TT.meaning} variants`,
                                          onClick: () => {
                                            hT(VT === TT.code ? null : TT.code)
                                          },
                                          children: TT.code
                                        })
                                      }), (0, BT.jsx)("td", {
                                        children: TT.meaning
                                      }), (0, BT.jsx)("td", {
                                        children: (0, BT.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: TT.usage
                                        })
                                      })]
                                    }, TT.code)))
                                  })]
                                })
                              }), NT.examples.length > 0 && (0, BT.jsx)(kT, {
                                lang: "text",
                                code: NT.examples.join("\n")
                              }), (0, BT.jsx)(MN, {
                                className: "DocsFilterBar",
                                value: GT,
                                placeholder: `Search ${NT.entries.length} ${wT}\u2026`,
                                label: `Search ${wT}`,
                                onChange: TT => {
                                  oT(TT), WT(Ld)
                                },
                                count: MT || VT ? {
                                  visible: uT.length,
                                  total: NT.entries.length
                                } : null,
                                children: VT && (0, BT.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    hT(null)
                                  },
                                  children: [VT, " ", (0, BT.jsx)(RT, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, BT.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: uT.slice(0, mT).map((TT => {
                                  const NT = "blocks" === wT ? null === yT || void 0 === yT ? void 0 : yT.getBlockFaces(TT.name) : null,
                                    dT = yT && !NT ? yT.getItemTextureUrl(TT.name) : null;
                                  return (0, BT.jsxs)("div", {
                                    id: iN(wT, TT.name),
                                    className: rT()("DocsCatalogueTile", {
                                      Linked: TT.name === FT
                                    }),
                                    children: [(0, BT.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [NT && (0, BT.jsx)(Ed, {
                                        faces: NT
                                      }), dT && (0, BT.jsx)(cd, {
                                        src: dT
                                      })]
                                    }), (0, BT.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: TT.name
                                    }), TT.variants.length > 0 && (0, BT.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: TT.variants.map((TT => (0, BT.jsx)("span", {
                                        children: TT
                                      }, TT)))
                                    }), (0, BT.jsx)(DT, {
                                      text: TT.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, TT.name)
                                }))
                              }), uT.length > mT && (0, BT.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  WT(uT.length)
                                },
                                children: ["Show all ", uT.length]
                              }), 0 === uT.length && (0, BT.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", wT, " match."]
                              })]
                            })
                          }
                          var jd = NT(7266),
                            Pd = NT(763);
                          const qd = .95 * jd.b;

                          function zd(TT) {
                            return /^\s*```/.test(TT)
                          }

                          function sd(TT, wT) {
                            const NT = [
                              []
                            ];
                            let dT = !1;
                            for (const yT of TT.split("\n")) !dT && wT(yT) && NT.at(-1).length > 0 && NT.push([]), zd(yT) && (dT = !dT), NT.at(-1).push(yT);
                            return NT.map((TT => TT.join("\n").trim())).filter(Boolean)
                          }

                          function pd(TT, wT) {
                            const NT = `${"#".repeat(wT)} `,
                              dT = [];
                            let yT = !1;
                            for (const rT of TT.split("\n")) zd(rT) ? yT = !yT : !yT && rT.startsWith(NT) && dT.push(rT.slice(NT.length).trim());
                            return dT
                          }

                          function nd(TT) {
                            return TT.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class vd {
                            constructor(TT, wT) {
                              this.origin = wT, this.pages = void 0, this.partPaths = new Map;
                              const NT = TT.map((TT => {
                                const wT = wT => this.resolveLinks(TT, wT).length,
                                  NT = function(TT, wT) {
                                    const NT = TT.map((TT => wT(TT.markdown) + 2)),
                                      dT = NT.reduce(((TT, wT) => TT + wT), 0),
                                      yT = dT / Math.ceil(dT / qd),
                                      rT = [];
                                    let xT = 0;
                                    return TT.forEach(((TT, wT) => {
                                      const dT = NT[wT];
                                      (0 === rT.length || xT + dT > qd || xT + dT / 2 > yT) && (rT.push([]), xT = 0), rT.at(-1).push(TT), xT += dT
                                    })), rT
                                  }(function(TT, wT) {
                                    return sd(TT, (TT => TT.startsWith("## "))).flatMap((TT => {
                                      var NT;
                                      const dT = null !== (NT = pd(TT, 2)[0]) && void 0 !== NT ? NT : "";
                                      if (wT(TT) <= qd) return [{
                                        markdown: TT,
                                        section: dT
                                      }];
                                      let yT = !1,
                                        rT = "";
                                      return sd(TT, (TT => {
                                        const wT = yT && "" !== TT.trim();
                                        return yT = "" === TT.trim(), wT
                                      })).map((TT => {
                                        var wT;
                                        const NT = pd(TT, 3),
                                          yT = TT.startsWith("### ") ? NT[0] : rT;
                                        return rT = null !== (wT = NT.at(-1)) && void 0 !== wT ? wT : rT, {
                                          markdown: TT,
                                          section: dT || yT
                                        }
                                      }))
                                    }))
                                  }(nd(TT), wT), wT);
                                return {
                                  page: TT,
                                  groups: NT.length > 1 ? NT : []
                                }
                              }));
                              for (const {
                                  page: dT,
                                  groups: yT
                                }
                                of NT) yT.forEach(((TT, wT) => {
                                const NT = (0, jd.s)(dT.slug, wT);
                                for (const yT of TT.flatMap((TT => [...pd(TT.markdown, 2), ...pd(TT.markdown, 3)]))) {
                                  const TT = `${dT.id}#${(0,XT.p)(yT)}`;
                                  this.partPaths.has(TT) || this.partPaths.set(TT, NT)
                                }
                              }));
                              this.pages = NT.map((TT => {
                                let {
                                  page: wT,
                                  groups: NT
                                } = TT;
                                return {
                                  page: wT,
                                  path: (0, jd.r)(wT.slug),
                                  markdown: `# ${wT.title}\n\n${this.resolveLinks(wT,nd(wT))}\n`,
                                  parts: NT.map(((TT, dT) => this.renderPart(wT, TT, dT, NT.length)))
                                }
                              }))
                            }
                            url(TT) {
                              return `${this.origin}${TT}`
                            }
                            getPage(TT) {
                              return this.pages.find((wT => wT.page.id === TT))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((TT => (TT.parts.length > 0 ? TT.parts : [{
                                path: TT.path,
                                label: "",
                                markdown: TT.markdown
                              }]).filter((TT => TT.markdown.length > jd.b))))
                            }
                            markdownUrl(TT, wT) {
                              const NT = wT && this.partPaths.get(`${TT.id}#${wT}`) || (0, jd.r)(TT.slug);
                              return this.url(wT ? `${NT}#${wT}` : NT)
                            }
                            resolveLinks(TT, wT) {
                              return wT.replace(/\]\((#[^)]+)\)/g, ((wT, NT) => {
                                var dT;
                                const yT = null !== (dT = pT(NT)) && void 0 !== dT ? dT : this.samePageTarget(TT, NT);
                                return yT ? `](${this.markdownUrl(yT.page,yT.anchor)})` : wT
                              }))
                            }
                            samePageTarget(TT, wT) {
                              const NT = (0, XT.p)(wT.slice(1));
                              return aT(TT, NT) ? {
                                page: TT,
                                anchor: NT
                              } : null
                            }
                            renderPart(TT, wT, NT, dT) {
                              const yT = function(TT) {
                                  const wT = TT.map((TT => TT.section)).filter(Boolean);
                                  if (0 === wT.length) return "";
                                  const NT = wT[0],
                                    dT = wT.at(-1);
                                  return NT === dT ? NT : `${NT} to ${dT}`
                                }(wT),
                                rT = wT.map((TT => TT.markdown)).join("\n\n"),
                                xT = yT ? `It covers ${yT}. ` : "",
                                YT = `Part ${NT+1} of ${dT} of [${TT.title}](${this.url((0,jd.r)(TT.slug))}). ${xT}[llms.txt](${this.url(jd.g)}) lists every part.`;
                              return {
                                path: (0, jd.s)(TT.slug, NT),
                                label: yT,
                                markdown: `# ${TT.title}, part ${NT+1} of ${dT}\n\n${YT}\n\n${this.resolveLinks(TT,rT)}\n`
                              }
                            }
                            llmsTxt(TT) {
                              const wT = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Jd(jd.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const NT of PT) {
                                wT.push("", `## ${NT.title}`, "");
                                for (const TT of NT.pageIds) {
                                  const NT = this.getPage(TT),
                                    {
                                      page: dT,
                                      parts: yT
                                    } = NT,
                                    rT = `About ${Jd(NT.markdown.length)} tokens${yT.length>0?`, in ${yT.length} parts:`:"."}`;
                                  wT.push(`- [${dT.title}](${this.url(NT.path)}): ${dT.summary} ${rT}`), yT.forEach(((TT, NT) => {
                                    wT.push(`  - [Part ${NT+1}${TT.label?`: ${TT.label}`:""}](${this.url(TT.path)})`)
                                  }))
                                }
                              }
                              return wT.push("", "## Optional", "", `- [Every page in one file](${this.url(jd.e)}): About ${Jd(TT.length)} tokens, for a model with a large context window.`, ""), wT.join("\n")
                            }
                            llmsFullTxt() {
                              return PT.flatMap((TT => TT.pageIds.map((TT => this.getPage(TT).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const TT = this.llmsFullTxt(),
                                wT = this.llmsTxt(TT),
                                NT = new Map([
                                  [jd.o, wT],
                                  [jd.g, wT],
                                  [jd.e, TT]
                                ]);
                              for (const dT of this.pages) {
                                NT.set(dT.path, dT.markdown);
                                for (const TT of dT.parts) NT.set(TT.path, TT.markdown)
                              }
                              return NT
                            }
                          }

                          function Jd(TT) {
                            return `${Math.max(1,Math.round(TT/4e3))}K`
                          }
                          let Od = null;

                          function Cd() {
                            return Od ??= new vd(jT, Pd.d), Od
                          }
                          var Zd = NT(7269);
                          const Id = [Zd.g, Zd.n];

                          function td(TT) {
                            return Cd().getPage(TT.id).parts.length > 0 ? `Read ${jd.k}, then the parts of the Bloxd Code API's ${TT.title} page it lists, so I can ask questions about it.` : `Read ${Pd.d}${(0,jd.r)(TT.slug)} so I can ask questions about it. ${Zd.j}`
                          }

                          function Qd(TT) {
                            let {
                              page: wT
                            } = TT;
                            const [NT, dT] = AT();
                            return (0, BT.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, BT.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  dT(Cd().getPage(wT.id).markdown)
                                },
                                children: [(0, BT.jsx)(RT, {
                                  name: !1 === (null === NT || void 0 === NT ? void 0 : NT.failed) ? "check" : "copy"
                                }), (0, BT.jsx)("span", {
                                  children: NT ? NT.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Id.map((TT => (0, BT.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Zd.d)(TT, td(wT)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, BT.jsx)(RT, {
                                  name: "external-link"
                                }), (0, BT.jsxs)("span", {
                                  children: ["Open in ", TT.name]
                                })]
                              }, TT.name)))]
                            })
                          }
                          var Hd = NT(7272);

                          function Ty(TT) {
                            let {
                              label: wT,
                              min: NT,
                              max: dT,
                              step: yT,
                              low: rT,
                              high: xT,
                              onChange: YT
                            } = TT;
                            return (0, BT.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, BT.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, BT.jsx)("span", {
                                  children: wT
                                }), (0, BT.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: rT === xT ? rT : `${rT}\u2013${xT}`
                                })]
                              }), (0, BT.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, BT.jsx)("input", {
                                  type: "range",
                                  min: NT,
                                  max: dT,
                                  step: yT,
                                  value: Math.min(dT, rT),
                                  "aria-label": `Minimum ${wT.toLowerCase()}`,
                                  onChange: TT => {
                                    const wT = Number(TT.target.value);
                                    YT(wT, Math.max(wT, xT))
                                  }
                                }), (0, BT.jsx)("input", {
                                  type: "range",
                                  min: NT,
                                  max: dT,
                                  step: yT,
                                  value: Math.min(dT, xT),
                                  "aria-label": `Maximum ${wT.toLowerCase()}`,
                                  onChange: TT => {
                                    const wT = Number(TT.target.value);
                                    YT(Math.min(wT, rT), wT)
                                  }
                                })]
                              })]
                            })
                          }

                          function wy(TT) {
                            let {
                              label: wT,
                              min: NT,
                              max: dT,
                              step: yT,
                              value: rT,
                              onChange: xT,
                              format: YT = String
                            } = TT;
                            return (0, BT.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, BT.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, BT.jsx)("span", {
                                  children: wT
                                }), (0, BT.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: YT(rT)
                                })]
                              }), (0, BT.jsx)("input", {
                                type: "range",
                                min: NT,
                                max: dT,
                                step: yT,
                                value: Math.min(dT, Math.max(NT, rT)),
                                "aria-label": wT,
                                onChange: TT => {
                                  xT(Number(TT.target.value))
                                }
                              })]
                            })
                          }

                          function Ny(TT) {
                            let {
                              opts: wT,
                              onChange: NT
                            } = TT;
                            const dT = wT.colorGradients;
                            if (!vN(dT)) return (0, BT.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, BT.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, BT.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, BT.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: dT.map(((TT, wT) => (0, BT.jsx)("input", {
                                  type: "color",
                                  value: (0, Hd.c)(TT.color),
                                  "aria-label": `Colour ${wT+1}`,
                                  onChange: TT => {
                                    const yT = [...dT];
                                    yT[wT] = {
                                      color: (0, Hd.b)(TT.target.value)
                                    }, NT(yT)
                                  }
                                }, wT)))
                              })]
                            });
                            const yT = (TT, wT) => {
                              const yT = [...dT];
                              yT[TT] = wT, NT(yT)
                            };
                            return (0, BT.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, BT.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, BT.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, BT.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), dT.map(((TT, wT) => {
                                var NT;
                                const dT = null !== (NT = TT.maxColor) && void 0 !== NT ? NT : TT.minColor;
                                return (0, BT.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, BT.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * TT.timeFraction), "%"]
                                  }), (0, BT.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Hd.c)(TT.minColor)}, ${(0,Hd.c)(dT)})`
                                    }
                                  }), (0, BT.jsx)("input", {
                                    type: "color",
                                    value: (0, Hd.c)(TT.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*TT.timeFraction)}%`,
                                    onChange: NT => {
                                      yT(wT, {
                                        ...TT,
                                        minColor: [...(0, Hd.b)(NT.target.value), TT.minColor[3]]
                                      })
                                    }
                                  }), (0, BT.jsx)("input", {
                                    type: "color",
                                    value: (0, Hd.c)(dT),
                                    "aria-label": `Maximum colour at ${Math.round(100*TT.timeFraction)}%`,
                                    onChange: NT => {
                                      yT(wT, {
                                        ...TT,
                                        maxColor: [...(0, Hd.b)(NT.target.value), dT[3]]
                                      })
                                    }
                                  })]
                                }, wT)
                              }))]
                            })
                          }
                          const dy = [-.5, -.5, -.5],
                            yy = [.5, .5, .5],
                            ry = [0, 1, 2, 3, 4, 5, 6, 7].map((TT => [1 & TT ? yy[0] : dy[0], 2 & TT ? yy[1] : dy[1], 4 & TT ? yy[2] : dy[2]]));class xy {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(TT, wT, NT, dT) {
                              const yT = Math.round(31 * wT),
                                rT = Math.round(31 * NT),
                                xT = Math.round(31 * dT),
                                YT = `${yT}|${rT}|${xT}`;
                              let GT = this.tints.get(TT);
                              (!GT || GT.size > 2e3) && (GT = new Map, this.tints.set(TT, GT));
                              let oT = GT.get(YT);
                              if (oT) return oT;
                              oT = document.createElement("canvas"), oT.width = TT.naturalWidth || 16, oT.height = TT.naturalHeight || 16;
                              const VT = oT.getContext("2d");
                              return VT ? (VT.imageSmoothingEnabled = !1, VT.drawImage(TT, 0, 0, oT.width, oT.height), VT.globalCompositeOperation = "multiply", VT.fillStyle = `rgb(${yT/31*255}, ${rT/31*255}, ${xT/31*255})`, VT.fillRect(0, 0, oT.width, oT.height), VT.globalCompositeOperation = "destination-in", VT.drawImage(TT, 0, 0, oT.width, oT.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), GT.set(YT, oT), oT
                            }
                          }

                          function Yy(TT) {
                            let {
                              opts: wT,
                              textureUrl: NT,
                              burst: yT,
                              paused: rT
                            } = TT;
                            const xT = (0, dT.useRef)(null),
                              YT = (0, dT.useRef)(wT);
                            YT.current = wT;
                            const GT = (0, dT.useRef)(rT);
                            GT.current = rT;
                            const oT = (0, dT.useRef)(null),
                              VT = (0, dT.useRef)(null),
                              hT = (0, dT.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(TT) {
                                let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const NT = [-.5, -.5, -.5],
                                  dT = [.5, .5, .5];
                                let yT = .5;
                                for (let rT = 0; rT < 40; rT++) {
                                  const rT = ON(TT, NT, dT, wT),
                                    xT = Math.max(rT.life / 30, .001);
                                  for (; IN(rT, TT.gravity, xT);) yT = Math.max(yT, Math.hypot(rT.pos[0], rT.pos[1], rT.pos[2]) + rT.size / 2)
                                }
                                return yT
                              }(wT)))), [wT]),
                              mT = (0, dT.useRef)(hT);
                            return mT.current = hT, (0, dT.useEffect)((() => {
                              if (oT.current = null, !NT) return;
                              const TT = new Image;
                              let wT = !1;
                              return TT.onload = () => {
                                wT || (oT.current = TT)
                              }, TT.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${NT}`)
                              }, TT.src = NT, () => {
                                wT = !0
                              }
                            }), [NT]), (0, dT.useEffect)((() => {
                              var TT;
                              null === (TT = VT.current) || void 0 === TT || TT.call(VT)
                            }), [wT, yT]), (0, dT.useEffect)((() => {
                              const TT = xT.current,
                                wT = null === TT || void 0 === TT ? void 0 : TT.getContext("2d");
                              if (!TT || !wT) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const NT = new xy;
                              let dT = [],
                                yT = 0,
                                rT = -.7,
                                hT = mT.current,
                                WT = performance.now(),
                                BT = 0,
                                FT = !0,
                                RT = null;
                              const ST = () => {
                                const TT = YT.current,
                                  wT = Math.min(400, Math.max(0, Math.ceil(TT.manualEmitCount)));
                                dT = [];
                                for (let NT = 0; NT < wT; NT++) dT.push(ON(TT, dy, yy, Math.random));
                                yT = 0
                              };
                              VT.current = ST, ST();
                              const AT = xT => {
                                BT = requestAnimationFrame(AT);
                                const VT = Math.min(.05, (xT - WT) / 1e3);
                                if (WT = xT, !FT) return;
                                const DT = window.devicePixelRatio || 1,
                                  MT = Math.round(TT.clientWidth * DT),
                                  uT = Math.round(TT.clientHeight * DT);
                                if (0 === MT || 0 === uT) return;
                                TT.width === MT && TT.height === uT || (TT.width = MT, TT.height = uT);
                                const fT = YT.current;
                                null === RT && (rT += .18 * VT), hT += (mT.current - hT) * Math.min(1, 4 * VT);
                                const kT = .6 * VT;
                                dT = dT.filter((TT => IN(TT, fT.gravity, kT))), 0 !== dT.length || GT.current || (yT += VT, yT > .6 && ST());
                                const XT = function(TT, wT, NT, dT) {
                                  const yT = 3.2 * dT,
                                    rT = .44 * Math.min(TT, wT) * yT / dT,
                                    xT = Math.cos(NT),
                                    YT = Math.sin(NT),
                                    GT = Math.cos(.42),
                                    oT = Math.sin(.42);
                                  return (NT, dT, VT) => {
                                    const hT = NT * YT + VT * xT,
                                      mT = yT - (dT * oT + hT * GT);
                                    if (mT < .05) return null;
                                    const WT = rT / mT;
                                    return {
                                      x: TT / 2 + (NT * xT - VT * YT) * WT,
                                      y: wT / 2 - (dT * GT - hT * oT) * WT,
                                      scale: WT,
                                      depth: mT
                                    }
                                  }
                                }(MT, uT, rT, hT);
                                ! function(TT, wT, NT, dT, yT) {
                                  const rT = TT.createLinearGradient(0, 0, 0, NT);
                                  rT.addColorStop(0, "#23262d"), rT.addColorStop(1, "#16181c"), TT.globalCompositeOperation = "source-over", TT.globalAlpha = 1, TT.fillStyle = rT, TT.fillRect(0, 0, wT, NT);
                                  const xT = (wT, NT) => {
                                      const yT = dT(wT[0], wT[1], wT[2]),
                                        rT = dT(NT[0], NT[1], NT[2]);
                                      yT && rT && (TT.beginPath(), TT.moveTo(yT.x, yT.y), TT.lineTo(rT.x, rT.y), TT.stroke())
                                    },
                                    YT = Math.ceil(yT) + 1,
                                    GT = dy[1];
                                  TT.lineWidth = 1, TT.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let oT = -YT; oT <= YT; oT++) xT([oT + .5, GT, .5 - YT], [oT + .5, GT, YT + .5]), xT([.5 - YT, GT, oT + .5], [YT + .5, GT, oT + .5]);
                                  TT.strokeStyle = "rgba(255, 255, 255, 0.28)", TT.setLineDash([4, 4]);
                                  for (const oT of ry)
                                    for (const TT of ry) {
                                      const wT = [0, 1, 2].filter((wT => oT[wT] !== TT[wT]));
                                      1 === wT.length && oT[wT[0]] < TT[wT[0]] && xT(oT, TT)
                                    }
                                  TT.setLineDash([])
                                }(wT, MT, uT, XT, hT);
                                const UT = oT.current,
                                  lT = dT.map((TT => ({
                                    particle: TT,
                                    at: XT(TT.pos[0], TT.pos[1], TT.pos[2])
                                  }))).filter((TT => null !== TT.at)).sort(((TT, wT) => wT.at.depth - TT.at.depth));
                                wT.imageSmoothingEnabled = !1;
                                for (const TT of function(TT) {
                                    switch (TT) {
                                      case zN.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case zN.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case zN.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case zN.g.MultiplyAdd:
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
                                  }(fT.blendMode)) {
                                  wT.globalCompositeOperation = TT.operation;
                                  for (const {
                                      particle: dT,
                                      at: yT
                                    }
                                    of lT) {
                                    const [rT, xT, YT, GT] = ZN(dT), oT = Math.max(1, dT.size * yT.scale);
                                    wT.globalAlpha = TT.usesAlpha ? Math.min(1, Math.max(0, GT)) : 1, UT ? wT.drawImage(NT.get(UT, rT, xT, YT), yT.x - oT / 2, yT.y - oT / 2, oT, oT) : (wT.fillStyle = `rgb(${255*rT}, ${255*xT}, ${255*YT})`, wT.fillRect(yT.x - oT / 2, yT.y - oT / 2, oT, oT))
                                  }
                                }
                                wT.globalCompositeOperation = "source-over", wT.globalAlpha = 1
                              };
                              BT = requestAnimationFrame(AT);
                              const DT = new IntersectionObserver((TT => {
                                let [wT] = TT;
                                FT = wT.isIntersecting
                              }));
                              DT.observe(TT);
                              const MT = wT => {
                                  RT = wT.clientX, TT.setPointerCapture(wT.pointerId)
                                },
                                uT = TT => {
                                  null !== RT && (rT += .01 * (TT.clientX - RT), RT = TT.clientX)
                                },
                                fT = () => {
                                  RT = null
                                };
                              return TT.addEventListener("pointerdown", MT), TT.addEventListener("pointermove", uT), TT.addEventListener("pointerup", fT), TT.addEventListener("pointercancel", fT), () => {
                                cancelAnimationFrame(BT), DT.disconnect(), VT.current = null, TT.removeEventListener("pointerdown", MT), TT.removeEventListener("pointermove", uT), TT.removeEventListener("pointerup", fT), TT.removeEventListener("pointercancel", fT)
                              }
                            }), []), (0, BT.jsx)("canvas", {
                              ref: xT,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${wT.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Gy = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            oy = [{
                              mode: zN.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: zN.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: zN.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: zN.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: zN.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Vy = (0, dT.forwardRef)((function(TT, wT) {
                              var NT, yT;
                              let {
                                textures: xT
                              } = TT;
                              const YT = Md(),
                                GT = (0, dT.useRef)(null),
                                [oT, VT] = (0, dT.useState)(aN),
                                [hT, mT] = (0, dT.useState)("example"),
                                [WT, FT] = (0, dT.useState)(0),
                                [ST, AT] = (0, dT.useState)(!1),
                                MT = TT => {
                                  const wT = "example" === TT ? aN : sN(TT);
                                  wT && (VT(wT), mT(TT))
                                };
                              (0, dT.useImperativeHandle)(wT, (() => ({
                                preview: TT => {
                                  var wT;
                                  MT(TT), null === (wT = GT.current) || void 0 === wT || wT.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const uT = TT => {
                                  VT({
                                    ...oT,
                                    ...TT
                                  }), mT(null)
                                },
                                fT = function(TT, wT) {
                                  if (null !== wT) return `${Td}    presetId: "${wT}",\n${wd}\n})`;
                                  const NT = TT.velocityGradients.map((TT => `        {\n            timeFraction: ${tN(TT.timeFraction)},\n            factor: ${tN(TT.factor)},\n            factor2: ${tN(TT.factor2)},\n        },`)),
                                    dT = [`    dir1: ${QN(TT.dir1)},`, `    dir2: ${QN(TT.dir2)},`, wd, `    texture: "${TT.texture}",`, `    minLifeTime: ${tN(TT.minLifeTime)},`, `    maxLifeTime: ${tN(TT.maxLifeTime)},`, `    minEmitPower: ${tN(TT.minEmitPower)},`, `    maxEmitPower: ${tN(TT.maxEmitPower)},`, `    minSize: ${tN(TT.minSize)},`, `    maxSize: ${tN(TT.maxSize)},`, `    manualEmitCount: ${tN(TT.manualEmitCount)},`, `    gravity: ${QN(TT.gravity)},`, `    colorGradients: ${HN(TT.colorGradients,"    ")},`, `    velocityGradients: ${NT.length>0?`[\n${NT.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${tN(TT.blendMode)},`];
                                  return void 0 !== TT.hideDist && dT.push(`    hideDist: ${tN(TT.hideDist)},`), `${Td}${dT.join("\n")}\n})`
                                }(oT, null === hT || "example" === hT ? null : hT),
                                XT = xT.includes(oT.texture) ? xT : [...xT, oT.texture];
                              return (0, BT.jsxs)("section", {
                                ref: GT,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, BT.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, BT.jsxs)("div", {
                                    children: [(0, BT.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, BT.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, BT.jsx)(DT, {
                                    text: fT,
                                    label: "Copy code"
                                  })]
                                }), (0, BT.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, BT.jsx)("button", {
                                    type: "button",
                                    className: rT()("DocsVariantChip", {
                                      Active: "example" === hT
                                    }),
                                    onClick: () => {
                                      MT("example")
                                    },
                                    children: "Example"
                                  }), Gy.filter((TT => null !== sN(TT))).map((TT => (0, BT.jsx)("button", {
                                    type: "button",
                                    className: rT()("DocsVariantChip", {
                                      Active: hT === TT
                                    }),
                                    onClick: () => {
                                      MT(TT)
                                    },
                                    children: TT
                                  }, TT))), (0, BT.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== hT && void 0 !== hT ? hT : "custom",
                                    "aria-label": "Preset",
                                    onChange: TT => {
                                      MT(TT.target.value)
                                    },
                                    children: [(0, BT.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === hT && (0, BT.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), qN.b.map((TT => (0, BT.jsx)("option", {
                                      value: TT,
                                      children: TT
                                    }, TT)))]
                                  })]
                                }), (0, BT.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, BT.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, BT.jsx)(Yy, {
                                      opts: oT,
                                      textureUrl: null !== (NT = null === YT || void 0 === YT ? void 0 : YT.getParticleTextureUrl(oT.texture)) && void 0 !== NT ? NT : null,
                                      burst: WT,
                                      paused: ST
                                    }), (0, BT.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, BT.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          FT(WT + 1)
                                        },
                                        children: [(0, BT.jsx)(RT, {
                                          name: "replay"
                                        }), (0, BT.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, BT.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": ST,
                                        onClick: () => {
                                          AT(!ST)
                                        },
                                        children: [(0, BT.jsx)(RT, {
                                          name: ST ? "play" : "pause"
                                        }), (0, BT.jsx)("span", {
                                          children: ST ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, BT.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, BT.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, BT.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, BT.jsx)("span", {
                                          children: "Texture"
                                        }), (0, BT.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: oT.texture
                                        })]
                                      }), (0, BT.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: XT.map((TT => {
                                          var wT;
                                          const NT = null !== (wT = null === YT || void 0 === YT ? void 0 : YT.getParticleTextureUrl(TT)) && void 0 !== wT ? wT : null;
                                          return (0, BT.jsx)("button", {
                                            type: "button",
                                            className: rT()("DocsParticleTexture", {
                                              Active: oT.texture === TT
                                            }),
                                            title: TT,
                                            "aria-label": TT,
                                            "aria-pressed": oT.texture === TT,
                                            onClick: () => {
                                              uT({
                                                texture: TT
                                              })
                                            },
                                            children: NT ? (0, BT.jsx)("img", {
                                              src: NT,
                                              alt: ""
                                            }) : (0, BT.jsx)(RT, {
                                              name: "image"
                                            })
                                          }, TT)
                                        }))
                                      })]
                                    }), (0, BT.jsx)(wy, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: oT.manualEmitCount,
                                      onChange: TT => {
                                        uT({
                                          manualEmitCount: TT
                                        })
                                      }
                                    }), (0, BT.jsx)(Ty, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: oT.minLifeTime,
                                      high: oT.maxLifeTime,
                                      onChange: (TT, wT) => {
                                        uT({
                                          minLifeTime: TT,
                                          maxLifeTime: wT
                                        })
                                      }
                                    }), (0, BT.jsx)(Ty, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: oT.minEmitPower,
                                      high: oT.maxEmitPower,
                                      onChange: (TT, wT) => {
                                        uT({
                                          minEmitPower: TT,
                                          maxEmitPower: wT
                                        })
                                      }
                                    }), (0, BT.jsx)(Ty, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: oT.minSize,
                                      high: oT.maxSize,
                                      onChange: (TT, wT) => {
                                        uT({
                                          minSize: TT,
                                          maxSize: wT
                                        })
                                      }
                                    }), (0, BT.jsx)(wy, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (yT = oT.gravity[1]) && void 0 !== yT ? yT : 0,
                                      onChange: TT => {
                                        var wT, NT;
                                        uT({
                                          gravity: [null !== (wT = oT.gravity[0]) && void 0 !== wT ? wT : 0, TT, null !== (NT = oT.gravity[2]) && void 0 !== NT ? NT : 0]
                                        })
                                      }
                                    }), (0, BT.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, BT.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, BT.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, BT.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: oT.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: TT => {
                                          uT({
                                            blendMode: Number(TT.target.value)
                                          })
                                        },
                                        children: oy.map((TT => {
                                          let {
                                            mode: wT,
                                            label: NT
                                          } = TT;
                                          return (0, BT.jsx)("option", {
                                            value: wT,
                                            children: NT
                                          }, wT)
                                        }))
                                      })]
                                    }), (0, BT.jsx)(Ny, {
                                      opts: oT,
                                      onChange: TT => {
                                        uT({
                                          colorGradients: TT
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, BT.jsx)(kT, {
                                  code: fT,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var hy = NT(7281),
                            my = NT(2445);

                          function Wy(TT, wT) {
                            return TT ? hy.c.includes(wT) ? TT.getIngameIconUrl(wT) : TT.getItemIconUrl(wT) : null
                          }

                          function By(TT) {
                            var wT, NT, dT;
                            let {
                              part: yT,
                              assets: xT
                            } = TT;
                            const YT = Wy(xT, yT.icon),
                              GT = null !== (wT = null === (NT = yT.style) || void 0 === NT ? void 0 : NT.fontSize) && void 0 !== wT ? wT : "1.8em",
                              oT = (0, qw.Xb)(yT.style);
                            return (0, BT.jsxs)("span", {
                              className: rT()("DocsBloxdTextIcon", {
                                Missing: !YT
                              }),
                              style: {
                                width: GT,
                                height: GT,
                                opacity: null === (dT = yT.style) || void 0 === dT ? void 0 : dT.opacity
                              },
                              title: YT ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [YT && oT && (0, BT.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: oT,
                                  maskImage: `url("${YT}")`,
                                  WebkitMaskImage: `url("${YT}")`
                                }
                              }), YT ? (0, BT.jsx)("img", {
                                src: YT,
                                alt: "",
                                className: rT()({
                                  Tinted: oT
                                })
                              }) : (0, BT.jsx)(RT, {
                                name: "image"
                              })]
                            })
                          }

                          function Fy(TT) {
                            let {
                              parts: wT,
                              className: NT
                            } = TT;
                            const dT = Md(),
                              yT = [];
                            let xT = [];
                            const YT = TT => {
                              xT.length > 0 && (yT.push((0, BT.jsx)(my.d, {
                                text: xT
                              }, `run-${TT}`)), xT = [])
                            };
                            return wT.forEach(((TT, wT) => {
                              "icon" !== nw(TT) || sw(TT.icon) ? xT.push(TT) : (YT(wT), yT.push((0, BT.jsx)(By, {
                                part: TT,
                                assets: dT
                              }, `icon-${wT}`)))
                            })), YT(wT.length), (0, BT.jsx)("div", {
                              className: rT()("DocsStyledTextPreview", NT),
                              children: yT
                            })
                          }
                          const Ry = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Sy = null;

                          function Ay(TT) {
                            if (Sy ??= document.createElement("canvas").getContext("2d"), !Sy) return "#000000";
                            Sy.fillStyle = "#000000", Sy.fillStyle = TT;
                            const wT = Sy.fillStyle;
                            return wT.startsWith("#") ? wT : "#000000"
                          }

                          function Dy(TT) {
                            let {
                              value: wT,
                              label: NT,
                              onChange: dT
                            } = TT;
                            return (0, BT.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, BT.jsx)("input", {
                                type: "color",
                                value: Ay(wT),
                                "aria-label": `${NT} picker`,
                                onChange: TT => {
                                  dT(TT.target.value)
                                }
                              }), (0, BT.jsx)("input", {
                                type: "text",
                                value: wT,
                                placeholder: "#ffb914 or gold",
                                "aria-label": NT,
                                spellCheck: !1,
                                onChange: TT => {
                                  dT(TT.target.value)
                                }
                              })]
                            })
                          }

                          function My(TT) {
                            let {
                              value: wT,
                              fontAwesomeIcons: NT,
                              onChange: yT
                            } = TT;
                            const xT = Md(),
                              [YT, GT] = (0, dT.useState)(sw(wT) ? "fontAwesome" : "bloxd"),
                              [oT, VT] = (0, dT.useState)(""),
                              hT = oT.trim().toLowerCase(),
                              mT = "bloxd" === YT ? hy.c : NT,
                              WT = hT ? mT.filter((TT => TT.toLowerCase().includes(hT))) : mT;
                            return (0, BT.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, BT.jsx)("input", {
                                type: "text",
                                value: wT,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: TT => {
                                  yT(TT.target.value)
                                }
                              }), (0, BT.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, BT.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((TT => (0, BT.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": YT === TT,
                                    className: rT()("DocsVariantChip", {
                                      Active: YT === TT
                                    }),
                                    onClick: () => {
                                      GT(TT)
                                    },
                                    children: "bloxd" === TT ? `Bloxd icons (${hy.c.length})` : `Font Awesome (${NT.length})`
                                  }, TT))), (0, BT.jsx)("input", {
                                    type: "search",
                                    value: oT,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: TT => {
                                      VT(TT.target.value)
                                    }
                                  })
                                ]
                              }), (0, BT.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [WT.map((TT => {
                                  const NT = "bloxd" === YT ? Wy(xT, TT) : null;
                                  return (0, BT.jsx)("button", {
                                    type: "button",
                                    title: TT,
                                    "aria-label": TT,
                                    "aria-pressed": TT === wT,
                                    className: rT()("DocsIconPickerOption", {
                                      Active: TT === wT
                                    }),
                                    onClick: () => {
                                      yT(TT)
                                    },
                                    children: "fontAwesome" === YT ? (0, BT.jsx)(uN.d, {
                                      name: TT
                                    }) : NT ? (0, BT.jsx)("img", {
                                      src: NT,
                                      alt: ""
                                    }) : (0, BT.jsx)(RT, {
                                      name: "image"
                                    })
                                  }, TT)
                                })), 0 === WT.length && (0, BT.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", oT, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function uy(TT) {
                            let {
                              property: wT,
                              value: NT,
                              fontAwesomeIcons: dT,
                              onChange: yT
                            } = TT;
                            const {
                              field: rT,
                              label: xT
                            } = wT, YT = TT => "" !== TT || wT.isRequired ? TT : void 0;
                            switch (rT.kind) {
                              case "text":
                                return rT.multiline ? (0, BT.jsx)("textarea", {
                                  value: String(null !== NT && void 0 !== NT ? NT : ""),
                                  rows: 2,
                                  "aria-label": xT,
                                  onChange: TT => {
                                    yT(TT.target.value)
                                  }
                                }) : (0, BT.jsx)("input", {
                                  type: "text",
                                  value: String(null !== NT && void 0 !== NT ? NT : ""),
                                  "aria-label": xT,
                                  onChange: TT => {
                                    yT(YT(TT.target.value))
                                  }
                                });
                              case "size":
                                return (0, BT.jsx)("input", {
                                  type: "text",
                                  value: String(null !== NT && void 0 !== NT ? NT : ""),
                                  placeholder: wT.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": xT,
                                  spellCheck: !1,
                                  onChange: TT => {
                                    yT(YT(TT.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, BT.jsx)(Dy, {
                                  value: String(null !== NT && void 0 !== NT ? NT : ""),
                                  label: xT,
                                  onChange: TT => {
                                    yT(YT(TT))
                                  }
                                });
                              case "colours": {
                                const TT = Array.isArray(NT) ? NT : [],
                                  wT = TT => {
                                    yT(TT.length > 0 ? TT : void 0)
                                  };
                                return (0, BT.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [TT.map(((NT, dT) => (0, BT.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, BT.jsx)(Dy, {
                                      value: NT,
                                      label: `${xT} ${dT+1}`,
                                      onChange: NT => {
                                        wT(TT.map(((TT, wT) => wT === dT ? NT : TT)))
                                      }
                                    }), (0, BT.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${dT+1}`,
                                      onClick: () => {
                                        wT(TT.filter(((TT, wT) => wT !== dT)))
                                      },
                                      children: (0, BT.jsx)(RT, {
                                        name: "cross"
                                      })
                                    })]
                                  }, dT))), (0, BT.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var NT;
                                      wT([...TT, null !== (NT = TT.at(-1)) && void 0 !== NT ? NT : "#ffffff"])
                                    },
                                    children: [(0, BT.jsx)(RT, {
                                      name: "plus"
                                    }), 0 === TT.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var GT;
                                const TT = "number" === typeof NT ? NT : Number(null !== (GT = wT.defaultText) && void 0 !== GT ? GT : 0);
                                return (0, BT.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, BT.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: TT,
                                    "aria-label": xT,
                                    onChange: TT => {
                                      yT(Number(TT.target.value))
                                    }
                                  }), (0, BT.jsx)("output", {
                                    children: TT.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, BT.jsxs)("select", {
                                  value: String(null !== NT && void 0 !== NT ? NT : ""),
                                  "aria-label": xT,
                                  onChange: TT => {
                                    yT(YT(TT.target.value))
                                  },
                                  children: [!wT.isRequired && (0, BT.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", wT.defaultText, ")"]
                                  }), rT.options.map((TT => (0, BT.jsx)("option", {
                                    value: TT,
                                    children: TT
                                  }, TT)))]
                                });
                              case "icon":
                                return (0, BT.jsx)(My, {
                                  value: String(null !== NT && void 0 !== NT ? NT : ""),
                                  fontAwesomeIcons: dT,
                                  onChange: yT
                                })
                            }
                          }

                          function fy(TT) {
                            let wT;
                            try {
                              wT = JSON.parse(TT)
                            } catch (NT) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${NT.message}`
                              }
                            }
                            return dN(wT) ? {
                              part: wT,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function ky(TT) {
                            let {
                              parts: wT,
                              index: NT,
                              fontAwesomeIcons: yT,
                              onChange: rT,
                              iJ: xT,
                              onClose: YT
                            } = TT;
                            const GT = (0, dT.useContext)(Fw),
                              VT = (0, dT.useRef)(null),
                              hT = wT[NT],
                              mT = nw(hT),
                              [WT, FT] = (0, dT.useState)((() => JSON.stringify(hT, null, 2))),
                              ST = (0, dT.useMemo)((() => "other" === mT ? fy(WT).error : null), [mT, WT]);
                            (0, dT.useEffect)((() => {
                              var TT;
                              null === (TT = VT.current) || void 0 === TT || TT.focus()
                            }), []);
                            const AT = (0, BT.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: TT => {
                                TT.target === TT.currentTarget && YT()
                              },
                              children: (0, BT.jsxs)("div", {
                                ref: VT,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${NT+1}: ${aw[mT]}`,
                                tabIndex: -1,
                                onKeyDown: TT => {
                                  "Escape" === TT.key ? (TT.stopPropagation(), YT()) : "Tab" === TT.key && VT.current && function(TT, wT) {
                                    const NT = Array.from(TT.querySelectorAll(Ww.c)),
                                      dT = NT[0],
                                      yT = NT.at(-1);
                                    if (!dT || !yT) return;
                                    const rT = document.activeElement;
                                    !wT.shiftKey || rT !== dT && rT !== TT ? wT.shiftKey || rT !== yT || (wT.preventDefault(), dT.focus()) : (wT.preventDefault(), yT.focus())
                                  }(VT.current, TT)
                                },
                                children: [(0, BT.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, BT.jsxs)("div", {
                                    children: [(0, BT.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", NT + 1]
                                    }), (0, BT.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: aw[mT]
                                    })]
                                  }), (0, BT.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: YT,
                                    children: (0, BT.jsx)(RT, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, BT.jsx)(Fy, {
                                  parts: wT,
                                  className: "DocsTextDialogPreview"
                                }), (0, BT.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === mT ? (0, BT.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, BT.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, BT.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: WT,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: TT => {
                                        FT(TT.target.value);
                                        const wT = fy(TT.target.value);
                                        null !== wT.part && rT(wT.part)
                                      }
                                    }), ST && (0, BT.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: ST
                                    })]
                                  }) : Jw[mT].map((TT => {
                                    const wT = Cw(hT, TT.path),
                                      NT = TT.isRequired ? JSON.stringify(Iw(hT, TT.path)) === JSON.stringify(hT) : void 0 === wT;
                                    return (0, BT.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, BT.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, BT.jsx)("span", {
                                          children: TT.label
                                        }), (0, BT.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: NT,
                                          "aria-label": `Reset ${TT.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            rT(Iw(hT, TT.path))
                                          },
                                          children: [(0, BT.jsx)(RT, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, BT.jsx)(uy, {
                                        property: TT,
                                        value: wT,
                                        fontAwesomeIcons: yT,
                                        onChange: wT => {
                                          rT(Zw(hT, TT.path, wT))
                                        }
                                      }), !TT.isRequired && (0, BT.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", TT.defaultText]
                                      })]
                                    }, TT.path.join("."))
                                  }))
                                }), (0, BT.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, BT.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: xT,
                                    children: [(0, BT.jsx)(RT, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, BT.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: YT,
                                    children: "Done"
                                  })]
                                }), (0, BT.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Ry.map((TT => (0, BT.jsx)("option", {
                                    value: TT
                                  }, TT)))
                                })]
                              })
                            });
                            return GT ? (0, oT.createPortal)(AT, GT) : AT
                          }
                          const Xy = [{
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
                            Uy = Object.keys(pw);

                          function ly(TT) {
                            let {
                              fontAwesomeIcons: wT
                            } = TT;
                            const [NT, yT] = (0, dT.useState)(Xy[0].parts), [xT, YT] = (0, dT.useState)((() => TN(Xy[0].parts))), [GT, oT] = (0, dT.useState)(null), [VT, hT] = (0, dT.useState)(!1), [mT, WT] = (0, dT.useState)(null), [FT, ST] = (0, dT.useState)(!1), [AT, DT] = (0, dT.useState)(null), MT = (0, dT.useRef)(null), uT = TN(NT);
                            (0, dT.useLayoutEffect)((() => {
                              var TT;
                              if (!AT) return;
                              const wT = TT => {
                                  var wT;
                                  return null === (wT = MT.current) || void 0 === wT ? void 0 : wT.querySelector(`[data-focus-key="${TT}"]`)
                                },
                                NT = wT(AT.key);
                              null === (TT = NT && !NT.disabled ? NT : wT(AT.fallback)) || void 0 === TT || TT.focus(), DT(null)
                            }), [AT]);
                            const fT = TT => {
                                yT(TT), YT(TN(TT)), oT(null)
                              },
                              XT = TT => {
                                fT(NT.filter(((wT, NT) => NT !== TT))), DT({
                                  key: `edit-${Math.min(TT,NT.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              UT = (TT, wT) => {
                                const dT = [...NT],
                                  [yT] = dT.splice(TT, 1);
                                dT.splice(TT + wT, 0, yT), fT(dT);
                                DT({
                                  key: `${wT<0?"up":"down"}-${TT+wT}`,
                                  fallback: `edit-${TT+wT}`
                                })
                              };
                            return (0, BT.jsxs)("section", {
                              ref: MT,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, BT.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, BT.jsxs)("div", {
                                  children: [(0, BT.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, BT.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, BT.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Xy.map((TT => (0, BT.jsx)("button", {
                                  type: "button",
                                  className: rT()("DocsVariantChip", {
                                    Active: uT === TN(TT.parts)
                                  }),
                                  onClick: () => {
                                    fT(TT.parts)
                                  },
                                  children: TT.label
                                }, TT.label)))
                              }), (0, BT.jsx)(Fy, {
                                parts: NT,
                                className: "DocsTextEditorPreview"
                              }), (0, BT.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, BT.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, BT.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, BT.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [NT.map(((TT, wT) => {
                                      const dT = nw(TT);
                                      return (0, BT.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, BT.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${wT}`,
                                          "aria-label": `Edit part ${wT+1}, ${aw[dT]}`,
                                          onClick: () => {
                                            WT(wT)
                                          },
                                          children: [(0, BT.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: aw[dT]
                                          }), (0, BT.jsx)(Fy, {
                                            parts: [TT],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== dT && (0, BT.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: tw(TT)
                                          })]
                                        }), (0, BT.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, BT.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${wT+1} up`,
                                            "data-focus-key": `up-${wT}`,
                                            disabled: 0 === wT,
                                            onClick: () => {
                                              UT(wT, -1)
                                            },
                                            children: (0, BT.jsx)(RT, {
                                              name: "chevron-up"
                                            })
                                          }), (0, BT.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${wT+1} down`,
                                            "data-focus-key": `down-${wT}`,
                                            disabled: wT === NT.length - 1,
                                            onClick: () => {
                                              UT(wT, 1)
                                            },
                                            children: (0, BT.jsx)(RT, {
                                              name: "chevron-down"
                                            })
                                          }), (0, BT.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${wT+1}`,
                                            onClick: () => {
                                              XT(wT)
                                            },
                                            children: (0, BT.jsx)(RT, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, wT)
                                    })), 0 === NT.length && (0, BT.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, BT.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: TT => {
                                      "Escape" === TT.key && FT && (TT.stopPropagation(), ST(!1), DT({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, BT.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": FT,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        ST(!FT)
                                      },
                                      children: [(0, BT.jsx)(RT, {
                                        name: "plus"
                                      }), "Add a part", (0, BT.jsx)(RT, {
                                        name: FT ? "chevron-up" : "chevron-down"
                                      })]
                                    }), FT && (0, BT.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Uy.map((TT => (0, BT.jsx)("li", {
                                        children: (0, BT.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (TT => {
                                              fT([...NT, pw[TT]]), ST(!1), WT(NT.length)
                                            })(TT)
                                          },
                                          children: aw[TT]
                                        })
                                      }, TT)))
                                    })]
                                  })]
                                }), (0, BT.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, BT.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, BT.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": VT,
                                      onClick: () => {
                                        hT(!VT)
                                      },
                                      children: [(0, BT.jsx)(RT, {
                                        name: VT ? "check" : "pencil"
                                      }), VT ? "Done" : "Edit"]
                                    })]
                                  }), VT ? (0, BT.jsxs)(BT.Fragment, {
                                    children: [(0, BT.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: xT,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: TT => {
                                        YT(TT.target.value);
                                        const wT = yN(TT.target.value);
                                        oT(wT.error), wT.parts && yT(wT.parts)
                                      }
                                    }), GT && (0, BT.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: GT
                                    })]
                                  }) : (0, BT.jsx)(kT, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${uT})`
                                  })]
                                })]
                              }), null !== mT && mT < NT.length && (0, BT.jsx)(ky, {
                                parts: NT,
                                index: mT,
                                fontAwesomeIcons: wT,
                                onChange: TT => {
                                  ((TT, wT) => {
                                    fT(NT.map(((NT, dT) => dT === TT ? wT : NT)))
                                  })(mT, TT)
                                },
                                iJ: () => {
                                  XT(mT), WT(null)
                                },
                                onClose: () => {
                                  WT(null), DT({
                                    key: `edit-${mT}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var by = NT(7299),
                            gy = NT(7283),
                            ey = NT(7290),
                            Ly = NT(7303),
                            Ey = NT(6327);
                          const iy = 40,
                            cy = 800,
                            Ky = 150,
                            jy = 8e3,
                            Py = 2e3;

                          function qy(TT, wT) {
                            return 12 * Math.log2(wT / TT)
                          }

                          function zy(TT, wT) {
                            return Math.round(TT * 2 ** (wT / 12) * 10) / 10
                          }

                          function sy(TT) {
                            return `${TT} ms`
                          }

                          function ay(TT) {
                            return `${TT} st`
                          }
                          const py = [{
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

                          function ny(TT) {
                            let {
                              synth: wT,
                              onChange: NT
                            } = TT;
                            const dT = (0, by.j)(wT);
                            return (0, BT.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, BT.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, BT.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, BT.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, BT.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, BT.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, BT.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: by.f.map((TT => (0, BT.jsx)("button", {
                                      type: "button",
                                      className: rT()("DocsVariantChip", {
                                        Active: wT.waveform === TT
                                      }),
                                      "aria-pressed": wT.waveform === TT,
                                      onClick: () => {
                                        NT({
                                          waveform: TT
                                        })
                                      },
                                      children: TT
                                    }, TT)))
                                  })]
                                }), (0, BT.jsx)(wy, {
                                  label: "Pitch",
                                  min: 0,
                                  max: qy(iy, cy),
                                  step: .1,
                                  value: qy(iy, wT.pitchHz),
                                  format: () => `${wT.pitchHz} Hz`,
                                  onChange: TT => {
                                    NT({
                                      pitchHz: zy(iy, TT)
                                    })
                                  }
                                }), (0, BT.jsx)(wy, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: wT.syllableMs,
                                  format: sy,
                                  onChange: TT => {
                                    NT({
                                      syllableMs: TT
                                    })
                                  }
                                }), (0, BT.jsx)(wy, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: wT.volume,
                                  onChange: TT => {
                                    NT({
                                      volume: TT
                                    })
                                  }
                                })]
                              }), (0, BT.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, BT.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, BT.jsx)(wy, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: wT.durationMs,
                                  format: sy,
                                  onChange: TT => {
                                    NT({
                                      durationMs: TT
                                    })
                                  }
                                }), (0, BT.jsx)(wy, {
                                  label: "Fade in",
                                  min: 0,
                                  max: dT.durationMs,
                                  step: 1,
                                  value: dT.attackMs,
                                  format: sy,
                                  onChange: TT => {
                                    NT({
                                      attackMs: TT
                                    })
                                  }
                                }), (0, BT.jsx)(wy, {
                                  label: "Fade out",
                                  min: 0,
                                  max: dT.durationMs - dT.attackMs,
                                  step: 1,
                                  value: dT.releaseMs,
                                  format: sy,
                                  onChange: TT => {
                                    NT({
                                      releaseMs: TT
                                    })
                                  }
                                }), (0, BT.jsx)(wy, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: wT.glideSemitones,
                                  format: ay,
                                  onChange: TT => {
                                    NT({
                                      glideSemitones: TT
                                    })
                                  }
                                }), (0, BT.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, BT.jsx)(Ey.e, {
                                    checked: null !== wT.lowpassHz,
                                    onChange: TT => {
                                      NT({
                                        lowpassHz: TT.target.checked ? Py : null
                                      })
                                    }
                                  }), (0, BT.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== wT.lowpassHz && (0, BT.jsx)(wy, {
                                  label: "Filter",
                                  min: 0,
                                  max: qy(Ky, jy),
                                  step: .1,
                                  value: qy(Ky, wT.lowpassHz),
                                  format: () => `${wT.lowpassHz} Hz`,
                                  onChange: TT => {
                                    NT({
                                      lowpassHz: zy(Ky, TT)
                                    })
                                  }
                                })]
                              }), (0, BT.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, BT.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), py.map((TT => {
                                  let {
                                    key: dT,
                                    label: yT,
                                    max: rT
                                  } = TT;
                                  return (0, BT.jsx)(wy, {
                                    label: yT,
                                    min: 0,
                                    max: rT,
                                    step: .1,
                                    value: wT.intonation[dT],
                                    format: ay,
                                    onChange: TT => {
                                      NT({
                                        intonation: {
                                          ...wT.intonation,
                                          [dT]: TT
                                        }
                                      })
                                    }
                                  }, dT)
                                }))]
                              })]
                            })
                          }
                          const vy = Object.keys(by.i),
                            Jy = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Oy(TT) {
                            var wT;
                            const NT = JSON.stringify((0, by.j)(TT));
                            return null !== (wT = vy.find((TT => JSON.stringify((0, by.j)(by.i[TT])) === NT))) && void 0 !== wT ? wT : null
                          }

                          function Cy(TT) {
                            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof TT || null === TT) return JSON.stringify(TT);
                            return `{\n${Object.entries(TT).map((TT=>{let[NT,dT]=TT;return`${wT}    ${NT}: ${Cy(dT,`${wT}    `)},`})).join("\n")}\n${wT}}`
                          }

                          function Zy(TT, wT, NT) {
                            const dT = Oy(TT),
                              yT = [`    line: ${JSON.stringify(wT)},`];
                            return NT && yT.push(`    speakerName: ${JSON.stringify(NT)},`), yT.push("    voice,"), `const voice = ${dT?JSON.stringify(dT):Cy((0,by.j)(TT))}\n\napi.setClientOption(playerId, "dialogue", {\n${yT.join("\n")}\n})`
                          }
                          const Iy = 400,
                            ty = 90;
                          let Qy = null;

                          function Hy(TT, wT, NT) {
                            return Qy ??= new AudioContext, Qy.resume(), (0, Ly.e)(Qy, Qy.destination, TT, wT, NT, (() => {}))
                          }

                          function Tr() {
                            const [TT, wT] = (0, dT.useState)(by.i.regular), [NT, yT] = (0, dT.useState)(Jy[0]), [xT, YT] = (0, dT.useState)("Innkeeper"), [GT, oT] = (0, dT.useState)(0), VT = hd((TT => TT.volume)), hT = (0, dT.useRef)(null), mT = (0, dT.useRef)(0), WT = (0, dT.useRef)(0), FT = () => {
                              var TT;
                              null === (TT = hT.current) || void 0 === TT || TT.call(hT), hT.current = null
                            };
                            (0, dT.useEffect)((() => () => {
                              var TT;
                              null === (TT = hT.current) || void 0 === TT || TT.call(hT), window.clearTimeout(mT.current)
                            }), []);
                            const ST = (0, dT.useMemo)((() => ({
                                line: NT,
                                speakerName: xT || void 0,
                                voice: TT
                              })), [NT, xT, TT]),
                              AT = (0, dT.useRef)(ST);
                            AT.current = ST;
                            const MT = Oy(TT),
                              uT = TT => {
                                window.clearTimeout(mT.current), FT();
                                const {
                                  plan: wT,
                                  synth: NT
                                } = (0, ey.e)(TT);
                                NT && (hT.current = Hy(NT, wT.blips, VT)), oT((TT => TT + 1))
                              },
                              fT = Zy(TT, NT, xT);
                            return (0, BT.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, BT.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, BT.jsxs)("div", {
                                  children: [(0, BT.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, BT.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, BT.jsx)(DT, {
                                  text: fT,
                                  label: "Copy code"
                                })]
                              }), (0, BT.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [vy.map((TT => (0, BT.jsx)("button", {
                                  type: "button",
                                  className: rT()("DocsVariantChip", {
                                    Active: MT === TT
                                  }),
                                  "aria-pressed": MT === TT,
                                  onClick: () => {
                                    (TT => {
                                      const NT = by.i[TT];
                                      wT(NT), uT({
                                        ...ST,
                                        voice: NT
                                      })
                                    })(TT)
                                  },
                                  children: TT
                                }, TT))), !MT && (0, BT.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, BT.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, BT.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, BT.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, BT.jsx)(gy.c, {
                                      display: ST
                                    }, GT)
                                  }), (0, BT.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: TT => {
                                      TT.preventDefault(), uT(ST)
                                    },
                                    children: [(0, BT.jsx)("input", {
                                      value: NT,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: TT => {
                                        yT(TT.target.value)
                                      }
                                    }), (0, BT.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, BT.jsx)(RT, {
                                        name: "play"
                                      }), (0, BT.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, BT.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Jy.map((TT => (0, BT.jsx)("button", {
                                      type: "button",
                                      className: rT()("DocsVariantChip", {
                                        Active: NT === TT
                                      }),
                                      onClick: () => {
                                        var wT;
                                        yT(wT = TT), uT({
                                          ...ST,
                                          line: wT
                                        })
                                      },
                                      children: TT
                                    }, TT)))
                                  }), (0, BT.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, BT.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, BT.jsx)("input", {
                                      value: xT,
                                      placeholder: "No name",
                                      onChange: TT => {
                                        YT(TT.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, BT.jsx)(ny, {
                                  synth: TT,
                                  onChange: NT => {
                                    const dT = {
                                      ...TT,
                                      ...NT
                                    };
                                    wT(dT);
                                    const yT = {
                                        ...ST,
                                        voice: dT
                                      },
                                      rT = performance.now();
                                    if (rT - WT.current >= ty) {
                                      WT.current = rT, FT();
                                      const TT = (0, ey.e)(yT).plan.blips[0];
                                      TT && (hT.current = Hy((0, by.j)(dT), [{
                                        ...TT,
                                        atMs: 0
                                      }], VT))
                                    }
                                    window.clearTimeout(mT.current), mT.current = window.setTimeout((() => {
                                      uT(AT.current)
                                    }), Iy)
                                  }
                                })]
                              }), (0, BT.jsx)(kT, {
                                code: fT,
                                lang: "ts"
                              })]
                            })
                          }
                          var wr = NT(7318);
                          const Nr = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            dr = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            yr = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${dr}`, "g"), wr.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, wr.m]
                            ];

                          function rr(TT) {
                            return `${TT.pageId}#${TT.anchor}`
                          }
                          let xr, Yr, Gr;

                          function or(TT) {
                            const wT = (0, XT.i)(TT),
                              NT = new Set;
                            for (const [, , dT] of wT.matchAll(XT.e)) {
                              const TT = dT.startsWith("#") ? pT(dT) : null,
                                wT = TT ? rr({
                                  pageId: TT.page.id,
                                  anchor: TT.anchor
                                }) : null;
                              null !== wT && (xr || (xr = new Set(jT.flatMap((TT => gT(TT.layout) ? sT(TT).sections.map((wT => rr({
                                pageId: TT.id,
                                anchor: wT.heading.anchor
                              }))) : [])))), xr).has(wT) && NT.add(wT)
                            }
                            for (const [, , dT] of wT.matchAll(Nr)) {
                              const TT = mw(dT);
                              TT && NT.add(rr(TT))
                            }
                            return NT
                          }

                          function Vr(TT, wT) {
                            const NT = new Set,
                              dT = function(TT) {
                                return TT.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(TT);
                            for (const [, yT] of dT.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) NT.add(yT);
                            for (const [yT, rT] of yr)
                              for (const [, TT] of(0, wr.d)(dT, yT, rT)) wT.has(TT) && NT.add(TT);
                            return NT
                          }

                          function hr(TT, wT, NT, dT) {
                            const yT = TT.get(wT);
                            yT ? !dT && yT.some((TT => TT.pageId === NT.pageId)) || yT.push(NT) : TT.set(wT, [NT])
                          }
                          const mr = /^[A-Za-z_$][\w$]*$/;

                          function Wr(TT) {
                            return mr.test(TT.name) ? TT.name : "options"
                          }

                          function Br(TT, wT) {
                            const NT = TT.params.map(Wr).join(", ");
                            return wT ? `${TT.name} = (${NT}) => {\n\t\n}` : `api.${TT.name}(${NT})`
                          }

                          function Fr(TT) {
                            let {
                              method: wT,
                              isCallback: NT
                            } = TT;
                            return (0, BT.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, BT.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [NT ? (0, BT.jsxs)(BT.Fragment, {
                                  children: [(0, BT.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: wT.name
                                  }), (0, BT.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, BT.jsxs)(BT.Fragment, {
                                  children: [(0, BT.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, BT.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: wT.name
                                  }), (0, BT.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), wT.params.map(((TT, NT) => (0, BT.jsxs)(dT.Fragment, {
                                  children: [NT > 0 && (0, BT.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, BT.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${wT.name}-${Wr(TT)}`,
                                    children: TT.name
                                  })]
                                }, TT.name))), (0, BT.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: NT ? ") => " : ")"
                                }), NT && !wT.returns && (0, BT.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), wT.returns && wT.returns.type && (0, BT.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!NT && (0, BT.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, BT.jsx)(lw, {
                                  type: wT.returns.type
                                })]
                              })]
                            })
                          }

                          function Rr(TT) {
                            let {
                              title: wT,
                              references: NT
                            } = TT;
                            const yT = (0, dT.useContext)(Bw);
                            return (0, BT.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, BT.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: wT
                              }), NT.map((TT => (0, BT.jsx)(xT.e, {
                                to: vT(yT, qT(TT.pageId), TT.anchor),
                                children: TT.label
                              }, `${TT.pageId}#${TT.anchor}`)))]
                            })
                          }

                          function Sr(TT) {
                            var wT, NT;
                            let {
                              pageId: dT,
                              anchor: yT
                            } = TT;
                            const rT = rr({
                                pageId: dT,
                                anchor: yT
                              }),
                              xT = null !== (wT = function() {
                                if (!Gr) {
                                  Gr = new Map;
                                  const dT = new Set(jT.filter((TT => "callbacks" === TT.layout)).flatMap((TT => sT(TT).sections.map((TT => TT.heading.text)))));
                                  for (const yT of jT)
                                    if ("article" === yT.layout || "snippets" === yT.layout)
                                      for (const rT of (0, XT.s)(sT(yT)))
                                        for (const {
                                            code: xT
                                          }
                                          of(0, XT.j)(rT.blocks))
                                          for (const YT of Vr(xT, dT)) {
                                            const dT = hw().get(YT);
                                            if (dT) {
                                              var TT, wT, NT;
                                              const xT = {
                                                pageId: yT.id,
                                                anchor: null !== (TT = null === (wT = rT.heading) || void 0 === wT ? void 0 : wT.anchor) && void 0 !== TT ? TT : "",
                                                label: null !== (NT = yT.navTitle) && void 0 !== NT ? NT : yT.title
                                              };
                                              hr(Gr, rr(dT), xT, !1)
                                            }
                                          }
                                }
                                return Gr
                              }().get(rT)) && void 0 !== wT ? wT : [],
                              YT = null !== (NT = function() {
                                if (!Yr) {
                                  Yr = new Map;
                                  const TT = qT("changelog");
                                  for (const wT of sT(TT).sections) {
                                    const NT = new Set(wT.blocks.flatMap((TT => [...or(TT)])));
                                    for (const dT of NT) {
                                      const NT = {
                                        pageId: TT.id,
                                        anchor: wT.heading.anchor,
                                        label: wT.heading.text
                                      };
                                      hr(Yr, dT, NT, !0)
                                    }
                                  }
                                }
                                return Yr
                              }().get(rT)) && void 0 !== NT ? NT : [];
                            return 0 === xT.length && 0 === YT.length ? null : (0, BT.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [xT.length > 0 && (0, BT.jsx)(Rr, {
                                title: "Used in",
                                references: xT
                              }), YT.length > 0 && (0, BT.jsx)(Rr, {
                                title: "Changelog",
                                references: YT
                              })]
                            })
                          }

                          function Ar(TT) {
                            let {
                              method: wT,
                              pageId: NT,
                              anchor: dT,
                              isCallback: yT
                            } = TT;
                            const rT = yT ? void 0 : Yw().get(wT.name),
                              xT = wT.description.length > 0 || null === rT || void 0 === rT || !rT.description ? wT.description : (0, XT.z)(rT.description);
                            return (0, BT.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, BT.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, BT.jsx)(VN, {
                                  level: 2,
                                  text: wT.name,
                                  anchor: dT,
                                  className: "DocsCardTitle"
                                }), (0, BT.jsx)(DT, {
                                  text: Br(wT, yT),
                                  label: yT ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, BT.jsx)(Fr, {
                                method: wT,
                                isCallback: yT
                              }), rT && null !== rT.deprecation && (0, BT.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, BT.jsx)("strong", {
                                  children: "Deprecated"
                                }), rT.deprecation && (0, BT.jsxs)(BT.Fragment, {
                                  children: [": ", (0, BT.jsx)(kw, {
                                    text: (YT = rT.deprecation, (0, wr.v)(YT, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, wr.i)("`\\w"), (TT => {
                                      let [wT] = TT;
                                      return hw().has(wT) ? `\`${wT}\`` : wT
                                    })))
                                  })]
                                })]
                              }), xT.length > 0 && (0, BT.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, BT.jsx)(BN, {
                                  blocks: xT
                                })
                              }), wT.params.length > 0 && (0, BT.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, BT.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, BT.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: wT.params.map((TT => (0, BT.jsxs)("div", {
                                    id: `${wT.name}-${Wr(TT)}`,
                                    className: "DocsParam",
                                    children: [(0, BT.jsxs)("dt", {
                                      children: [(0, BT.jsx)("code", {
                                        className: "DocsParamName",
                                        children: TT.name
                                      }), (0, BT.jsx)(lw, {
                                        type: TT.type
                                      })]
                                    }), TT.description && (0, BT.jsx)("dd", {
                                      children: (0, BT.jsx)(kw, {
                                        text: TT.description
                                      })
                                    })]
                                  }, TT.name)))
                                })]
                              }), wT.returns && (wT.returns.type || wT.returns.description.length > 0) && (0, BT.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, BT.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, BT.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [wT.returns.type && (0, BT.jsx)(lw, {
                                    type: wT.returns.type
                                  }), wT.returns.description.length > 0 && (0, BT.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, BT.jsx)(BN, {
                                      blocks: wT.returns.description
                                    })
                                  })]
                                })]
                              }), (0, BT.jsx)(Sr, {
                                pageId: NT,
                                anchor: dT
                              })]
                            });
                            var YT
                          }

                          function Dr(TT) {
                            var wT;
                            return null !== TT.defaultValue && "undefined" !== TT.defaultValue ? TT.defaultValue : null !== (wT = TT.example) && void 0 !== wT ? wT : "value"
                          }

                          function Mr(TT) {
                            let {
                              setting: wT,
                              pageId: NT,
                              anchor: dT,
                              setterSnippet: yT
                            } = TT;
                            const rT = null === wT.defaultValue ? null : Aw(wT.defaultValue);
                            return (0, BT.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, BT.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, BT.jsx)(VN, {
                                  level: 2,
                                  text: wT.name,
                                  anchor: dT,
                                  className: "DocsCardTitle"
                                }), (0, BT.jsx)(DT, {
                                  text: yT(wT.name, Dr(wT)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, BT.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, BT.jsxs)("div", {
                                  children: [(0, BT.jsx)("dt", {
                                    children: "Type"
                                  }), (0, BT.jsx)("dd", {
                                    children: (0, BT.jsx)(lw, {
                                      type: wT.type
                                    })
                                  })]
                                }), null !== wT.defaultValue && (0, BT.jsxs)("div", {
                                  children: [(0, BT.jsx)("dt", {
                                    children: "Default"
                                  }), (0, BT.jsx)("dd", {
                                    children: (0, BT.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [rT && (0, BT.jsx)(Dw, {
                                        colour: rT
                                      }), wT.defaultValue]
                                    })
                                  })]
                                }), null !== wT.example && (0, BT.jsxs)("div", {
                                  children: [(0, BT.jsx)("dt", {
                                    children: "Example"
                                  }), (0, BT.jsx)("dd", {
                                    children: (0, BT.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: wT.example
                                    })
                                  })]
                                })]
                              }), wT.description.length > 0 && (0, BT.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, BT.jsx)(BN, {
                                  blocks: wT.description
                                })
                              }), (0, BT.jsx)(Sr, {
                                pageId: NT,
                                anchor: dT
                              })]
                            })
                          }

                          function ur(TT) {
                            let {
                              section: wT
                            } = TT;
                            return (0, BT.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, BT.jsx)(VN, {
                                level: 2,
                                text: wT.heading.text,
                                anchor: wT.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, BT.jsx)("div", {
                                className: "DocsProse",
                                children: (0, BT.jsx)(BN, {
                                  blocks: wT.blocks
                                })
                              })]
                            })
                          }

                          function fr(TT) {
                            let {
                              section: wT
                            } = TT;
                            return (0, BT.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, BT.jsx)(VN, {
                                level: wT.heading.level,
                                text: wT.heading.text,
                                anchor: wT.heading.anchor
                              }), (0, BT.jsx)(BN, {
                                blocks: wT.blocks
                              })]
                            })
                          }
                          const kr = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function Xr(TT) {
                            let {
                              page: wT,
                              section: NT
                            } = TT;
                            if ("methods" === wT.layout || "callbacks" === wT.layout) return (0, BT.jsx)(Ar, {
                              method: XN(NT),
                              pageId: wT.id,
                              anchor: NT.heading.anchor,
                              isCallback: "callbacks" === wT.layout
                            });
                            if ("settings" === wT.layout) {
                              const TT = function(TT) {
                                const wT = {
                                  name: TT.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const dT of TT.blocks) {
                                  var NT;
                                  if (kN(dT)) continue;
                                  const TT = "paragraph" === dT.kind ? dT.text.match(UN) : null;
                                  if (!TT) {
                                    wT.description.push(dT);
                                    continue
                                  }
                                  const yT = null !== (NT = fN(TT[2])) && void 0 !== NT ? NT : TT[2];
                                  "Type" === TT[1] ? wT.type = yT : "Default" === TT[1] ? wT.defaultValue = yT : "" !== yT && (wT.example = yT)
                                }
                                return wT.type ? wT : null
                              }(NT);
                              if (TT) return (0, BT.jsx)(Mr, {
                                setting: TT,
                                pageId: wT.id,
                                anchor: NT.heading.anchor,
                                setterSnippet: wT.setterSnippet
                              })
                            }
                            return "snippets" === wT.layout ? (0, BT.jsx)(ur, {
                              section: NT
                            }) : "changelog" === wT.layout ? (0, BT.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, BT.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, BT.jsx)(VN, {
                                  level: 2,
                                  text: NT.heading.text,
                                  anchor: NT.heading.anchor
                                })
                              }), (0, BT.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, BT.jsx)(BN, {
                                  blocks: lN(NT.blocks)
                                })
                              })]
                            }) : wT.gallery ? (0, BT.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, BT.jsx)(VN, {
                                level: NT.heading.level,
                                text: NT.heading.text,
                                anchor: NT.heading.anchor
                              }), (0, BT.jsx)(bd, {
                                kind: wT.gallery,
                                content: sT(wT),
                                blocks: NT.blocks
                              })]
                            }) : (0, BT.jsx)(fr, {
                              section: NT
                            })
                          }

                          function Ur(TT) {
                            let {
                              page: wT,
                              onTocChange: NT
                            } = TT;
                            const yT = sT(wT),
                              [rT, xT] = (0, dT.useState)(""),
                              YT = "article" !== wT.layout,
                              GT = SN(wT.gallery) ? wT.gallery : null,
                              oT = null !== GT,
                              VT = rT.trim().toLowerCase(),
                              hT = (0, dT.useRef)(null),
                              mT = (0, dT.useCallback)((TT => {
                                var wT;
                                null === (wT = hT.current) || void 0 === wT || wT.preview(TT)
                              }), []),
                              WT = (0, dT.useMemo)((() => {
                                if (!wT.hasParticlePlayground) return [];
                                const TT = LN(yT.intro).find((TT => "names" === TT.kind && !TT.names.some((TT => null !== sN(TT.name)))));
                                return "names" === (null === TT || void 0 === TT ? void 0 : TT.kind) ? TT.names.map((TT => TT.name)) : []
                              }), [wT, yT]),
                              FT = (0, dT.useMemo)((() => {
                                if (!wT.hasTextPlayground) return [];
                                const TT = yT.sections.flatMap((TT => TT.blocks.flatMap((TT => {
                                  var wT;
                                  return (null !== (wT = eN(TT)) && void 0 !== wT ? wT : []).flatMap((TT => sw(TT.name) ? [TT.name] : []))
                                }))));
                                return [...new Set(TT)]
                              }), [wT, yT]),
                              RT = (0, dT.useMemo)((() => VT ? yT.sections.filter((TT => function(TT, wT) {
                                return !!TT.heading.text.toLowerCase().includes(wT) || TT.blocks.some((TT => (0, XT.i)(TT).toLowerCase().includes(wT)))
                              }(TT, VT))) : yT.sections), [yT, VT]),
                              ST = (0, dT.useMemo)((() => function(TT, wT) {
                                return "article" !== TT.layout ? wT.map((TT => ({
                                  anchor: TT.heading.anchor,
                                  text: TT.heading.text,
                                  level: 2
                                }))) : wT.flatMap((TT => {
                                  const wT = TT.blocks.flatMap((TT => "heading" === TT.kind && 3 === TT.level ? [{
                                    anchor: TT.anchor,
                                    text: TT.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: TT.heading.anchor,
                                    text: TT.heading.text,
                                    level: 2
                                  }, ...wT]
                                }))
                              }(wT, RT)), [wT, RT]);
                            return (0, dT.useEffect)((() => {
                              NT(ST)
                            }), [ST, NT]), (0, BT.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, BT.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, BT.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: yT.title || wT.title
                                }), (0, BT.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: wT.summary
                                }), (0, BT.jsx)(Qd, {
                                  page: wT
                                }), YT && (0, BT.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, BT.jsxs)("span", {
                                    children: [(0, BT.jsx)("strong", {
                                      children: yT.sections.length
                                    }), " ", kr[wT.layout]]
                                  })
                                })]
                              }), "" === wT.slug && (0, BT.jsx)(ed, {}), GT && (0, BT.jsx)(Kd, {
                                kind: GT
                              }, GT), wT.hasParticlePlayground && (0, BT.jsx)(Vy, {
                                ref: hT,
                                textures: WT
                              }), !oT && yT.intro.length > 0 && (0, BT.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: wT.gallery ? (0, BT.jsx)(Ad.Provider, {
                                  value: wT.hasParticlePlayground ? mT : null,
                                  children: (0, BT.jsx)(bd, {
                                    kind: wT.gallery,
                                    content: yT,
                                    blocks: yT.intro
                                  })
                                }) : (0, BT.jsx)(BN, {
                                  blocks: lN(yT.intro)
                                })
                              }), wT.hasTextPlayground && (0, BT.jsx)(ly, {
                                fontAwesomeIcons: FT
                              }), wT.hasVoicePlayground && (0, BT.jsx)(Tr, {}), wT.childPageIds && (0, BT.jsx)(ed, {
                                cards: wT.childPageIds.map((TT => ({
                                  pageId: TT
                                }))),
                                label: wT.title
                              }), YT && (0, BT.jsx)(MN, {
                                className: "DocsFilterBar",
                                value: rT,
                                placeholder: `Filter ${yT.sections.length} ${kr[wT.layout]}\u2026`,
                                label: `Filter ${kr[wT.layout]}`,
                                onChange: xT,
                                count: VT ? {
                                  visible: RT.length,
                                  total: yT.sections.length
                                } : null
                              }), !oT && (0, BT.jsxs)("div", {
                                className: `DocsSections Layout-${wT.layout}`,
                                children: [RT.map((TT => (0, BT.jsx)(Xr, {
                                  page: wT,
                                  section: TT
                                }, TT.heading.anchor))), 0 === RT.length && (0, BT.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", kr[wT.layout], " match \u201c", rT, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const lr = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function br(TT) {
                            let {
                              entry: wT,
                              isActive: NT,
                              onNavigate: dT,
                              label: yT,
                              children: xT
                            } = TT;
                            return (0, BT.jsx)("a", {
                              href: `#${wT.anchor}`,
                              "aria-label": yT,
                              className: rT()(`Level${wT.level}`, {
                                Active: NT
                              }),
                              "aria-current": NT ? "location" : void 0,
                              onClick: TT => {
                                TT.preventDefault(), dT(wT.anchor)
                              },
                              children: xT
                            })
                          }

                          function gr(TT) {
                            let {
                              toc: wT,
                              activeAnchor: NT,
                              onNavigate: yT
                            } = TT;
                            const xT = Math.max(0, wT.findIndex((TT => TT.anchor === NT))),
                              YT = (0, dT.useRef)(null),
                              GT = (0, dT.useRef)(!1);
                            (0, dT.useEffect)((() => {
                              var TT, NT;
                              const dT = null === (TT = YT.current) || void 0 === TT ? void 0 : TT.closest(".DocsToc"),
                                yT = null === (NT = YT.current) || void 0 === NT ? void 0 : NT.querySelector(".DocsTimelineNotch.Active");
                              if (!dT || !yT) return;
                              let rT = 0;
                              if (xT === wT.length - 1) rT = dT.scrollHeight;
                              else if (xT > 0) {
                                const TT = dT.getBoundingClientRect(),
                                  wT = yT.getBoundingClientRect();
                                rT = dT.scrollTop + wT.top + wT.height / 2 - (TT.top + dT.clientHeight / 2)
                              }
                              dT.scrollTo({
                                top: rT,
                                behavior: GT.current ? "smooth" : "auto"
                              }), GT.current = !0
                            }), [xT, wT.length]);
                            const oT = [];
                            return wT.forEach(((TT, wT) => {
                              var NT, dT, yT;
                              const rT = function(TT) {
                                  const wT = TT.trim().match(lr);
                                  return wT ? {
                                    day: wT[1],
                                    month: `${wT[2]} ${wT[3]}`
                                  } : null
                                }(TT.text),
                                xT = null !== (NT = null === rT || void 0 === rT ? void 0 : rT.month) && void 0 !== NT ? NT : null;
                              null !== xT && (null === (dT = oT.at(-1)) || void 0 === dT ? void 0 : dT.month) === xT || oT.push({
                                month: xT,
                                entries: []
                              }), oT.at(-1).entries.push({
                                entry: TT,
                                day: null !== (yT = null === rT || void 0 === rT ? void 0 : rT.day) && void 0 !== yT ? yT : null,
                                index: wT
                              })
                            })), (0, BT.jsx)("ol", {
                              ref: YT,
                              className: "DocsTimeline",
                              children: oT.map((TT => {
                                let {
                                  month: wT,
                                  entries: NT
                                } = TT;
                                return (0, BT.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [wT && (0, BT.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: wT
                                  }), (0, BT.jsx)("ol", {
                                    children: NT.map((TT => {
                                      let {
                                        entry: wT,
                                        day: NT,
                                        index: dT
                                      } = TT;
                                      return (0, BT.jsx)("li", {
                                        className: rT()("DocsTimelineNotch", {
                                          Passed: dT < xT,
                                          Active: dT === xT
                                        }),
                                        children: (0, BT.jsx)(br, {
                                          entry: wT,
                                          isActive: dT === xT,
                                          onNavigate: yT,
                                          label: wT.text,
                                          children: (0, BT.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== NT && void 0 !== NT ? NT : wT.text
                                          })
                                        })
                                      }, wT.anchor)
                                    }))
                                  })]
                                }, NT[0].entry.anchor)
                              }))
                            })
                          }

                          function er(TT) {
                            let {
                              isChangelog: wT,
                              toc: NT,
                              activeAnchor: dT,
                              onNavigate: yT
                            } = TT;
                            return 0 === NT.length ? null : (0, BT.jsxs)(BT.Fragment, {
                              children: [(0, BT.jsx)("div", {
                                className: "DocsTocTitle",
                                children: wT ? "Updates" : "On this page"
                              }), wT ? (0, BT.jsx)(gr, {
                                toc: NT,
                                activeAnchor: dT,
                                onNavigate: yT
                              }) : (0, BT.jsx)("ul", {
                                children: NT.map((TT => (0, BT.jsx)("li", {
                                  children: (0, BT.jsx)(br, {
                                    entry: TT,
                                    isActive: TT.anchor === dT,
                                    onNavigate: yT,
                                    children: TT.text.replace(/`/g, "")
                                  })
                                }, TT.anchor)))
                              })]
                            })
                          }
                          const Lr = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            Er = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            ir = 20,
                            cr = 10,
                            Kr = 40,
                            jr = 120;
                          let Pr;

                          function qr(TT) {
                            const wT = TT.gallery;
                            if (!wT) return [];
                            if (SN(wT)) return function(TT) {
                              return DN(TT).entries.map((TT => TT.name))
                            }(wT).map((NT => ({
                              page: TT,
                              anchor: iN(wT, NT),
                              title: NT,
                              kind: Er[wT],
                              text: "",
                              listedUnder: TT.title
                            })));
                            const NT = sT(TT);
                            return (0, XT.s)(NT).flatMap((dT => {
                              const yT = dT.heading ? `${TT.title} \u203a ${dT.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : TT.title;
                              return KN(wT, NT, dT.blocks).flatMap((NT => "names" !== NT.kind ? [] : NT.names.map((dT => {
                                const rT = NT.isSongs ? "Song" : Er[wT];
                                return {
                                  page: TT,
                                  anchor: dT.anchor,
                                  title: dT.name,
                                  kind: rT,
                                  text: "",
                                  listedUnder: yT
                                }
                              }))))
                            }))
                          }

                          function zr(TT, wT, NT) {
                            const dT = TT.title.toLowerCase();
                            let yT = 0;
                            if (dT === wT) yT = 100;
                            else if (dT.startsWith(wT)) yT = 80;
                            else if (dT.includes(wT)) yT = 60;
                            else if (NT.every((TT => dT.includes(TT)))) yT = 45;
                            else {
                              if (!TT.text.toLowerCase().includes(wT)) return 0;
                              yT = 20
                            }
                            return yT - Math.min(dT.length / 10, 9) + ("Page" === TT.kind ? 8 : "Method" === TT.kind ? 3 : 0) - (TT.listedUnder ? ir : 0)
                          }

                          function sr(TT, wT) {
                            const NT = TT.toLowerCase().indexOf(wT),
                              dT = Math.max(0, NT - jr / 3);
                            return `${dT>0?"\u2026":""}${TT.slice(dT,dT+jr)}${dT+jr<TT.length?"\u2026":""}`
                          }

                          function ar(TT) {
                            let {
                              text: wT,
                              query: NT
                            } = TT;
                            const dT = NT ? wT.toLowerCase().indexOf(NT) : -1;
                            return -1 === dT ? (0, BT.jsx)(BT.Fragment, {
                              children: wT
                            }) : (0, BT.jsxs)(BT.Fragment, {
                              children: [wT.slice(0, dT), (0, BT.jsx)("mark", {
                                children: wT.slice(dT, dT + NT.length)
                              }), wT.slice(dT + NT.length)]
                            })
                          }

                          function pr(TT) {
                            let {
                              basePath: wT,
                              onClose: NT
                            } = TT;
                            const yT = (0, YT.C)(),
                              [xT, GT] = (0, dT.useState)(""),
                              [oT, VT] = (0, dT.useState)(0),
                              hT = (0, dT.useRef)(null),
                              mT = (0, dT.useRef)(null),
                              WT = xT.trim().toLowerCase(),
                              FT = (0, dT.useMemo)((() => {
                                const TT = (Pr || (Pr = jT.flatMap((TT => {
                                  const wT = sT(TT);
                                  return [{
                                    page: TT,
                                    anchor: "",
                                    title: TT.title,
                                    kind: "Page",
                                    text: TT.summary
                                  }, ...wT.sections.flatMap((wT => {
                                    const NT = wT.blocks.filter((TT => "paragraph" === TT.kind)).map(XT.i).join(" ").replace(/[`*]/g, ""),
                                      dT = {
                                        page: TT,
                                        anchor: wT.heading.anchor,
                                        title: wT.heading.text.replace(/`/g, ""),
                                        kind: Lr[TT.layout],
                                        text: NT
                                      },
                                      yT = wT.blocks.flatMap((wT => "article" === TT.layout && "heading" === wT.kind && 3 === wT.level ? [{
                                        page: TT,
                                        anchor: wT.anchor,
                                        title: wT.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: dT.title
                                      }] : []));
                                    return [dT, ...yT]
                                  })), ...qr(TT)]
                                }))), Pr);
                                if (!WT) return TT.filter((TT => "Page" === TT.kind));
                                const wT = WT.split(/\s+/);
                                let NT = 0;
                                return TT.map((TT => ({
                                  entry: TT,
                                  score: zr(TT, WT, wT)
                                }))).filter((TT => TT.score > 0)).sort(((TT, wT) => wT.score - TT.score)).filter((TT => !TT.entry.listedUnder || (NT++, NT <= cr))).slice(0, Kr).map((TT => TT.entry))
                              }), [WT]);
                            (0, dT.useEffect)((() => {
                              VT(0)
                            }), [WT]), (0, dT.useEffect)((() => {
                              const TT = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === TT || void 0 === TT || TT.focus()
                              }
                            }), []), (0, dT.useEffect)((() => {
                              var TT, wT;
                              null === (TT = hT.current) || void 0 === TT || null === (wT = TT.querySelector(".Active")) || void 0 === wT || wT.scrollIntoView({
                                block: "nearest"
                              })
                            }), [oT]);
                            const ST = TT => {
                              yT(vT(wT, TT.page, TT.anchor)), NT()
                            };
                            return (0, BT.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: TT => {
                                TT.target === TT.currentTarget && NT()
                              },
                              children: (0, BT.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: TT => {
                                  TT.target !== mT.current && TT.preventDefault()
                                },
                                onKeyDown: TT => {
                                  if ("Escape" === TT.key) NT();
                                  else if ("Tab" === TT.key) {
                                    var wT;
                                    TT.preventDefault(), null === (wT = mT.current) || void 0 === wT || wT.focus()
                                  }
                                },
                                children: [(0, BT.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, BT.jsx)(RT, {
                                    name: "magnifying-glass"
                                  }), (0, BT.jsx)("input", {
                                    ref: mT,
                                    autoFocus: !0,
                                    value: xT,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": FT.length > 0 ? `DocsSearchResult-${oT}` : void 0,
                                    onChange: TT => {
                                      GT(TT.target.value)
                                    },
                                    onKeyDown: TT => {
                                      if ("ArrowDown" === TT.key || "ArrowUp" === TT.key) {
                                        TT.preventDefault();
                                        const wT = "ArrowDown" === TT.key ? 1 : -1;
                                        VT((oT + wT + FT.length) % Math.max(FT.length, 1))
                                      } else "Enter" === TT.key && FT[oT] && ST(FT[oT])
                                    }
                                  }), (0, BT.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, BT.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: hT,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!WT && (0, BT.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), FT.map(((TT, wT) => {
                                    var NT;
                                    return (0, BT.jsxs)("li", {
                                      id: `DocsSearchResult-${wT}`,
                                      role: "option",
                                      "aria-selected": wT === oT,
                                      className: rT()("DocsSearchResult", {
                                        Active: wT === oT
                                      }),
                                      onMouseMove: () => {
                                        VT(wT)
                                      },
                                      onClick: () => {
                                        ST(TT)
                                      },
                                      children: [(0, BT.jsx)(RT, {
                                        name: TT.page.icon
                                      }), (0, BT.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, BT.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, BT.jsx)(ar, {
                                            text: TT.title,
                                            query: WT
                                          })
                                        }), TT.text && (0, BT.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, BT.jsx)(ar, {
                                            text: sr(TT.text, WT),
                                            query: WT
                                          })
                                        })]
                                      }), (0, BT.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === TT.kind ? "Page" : null !== (NT = TT.listedUnder) && void 0 !== NT ? NT : `${TT.kind} \xb7 ${TT.page.title}`
                                      })]
                                    }, `${TT.page.id}#${TT.anchor}`)
                                  })), WT && 0 === FT.length && (0, BT.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", xT, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function nr(TT, wT) {
                            if (wT < 10) return `${TT.toFixed(1)}s`;
                            const NT = Math.floor(TT);
                            return `${Math.floor(NT/60)}:${String(NT%60).padStart(2,"0")}`
                          }

                          function vr() {
                            const TT = hd((TT => TT.track)),
                              wT = hd((TT => TT.volume)),
                              [NT, yT] = (0, dT.useState)(0),
                              xT = (0, dT.useRef)(Nd);
                            if ((0, dT.useEffect)((() => {
                                if (!TT) return;
                                if (yT(Fd()), "playing" !== TT.status) return;
                                let wT = 0;
                                const NT = () => {
                                  yT(Fd()), wT = requestAnimationFrame(NT)
                                };
                                return wT = requestAnimationFrame(NT), () => {
                                  cancelAnimationFrame(wT)
                                }
                              }), [TT]), !TT) return null;
                            const YT = "paused" !== TT.status,
                              GT = Math.min(NT, TT.duration);
                            return (0, BT.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, BT.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, BT.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": YT ? `Pause ${TT.name}` : `Play ${TT.name}`,
                                  onClick: Bd,
                                  children: (0, BT.jsx)(RT, {
                                    name: YT ? "pause" : "play"
                                  })
                                }), (0, BT.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, BT.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, BT.jsx)("code", {
                                      children: TT.name
                                    }), (0, BT.jsx)("span", {
                                      children: TT.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, BT.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, BT.jsx)("span", {
                                      children: nr(GT, TT.duration)
                                    }), (0, BT.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: TT.duration || 1,
                                      step: .01,
                                      value: GT,
                                      disabled: 0 === TT.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${nr(GT,TT.duration)} of ${nr(TT.duration,TT.duration)}`,
                                      onChange: TT => {
                                        const wT = Number(TT.target.value);
                                        ! function(TT) {
                                          var wT;
                                          Yd = TT, null === (wT = rd) || void 0 === wT || wT.seek(TT)
                                        }(wT), yT(wT)
                                      }
                                    }), (0, BT.jsx)("span", {
                                      children: TT.duration > 0 ? nr(TT.duration, TT.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, BT.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, BT.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === wT ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === wT ? Rd(xT.current) : (xT.current = wT, Rd(0))
                                    },
                                    children: (0, BT.jsx)(RT, {
                                      name: "volume",
                                      className: rT()({
                                        Muted: 0 === wT
                                      })
                                    })
                                  }), (0, BT.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: wT,
                                    "aria-label": "Volume",
                                    onChange: TT => {
                                      Rd(Number(TT.target.value))
                                    }
                                  })]
                                }), (0, BT.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var wT;
                                    null === (wT = document.querySelector(`[data-docs-track="${CSS.escape(dd(TT.name,TT.isSong))}"]`)) || void 0 === wT || wT.focus(), Sd()
                                  },
                                  children: (0, BT.jsx)(RT, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Jr = NT(46);
                          const Or = "docsTheme",
                            Cr = window.matchMedia("(prefers-color-scheme: light)");

                          function Zr(TT) {
                            let {
                              theme: wT,
                              onChange: NT
                            } = TT;
                            const dT = "dark" === wT ? "light" : "dark";
                            return (0, BT.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${dT} theme`,
                              title: `Switch to ${dT} theme`,
                              onClick: () => {
                                NT(dT)
                              },
                              children: (0, BT.jsx)(RT, {
                                name: "dark" === wT ? "moon" : "sun"
                              })
                            })
                          }
                          const Ir = "https://github.com/Bloxdy/code-api",
                            tr = "https://discord.gg/playbloxd",
                            Qr = 180,
                            Hr = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Tx(TT) {
                            let {
                              basePath: wT,
                              activePageId: NT,
                              onNavigate: dT
                            } = TT;
                            return (0, BT.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: PT.map((TT => (0, BT.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, BT.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: TT.title
                                }), TT.pageIds.map((TT => {
                                  var yT;
                                  const YT = qT(TT);
                                  return (0, BT.jsxs)(xT.e, {
                                    to: vT(wT, YT),
                                    className: rT()("DocsNavLink", {
                                      Active: YT.id === NT
                                    }),
                                    "aria-current": YT.id === NT ? "page" : void 0,
                                    onClick: dT,
                                    children: [(0, BT.jsx)(RT, {
                                      name: YT.icon
                                    }), (0, BT.jsx)("span", {
                                      children: null !== (yT = YT.navTitle) && void 0 !== yT ? yT : YT.title
                                    })]
                                  }, YT.id)
                                }))]
                              }, TT.title)))
                            })
                          }

                          function wx(TT) {
                            let {
                              basePath: wT,
                              pageId: NT
                            } = TT;
                            const dT = PT.flatMap((TT => TT.pageIds)),
                              yT = dT.indexOf(NT),
                              rT = yT > 0 ? qT(dT[yT - 1]) : null,
                              YT = yT < dT.length - 1 ? qT(dT[yT + 1]) : null;
                            return (0, BT.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [rT ? (0, BT.jsxs)(xT.e, {
                                className: "DocsPagerLink Previous",
                                to: vT(wT, rT),
                                children: [(0, BT.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, BT.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: rT.title
                                })]
                              }) : (0, BT.jsx)("span", {}), YT && (0, BT.jsxs)(xT.e, {
                                className: "DocsPagerLink Next",
                                to: vT(wT, YT),
                                children: [(0, BT.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, BT.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: YT.title
                                })]
                              })]
                            })
                          }

                          function Nx(TT) {
                            let {
                              basePath: wT,
                              embedded: NT = !1
                            } = TT;
                            const {
                              pageSlug: yT = ""
                            } = (0, YT.F)(), oT = (0, YT.z)(), VT = (0, YT.C)(), hT = (mT = yT, jT.find((TT => TT.slug === mT)));
                            var mT;
                            const [WT, FT] = function() {
                              const [TT, wT] = (0, dT.useState)((() => {
                                const TT = Jr.i.getItem(Or);
                                return "dark" === TT || "light" === TT ? TT : null
                              })), [NT, yT] = (0, dT.useState)(Cr.matches ? "light" : "dark");
                              return (0, dT.useEffect)((() => {
                                const TT = () => {
                                  yT(Cr.matches ? "light" : "dark")
                                };
                                return Cr.addEventListener("change", TT), () => {
                                  Cr.removeEventListener("change", TT)
                                }
                              }), []), [null !== TT && void 0 !== TT ? TT : NT, TT => {
                                Jr.i.setItem(Or, TT), wT(TT)
                              }]
                            }(), [ST, AT] = (0, dT.useState)(null), [DT, MT] = (0, dT.useState)(!1), [uT, fT] = (0, dT.useState)(!1), [kT, UT] = (0, dT.useState)([]), lT = function(TT, wT) {
                              const [NT, yT] = (0, dT.useState)("");
                              return (0, dT.useEffect)((() => {
                                if (!wT) return;
                                let NT = 0;
                                const dT = () => {
                                    var dT, rT;
                                    NT = 0;
                                    const xT = wT.getBoundingClientRect().top + Qr;
                                    let YT = null !== (dT = null === (rT = TT[0]) || void 0 === rT ? void 0 : rT.anchor) && void 0 !== dT ? dT : "";
                                    for (const wT of TT) {
                                      const TT = document.getElementById(wT.anchor);
                                      TT && TT.getBoundingClientRect().top <= xT && (YT = wT.anchor)
                                    }
                                    wT.scrollTop + wT.clientHeight >= wT.scrollHeight - 2 && wT.scrollTop > 0 && TT.length > 0 && (YT = TT[TT.length - 1].anchor), yT(YT)
                                  },
                                  rT = () => {
                                    NT || (NT = requestAnimationFrame(dT))
                                  };
                                return dT(), wT.addEventListener("scroll", rT, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(NT), wT.removeEventListener("scroll", rT)
                                }
                              }), [TT, wT]), NT
                            }(kT, ST), bT = "" === yT && oT.hash ? function(TT) {
                              const wT = (0, XT.o)(TT);
                              if (aT(qT("welcome"), wT)) return null;
                              const NT = Object.hasOwn(nT, wT) ? nT[wT] : null;
                              if (NT) return {
                                page: qT(NT.pageId),
                                anchor: NT.anchor
                              };
                              const dT = qT("readme");
                              return aT(dT, wT) ? {
                                page: dT,
                                anchor: wT
                              } : pT(`#${wT}`)
                            }(oT.hash) : null;
                            (0, dT.useEffect)((() => (GT.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              GT.b.set({
                                musicOnFromPage: !0
                              }), Sd()
                            })), []), (0, dT.useEffect)((() => {
                              const TT = TT => {
                                const wT = TT.target;
                                if (wT.closest(".DocsTextDialog")) return;
                                const NT = wT.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(wT.tagName);
                                "k" === TT.key && (TT.metaKey || TT.ctrlKey) || "/" === TT.key && !NT ? (TT.preventDefault(), fT(!0)) : "Escape" === TT.key && MT(!1)
                              };
                              return window.addEventListener("keydown", TT), () => {
                                window.removeEventListener("keydown", TT)
                              }
                            }), []);
                            const gT = (0, dT.useRef)(null);
                            (0, dT.useLayoutEffect)((() => {
                              var TT, wT;
                              if (!ST) return;
                              const NT = gT.current === oT.pathname;
                              gT.current = oT.pathname;
                              const dT = (0, XT.o)(oT.hash),
                                yT = dT ? document.getElementById(dT) : null;
                              if (null === (TT = ST.querySelector(".DocsTargeted")) || void 0 === TT || TT.classList.remove("DocsTargeted"), null === yT || void 0 === yT || null === (wT = yT.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === wT || wT.classList.add("DocsTargeted"), yT) {
                                var rT;
                                const TT = yT.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (rT = yT.closest(".DocsChangelogEntry")) && void 0 !== rT ? rT : yT).scrollIntoView({
                                  block: TT ? "center" : "start",
                                  behavior: NT ? "smooth" : "auto"
                                })
                              } else NT || ST.scrollTo({
                                top: 0
                              })
                            }), [ST, oT.pathname, oT.hash, oT.key]);
                            const eT = (0, dT.useCallback)((() => {
                                MT(!1)
                              }), []),
                              LT = (0, dT.useCallback)((TT => {
                                VT({
                                  hash: TT
                                })
                              }), [VT]);
                            if (bT) return (0, BT.jsx)(YT.e, {
                              replace: !0,
                              to: vT(wT, bT.page, bT.anchor)
                            });
                            if (!hT) return (0, BT.jsx)(YT.e, {
                              replace: !0,
                              to: wT
                            });
                            const ET = NT ? "div" : "main";
                            return (0, BT.jsx)(Bw.Provider, {
                              value: wT,
                              children: (0, BT.jsx)(Fw.Provider, {
                                value: ST,
                                children: (0, BT.jsxs)("div", {
                                  ref: AT,
                                  className: rT()("DocsSite", {
                                    Embedded: NT,
                                    NavOpen: DT
                                  }),
                                  "data-theme": WT,
                                  children: [(0, BT.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, BT.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": DT ? "Close menu" : "Open menu",
                                      "aria-expanded": DT,
                                      onClick: () => {
                                        MT(!DT)
                                      },
                                      children: (0, BT.jsx)(RT, {
                                        name: DT ? "cross" : "menu"
                                      })
                                    }), (0, BT.jsxs)(xT.e, {
                                      to: wT,
                                      className: "DocsBrand",
                                      children: [(0, BT.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, BT.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, BT.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, BT.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        fT(!0)
                                      },
                                      children: [(0, BT.jsx)(RT, {
                                        name: "magnifying-glass"
                                      }), (0, BT.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, BT.jsxs)("kbd", {
                                        children: [Hr ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, BT.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, BT.jsxs)("a", {
                                        href: tr,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, BT.jsx)(RT, {
                                          name: "discord"
                                        }), (0, BT.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, BT.jsxs)("a", {
                                        href: Ir,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, BT.jsx)(RT, {
                                          name: "external-link"
                                        }), (0, BT.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !NT && (0, BT.jsxs)(xT.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, BT.jsx)(RT, {
                                          name: "play"
                                        }), (0, BT.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, BT.jsx)(Zr, {
                                        theme: WT,
                                        onChange: FT
                                      })]
                                    })]
                                  }), (0, BT.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, BT.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, BT.jsx)(Tx, {
                                        basePath: wT,
                                        activePageId: hT.id,
                                        onNavigate: eT
                                      })
                                    }), (0, BT.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: eT
                                    }), (0, BT.jsxs)(ET, {
                                      className: "DocsMain",
                                      children: [(0, BT.jsx)(Ur, {
                                        page: hT,
                                        onTocChange: UT
                                      }, hT.id), (0, BT.jsx)(wx, {
                                        basePath: wT,
                                        pageId: hT.id
                                      })]
                                    }), (0, BT.jsx)("aside", {
                                      className: rT()("DocsToc", {
                                        Timeline: "changelog" === hT.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, BT.jsx)(er, {
                                        isChangelog: "changelog" === hT.layout,
                                        toc: kT,
                                        activeAnchor: lT,
                                        onNavigate: LT
                                      })
                                    })]
                                  }), (0, BT.jsx)(vr, {}), uT && (0, BT.jsx)(pr, {
                                    basePath: wT,
                                    onClose: () => {
                                      fT(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7303: (TT, wT, NT) => {
                          NT.d(wT, {
                            e: () => VT,
                            i: () => hT
                          });
                          var dT = NT(7311),
                            yT = NT(26);
                          const rT = .25,
                            xT = .85,
                            YT = .02,
                            GT = .01;

                          function oT(TT, wT, NT, dT, yT, rT, YT) {
                            const {
                              waveform: GT,
                              pitchHz: oT,
                              attackMs: VT,
                              releaseMs: hT,
                              lowpassHz: mT
                            } = NT, WT = yT + dT.durationMs / 1e3, BT = oT * 2 ** (dT.semitones / 12), FT = TT.createOscillator();
                            FT.type = GT, FT.frequency.setValueAtTime(BT, yT), FT.frequency.exponentialRampToValueAtTime(BT * 2 ** (dT.glideSemitones / 12), WT);
                            const RT = yT + Math.min(VT, dT.durationMs) / 1e3,
                              ST = TT.createGain();
                            ST.gain.setValueAtTime(0, yT), ST.gain.linearRampToValueAtTime(rT, RT), ST.gain.linearRampToValueAtTime(rT * xT, Math.max(RT, WT - hT / 1e3)), ST.gain.linearRampToValueAtTime(0, WT);
                            const AT = [FT];
                            if (null !== mT) {
                              const wT = TT.createBiquadFilter();
                              wT.type = "lowpass", wT.frequency.value = mT, AT.push(wT)
                            }
                            AT.push(ST, wT);
                            for (let xT = 1; xT < AT.length; xT++) AT[xT - 1].connect(AT[xT]);
                            return FT.onended = () => {
                              for (const TT of AT.slice(0, -1)) TT.disconnect();
                              YT()
                            }, FT.start(yT), FT.stop(WT), FT
                          }

                          function VT(TT, wT, NT, dT, yT, xT) {
                            if (0 === dT.length) return xT(), () => {};
                            const VT = rT * NT.volume * yT,
                              hT = TT.createGain();
                            hT.connect(wT);
                            const mT = TT.currentTime + YT,
                              WT = new Set;
                            for (const rT of dT) {
                              const wT = oT(TT, hT, NT, rT, mT + rT.atMs / 1e3, VT * rT.level, (() => {
                                WT.delete(wT), 0 === WT.size && (hT.disconnect(), xT())
                              }));
                              WT.add(wT)
                            }
                            return () => {
                              const wT = TT.currentTime;
                              hT.gain.setTargetAtTime(0, wT, GT);
                              for (const TT of WT) try {
                                TT.stop(wT + 5 * GT)
                              } catch {}
                            }
                          }

                          function hT(TT, wT) {
                            var NT;
                            const rT = dT.Howler.ctx,
                              xT = dT.Howler.masterGain;
                            if (!rT || !xT || !yT.b.get("soundOnFromAd")) return () => {};
                            const YT = dT.Howler;
                            return null === (NT = YT._autoResume) || void 0 === NT || NT.call(YT), VT(rT, xT, TT, wT, yT.b.get("soundVolume"), (() => {
                              var TT;
                              null === (TT = YT._autoSuspend) || void 0 === TT || TT.call(YT)
                            }))
                          }
                        }, 7269: (TT, wT, NT) => {
                          NT.d(wT, {
                            d: () => YT,
                            g: () => yT,
                            h: () => GT,
                            j: () => xT,
                            n: () => rT
                          });
                          var dT = NT(7266);
                          const yT = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            rT = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            xT = `${dT.k} lists every page of the Bloxd Code API docs.`;

                          function YT(TT, wT) {
                            return `${TT.url}${encodeURIComponent(wT.toWellFormed())}`
                          }

                          function GT(TT) {
                            const wT = YT(yT, TT);
                            return wT.length <= 3e4 ? {
                              url: wT,
                              sendsPrompt: !0
                            } : {
                              url: new URL(yT.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7311: (TT, wT, NT) => {
                          NT.r(wT), NT.d(wT, {
                            Howl: () => yT.Howl,
                            Howler: () => yT.Howler,
                            howlerOutput: () => GT,
                            howlerResumed: () => kT,
                            musicOutput: () => MT,
                            readyAudioContext: () => UT,
                            resumeHowler: () => fT,
                            whenAudioOutput: () => RT
                          });
                          var dT, yT = NT(7314),
                            rT = NT(5962),
                            xT = NT(6704);
                          const YT = yT.Howler,
                            GT = YT;

                          function oT() {
                            var TT, wT;
                            if (YT.ctx || !YT.usingWebAudio || "undefined" === typeof AudioContext || !(0, xT.j)()) return;
                            const NT = navigator.audioSession;
                            let dT;
                            "auto" === (null === NT || void 0 === NT ? void 0 : NT.type) && (NT.type = "ambient");
                            try {
                              dT = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const yT = dT.createGain();
                            yT.gain.setValueAtTime(YT._muted ? 0 : null !== (TT = YT._volume) && void 0 !== TT ? TT : 1, dT.currentTime), yT.connect(dT.destination), YT.ctx = dT, YT.masterGain = yT, null === (wT = YT._setup) || void 0 === wT || wT.call(YT)
                          }
                          YT._mobileUnloaded = !0;
                          const VT = YT.volume.bind(yT.Howler);
                          YT.volume = function() {
                            return oT(), VT(...arguments)
                          };
                          const hT = YT.mute.bind(yT.Howler);
                          YT.mute = TT => (oT(), hT(TT));
                          const mT = yT.Howl.prototype,
                            WT = mT.init;
                          mT.init = function(TT) {
                            return oT(), WT.call(this, TT)
                          };
                          let BT = [];
                          const FT = YT._setup;

                          function RT(TT) {
                            YT.ctx && YT.masterGain ? TT() : BT.push(TT)
                          }

                          function ST() {
                            for (; YT._html5AudioPool.length < YT.html5PoolSize;) {
                              const TT = new Audio;
                              TT._unlocked = !0, YT._releaseHtml5Audio(TT)
                            }
                            for (const wT of YT._howls)
                              if (!wT._webAudio)
                                for (const NT of wT._getSoundIds()) {
                                  var TT;
                                  const dT = null === (TT = wT._soundById(NT)) || void 0 === TT ? void 0 : TT._node;
                                  dT && !dT._unlocked && (dT._unlocked = !0, dT.load())
                                }
                          }
                          YT._setup = function() {
                            if (null === FT || void 0 === FT || FT.call(this), YT.ctx && YT.masterGain && BT.length > 0) {
                              const wT = BT;
                              BT = [];
                              for (const NT of wT) try {
                                NT()
                              } catch (TT) {
                                console.error("Audio output waiter failed", TT)
                              }
                            }
                          }, (0, xT.j)() && (YT._unlockAudio = () => {
                            const TT = YT.ctx;
                            if (YT._audioUnlocked || !TT) return;
                            YT.autoUnlock = !1;
                            const wT = TT.createBuffer(1, 1, 22050);
                            YT._scratchBuffer = wT;
                            const NT = new AbortController;
                            let dT = "afterPaint";
                            const yT = () => {
                                var dT;
                                if (YT._audioUnlocked) return;
                                null === (dT = YT._autoResume) || void 0 === dT || dT.call(YT);
                                const yT = TT.createBufferSource();
                                yT.buffer = wT, yT.connect(TT.destination), yT.start(0), TT.resume().catch((() => {})), yT.onended = () => {
                                  yT.disconnect(0), YT._audioUnlocked = !0, NT.abort();
                                  for (const TT of YT._howls) TT._emit("unlock")
                                }
                              },
                              GT = () => {
                                ST(), yT()
                              },
                              oT = wT => {
                                if (ST(), "inTap" === dT) {
                                  if ("running" === TT.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), yT()
                                } else "afterPaint" === dT && (dT = "queued", (0, rT.e)(wT.timeStamp, (() => {
                                  dT = "inTap", yT()
                                })))
                              };
                            for (const rT of ["touchstart", "touchend"]) document.addEventListener(rT, GT, {
                              capture: !0,
                              signal: NT.signal
                            });
                            for (const rT of xT.c) document.addEventListener(rT, oT, {
                              capture: !0,
                              signal: NT.signal
                            })
                          });
                          let AT = 0;
                          const DT = null === (dT = YT._autoSuspend) || void 0 === dT ? void 0 : dT.bind(yT.Howler);

                          function MT() {
                            UT();
                            const {
                              ctx: TT,
                              masterGain: wT
                            } = YT;
                            return TT && wT ? {
                              ctx: TT,
                              destination: wT,
                              holdAwake: TT => {
                                var wT, NT;
                                (AT += TT ? 1 : -1, TT) ? null === (wT = YT._autoResume) || void 0 === wT || wT.call(YT): null === (NT = YT._autoSuspend) || void 0 === NT || NT.call(YT)
                              },
                              sleep: () => {
                                var wT;
                                if (AT > 0 || "suspending" === YT.state || "running" !== TT.state) return;
                                uT(), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT);
                                const NT = YT._suspendTimer;
                                if (null === NT || void 0 === NT) return;
                                clearTimeout(NT), YT._suspendTimer = null, YT.state = "suspending";
                                const dT = () => {
                                  var TT, wT;
                                  (YT.state = "suspended", YT._resumeAfterSuspend) && (delete YT._resumeAfterSuspend, null === (TT = YT._autoResume) || void 0 === TT || TT.call(YT), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT))
                                };
                                TT.suspend().then(dT, dT)
                              },
                              wake: fT
                            } : null
                          }

                          function uT() {
                            YT._suspendTimer && (clearTimeout(YT._suspendTimer), YT._suspendTimer = null)
                          }

                          function fT() {
                            const TT = YT.ctx;
                            if (TT && "running" !== TT.state) {
                              if ("suspending" === YT.state) return YT._resumeAfterSuspend = !0, void TT.resume().catch((() => {}));
                              uT(), TT.resume().then(XT, (() => {}))
                            }
                          }

                          function kT() {
                            "suspending" !== YT.state ? XT() : YT._resumeAfterSuspend = !0
                          }

                          function XT() {
                            var TT;
                            YT.state = "running";
                            for (const wT of YT._howls) wT._emit("resume");
                            null === (TT = YT._autoSuspend) || void 0 === TT || TT.call(YT)
                          }

                          function UT() {
                            var TT;
                            (YT.volume(), YT.ctx && YT.autoUnlock) && (null === (TT = YT._unlockAudio) || void 0 === TT || TT.call(YT))
                          }
                          DT && (YT._autoSuspend = () => AT > 0 ? yT.Howler : DT()), Promise.all([NT.e(239), NT.e(238)]).then((() => NT(12041))).catch((TT => {
                            console.error("Button click sound failed to load", TT)
                          }))
                        }, 7235: (TT, wT, NT) => {
                          NT.d(wT, {
                            A: () => gT,
                            D: () => AT,
                            G: () => xT,
                            K: () => YT,
                            M: () => UT,
                            b: () => XT,
                            e: () => MT,
                            g: () => LT,
                            j: () => eT,
                            k: () => ST,
                            l: () => fT,
                            n: () => DT,
                            r: () => uT,
                            v: () => lT,
                            w: () => bT
                          });
                          var dT = NT(7241);
                          const yT = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let rT = yT;

                          function xT(TT) {
                            rT = null !== TT && void 0 !== TT ? TT : yT
                          }

                          function YT() {
                            return rT
                          }
                          const GT = new Set,
                            oT = new Set;
                          let VT = -1;
                          const hT = new Set,
                            mT = new Set;
                          let WT = 0,
                            BT = 0;
                          const FT = new Set,
                            RT = new Set;

                          function ST(TT) {
                            return GT.add(TT), () => {
                              GT.delete(TT)
                            }
                          }

                          function AT(TT, wT) {
                            for (const dT of GT) try {
                              dT(TT)
                            } catch (NT) {
                              wT(NT)
                            }
                          }

                          function DT(TT) {
                            return oT.add(TT), () => {
                              oT.delete(TT)
                            }
                          }

                          function MT(TT, wT) {
                            const NT = VT < 0 ? 0 : TT - VT;
                            VT = TT;
                            for (const yT of oT) try {
                              yT(NT)
                            } catch (dT) {
                              wT(dT)
                            }
                          }

                          function uT(TT) {
                            return hT.add(TT), () => {
                              hT.delete(TT)
                            }
                          }

                          function fT(TT) {
                            return mT.add(TT), () => {
                              mT.delete(TT)
                            }
                          }
                          let kT = 0;

                          function XT(TT) {
                            kT += TT
                          }

                          function UT() {
                            const TT = kT;
                            return kT = 0, TT
                          }

                          function lT(TT) {
                            return FT.add(TT), () => {
                              FT.delete(TT)
                            }
                          }

                          function bT(TT) {
                            return RT.add(TT), () => {
                              RT.delete(TT)
                            }
                          }

                          function gT() {
                            WT = 0, BT = 0, VT = -1
                          }

                          function eT(TT, wT) {
                            if ("paced" === TT) return BT += wT, null;
                            if ("drawn" !== TT && "skipped" !== TT) return null;
                            const NT = wT + BT;
                            return BT = 0, NT
                          }

                          function LT(TT, wT, NT, yT) {
                            const rT = (0, dT.i)(wT),
                              xT = TT > 0 ? performance.now() : 0;
                            for (let dT = 0; dT < TT; dT++)
                              for (const TT of FT) try {
                                TT()
                              } catch (YT) {
                                yT(YT)
                              }
                            if (TT > 0 && XT(performance.now() - xT), null !== NT) {
                              for (const TT of hT) try {
                                TT(NT)
                              } catch (YT) {
                                yT(YT)
                              }
                              WT += NT
                            }
                            if ("drawn" === wT) {
                              const TT = WT;
                              WT = 0;
                              for (const wT of mT) try {
                                wT(TT)
                              } catch (YT) {
                                yT(YT)
                              }
                            }
                            for (const dT of RT) try {
                              dT(TT, rT)
                            } catch (YT) {
                              yT(YT)
                            }
                          }
                        }, 7255: (TT, wT, NT) => {
                          NT.d(wT, {
                            e: () => GT,
                            f: () => rT,
                            g: () => YT
                          });
                          var dT = NT(4046),
                            yT = NT(7258);

                          function rT(TT) {
                            let {
                              action: wT,
                              flags: NT
                            } = TT;
                            return "mid-fire" === wT && 0 !== (NT & dT.c.AltLeftClick)
                          }
                          const xT = new Set;

                          function YT(TT) {
                            return xT.add(TT), () => {
                              xT.delete(TT)
                            }
                          }

                          function GT(TT) {
                            const wT = yT.d[255 & TT];
                            if (void 0 === wT) return;
                            const NT = TT >>> 8 & 255,
                              rT = {
                                action: wT,
                                down: 0 !== (NT & dT.c.Down),
                                flags: NT,
                                press: TT >>> 16
                              };
                            for (const dT of xT) dT(rT)
                          }
                        }, 7258: (TT, wT, NT) => {
                          NT.d(wT, {
                            d: () => yT,
                            f: () => rT,
                            g: () => xT,
                            i: () => dT,
                            k: () => YT
                          });
                          const dT = {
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
                            yT = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            rT = {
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
                            xT = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            YT = [16]
                        }, 7264: (TT, wT, NT) => {
                          NT.d(wT, {
                            d: () => YT,
                            f: () => xT,
                            i: () => oT
                          });
                          var dT = NT(4046),
                            yT = NT(4050);
                          const rT = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function xT(TT) {
                            return TT instanceof HTMLElement && (!!(TT.isContentEditable || TT instanceof HTMLTextAreaElement || TT instanceof HTMLSelectElement) || TT instanceof HTMLInputElement && !rT.has(TT.type))
                          }

                          function YT(TT) {
                            let wT = null;
                            const NT = NT => {
                                const yT = xT(NT);
                                yT !== wT && (wT = yT, TT(dT.f.UiCapture, dT.t.Keyboard, 0, 0, yT ? dT.t.Keyboard : 0))
                              },
                              yT = TT => {
                                NT(TT.target)
                              },
                              rT = TT => {
                                NT(TT.relatedTarget)
                              },
                              YT = () => {
                                NT(document.activeElement)
                              },
                              GT = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", yT, GT), document.addEventListener("focusout", rT, GT), document.addEventListener("keydown", YT, GT), NT(document.activeElement), () => {
                              document.removeEventListener("focusin", yT, GT), document.removeEventListener("focusout", rT, GT), document.removeEventListener("keydown", YT, GT)
                            }
                          }
                          const GT = new Map;

                          function oT(TT, wT) {
                            var NT;
                            let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            GT.set(dT, (null !== (NT = GT.get(dT)) && void 0 !== NT ? NT : 0) & ~TT | wT & TT);
                            let rT = 0;
                            for (const yT of GT.values()) rT |= yT;
                            return (0, yT.z)(TT, rT & TT)
                          }
                        }, 7210: (TT, wT, NT) => {
                          NT.d(wT, {
                            e: () => dT,
                            g: () => xT,
                            i: () => RT,
                            j: () => FT,
                            l: () => YT,
                            o: () => yT,
                            p: () => rT,
                            s: () => BT,
                            w: () => WT,
                            z: () => mT
                          });
                          const dT = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function yT(TT) {
                            try {
                              return decodeURIComponent(TT.slice(1))
                            } catch {
                              return TT.slice(1)
                            }
                          }

                          function rT(TT) {
                            return TT.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const xT = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${dT.source}`, "g");

                          function YT(TT, wT) {
                            return 2 === TT.length ? wT.replace(/^ (.*) $/, "$1") : wT
                          }

                          function GT(TT) {
                            return "" === TT.trim()
                          }

                          function oT(TT) {
                            const wT = [];
                            for (const NT of TT.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) wT.length > 0 && wT[wT.length - 1].endsWith("\\") ? wT[wT.length - 1] += `|${NT}` : wT.push(NT);
                            return wT.map((TT => TT.trim().replaceAll("\\|", "|")))
                          }
                          const VT = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function hT(TT) {
                            const wT = [],
                              NT = [{
                                indent: -1,
                                items: wT
                              }];
                            let dT = null;
                            for (const yT of TT) {
                              const TT = yT.match(VT);
                              if (!TT) {
                                dT && (dT.text += ` ${yT.trim()}`);
                                continue
                              }
                              const wT = TT[1].replace(/\t/g, "  ").length;
                              for (; wT <= NT[NT.length - 1].indent;) NT.pop();
                              dT = {
                                text: TT[3].trim(),
                                children: []
                              }, NT[NT.length - 1].items.push(dT), NT.push({
                                indent: wT,
                                items: dT.children
                              })
                            }
                            return wT
                          }

                          function mT(TT) {
                            const wT = TT.replace(/\r\n/g, "\n").split("\n"),
                              NT = [];
                            let dT = 0;
                            for (; dT < wT.length;) {
                              const TT = wT[dT];
                              if (GT(TT)) {
                                dT++;
                                continue
                              }
                              const yT = TT.match(/^\s*```\s*(\w*)\s*$/);
                              if (yT) {
                                const TT = [];
                                for (dT++; dT < wT.length && !/^\s*```\s*$/.test(wT[dT]);) TT.push(wT[dT]), dT++;
                                dT++, NT.push({
                                  kind: "code",
                                  lang: yT[1] || "text",
                                  code: TT.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const xT = TT.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (xT) {
                                const TT = xT[2].trim();
                                NT.push({
                                  kind: "heading",
                                  level: xT[1].length,
                                  text: TT,
                                  anchor: rT(TT)
                                }), dT++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(TT)) {
                                NT.push({
                                  kind: "rule"
                                }), dT++;
                                continue
                              }
                              if (TT.trim().startsWith("|") && dT + 1 < wT.length && /^\s*\|[\s:|-]+\|\s*$/.test(wT[dT + 1])) {
                                const yT = oT(TT),
                                  rT = [];
                                for (dT += 2; dT < wT.length && wT[dT].trim().startsWith("|");) rT.push(oT(wT[dT])), dT++;
                                NT.push({
                                  kind: "table",
                                  header: yT,
                                  rows: rT
                                });
                                continue
                              }
                              if (TT.startsWith(">")) {
                                const TT = [];
                                for (; dT < wT.length && wT[dT].startsWith(">");) TT.push(wT[dT].replace(/^>\s?/, "")), dT++;
                                NT.push({
                                  kind: "quote",
                                  blocks: mT(TT.join("\n"))
                                });
                                continue
                              }
                              if (VT.test(TT)) {
                                const yT = [],
                                  rT = /^\s*\d+\./.test(TT);
                                for (; dT < wT.length && !GT(wT[dT]) && (VT.test(wT[dT]) || /^\s+\S/.test(wT[dT]));) yT.push(wT[dT]), dT++;
                                NT.push({
                                  kind: "list",
                                  ordered: rT,
                                  items: hT(yT)
                                });
                                continue
                              }
                              const YT = [];
                              for (; dT < wT.length && !GT(wT[dT]) && !/^\s*```/.test(wT[dT]) && !/^#{1,6}\s/.test(wT[dT]) && !wT[dT].startsWith(">") && !VT.test(wT[dT]) && (!wT[dT].trim().startsWith("|") || 0 !== YT.length);) YT.push(wT[dT].trim()), dT++;
                              0 === YT.length && (YT.push(wT[dT].trim()), dT++), NT.push({
                                kind: "paragraph",
                                text: YT.join(" ")
                              })
                            }
                            return NT
                          }

                          function WT(TT) {
                            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const NT = mT(TT);
                            let dT = "";
                            const yT = [],
                              rT = [],
                              xT = new Map;
                            for (const oT of NT) {
                              if ("heading" === oT.kind) {
                                var YT;
                                const TT = (null !== (YT = xT.get(oT.anchor)) && void 0 !== YT ? YT : 0) + 1;
                                xT.set(oT.anchor, TT), TT > 1 && (oT.anchor = `${oT.anchor}-${TT}`)
                              }
                              if ("heading" === oT.kind && 1 === oT.level && !dT) {
                                dT = oT.text;
                                continue
                              }
                              if ("heading" === oT.kind && oT.level <= wT) {
                                rT.push({
                                  heading: oT,
                                  blocks: []
                                });
                                continue
                              }
                              const TT = rT.at(-1);
                              TT ? TT.blocks.push(oT) : yT.push(oT)
                            }
                            const GT = TT => {
                              for (;
                                "rule" === (null === (wT = TT.at(-1)) || void 0 === wT ? void 0 : wT.kind);) {
                                var wT;
                                TT.pop()
                              }
                            };
                            GT(yT);
                            for (const oT of rT) GT(oT.blocks);
                            return {
                              title: dT,
                              intro: yT,
                              sections: rT
                            }
                          }

                          function BT(TT) {
                            return [{
                              heading: null,
                              blocks: TT.intro
                            }, ...TT.sections.map((TT => ({
                              heading: TT.heading,
                              blocks: TT.blocks
                            })))]
                          }

                          function FT(TT) {
                            return TT.flatMap((TT => "code" === TT.kind ? [TT] : "quote" === TT.kind ? FT(TT.blocks) : []))
                          }

                          function RT(TT) {
                            switch (TT.kind) {
                              case "heading":
                              case "paragraph":
                                return TT.text;
                              case "code":
                                return TT.code;
                              case "table":
                                return [TT.header, ...TT.rows].map((TT => TT.join(" "))).join(" ");
                              case "list": {
                                const wT = TT => TT.map((TT => `${TT.text} ${wT(TT.children)}`)).join(" ");
                                return wT(TT.items)
                              }
                              case "quote":
                                return TT.blocks.map(RT).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7266: (TT, wT, NT) => {
                          NT.d(wT, {
                            b: () => yT,
                            e: () => GT,
                            g: () => rT,
                            k: () => xT,
                            o: () => YT,
                            p: () => RT,
                            r: () => VT,
                            s: () => hT,
                            u: () => FT,
                            x: () => WT
                          });
                          var dT = NT(763);
                          const yT = 24e3,
                            rT = "/docs/llms.txt",
                            xT = `${dT.d}${rT}`,
                            YT = "/llms.txt",
                            GT = "/docs/llms-full.txt";

                          function oT(TT) {
                            return TT || "index"
                          }

                          function VT(TT) {
                            return `/docs/${oT(TT)}.md`
                          }

                          function hT(TT, wT) {
                            return `/docs/${oT(TT)}/${wT+1}.md`
                          }
                          const mT = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function WT(TT) {
                            const wT = mT.exec(TT);
                            return null === wT ? null : {
                              name: wT[1],
                              part: void 0 === wT[2] ? null : Number(wT[2])
                            }
                          }
                          const BT = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function FT(TT) {
                            const wT = BT.exec(TT);
                            if (null === wT) return null;
                            const [, NT = "", dT] = wT;
                            return void 0 === dT ? VT(NT) : hT(NT, Number(dT) - 1)
                          }

                          function RT(TT) {
                            return `/docsHtml/${oT(TT)}.html`
                          }
                        }, 7318: (TT, wT, NT) => {
                          function dT(TT) {
                            return {
                              notAfter: TT
                            }
                          }
                          NT.d(wT, {
                            b: () => GT,
                            d: () => oT,
                            e: () => YT,
                            i: () => dT,
                            m: () => yT,
                            p: () => rT,
                            s: () => xT,
                            v: () => VT,
                            z: () => hT
                          });
                          const yT = dT("\\w$."),
                            rT = dT("\\w.,");

                          function xT(TT) {
                            return wT => GT(wT, TT)
                          }

                          function YT(TT) {
                            return wT => !TT.test(wT.input.slice(0, wT.index))
                          }

                          function GT(TT, wT) {
                            return TT.index > 0 && new RegExp(`[${wT}]`).test(TT.input[TT.index - 1])
                          }

                          function oT(TT, wT, NT) {
                            return function(TT) {
                              return void 0 !== TT && "function" !== typeof TT
                            }(NT) ? function(TT, wT, NT) {
                              const dT = wT.flags.replace(/[gy]/g, ""),
                                yT = new RegExp(`[^${NT}](?:${wT.source})`, `${dT}g`),
                                rT = [],
                                xT = NT => {
                                  const dT = NT.index + NT[0].length;
                                  return ("" === NT[0] ? mT(TT, wT, dT) : dT) - 1
                                },
                                YT = new RegExp(`(?:${wT.source})`, `${dT}y`).exec(TT);
                              if (YT) {
                                if (rT.push(YT), !wT.global) return rT;
                                yT.lastIndex = xT(YT)
                              }
                              for (let GT = yT.exec(TT); GT; GT = yT.exec(TT)) {
                                const NT = mT(TT, wT, GT.index) - GT.index;
                                if (GT[0] = GT[0].slice(NT), GT.index += NT, rT.push(GT), !wT.global) break;
                                yT.lastIndex = xT(GT)
                              }
                              return rT
                            }(TT, wT, NT.notAfter) : function(TT, wT, NT) {
                              const dT = new RegExp(wT.source, `${wT.flags.replace(/[gy]/g,"")}g`),
                                yT = [];
                              for (let rT = dT.exec(TT); rT; rT = dT.exec(TT))
                                if (!NT || NT(rT)) {
                                  if (yT.push(rT), !wT.global) break;
                                  "" === rT[0] && (dT.lastIndex = mT(TT, wT, dT.lastIndex))
                                } else dT.lastIndex = mT(TT, wT, rT.index);
                              return yT
                            }(TT, wT, NT)
                          }

                          function VT(TT, wT, NT, dT) {
                            let yT = "",
                              rT = 0;
                            for (const xT of oT(TT, wT, NT)) yT += TT.slice(rT, xT.index) + dT(xT), rT = xT.index + xT[0].length;
                            return yT + TT.slice(rT)
                          }

                          function hT(TT, wT, NT) {
                            const dT = [];
                            let yT = 0;
                            for (const rT of oT(TT, wT, NT)) dT.push(TT.slice(yT, rT.index)), yT = rT.index + rT[0].length;
                            return [...dT, TT.slice(yT)]
                          }

                          function mT(TT, wT, NT) {
                            var dT;
                            return NT + (wT.unicode && (null !== (dT = TT.codePointAt(NT)) && void 0 !== dT ? dT : 0) > 65535 ? 2 : 1)
                          }
                        }, 7281: (TT, wT, NT) => {
                          NT.d(wT, {
                            c: () => dT
                          });
                          const dT = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }
                      }; Object.freeze(modules);
                      for (const TT in modules) Object.freeze(modules[TT]);