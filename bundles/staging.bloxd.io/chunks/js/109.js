export const id = 109;
export const ids = [109, 127];
export const modules = {
    7385: (YY, QY, bY) => {
        bY.r(QY), bY.d(QY, {
          default: () => kv
        });
        var lY = bY(64),
          HY = bY(1391),
          vY = bY.n(HY),
          qY = bY(1970),
          BY = bY(1976),
          VY = bY(16),
          yY = bY(84),
          pY = bY(7387),
          ZY = bY(7399),
          fY = bY(7402),
          CY = bY(5126),
          oY = bY(1418);
        const FY = "/textures/docs/icons";

        function xY(YY) {
          let {
            name: QY,
            isTinted: bY,
            className: lY,
            style: HY
          } = YY;
          const qY = `${FY}/${QY}.png`;
          return bY ? (0, oY.jsxs)("span", {
            className: vY()("DocsPixelIcon", "Tinted", lY),
            "aria-hidden": "true",
            style: HY,
            children: [(0, oY.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${qY}")`,
                WebkitMaskImage: `url("${qY}")`
              }
            }), (0, oY.jsx)("img", {
              src: qY,
              alt: ""
            })]
          }) : (0, oY.jsx)("img", {
            className: vY()("DocsPixelIcon", lY),
            src: qY,
            alt: "",
            "aria-hidden": "true",
            style: HY
          })
        }
        const KY = 1500;

        function eY() {
          const [YY, QY] = (0, lY.useState)(null);
          (0, lY.useEffect)((() => {
            if (null === YY) return;
            const bY = setTimeout((() => {
              QY(null)
            }), KY);
            return () => {
              clearTimeout(bY)
            }
          }), [YY]);
          return [YY, YY => {
            (0, CY.k)(YY).then((() => {
              QY({
                text: YY,
                failed: !1
              })
            }), (bY => {
              console.error("Could not copy to the clipboard", bY), QY({
                text: YY,
                failed: !0
              })
            }))
          }]
        }

        function DY(YY) {
          let {
            text: QY,
            label: bY,
            className: lY
          } = YY;
          const [HY, qY] = eY(), BY = !1 === (null === HY || void 0 === HY ? void 0 : HY.failed);
          return (0, oY.jsxs)("button", {
            type: "button",
            className: vY()("DocsCopyButton", lY, {
              Copied: BY
            }),
            title: "Copy to clipboard",
            "aria-label": bY ? void 0 : `Copy ${QY}`,
            onClick: YY => {
              YY.stopPropagation(), qY(QY)
            },
            children: [(0, oY.jsx)(xY, {
              name: BY ? "check" : "copy"
            }), bY && (0, oY.jsx)("span", {
              children: BY ? "Copied" : null !== HY && void 0 !== HY && HY.failed ? "Copy failed" : bY
            })]
          })
        }
        pY.e.registerLanguage("javascript", ZY.c), pY.e.registerLanguage("typescript", fY.d);
        const GY = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          AY = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          LY = 24;

        function mY(YY) {
          let {
            code: QY,
            lang: bY,
            compact: HY = !1
          } = YY;
          const qY = (0, lY.useMemo)((() => function(YY, QY) {
              const bY = GY[QY];
              return bY ? pY.e.highlight(YY, {
                language: bY
              }).value : YY.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(QY, bY)), [QY, bY]),
            BY = QY.split("\n").length,
            VY = !HY && BY > LY + 6,
            [yY, ZY] = (0, lY.useState)(!1),
            fY = GY[bY];
          return (0, oY.jsxs)("div", {
            className: vY()("DocsCodeBlock", {
              Compact: HY,
              Collapsed: VY && !yY
            }),
            children: [!HY && (0, oY.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, oY.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: fY ? AY[fY] : "Text"
              }), (0, oY.jsx)(DY, {
                text: QY,
                label: "Copy"
              })]
            }), (0, oY.jsx)("pre", {
              children: (0, oY.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: qY
                }
              })
            }), VY && (0, oY.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": yY,
              onClick: () => {
                ZY(!yY)
              },
              children: [(0, oY.jsx)(xY, {
                name: yY ? "chevron-up" : "chevron-down"
              }), yY ? "Show less" : `Show all ${BY} lines`]
            })]
          })
        }
        var PY = bY(7422);
        var rY = bY(7408);
        const jY = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function cY(YY) {
          const QY = new Map;
          let bY, lY = [],
            HY = !1;
          const vY = () => {
            bY && QY.set(bY.name, bY.lines.join("\n").trimEnd())
          };
          for (const qY of YY.split("\n")) {
            const YY = qY.match(jY);
            HY || qY.startsWith("/*") ? (HY || (vY(), bY = void 0), lY.push(qY), HY = !qY.includes("*/")) : YY ? (vY(), bY = {
              name: YY[1],
              lines: [...lY, qY]
            }, lY = []) : bY && (qY.startsWith(" ") || qY.startsWith("\t") || /^[}\])|]/.test(qY)) ? bY.lines.push(qY) : bY && "" !== qY.trim() && (vY(), bY = void 0)
          }
          return vY(), QY
        }

        function hY(YY) {
          return "methods" === YY || "callbacks" === YY || "settings" === YY
        }
        const wY = {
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
              setterSnippet: (YY, QY) => `api.setClientOption(playerId, "${YY}", ${QY})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (YY, QY) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${YY}", ${QY})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (YY, QY) => `api.setMobSetting(mobId, "${YY}", ${QY})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (YY, QY) => `api.setVehicleSetting(vehicleId, "${YY}", ${QY})`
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
          dY = {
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

        function gY(YY) {
          return YY.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function zY(YY) {
          let QY = !1;
          return YY.split("\n").map((YY => (YY.startsWith("```") && (QY = !QY), !QY && /^#{3,} /.test(YY) ? YY.slice(1) : YY))).join("\n")
        }

        function iY(YY) {
          return "readme" === YY ? "getting-started" : gY(YY)
        }
        const uY = "## Glossary of Referenced Types";
        const OY = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...rY.d.flatMap((YY => {
            const QY = {
              id: YY.id,
              slug: iY(YY.id),
              title: YY.title,
              markdown: YY.content,
              ...wY[YY.id]
            };
            if ("readme" === YY.id) return function(YY) {
              const QY = YY.markdown.indexOf(uY),
                bY = YY.markdown.indexOf("\n```", QY),
                lY = YY.markdown.indexOf("\n```", bY + 1);
              if (-1 === QY || -1 === bY || -1 === lY) throw new Error(`Getting started has no "${uY}" section with a code block`);
              const HY = YY.markdown.slice(QY + 31, bY).trim(),
                vY = [...cY(YY.markdown.slice(YY.markdown.indexOf("\n", bY + 1) + 1, lY))].map((YY => {
                  let [QY, bY] = YY;
                  return `## ${QY}\n\n\`\`\`ts\n${bY}\n\`\`\`\n`
                })),
                qY = YY.markdown.slice(YY.markdown.indexOf("\n", lY + 1) + 1);
              return [{
                ...YY,
                markdown: `${YY.markdown.slice(0,QY)}${qY}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${HY}\n\n${vY.join("\n")}`
              }]
            }(QY);
            if ("howTo" === YY.id) {
              const {
                parent: YY,
                guides: bY
              } = function(YY) {
                const [QY, ...bY] = YY.markdown.split(/^(?=## )/m), lY = [QY], HY = [];
                for (const qY of bY) {
                  var vY;
                  const QY = qY.indexOf("\n"),
                    bY = qY.slice(3, QY).trim(),
                    BY = qY.slice(QY + 1);
                  if (!BY.includes("```")) {
                    lY.push(qY);
                    continue
                  }
                  const VY = null !== (vY = dY[bY]) && void 0 !== vY ? vY : {
                    icon: "lightbulb",
                    summary: `How to use ${bY.toLowerCase()} in World Code.`
                  };
                  HY.push({
                    id: `${YY.id}${bY.split(/[^A-Za-z0-9]+/).map((YY=>YY.charAt(0).toUpperCase()+YY.slice(1))).join("")}`,
                    slug: `${YY.slug}-${gY(bY)}`,
                    title: bY,
                    layout: "article",
                    sourceAnchor: (0, PY.q)(bY),
                    markdown: `# ${bY}\n\n${zY(BY)}`,
                    ...VY
                  })
                }
                return {
                  parent: {
                    ...YY,
                    markdown: lY.join(""),
                    childPageIds: HY.map((YY => YY.id))
                  },
                  guides: HY
                }
              }(QY);
              return [YY, ...bY]
            }
            return [QY]
          }))],
          WY = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...OY.filter((YY => void 0 !== YY.sourceAnchor)).map((YY => YY.id))]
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

        function tY(YY) {
          return OY.find((QY => QY.id === YY))
        }
        const EY = new Map;

        function UY(YY) {
          let QY = EY.get(YY.id);
          return QY || (QY = (0, PY.w)(YY.markdown, "changelog" === YY.layout ? 3 : 2), EY.set(YY.id, QY)), QY
        }

        function NY(YY, QY) {
          return UY(YY).sections.some((YY => YY.heading.anchor === QY || YY.blocks.some((YY => "heading" === YY.kind && YY.anchor === QY))))
        }

        function IY(YY) {
          const [QY, ...bY] = YY.replace(/^#/, "").split("-"), lY = OY.find((YY => YY.id === QY));
          if (!lY) return null;
          const HY = bY.length > 0 ? (0, PY.q)(bY.join("-")) : "";
          for (const qY of null !== (vY = lY.childPageIds) && void 0 !== vY ? vY : []) {
            var vY;
            const YY = tY(qY);
            if (YY.sourceAnchor === HY) return {
              page: YY,
              anchor: ""
            };
            if (NY(YY, HY)) return {
              page: YY,
              anchor: HY
            }
          }
          return {
            page: lY,
            anchor: HY
          }
        }
        const sY = {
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

        function nY(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const lY = QY.slug ? `${YY}/${QY.slug}` : YY;
          return bY ? `${lY}#${bY}` : lY
        }
        var MY = bY(7430);
        const aY = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          XY = new Set(["GameApi", "Console", "_TypeOf"]),
          TY = 4;

        function RY(YY) {
          let QY = YY.length;
          for (; QY > 0 && "" === YY[QY - 1].trim();) QY--;
          return YY.slice(0, QY)
        }

        function SY(YY) {
          var QY;
          const bY = RY(YY);
          if (null === (QY = bY.at(-1)) || void 0 === QY || !QY.trimEnd().endsWith("*/")) return {
            lines: bY,
            doc: ""
          };
          const lY = bY.findLastIndex((YY => YY.startsWith("/**")));
          return -1 === lY ? {
            lines: bY,
            doc: ""
          } : {
            lines: RY(bY.slice(0, lY)),
            doc: bY.slice(lY).join("\n")
          }
        }

        function JY(YY) {
          var QY;
          const bY = YY.split("\n"),
            lY = bY.flatMap(((YY, QY) => aY.test(YY) ? [QY] : []));
          let HY = SY(bY.slice(0, null !== (QY = lY[0]) && void 0 !== QY ? QY : bY.length)).doc;
          return lY.map(((YY, QY) => {
            var vY;
            const qY = SY(bY.slice(YY, null !== (vY = lY[QY + 1]) && void 0 !== vY ? vY : bY.length)),
              BY = {
                name: bY[YY].match(aY)[1],
                doc: HY,
                lines: qY.lines
              };
            return HY = qY.doc, BY
          }))
        }

        function kY(YY) {
          var QY;
          const bY = YY.match(/^readonly \[([\s\S]*)\]$/);
          return bY ? null !== (QY = bY[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== QY ? QY : [] : null
        }

        function YQ(YY) {
          if (!YY.startsWith("{") || !YY.endsWith("}")) return null;
          const QY = {
              keys: [],
              values: []
            },
            bY = YY => {
              const bY = YY.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              bY && (QY.keys.push(bY[1].startsWith('"') ? bY[1] : `"${bY[1]}"`), QY.values.push(bY[2].trim()))
            };
          let lY = 0,
            HY = "";
          for (const vY of YY.slice(1, -1)) "{[(".includes(vY) ? lY++ : "}])".includes(vY) && lY--, ";" === vY && 0 === lY ? (bY(HY), HY = "") : HY += vY;
          return bY(HY), QY
        }

        function QQ(YY) {
          return YY.length > TY ? `\n\t| ${YY.join("\n\t| ")}` : YY.join(" | ")
        }

        function bQ(YY, QY) {
          const bY = function(YY, QY) {
            return YY.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((YY, bY) => {
              var lY;
              const HY = null === (lY = QY.get(bY)) || void 0 === lY ? void 0 : lY.object;
              return HY ? QQ(HY.values) : YY
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((YY, bY) => {
              var lY, HY;
              const vY = null === (lY = QY.get(bY)) || void 0 === lY || null === (HY = lY.object) || void 0 === HY ? void 0 : HY.values.map(kY);
              return null !== vY && void 0 !== vY && vY.every((YY => null !== YY)) ? QQ([...new Set(vY.flat())]) : YY
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((YY, bY) => {
              var lY;
              const HY = null === (lY = QY.get(bY)) || void 0 === lY ? void 0 : lY.members;
              return HY ? QQ(HY) : YY
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((YY, bY) => {
              var lY;
              const HY = null === (lY = QY.get(bY)) || void 0 === lY ? void 0 : lY.object;
              return HY ? QQ(HY.keys) : YY
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((YY, bY) => {
              var lY, HY;
              return null !== (lY = null === (HY = QY.get(bY)) || void 0 === HY ? void 0 : HY.text) && void 0 !== lY ? lY : YY
            }))
          }(YY.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), QY);
          return [YY.doc, bY].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function lQ(YY) {
          const QY = JY(YY),
            bY = function(YY) {
              const QY = new Map,
                bY = YY.find((YY => "_TypeOf" === YY.name));
              let lY = null;
              const HY = () => {
                if (lY) {
                  const YY = lY.lines.join("\n");
                  QY.set(lY.name, {
                    text: YY,
                    members: kY(YY),
                    object: YQ(YY)
                  })
                }
              };
              for (const vY of bY.lines.slice(1, -1)) {
                const YY = vY.match(/^\t([\w$]+): (.+)$/);
                YY ? (HY(), lY = {
                  name: YY[1],
                  lines: [YY[2]]
                }) : lY && lY.lines.push(vY.replace(/^\t/, ""))
              }
              return HY(), QY
            }(QY),
            lY = new Map;
          for (const HY of QY) XY.has(HY.name) || lY.has(HY.name) || lY.set(HY.name, bQ(HY, bY));
          return lY
        }
        let HQ, vQ, qQ;

        function BQ() {
          return vQ ??= function(YY) {
            const QY = JY(YY).find((YY => "GameApi" === YY.name)),
              bY = new Map,
              lY = QY.lines;
            for (let vY = 0; vY < lY.length; vY++) {
              var HY;
              if (!lY[vY].trimStart().startsWith("/**")) continue;
              const YY = vY;
              for (; vY < lY.length && !lY[vY].includes("*/");) vY++;
              const QY = null === (HY = lY[vY + 1]) || void 0 === HY ? void 0 : HY.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!QY) continue;
              let qY = null;
              const BY = [];
              let VY = "description",
                yY = !1;
              for (const bY of lY.slice(YY, vY + 1).join("\n").split("\n").map((YY => YY.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const YY = bY.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                YY ? (qY = YY[1].trim(), VY = "deprecation") : bY.startsWith("@") ? (VY = "otherTag", yY = !0) : "" === bY.trim() ? yY || (VY = "description", BY.push(bY)) : "deprecation" !== VY || /^[A-Z]/.test(bY.trim()) ? "otherTag" !== VY && (VY = "description", BY.push(bY)) : qY = `${qY} ${bY.trim()}`.trim()
              }
              bY.set(QY[1], {
                deprecation: qY,
                description: BY.join("\n").trim()
              })
            }
            return bY
          }(MY.default), vQ
        }

        function VQ() {
          if (!qQ) {
            qQ = new Map;
            for (const YY of OY) {
              const QY = (0, PY.u)(UY(YY)).flatMap((YY => YY.blocks));
              for (const YY of (0, PY.i)(QY))
                if ("ts" === YY.lang || "typescript" === YY.lang)
                  for (const [QY, bY] of cY(YY.code)) qQ.set(QY, bY)
            }
            for (const [YY, QY] of(HQ ??= lQ(MY.default), HQ)) qQ.has(YY) || qQ.set(YY, QY)
          }
          return qQ
        }
        const yQ = {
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
        let pQ;

        function ZQ() {
          if (!pQ) {
            pQ = new Map;
            for (const YY of OY)
              if (hY(YY.layout))
                for (const QY of UY(YY).sections) pQ.has(QY.heading.text) || pQ.set(QY.heading.text, {
                  pageId: YY.id,
                  anchor: QY.heading.anchor
                })
          }
          return pQ
        }

        function fQ(YY) {
          const QY = YY.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return QY ? ZQ().get(QY[1]) : void 0
        }
        var CQ = bY(1612);
        const oQ = (0, lY.createContext)("/docs"),
          FQ = (0, lY.createContext)(null),
          xQ = (0, lY.createContext)(!1),
          KQ = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function eQ(YY) {
          const QY = YY.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return QY ? QY[1] : null
        }

        function DQ(YY) {
          let {
            colour: QY
          } = YY;
          return (0, oY.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: QY
            },
            "aria-hidden": "true"
          })
        }

        function GQ(YY) {
          const QY = [];
          let bY = 0;
          for (const lY of YY.matchAll(KQ)) QY.push(YY.slice(bY, lY.index), (0, oY.jsx)(DQ, {
            colour: lY[0]
          }), lY[0]), bY = lY.index + lY[0].length;
          return QY.push(YY.slice(bY)), QY
        }

        function AQ(YY) {
          let {
            href: QY,
            children: bY
          } = YY;
          const HY = (0, lY.useContext)(oQ);
          if (QY.startsWith("#")) {
            const YY = IY(QY);
            if (YY) return (0, oY.jsx)(qY.c, {
              to: nY(HY, YY.page, YY.anchor),
              children: (0, oY.jsx)(xQ.Provider, {
                value: !0,
                children: bY
              })
            })
          }
          return (0, oY.jsx)("a", {
            href: QY,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, oY.jsx)(xQ.Provider, {
              value: !0,
              children: bY
            })
          })
        }

        function LQ(YY) {
          let {
            code: QY
          } = YY;
          const bY = (0, lY.useContext)(oQ);
          if ((0, lY.useContext)(xQ)) return (0, oY.jsx)("code", {
            className: "DocsInlineCode",
            children: QY
          });
          if (VQ().has(QY)) return (0, oY.jsx)(jQ, {
            type: QY
          });
          const HY = fQ(QY);
          if (HY) return (0, oY.jsx)(qY.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: nY(bY, tY(HY.pageId), HY.anchor),
            children: QY
          });
          const vY = eQ(QY);
          return (0, oY.jsxs)("code", {
            className: "DocsInlineCode",
            children: [vY && (0, oY.jsx)(DQ, {
              colour: vY
            }), QY]
          })
        }

        function mQ(YY) {
          let {
            text: QY
          } = YY;
          const bY = [];
          let HY = 0;
          for (const lY of QY.matchAll(PY.g)) {
            lY.index > HY && bY.push(...GQ(QY.slice(HY, lY.index)));
            const [, YY, vY, qY, BY, VY] = lY;
            YY ? bY.push((0, oY.jsx)(LQ, {
              code: (0, PY.l)(YY, vY)
            })) : qY ? bY.push((0, oY.jsx)("strong", {
              children: (0, oY.jsx)(mQ, {
                text: qY
              })
            })) : bY.push((0, oY.jsx)(AQ, {
              href: VY,
              children: (0, oY.jsx)(mQ, {
                text: BY
              })
            })), HY = lY.index + lY[0].length
          }
          return HY < QY.length && bY.push(...GQ(QY.slice(HY))), (0, oY.jsx)(oY.Fragment, {
            children: bY.map(((YY, QY) => (0, oY.jsx)(lY.Fragment, {
              children: YY
            }, QY)))
          })
        }
        const PQ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          rQ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function jQ(YY) {
          let {
            type: QY
          } = YY;
          const bY = VQ(),
            HY = [];
          for (const lY of QY.trim().matchAll(PQ)) {
            const [YY, QY, vY, qY, BY] = lY;
            QY ? HY.push((0, oY.jsx)("span", {
              className: "DocsTypeString",
              children: YY
            })) : vY && bY.has(vY) ? HY.push((0, oY.jsx)(dQ, {
              name: vY,
              definition: bY.get(vY)
            })) : vY ? HY.push((0, oY.jsx)("span", {
              className: rQ.has(vY) ? "DocsTypeKeyword" : "DocsTypeName",
              children: YY
            })) : qY ? HY.push((0, oY.jsx)("span", {
              className: "DocsTypeNumber",
              children: YY
            })) : BY ? HY.push(" ") : HY.push((0, oY.jsx)("span", {
              className: "DocsTypePunctuation",
              children: YY
            }))
          }
          return (0, oY.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: HY.map(((YY, QY) => (0, oY.jsx)(lY.Fragment, {
              children: YY
            }, QY)))
          })
        }
        const cQ = 480,
          hQ = 6;
        let wQ = 0;

        function dQ(YY) {
          let {
            name: QY,
            definition: bY
          } = YY;
          const HY = (0, lY.useContext)(oQ),
            vY = yQ[QY],
            BY = (0, lY.useRef)(null),
            VY = (0, lY.useRef)(null),
            pY = (0, lY.useRef)(null),
            [ZY, fY] = (0, lY.useState)(!1),
            [CY, FY] = (0, lY.useState)(null),
            KY = (0, lY.useRef)(),
            eY = (0, lY.useContext)(FQ),
            [DY] = (0, lY.useState)((() => "DocsTypePopover-" + wQ++)),
            GY = () => {
              clearTimeout(KY.current), fY(!0)
            },
            AY = () => {
              clearTimeout(KY.current), KY.current = setTimeout((() => {
                fY(!1)
              }), 120)
            };
          return (0, lY.useEffect)((() => {
            if (!ZY) return;
            const YY = YY => {
              if ("Escape" === YY.key) {
                var QY, bY;
                if (null !== (QY = VY.current) && void 0 !== QY && QY.contains(document.activeElement)) null === (bY = BY.current) || void 0 === bY || bY.focus();
                fY(!1)
              }
            };
            return document.addEventListener("keydown", YY), () => {
              document.removeEventListener("keydown", YY)
            }
          }), [ZY]), (0, lY.useEffect)((() => () => {
            clearTimeout(KY.current)
          }), []), (0, lY.useLayoutEffect)((() => {
            if (!ZY || !BY.current || !VY.current) return void FY(null);
            const YY = BY.current.getBoundingClientRect(),
              QY = VY.current.offsetHeight,
              bY = Math.min(cQ, window.innerWidth - 32),
              lY = Math.min(Math.max(16, YY.left), window.innerWidth - bY - 16),
              HY = YY.bottom + hQ + QY < window.innerHeight;
            FY({
              left: lY,
              top: HY ? YY.bottom + hQ : Math.max(16, YY.top - hQ - QY)
            })
          }), [ZY]), (0, oY.jsxs)(oY.Fragment, {
            children: [(0, oY.jsx)("button", {
              type: "button",
              ref: BY,
              className: "DocsTypeLink",
              "aria-expanded": ZY,
              "aria-describedby": ZY ? DY : void 0,
              onMouseEnter: GY,
              onMouseLeave: AY,
              onFocus: GY,
              onBlur: AY,
              onKeyDown: YY => {
                "Tab" === YY.key && !YY.shiftKey && pY.current && (YY.preventDefault(), pY.current.focus())
              },
              onClick: GY,
              children: QY
            }), ZY && (0, yY.createPortal)((0, oY.jsxs)("span", {
              ref: VY,
              id: DY,
              className: "DocsTypePopover",
              role: "tooltip",
              style: CY ? {
                left: CY.left,
                top: CY.top,
                maxWidth: cQ
              } : {
                visibility: "hidden"
              },
              onMouseEnter: GY,
              onMouseLeave: AY,
              onFocus: GY,
              onBlur: AY,
              children: [(0, oY.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, oY.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: QY
                }), vY && (0, oY.jsxs)(qY.c, {
                  ref: pY,
                  className: "DocsTypePopoverLink",
                  to: nY(HY, tY(vY)),
                  onClick: () => {
                    fY(!1)
                  },
                  onKeyDown: YY => {
                    if ("Tab" === YY.key) {
                      var QY;
                      if (YY.preventDefault(), YY.shiftKey || !BY.current || ! function(YY, QY) {
                          const bY = [...document.querySelectorAll(CQ.d)],
                            lY = bY.slice(bY.indexOf(YY) + 1).find((YY => YY.getClientRects().length > 0 && !(null !== QY && void 0 !== QY && QY.contains(YY))));
                          return null === lY || void 0 === lY || lY.focus(), void 0 !== lY
                        }(BY.current, VY.current)) null === (QY = BY.current) || void 0 === QY || QY.focus();
                      YY.shiftKey || fY(!1)
                    }
                  },
                  children: [tY(vY).title, (0, oY.jsx)(xY, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, oY.jsx)(mY, {
                lang: "ts",
                code: bY,
                compact: !0
              })]
            }), null !== eY && void 0 !== eY ? eY : document.body)]
          })
        }
        var gQ = bY(912),
          zQ = bY(7435),
          iQ = bY(7437),
          uQ = bY(7440);
        const OQ = {
          progressBar: {
            cb: 30,
            hb: .075,
            wb: 5,
            gb: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            zb: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            ub: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Ob: !0,
            scale: 3,
            rotation: 15,
            Wb: !1
          },
          gravityBar: {
            cb: 30,
            Eb: .25,
            Ub: 3,
            Nb: .8,
            gravity: 1,
            Ib: 1.5,
            sb: 8,
            nb: 4,
            gb: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            ab: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Tb: 5,
            Rb: 1200,
            Sb: .15,
            Jb: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var WQ = bY(438),
          tQ = bY(2525);

        function EQ(YY) {
          return YY.startsWith("fa-")
        }
        const UQ = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          NQ = {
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

        function IQ(YY) {
          return "string" === typeof YY ? "text" : "entityName" in YY || "translationKey" in YY ? "other" : (0, WQ.Hb)(YY) ? "progressBar" : (0, WQ.Db)(YY) ? "keyBinding" : "icon" in YY ? "icon" : "str" in YY && "string" === typeof YY.str ? "text" : "other"
        }
        const sQ = [{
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
          nQ = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...sQ],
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
                options: tQ.m
              },
              isRequired: !0
            }, ...sQ],
            other: []
          };

        function MQ(YY) {
          return "string" === typeof YY ? {
            str: YY
          } : YY
        }

        function aQ(YY, QY) {
          let bY = MQ(YY);
          for (const lY of QY) bY = bY && "object" === typeof bY ? bY[lY] : void 0;
          return bY
        }

        function XQ(YY, QY, bY) {
          const lY = (YY, HY) => {
            var vY;
            const qY = QY[HY],
              BY = {
                ...YY
              };
            if (HY === QY.length - 1) return void 0 === bY ? delete BY[qY] : BY[qY] = bY, BY;
            const VY = lY(null !== (vY = YY[qY]) && void 0 !== vY ? vY : {}, HY + 1);
            return 0 === Object.keys(VY).length ? delete BY[qY] : BY[qY] = VY, BY
          };
          return function(YY) {
            const QY = Object.keys(YY);
            return "string" === typeof YY.str && 1 === QY.length ? YY.str : YY
          }(lY(MQ(YY), 0))
        }

        function TQ(YY, QY) {
          const bY = IQ(YY),
            lY = nQ[bY].find((YY => YY.path.join(".") === QY.join("."))),
            HY = null !== lY && void 0 !== lY && lY.isRequired && "other" !== bY ? aQ(NQ[bY], QY) : void 0;
          return XQ(YY, QY, HY)
        }

        function RQ(YY) {
          switch (IQ(YY)) {
            case "text":
              return String(aQ(YY, ["str"]));
            case "icon":
              return String(aQ(YY, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(aQ(YY,["progress"])))}%`;
            case "keyBinding":
              return String(aQ(YY, ["action"]));
            case "other":
              return JSON.stringify(YY)
          }
        }
        const SQ = /^[A-Za-z_$][\w$]*$/;

        function JQ(YY) {
          if (Array.isArray(YY)) return `[${YY.map(JQ).join(", ")}]`;
          if (YY && "object" === typeof YY) {
            const QY = Object.entries(YY).map((YY => {
              let [QY, bY] = YY;
              return `${SQ.test(QY)?QY:JSON.stringify(QY)}: ${JQ(bY)}`
            }));
            return 0 === QY.length ? "{}" : `{ ${QY.join(", ")} }`
          }
          return JSON.stringify(YY)
        }

        function kQ(YY) {
          const QY = YY.map(JQ),
            bY = `[${QY.join(", ")}]`;
          return bY.length <= 60 ? bY : `[\n${QY.map((YY=>`    ${YY},`)).join("\n")}\n]`
        }
        const Yb = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Qb(YY) {
          let QY = "";
          for (let HY = 0; HY < YY.length; HY++) {
            const vY = YY[HY];
            if ("\\" === vY) {
              var bY;
              const lY = null !== (bY = YY[HY + 1]) && void 0 !== bY ? bY : "";
              QY += "'" === lY ? "'" : vY + lY, HY++
            } else if ('"' === vY) QY += '\\"';
            else {
              var lY;
              QY += null !== (lY = Yb[vY]) && void 0 !== lY ? lY : vY
            }
          }
          return `"${QY}"`
        }

        function bb(YY) {
          if ("string" === typeof YY) return !0;
          if (!YY || "object" !== typeof YY || Array.isArray(YY)) return !1;
          const QY = YY;
          return "ProgressBar" === QY.type ? "number" === typeof QY.progress : "StyledKeyBinding" === QY.type ? tQ.m.includes(QY.action) : "string" === typeof QY.icon || "string" === typeof QY.str || "string" === typeof QY.entityName || "string" === typeof QY.translationKey
        }

        function lb(YY) {
          let QY;
          try {
            QY = function(YY) {
              let QY = "",
                bY = "",
                lY = 0;
              const HY = () => {
                QY += bY.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), bY = ""
              };
              for (; lY < YY.length;) {
                const vY = YY.slice(lY).search(/["'`]|\/\//);
                if (-1 === vY) {
                  bY += YY.slice(lY);
                  break
                }
                bY += YY.slice(lY, lY + vY);
                const qY = lY + vY,
                  BY = YY[qY];
                if ("/" === BY) {
                  const QY = YY.indexOf("\n", qY);
                  lY = -1 === QY ? YY.length : QY;
                  continue
                }
                if (HY(), "`" === BY) throw new Error("Use quotes rather than template strings.");
                let VY = qY + 1;
                for (; VY < YY.length && YY[VY] !== BY;) VY += "\\" === YY[VY] ? 2 : 1;
                if (VY >= YY.length) throw new Error("A string is missing its closing quote.");
                const yY = YY.slice(qY + 1, VY);
                QY += Qb(yY), lY = VY + 1
              }
              return HY(), JSON.parse(QY)
            }(YY.trim())
          } catch (lY) {
            return {
              parts: null,
              error: lY instanceof SyntaxError ? "This isn't a valid array yet." : lY.message
            }
          }
          if (!Array.isArray(QY)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const bY = QY.findIndex((YY => !bb(YY)));
          return -1 !== bY ? {
            parts: null,
            error: `Part ${bY+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: QY,
            error: null
          }
        }
        const Hb = 1 / gQ.f.clientTicksPerSecond,
          vb = 700,
          qb = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Bb = {
            progressBar: OQ.progressBar.zb,
            timedClick: OQ.timedClick.icon,
            gravityBar: OQ.gravityBar.icon,
            precisionBar: OQ.precisionBar.icon,
            rhythmClick: OQ.rhythmClick.icon
          };

        function Vb(YY) {
          let {
            type: QY
          } = YY;
          const [bY, HY] = (0, lY.useState)("ready"), [qY, BY] = (0, lY.useState)(1), [VY, yY] = (0, lY.useState)(!0), pY = (0, lY.useRef)(null), ZY = (0, lY.useRef)(null), fY = (0, lY.useRef)(null), CY = (0, lY.useRef)(new Set), FY = (0, lY.useRef)(!1), KY = Bb[QY], eY = (0, lY.useMemo)((() => ({
            getState: () => {
              var YY, QY;
              return null !== (YY = null === (QY = fY.current) || void 0 === QY ? void 0 : QY.getState()) && void 0 !== YY ? YY : qb
            },
            onFrame: YY => (CY.current.add(YY), () => {
              CY.current.delete(YY)
            })
          })), []);
          (0, lY.useEffect)((() => {
            const YY = pY.current,
              QY = ZY.current;
            if (!YY || !QY) return;
            const bY = new ResizeObserver((() => {
              BY(YY.clientWidth / Math.max(1, QY.offsetWidth))
            }));
            return bY.observe(YY), () => {
              bY.disconnect()
            }
          }), []), (0, lY.useEffect)((() => {
            var YY;
            if ("playing" !== bY) return;
            let lY = !1;
            const vY = new uQ.e[QY](OQ[QY], (YY => {
              lY = !0, yY(!1), HY(YY ? "succeeded" : "failed")
            }), (() => {}));
            fY.current = vY;
            let qY = 0,
              BY = performance.now(),
              VY = requestAnimationFrame((function YY(QY) {
                for (qY += Math.min(.25, (QY - BY) / 1e3), BY = QY; qY >= Hb && !lY;) qY -= Hb, vY.handleTick(Hb);
                for (const bY of CY.current) bY();
                lY || (VY = requestAnimationFrame(YY))
              }));
            return null === (YY = pY.current) || void 0 === YY || YY.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(VY), vY.tearDown(), fY.current = null, FY.current = !1
            }
          }), [bY, QY]), (0, lY.useEffect)((() => {
            if (VY) return;
            const YY = setTimeout((() => {
              yY(!0)
            }), vb);
            return () => {
              clearTimeout(YY)
            }
          }), [VY]);
          const DY = YY => {
            var QY;
            "playing" === bY && FY.current !== YY && (FY.current = YY, null === (QY = fY.current) || void 0 === QY || QY.handleMouseInput(YY))
          };
          return (0, oY.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, oY.jsxs)("div", {
              ref: pY,
              className: vY()("DocsQteStage", {
                Playing: "playing" === bY
              }),
              tabIndex: "playing" === bY ? 0 : -1,
              role: "playing" === bY ? "button" : void 0,
              "aria-label": "playing" === bY ? `${QY} quick time event: click or press Space` : void 0,
              onPointerDown: YY => {
                0 === YY.button && DY(!0)
              },
              onPointerUp: () => {
                DY(!1)
              },
              onPointerLeave: () => {
                DY(!1)
              },
              onPointerCancel: () => {
                DY(!1)
              },
              onKeyDown: YY => {
                "playing" !== bY || " " !== YY.key && "Enter" !== YY.key || (YY.preventDefault(), DY(!0))
              },
              onKeyUp: YY => {
                "playing" !== bY || " " !== YY.key && "Enter" !== YY.key || DY(!1)
              },
              children: [(0, oY.jsx)("div", {
                ref: ZY,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${qY})`
                },
                children: "playing" === bY && (0, oY.jsx)(iQ.c.Provider, {
                  value: eY,
                  children: (0, oY.jsx)(zQ.e, {
                    qte: {
                      type: QY,
                      parameters: OQ[QY]
                    }
                  })
                })
              }), "playing" !== bY && (0, oY.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== bY && (0, oY.jsxs)("div", {
                  className: vY()("DocsQteResult", "succeeded" === bY ? "Succeeded" : "Failed"),
                  children: [(0, oY.jsx)(xY, {
                    name: "succeeded" === bY ? "check" : "cross",
                    isTinted: !0
                  }), (0, oY.jsx)("span", {
                    children: "succeeded" === bY ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, oY.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !VY,
                  onClick: () => {
                    HY("playing")
                  },
                  children: [(0, oY.jsx)(xY, {
                    name: "ready" === bY ? "play" : "replay"
                  }), (0, oY.jsx)("span", {
                    children: "ready" === bY ? `Try ${QY}` : "Play again"
                  })]
                })]
              })]
            }), KY && !EQ(KY) && (0, oY.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, oY.jsx)("code", {
                children: KY
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function yb(YY) {
          let {
            level: QY,
            text: bY,
            anchor: lY,
            className: HY
          } = YY;
          const qY = `h${Math.min(QY,6)}`;
          return (0, oY.jsxs)(qY, {
                id: lY,
                className: vY()("DocsHeading", HY),
                children: [(0, oY.jsx)(mQ, {
                      text: bY
                    }), (0, oY.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${lY}`,
                        "aria-label": `Link to ${bY.replace(/`/g,"")}`,children:"#"})]})}function pb(YY){let{items:QY,ordered:bY}=YY;const lY=bY?"ol":"ul";return(0,oY.jsx)(lY,{className:"DocsList",children:QY.map(((YY,QY)=>(0,oY.jsxs)("li",{children:[(0,oY.jsx)(mQ,{text:YY.text}),YY.children.length>0&&(0,oY.jsx)(pb,{items:YY.children,ordered:bY})]},QY)))})}function Zb(YY){const QY=YY[0],bY="paragraph"===(null===QY||void 0===QY?void 0:QY.kind)?QY.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(bY)?"warning":/^\*\*(tip|prefer)/.test(bY)?"tip":"note"}function fb(YY){let{block:QY}=YY;switch(QY.kind){case"heading":return(0,oY.jsx)(yb,{level:QY.level,text:QY.text,anchor:QY.anchor});case"paragraph":return(0,oY.jsx)("p",{children:(0,oY.jsx)(mQ,{text:QY.text})});case"code":{const YY="ts"===QY.lang?function(YY){const QY=YY.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return QY&&Object.hasOwn(OQ,QY[1])?QY[1]:null}(QY.code):null;return(0,oY.jsxs)(oY.Fragment,{children:[(0,oY.jsx)(mY,{code:QY.code,lang:QY.lang}),YY&&(0,oY.jsx)(Vb,{type:YY})]})}case"table":return(0,oY.jsx)("div",{className:"DocsTableScroll",children:(0,oY.jsxs)("table",{className:"DocsTable",children:[(0,oY.jsx)("thead",{children:(0,oY.jsx)("tr",{children:QY.header.map(((YY,QY)=>(0,oY.jsx)("th",{children:(0,oY.jsx)(mQ,{text:YY})},QY)))})}),(0,oY.jsx)("tbody",{children:QY.rows.map(((YY,QY)=>(0,oY.jsx)("tr",{children:YY.map(((YY,QY)=>(0,oY.jsx)("td",{children:(0,oY.jsx)(mQ,{text:YY})},QY)))},QY)))})]})});case"list":return(0,oY.jsx)(pb,{items:QY.items,ordered:QY.ordered});case"quote":return(0,oY.jsx)("aside",{className:vY()("DocsCallout",Zb(QY.blocks)),children:(0,oY.jsx)(Cb,{blocks:QY.blocks})});case"rule":return(0,oY.jsx)("hr",{className:"DocsRule"})}}function Cb(YY){let{blocks:QY}=YY;return(0,oY.jsx)(oY.Fragment,{children:QY.map(((YY,QY)=>(0,oY.jsx)(fb,{block:YY},QY)))})}var ob=bY(7411),Fb=bY(7419);function xb(YY){return"blocks"===YY||"items"===YY}const Kb=new Map;function eb(YY){let QY=Kb.get(YY);return QY||(QY=function(YY){const QY={entries:[],legend:[],notes:[],examples:[]};let bY=!1;for(const vY of YY.split(/\r?\n/).slice(1)){if(vY.startsWith("#")){const YY=vY.replace(/^# ?/,""),lY=YY.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);lY?QY.legend.push({code:lY[1],meaning:lY[2],usage:lY[3].trim()}):/^Examples:/.test(YY.trim())?bY=!0:bY&&YY.trim()?QY.examples.push(YY.trim()):YY.trim()&&!/^\s/.test(YY)&&QY.notes.push(YY.trim());continue}const YY=vY.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var lY,HY;YY&&QY.entries.push({name:YY[1],variants:null!==(lY=null===(HY=YY[2])||void 0===HY?void 0:HY.split(","))&&void 0!==lY?lY:[]})}return QY}("blocks"===YY?ob:Fb),Kb.set(YY,QY)),QY}function Db(YY){let{className:QY,value:bY,placeholder:lY,label:HY,onChange:vY,count:qY,children:BY}=YY;return(0,oY.jsxs)("div",{className:QY,children:[(0,oY.jsx)(xY,{name:"magnifying-glass"}),(0,oY.jsx)("input",{type:"search",value:bY,placeholder:lY,"aria-label":HY,onChange:YY=>{vY(YY.target.value)}}),BY,qY&&(0,oY.jsxs)("span",{className:"DocsFilterCount",children:[qY.visible," of ",qY.total]})]})}var Gb=bY(1813);function Ab(YY){const QY=YY.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return QY?QY[2]:null}function Lb(YY){return"paragraph"===YY.kind&&""===YY.text.trim()}function mb(YY){const QY={name:YY.heading.text,description:[],params:[],returns:null};let bY="description";for(const HY of YY.blocks)if(!Lb(HY))if("heading"===HY.kind&&/^Parameters:?$/.test(HY.text))bY="params";else if("heading"===HY.kind&&/^Returns:?$/.test(HY.text))bY="returns",QY.returns={type:"",description:[]};else if("params"!==bY||"table"!==HY.kind){if("returns"===bY&&"paragraph"===HY.kind&&""===QY.returns.type){const YY=Ab(HY.text);if(null!==YY){QY.returns.type=YY.replaceAll("\\|","|");continue}}"returns"===bY?QY.returns.description.push(HY):QY.description.push(HY)}else for(const[YY,bY,vY]of HY.rows){var lY;QY.params.push({name:YY,type:null!==(lY=Ab(bY))&&void 0!==lY?lY:bY,description:null!==vY&&void 0!==vY?vY:""})}return QY}const Pb=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function rb(YY){return YY.filter((YY=>!Lb(YY)))}const jb=/^[\w][\w .'&!:()-]*$/,cb=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function hb(YY){var QY;if("code"===YY.kind&&"text"===YY.lang){const QY=YY.code.split("\n").map((YY=>YY.trim())).filter(Boolean);return QY.length>0&&QY.every((YY=>jb.test(YY)))?QY.map((YY=>({name:YY}))):null}return"paragraph"===YY.kind&&cb.test(YY.text.trim())?[...YY.text.matchAll(/`([ ^ `]+)` / g)].flatMap((YY => YY[1].split(/,\s*/).map((YY => ({
                              name: YY.trim()
                            }))))): "table" === YY.kind && null !== (QY = YY.header[0]) && void 0 !== QY && QY.startsWith("Song") ? YY.rows.map((YY => {
                              let [QY, bY] = YY;
                              return {
                                name: QY.replace(/`/g, ""),
                                caption: bY
                              }
                            })) : null
                          }

                          function wb(YY) {
                            const QY = [];
                            for (const bY of YY) {
                              const YY = hb(bY),
                                lY = QY.at(-1),
                                HY = "table" === bY.kind;
                              YY ? "names" === (null === lY || void 0 === lY ? void 0 : lY.kind) && lY.isSongs === HY ? lY.names.push(...YY) : QY.push({
                                kind: "names",
                                names: YY,
                                isSongs: HY
                              }) : QY.push({
                                kind: "block",
                                block: bY
                              })
                            }
                            return QY
                          }
                          const db = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function gb(YY, QY) {
                            return `${db[YY]}-${(0,PY.q)(QY)}`
                          }
                          const zb = new WeakMap;

                          function ib(YY, QY, bY) {
                            let lY = zb.get(QY);
                            if (!lY) {
                              lY = new Map;
                              const bY = new Set;
                              for (const HY of (0, PY.u)(QY)) {
                                const QY = wb(rb(HY.blocks)).map((QY => {
                                  if ("block" === QY.kind) return QY;
                                  return {
                                    kind: "names",
                                    names: QY.names.map((QY => {
                                      var lY, vY;
                                      const qY = gb(YY, QY.name);
                                      let BY = qY;
                                      for (let YY = 2; bY.has(BY); YY++) BY = `${qY}-${YY}`;
                                      return bY.add(BY), {
                                        ...QY,
                                        anchor: BY,
                                        heading: null !== (lY = null === (vY = HY.heading) || void 0 === vY ? void 0 : vY.text) && void 0 !== lY ? lY : ""
                                      }
                                    })),
                                    isSongs: QY.isSongs
                                  }
                                }));
                                lY.set(HY.blocks, QY)
                              }
                              zb.set(QY, lY)
                            }
                            const HY = lY.get(bY);
                            if (!HY) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return HY
                          }
                          const ub = "/textures/docs/skinPreviews",
                            Ob = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Wb = bY(3837),
                            tb = bY(3848);

                          function Eb(YY) {
                            return Object.hasOwn(Wb.f, YY) ? Wb.f[YY] : null
                          }
                          const Ub = {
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
                            blendMode: tb.g.Standard
                          };

                          function Nb(YY, QY, bY) {
                            return QY + (bY - QY) * YY()
                          }

                          function Ib(YY, QY, bY) {
                            return YY + (QY - YY) * bY
                          }

                          function sb(YY) {
                            return YY.length > 0 && "timeFraction" in YY[0]
                          }

                          function nb(YY, QY) {
                            if (0 === YY.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!sb(YY.colorGradients)) {
                              const bY = YY.colorGradients,
                                {
                                  color: lY
                                } = bY[Math.floor(QY() * bY.length) % bY.length];
                              return [{
                                at: 0,
                                colour: [lY[0] / 255, lY[1] / 255, lY[2] / 255, 1]
                              }]
                            }
                            return [...YY.colorGradients].sort(((YY, QY) => YY.timeFraction - QY.timeFraction)).map((YY => {
                              var bY, lY, HY;
                              const vY = YY.minColor,
                                qY = null !== (bY = YY.maxColor) && void 0 !== bY ? bY : vY,
                                BY = QY(),
                                VY = [Ib(vY[0], qY[0], BY) / 255, Ib(vY[1], qY[1], BY) / 255, Ib(vY[2], qY[2], BY) / 255, Ib(null !== (lY = vY[3]) && void 0 !== lY ? lY : 1, null !== (HY = qY[3]) && void 0 !== HY ? HY : 1, BY)];
                              return {
                                at: YY.timeFraction,
                                colour: VY
                              }
                            }))
                          }

                          function Mb(YY, QY, bY, lY) {
                            const HY = Nb(lY, YY.minEmitPower, YY.maxEmitPower),
                              vY = QY => Nb(lY, Math.min(YY.dir1[QY], YY.dir2[QY]), Math.max(YY.dir1[QY], YY.dir2[QY])) * HY,
                              qY = [...YY.velocityGradients].sort(((YY, QY) => YY.timeFraction - QY.timeFraction)).map((YY => ({
                                at: YY.timeFraction,
                                factor: Nb(lY, YY.factor, YY.factor2)
                              })));
                            return {
                              pos: [Nb(lY, QY[0], bY[0]), Nb(lY, QY[1], bY[1]), Nb(lY, QY[2], bY[2])],
                              dir: [vY(0), vY(1), vY(2)],
                              age: 0,
                              life: Nb(lY, YY.minLifeTime, YY.maxLifeTime),
                              size: Nb(lY, YY.minSize, YY.maxSize),
                              colours: nb(YY, lY),
                              velocityFactors: qY
                            }
                          }

                          function ab(YY, QY, bY, lY) {
                            if (QY < YY[0].at) return bY(Math.min(1, YY.length - 1));
                            for (let HY = 0; HY < YY.length - 1; HY++)
                              if (QY <= YY[HY + 1].at) {
                                const vY = YY[HY + 1].at - YY[HY].at;
                                return lY(bY(HY), bY(HY + 1), vY > 0 ? (QY - YY[HY].at) / vY : 1)
                              } return bY(YY.length - 1)
                          }

                          function Xb(YY) {
                            return ab(YY.colours, YY.age / YY.life, (QY => YY.colours[QY].colour), ((YY, QY, bY) => [Ib(YY[0], QY[0], bY), Ib(YY[1], QY[1], bY), Ib(YY[2], QY[2], bY), Ib(YY[3], QY[3], bY)]))
                          }

                          function Tb(YY, QY, bY) {
                            if (YY.age += bY, YY.age >= YY.life) return !1;
                            const lY = function(YY) {
                              return 0 === YY.velocityFactors.length ? 1 : ab(YY.velocityFactors, YY.age / YY.life, (QY => YY.velocityFactors[QY].factor), Ib)
                            }(YY) * bY;
                            for (let vY = 0; vY < 3; vY++) {
                              var HY;
                              YY.pos[vY] += YY.dir[vY] * lY, YY.dir[vY] += (null !== (HY = QY[vY]) && void 0 !== HY ? HY : 0) * bY
                            }
                            return !0
                          }

                          function Rb(YY) {
                            return String(Math.round(1e6 * YY) / 1e6)
                          }

                          function Sb(YY) {
                            return `[${YY.map(Rb).join(", ")}]`
                          }

                          function Jb(YY, QY) {
                            const bY = `${QY}    `;
                            return `[\n${(sb(YY)?YY.map((YY=>{const QY=[`${bY}    timeFraction: ${Rb(YY.timeFraction)},`,`${bY}    minColor: ${Sb(YY.minColor)},`];return YY.maxColor&&QY.push(`${bY}    maxColor: ${Sb(YY.maxColor)},`),`${bY}{\n${QY.join("\n")}\n${bY}},`})):YY.map((YY=>`
                            $ {
                              bY
                            } {
                              color: $ {
                                Sb(YY.color)
                              }
                            }, `))).join("\n")}\n${QY}]`
                          }
                          const kb = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Yl = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Ql = .6;

                          function bl(YY, QY) {
                            return `${QY?"song":"sound"}:${YY}`
                          }
                          let ll = {
                              track: null,
                              volume: Ql
                            },
                            Hl = null,
                            vl = 0,
                            ql = 0;
                          const Bl = new Set;

                          function Vl(YY) {
                            ll = {
                              ...ll,
                              ...YY
                            }, Bl.forEach((YY => {
                              YY()
                            }))
                          }

                          function yl(YY) {
                            ll.track && Vl({
                              track: {
                                ...ll.track,
                                ...YY
                              }
                            })
                          }

                          function pl(YY) {
                            const [QY, bY] = (0, lY.useState)((() => YY(ll))), HY = (0, lY.useRef)(YY);
                            return HY.current = YY, (0, lY.useEffect)((() => {
                              const YY = () => {
                                bY((() => HY.current(ll)))
                              };
                              return Bl.add(YY), YY(), () => {
                                Bl.delete(YY)
                              }
                            }), []), QY
                          }

                          function Zl() {
                            vl++;
                            const YY = Hl;
                            Hl = null, null === YY || void 0 === YY || YY.stop()
                          }

                          function fl(YY, QY) {
                            let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Zl();
                            const HY = vl,
                              {
                                track: vY
                              } = ll,
                              qY = vY && vY.name === YY && vY.isSong === QY ? vY.duration : 0;
                            ql = lY, Vl({
                              track: {
                                name: YY,
                                isSong: QY,
                                status: "loading",
                                duration: qY
                              }
                            }), Promise.all([bY.e(241), bY.e(318)]).then((() => bY(42366))).then((bY => {
                              let {
                                playDocsSound: vY
                              } = bY;
                              HY === vl && (Hl = vY(YY, QY, ll.volume, lY, {
                                onPlay: YY => {
                                  HY === vl && yl({
                                    status: "playing",
                                    duration: YY
                                  })
                                },
                                onEnd: YY => {
                                  var QY, bY;
                                  HY === vl && (Hl = null, YY ? Vl({
                                    track: null
                                  }) : (ql = null !== (QY = null === (bY = ll.track) || void 0 === bY ? void 0 : bY.duration) && void 0 !== QY ? QY : 0, yl({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((QY => {
                              console.error(`Could not play docs sound ${YY}`, QY), HY === vl && Vl({
                                track: null
                              })
                            }))
                          }

                          function Cl() {
                            const {
                              track: YY
                            } = ll;
                            if (!YY) return;
                            if ("playing" === YY.status && Hl) return ql = Hl.PD(), Hl.pause(), void yl({
                              status: "paused"
                            });
                            if ("loading" === YY.status) return Zl(), void yl({
                              status: "paused"
                            });
                            if (Hl) return void Hl.resume();
                            const QY = YY.duration > 0 && ql >= YY.duration - .05;
                            fl(YY.name, YY.isSong, QY ? 0 : ql)
                          }

                          function ol() {
                            var YY;
                            return Hl && "playing" === (null === (YY = ll.track) || void 0 === YY ? void 0 : YY.status) ? Hl.PD() : ql
                          }

                          function Fl(YY) {
                            var QY;
                            null === (QY = Hl) || void 0 === QY || QY.setVolume(YY), Vl({
                              volume: YY
                            })
                          }

                          function xl() {
                            Zl(), ql = 0, Vl({
                              track: null
                            })
                          }
                          const Kl = (0, lY.createContext)(null);
                          let el = null;

                          function Dl() {
                            const [YY, QY] = (0, lY.useState)(null);
                            return (0, lY.useEffect)((() => {
                              let YY = !1;
                              return el ??= Promise.all([bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(247), bY.e(40), bY.e(317)]).then((() => bY(42319))), el.then((bY => {
                                YY || QY(bY)
                              }), (YY => {
                                console.error("Could not load the docs gallery's textures", YY), el = null
                              })), () => {
                                YY = !0
                              }
                            }), []), YY
                          }
                          const Gl = 24,
                            Al = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Ll(YY, QY) {
                            const bY = "skins" === YY ? function(YY, QY) {
                              const bY = Ob.find((QY => YY.startsWith(QY.heading)));
                              return bY ? function(YY, QY) {
                                return `${YY}-${QY}`
                              }(bY.prefix, QY) : null
                            }(QY.heading, QY.name) : null;
                            return null === bY ? null : `${ub}/${bY}.webp`
                          }

                          function ml(YY) {
                            let {
                              kind: QY,
                              entry: bY,
                              assets: HY,
                              renderedUrl: qY
                            } = YY;
                            const {
                              name: BY
                            } = bY, [VY, yY] = (0, lY.useState)(!1);
                            if ("icons" === QY && EQ(BY)) return (0, oY.jsx)(Gb.e, {
                              className: "DocsTileIcon",
                              name: BY
                            });
                            let pY = null;
                            var ZY;
                            if ("icons" === QY) pY = null !== (ZY = null === HY || void 0 === HY ? void 0 : HY.getIngameIconUrl(BY)) && void 0 !== ZY ? ZY : null;
                            else if ("particles" === QY) {
                              var fY, CY, FY;
                              pY = null !== (fY = null === HY || void 0 === HY ? void 0 : HY.getParticleTextureUrl(null !== (CY = null === (FY = Eb(BY)) || void 0 === FY ? void 0 : FY.texture) && void 0 !== CY ? CY : BY)) && void 0 !== fY ? fY : null
                            } else "skins" === QY && (pY = null !== qY && void 0 !== qY ? qY : Al.test(BY) ? `/textures/charSkins/previews/${BY}_preview.png` : null);
                            return !pY || VY ? (0, oY.jsx)(xY, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === QY ? "person" : "image"
                            }) : (0, oY.jsx)("img", {
                              className: vY()("DocsTileImage", {
                                Pixelated: "skins" !== QY
                              }),
                              src: pY,
                              srcSet: pY === qY ? `${pY} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${pY}`), yY(!0)
                              }
                            })
                          }

                          function Pl(YY) {
                            let {
                              entry: QY,
                              isSong: bY
                            } = YY;
                            const lY = pl((YY => {
                                let {
                                  track: lY
                                } = YY;
                                return (null === lY || void 0 === lY ? void 0 : lY.name) === QY.name && lY.isSong === bY ? lY.status : null
                              })),
                              HY = null !== lY && "paused" !== lY;
                            return (0, oY.jsxs)("button", {
                              type: "button",
                              id: QY.anchor,
                              className: vY()("DocsSoundTile", {
                                Playing: HY
                              }),
                              "data-docs-track": bl(QY.name, bY),
                              "aria-label": HY ? `Pause ${QY.name}` : `Play ${QY.name}`,
                              onClick: () => {
                                null !== lY ? Cl() : fl(QY.name, bY)
                              },
                              children: [(0, oY.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, oY.jsx)(xY, {
                                  name: HY ? "pause" : "play"
                                })
                              }), (0, oY.jsx)("code", {
                                className: "DocsSoundName",
                                children: QY.name
                              }), QY.caption && (0, oY.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: QY.caption
                              })]
                            })
                          }

                          function rl(YY) {
                            let {
                              kind: QY,
                              names: bY,
                              isSongs: HY
                            } = YY;
                            const qY = Dl(),
                              [BY, VY] = eY(),
                              yY = !1 === (null === BY || void 0 === BY ? void 0 : BY.failed) ? BY.text : null,
                              pY = (0, lY.useContext)(Kl),
                              [ZY, fY] = (0, lY.useState)(""),
                              CY = ZY.trim().toLowerCase(),
                              FY = CY ? bY.filter((YY => YY.name.toLowerCase().includes(CY))) : bY;
                            return (0, oY.jsxs)("div", {
                              className: "DocsGallery",
                              children: [bY.length > Gl && (0, oY.jsx)(Db, {
                                className: "DocsGalleryFilter",
                                value: ZY,
                                placeholder: `Filter ${bY.length} names\u2026`,
                                label: "Filter names",
                                onChange: fY,
                                count: CY ? {
                                  visible: FY.length,
                                  total: bY.length
                                } : null
                              }), (0, oY.jsx)("div", {
                                className: vY()("DocsGalleryGrid", `Kind-${QY}`, {
                                  Songs: HY
                                }),
                                children: FY.map((YY => {
                                  if ("sounds" === QY) return (0, oY.jsx)(Pl, {
                                    entry: YY,
                                    isSong: HY
                                  }, YY.anchor);
                                  if (pY && "particles" === QY && Eb(YY.name)) return (0, oY.jsxs)("button", {
                                    type: "button",
                                    id: YY.anchor,
                                    className: vY()("DocsTile Previewable", {
                                      Copied: yY === YY.name
                                    }),
                                    title: `Play "${YY.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      pY(YY.name), VY(YY.name)
                                    },
                                    children: [(0, oY.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, oY.jsx)(ml, {
                                        kind: QY,
                                        entry: YY,
                                        assets: qY,
                                        renderedUrl: null
                                      }), (0, oY.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, oY.jsx)(xY, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, oY.jsx)("span", {
                                      className: "DocsTileName",
                                      children: yY === YY.name ? "Copied!" : YY.name
                                    })]
                                  }, YY.anchor);
                                  const bY = Ll(QY, YY);
                                  return (0, oY.jsxs)("button", {
                                    type: "button",
                                    id: YY.anchor,
                                    className: vY()("DocsTile", {
                                      Copied: yY === YY.name
                                    }),
                                    title: `Copy "${YY.name}"`,
                                    onClick: () => {
                                      VY(YY.name)
                                    },
                                    children: [(0, oY.jsx)("span", {
                                      className: vY()("DocsTilePreview", {
                                        Rendered: null !== bY
                                      }),
                                      children: (0, oY.jsx)(ml, {
                                        kind: QY,
                                        entry: YY,
                                        assets: qY,
                                        renderedUrl: bY
                                      })
                                    }), (0, oY.jsx)("span", {
                                      className: "DocsTileName",
                                      children: yY === YY.name ? "Copied!" : YY.name
                                    })]
                                  }, YY.anchor)
                                }))
                              })]
                            })
                          }

                          function jl(YY) {
                            let {
                              kind: QY,
                              content: bY,
                              blocks: lY
                            } = YY;
                            return (0, oY.jsx)(oY.Fragment, {
                              children: ib(QY, bY, lY).map(((YY, bY) => "block" === YY.kind ? (0, oY.jsx)(fb, {
                                block: YY.block
                              }, bY) : (0, oY.jsx)(rl, {
                                kind: QY,
                                names: YY.names,
                                isSongs: YY.isSongs
                              }, bY)))
                            })
                          }
                          const cl = [{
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

                          function hl(YY) {
                            let {
                              cards: QY = cl,
                              label: bY = "Start here"
                            } = YY;
                            const HY = (0, lY.useContext)(oQ);
                            return (0, oY.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": bY,
                              children: QY.map((YY => {
                                let {
                                  pageId: QY,
                                  countNoun: bY
                                } = YY;
                                const lY = tY(QY);
                                return (0, oY.jsxs)(qY.c, {
                                  to: nY(HY, lY),
                                  className: "DocsLandingCard",
                                  children: [(0, oY.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, oY.jsx)(xY, {
                                      name: lY.icon
                                    })
                                  }), (0, oY.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: lY.title
                                  }), (0, oY.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: lY.summary
                                  }), bY && (0, oY.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [UY(lY).sections.length, " ", bY]
                                  })]
                                }, QY)
                              }))
                            })
                          }
                          const wl = 240;

                          function dl(YY) {
                            let {
                              faces: QY
                            } = YY;
                            return (0, oY.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, oY.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${QY.top}")`
                                }
                              }), (0, oY.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${QY.left}")`
                                }
                              }), (0, oY.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${QY.right}")`
                                }
                              })]
                            })
                          }

                          function gl(YY) {
                            let {
                              src: QY
                            } = YY;
                            const [bY, HY] = (0, lY.useState)(!1);
                            return bY ? null : (0, oY.jsx)("img", {
                              src: QY,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${QY}`), HY(!0)
                              }
                            })
                          }

                          function zl(YY) {
                            let {
                              kind: QY
                            } = YY;
                            const bY = eb(QY),
                              HY = Dl(),
                              qY = (0, BY.r)(),
                              [VY, yY] = (0, lY.useState)(""),
                              [pY, ZY] = (0, lY.useState)(null),
                              [fY, CY] = (0, lY.useState)(wl),
                              [FY, KY] = (0, lY.useState)(null),
                              eY = (0, lY.useRef)(null),
                              GY = VY.trim().toLowerCase();
                            (0, lY.useEffect)((() => {
                              const YY = (0, PY.m)(qY.hash),
                                lY = bY.entries.find((bY => gb(QY, bY.name) === YY));
                              if (lY) eY.current = lY.name, yY(lY.name), ZY(null), KY(lY.name);
                              else if (null !== eY.current) {
                                const YY = eY.current;
                                eY.current = null, yY((QY => QY === YY ? "" : QY)), KY(null)
                              }
                            }), [bY, QY, qY.hash, qY.key]), (0, lY.useEffect)((() => {
                              var YY;
                              null !== FY && (null === (YY = document.getElementById(gb(QY, FY))) || void 0 === YY || YY.scrollIntoView({
                                block: "center"
                              }))
                            }), [QY, FY]);
                            const AY = bY.entries.filter((YY => (!GY || YY.name.toLowerCase().includes(GY)) && (!pY || YY.variants.includes(pY))));
                            return (0, oY.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [bY.notes.length > 0 && (0, oY.jsx)("div", {
                                className: "DocsProse",
                                children: bY.notes.map((YY => (0, oY.jsx)("p", {
                                  children: YY
                                }, YY)))
                              }), bY.legend.length > 0 && (0, oY.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, oY.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, oY.jsx)("thead", {
                                    children: (0, oY.jsxs)("tr", {
                                      children: [(0, oY.jsx)("th", {
                                        children: "Code"
                                      }), (0, oY.jsx)("th", {
                                        children: "Variant"
                                      }), (0, oY.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, oY.jsx)("tbody", {
                                    children: bY.legend.map((YY => (0, oY.jsxs)("tr", {
                                      children: [(0, oY.jsx)("td", {
                                        children: (0, oY.jsx)("button", {
                                          type: "button",
                                          className: vY()("DocsVariantChip", {
                                            Active: pY === YY.code
                                          }),
                                          "aria-pressed": pY === YY.code,
                                          title: `Show only ${QY} with ${YY.meaning} variants`,
                                          onClick: () => {
                                            ZY(pY === YY.code ? null : YY.code)
                                          },
                                          children: YY.code
                                        })
                                      }), (0, oY.jsx)("td", {
                                        children: YY.meaning
                                      }), (0, oY.jsx)("td", {
                                        children: (0, oY.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: YY.usage
                                        })
                                      })]
                                    }, YY.code)))
                                  })]
                                })
                              }), bY.examples.length > 0 && (0, oY.jsx)(mY, {
                                lang: "text",
                                code: bY.examples.join("\n")
                              }), (0, oY.jsx)(Db, {
                                className: "DocsFilterBar",
                                value: VY,
                                placeholder: `Search ${bY.entries.length} ${QY}\u2026`,
                                label: `Search ${QY}`,
                                onChange: YY => {
                                  yY(YY), CY(wl)
                                },
                                count: GY || pY ? {
                                  visible: AY.length,
                                  total: bY.entries.length
                                } : null,
                                children: pY && (0, oY.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    ZY(null)
                                  },
                                  children: [pY, " ", (0, oY.jsx)(xY, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, oY.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: AY.slice(0, fY).map((YY => {
                                  const bY = "blocks" === QY ? null === HY || void 0 === HY ? void 0 : HY.getBlockFaces(YY.name) : null,
                                    lY = HY && !bY ? HY.getItemTextureUrl(YY.name) : null;
                                  return (0, oY.jsxs)("div", {
                                    id: gb(QY, YY.name),
                                    className: vY()("DocsCatalogueTile", {
                                      Linked: YY.name === FY
                                    }),
                                    children: [(0, oY.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [bY && (0, oY.jsx)(dl, {
                                        faces: bY
                                      }), lY && (0, oY.jsx)(gl, {
                                        src: lY
                                      })]
                                    }), (0, oY.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: YY.name
                                    }), YY.variants.length > 0 && (0, oY.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: YY.variants.map((YY => (0, oY.jsx)("span", {
                                        children: YY
                                      }, YY)))
                                    }), (0, oY.jsx)(DY, {
                                      text: YY.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, YY.name)
                                }))
                              }), AY.length > fY && (0, oY.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  CY(AY.length)
                                },
                                children: ["Show all ", AY.length]
                              }), 0 === AY.length && (0, oY.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", QY, " match."]
                              })]
                            })
                          }
                          var il = bY(7487),
                            ul = bY(773);
                          const Ol = .95 * il.e;

                          function Wl(YY) {
                            return /^\s*```/.test(YY)
                          }

                          function tl(YY, QY) {
                            const bY = [
                              []
                            ];
                            let lY = !1;
                            for (const HY of YY.split("\n")) !lY && QY(HY) && bY.at(-1).length > 0 && bY.push([]), Wl(HY) && (lY = !lY), bY.at(-1).push(HY);
                            return bY.map((YY => YY.join("\n").trim())).filter(Boolean)
                          }

                          function El(YY, QY) {
                            const bY = `${"#".repeat(QY)} `,
                              lY = [];
                            let HY = !1;
                            for (const vY of YY.split("\n")) Wl(vY) ? HY = !HY : !HY && vY.startsWith(bY) && lY.push(vY.slice(bY.length).trim());
                            return lY
                          }

                          function Ul(YY) {
                            return YY.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Nl {
                            constructor(YY, QY) {
                              this.origin = QY, this.pages = void 0, this.partPaths = new Map;
                              const bY = YY.map((YY => {
                                const QY = QY => this.resolveLinks(YY, QY).length,
                                  bY = function(YY, QY) {
                                    const bY = YY.map((YY => QY(YY.markdown) + 2)),
                                      lY = bY.reduce(((YY, QY) => YY + QY), 0),
                                      HY = lY / Math.ceil(lY / Ol),
                                      vY = [];
                                    let qY = 0;
                                    return YY.forEach(((YY, QY) => {
                                      const lY = bY[QY];
                                      (0 === vY.length || qY + lY > Ol || qY + lY / 2 > HY) && (vY.push([]), qY = 0), vY.at(-1).push(YY), qY += lY
                                    })), vY
                                  }(function(YY, QY) {
                                    return tl(YY, (YY => YY.startsWith("## "))).flatMap((YY => {
                                      var bY;
                                      const lY = null !== (bY = El(YY, 2)[0]) && void 0 !== bY ? bY : "";
                                      if (QY(YY) <= Ol) return [{
                                        markdown: YY,
                                        section: lY
                                      }];
                                      let HY = !1,
                                        vY = "";
                                      return tl(YY, (YY => {
                                        const QY = HY && "" !== YY.trim();
                                        return HY = "" === YY.trim(), QY
                                      })).map((YY => {
                                        var QY;
                                        const bY = El(YY, 3),
                                          HY = YY.startsWith("### ") ? bY[0] : vY;
                                        return vY = null !== (QY = bY.at(-1)) && void 0 !== QY ? QY : vY, {
                                          markdown: YY,
                                          section: lY || HY
                                        }
                                      }))
                                    }))
                                  }(Ul(YY), QY), QY);
                                return {
                                  page: YY,
                                  groups: bY.length > 1 ? bY : []
                                }
                              }));
                              for (const {
                                  page: lY,
                                  groups: HY
                                }
                                of bY) HY.forEach(((YY, QY) => {
                                const bY = (0, il.B)(lY.slug, QY);
                                for (const HY of YY.flatMap((YY => [...El(YY.markdown, 2), ...El(YY.markdown, 3)]))) {
                                  const YY = `${lY.id}#${(0,PY.q)(HY)}`;
                                  this.partPaths.has(YY) || this.partPaths.set(YY, bY)
                                }
                              }));
                              this.pages = bY.map((YY => {
                                let {
                                  page: QY,
                                  groups: bY
                                } = YY;
                                return {
                                  page: QY,
                                  path: (0, il.x)(QY.slug),
                                  markdown: `# ${QY.title}\n\n${this.resolveLinks(QY,Ul(QY))}\n`,
                                  parts: bY.map(((YY, lY) => this.renderPart(QY, YY, lY, bY.length)))
                                }
                              }))
                            }
                            url(YY) {
                              return `${this.origin}${YY}`
                            }
                            getPage(YY) {
                              return this.pages.find((QY => QY.page.id === YY))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((YY => (YY.parts.length > 0 ? YY.parts : [{
                                path: YY.path,
                                label: "",
                                markdown: YY.markdown
                              }]).filter((YY => YY.markdown.length > il.e))))
                            }
                            markdownUrl(YY, QY) {
                              const bY = QY && this.partPaths.get(`${YY.id}#${QY}`) || (0, il.x)(YY.slug);
                              return this.url(QY ? `${bY}#${QY}` : bY)
                            }
                            resolveLinks(YY, QY) {
                              return QY.replace(/\]\((#[^)]+)\)/g, ((QY, bY) => {
                                var lY;
                                const HY = null !== (lY = IY(bY)) && void 0 !== lY ? lY : this.samePageTarget(YY, bY);
                                return HY ? `](${this.markdownUrl(HY.page,HY.anchor)})` : QY
                              }))
                            }
                            samePageTarget(YY, QY) {
                              const bY = (0, PY.q)(QY.slice(1));
                              return NY(YY, bY) ? {
                                page: YY,
                                anchor: bY
                              } : null
                            }
                            renderPart(YY, QY, bY, lY) {
                              const HY = function(YY) {
                                  const QY = YY.map((YY => YY.section)).filter(Boolean);
                                  if (0 === QY.length) return "";
                                  const bY = QY[0],
                                    lY = QY.at(-1);
                                  return bY === lY ? bY : `${bY} to ${lY}`
                                }(QY),
                                vY = QY.map((YY => YY.markdown)).join("\n\n"),
                                qY = HY ? `It covers ${HY}. ` : "",
                                BY = `Part ${bY+1} of ${lY} of [${YY.title}](${this.url((0,il.x)(YY.slug))}). ${qY}[llms.txt](${this.url(il.m)}) lists every part.`;
                              return {
                                path: (0, il.B)(YY.slug, bY),
                                label: HY,
                                markdown: `# ${YY.title}, part ${bY+1} of ${lY}\n\n${BY}\n\n${this.resolveLinks(YY,vY)}\n`
                              }
                            }
                            llmsTxt(YY) {
                              const QY = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Il(il.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const bY of WY) {
                                QY.push("", `## ${bY.title}`, "");
                                for (const YY of bY.pageIds) {
                                  const bY = this.getPage(YY),
                                    {
                                      page: lY,
                                      parts: HY
                                    } = bY,
                                    vY = `About ${Il(bY.markdown.length)} tokens${HY.length>0?`, in ${HY.length} parts:`:"."}`;
                                  QY.push(`- [${lY.title}](${this.url(bY.path)}): ${lY.summary} ${vY}`), HY.forEach(((YY, bY) => {
                                    QY.push(`  - [Part ${bY+1}${YY.label?`: ${YY.label}`:""}](${this.url(YY.path)})`)
                                  }))
                                }
                              }
                              return QY.push("", "## Optional", "", `- [Every page in one file](${this.url(il.i)}): About ${Il(YY.length)} tokens, for a model with a large context window.`, ""), QY.join("\n")
                            }
                            llmsFullTxt() {
                              return WY.flatMap((YY => YY.pageIds.map((YY => this.getPage(YY).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const YY = this.llmsFullTxt(),
                                QY = this.llmsTxt(YY),
                                bY = new Map([
                                  [il.t, QY],
                                  [il.m, QY],
                                  [il.i, YY]
                                ]);
                              for (const lY of this.pages) {
                                bY.set(lY.path, lY.markdown);
                                for (const YY of lY.parts) bY.set(YY.path, YY.markdown)
                              }
                              return bY
                            }
                          }

                          function Il(YY) {
                            return `${Math.max(1,Math.round(YY/4e3))}K`
                          }
                          let sl = null;

                          function nl() {
                            return sl ??= new Nl(OY, ul.b), sl
                          }
                          var Ml = bY(7490);
                          const al = [Ml.e, Ml.l];

                          function Xl(YY) {
                            return nl().getPage(YY.id).parts.length > 0 ? `Read ${il.q}, then the parts of the Bloxd Code API's ${YY.title} page it lists, so I can ask questions about it.` : `Read ${ul.b}${(0,il.x)(YY.slug)} so I can ask questions about it. ${Ml.j}`
                          }

                          function Tl(YY) {
                            let {
                              page: QY
                            } = YY;
                            const [bY, lY] = eY();
                            return (0, oY.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, oY.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  lY(nl().getPage(QY.id).markdown)
                                },
                                children: [(0, oY.jsx)(xY, {
                                  name: !1 === (null === bY || void 0 === bY ? void 0 : bY.failed) ? "check" : "copy"
                                }), (0, oY.jsx)("span", {
                                  children: bY ? bY.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), al.map((YY => (0, oY.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Ml.d)(YY, Xl(QY)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, oY.jsx)(xY, {
                                  name: "external-link"
                                }), (0, oY.jsxs)("span", {
                                  children: ["Open in ", YY.name]
                                })]
                              }, YY.name)))]
                            })
                          }
                          var Rl = bY(7498);

                          function Sl(YY) {
                            let {
                              label: QY,
                              min: bY,
                              max: lY,
                              step: HY,
                              low: vY,
                              high: qY,
                              onChange: BY
                            } = YY;
                            return (0, oY.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, oY.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, oY.jsx)("span", {
                                  children: QY
                                }), (0, oY.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: vY === qY ? vY : `${vY}\u2013${qY}`
                                })]
                              }), (0, oY.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, oY.jsx)("input", {
                                  type: "range",
                                  min: bY,
                                  max: lY,
                                  step: HY,
                                  value: Math.min(lY, vY),
                                  "aria-label": `Minimum ${QY.toLowerCase()}`,
                                  onChange: YY => {
                                    const QY = Number(YY.target.value);
                                    BY(QY, Math.max(QY, qY))
                                  }
                                }), (0, oY.jsx)("input", {
                                  type: "range",
                                  min: bY,
                                  max: lY,
                                  step: HY,
                                  value: Math.min(lY, qY),
                                  "aria-label": `Maximum ${QY.toLowerCase()}`,
                                  onChange: YY => {
                                    const QY = Number(YY.target.value);
                                    BY(Math.min(QY, vY), QY)
                                  }
                                })]
                              })]
                            })
                          }

                          function Jl(YY) {
                            let {
                              label: QY,
                              min: bY,
                              max: lY,
                              step: HY,
                              value: vY,
                              onChange: qY,
                              format: BY = String
                            } = YY;
                            return (0, oY.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, oY.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, oY.jsx)("span", {
                                  children: QY
                                }), (0, oY.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: BY(vY)
                                })]
                              }), (0, oY.jsx)("input", {
                                type: "range",
                                min: bY,
                                max: lY,
                                step: HY,
                                value: Math.min(lY, Math.max(bY, vY)),
                                "aria-label": QY,
                                onChange: YY => {
                                  qY(Number(YY.target.value))
                                }
                              })]
                            })
                          }

                          function kl(YY) {
                            let {
                              opts: QY,
                              onChange: bY
                            } = YY;
                            const lY = QY.colorGradients;
                            if (!sb(lY)) return (0, oY.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, oY.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, oY.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, oY.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: lY.map(((YY, QY) => (0, oY.jsx)("input", {
                                  type: "color",
                                  value: (0, Rl.g)(YY.color),
                                  "aria-label": `Colour ${QY+1}`,
                                  onChange: YY => {
                                    const HY = [...lY];
                                    HY[QY] = {
                                      color: (0, Rl.c)(YY.target.value)
                                    }, bY(HY)
                                  }
                                }, QY)))
                              })]
                            });
                            const HY = (YY, QY) => {
                              const HY = [...lY];
                              HY[YY] = QY, bY(HY)
                            };
                            return (0, oY.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, oY.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, oY.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, oY.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), lY.map(((YY, QY) => {
                                var bY;
                                const lY = null !== (bY = YY.maxColor) && void 0 !== bY ? bY : YY.minColor;
                                return (0, oY.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, oY.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * YY.timeFraction), "%"]
                                  }), (0, oY.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Rl.g)(YY.minColor)}, ${(0,Rl.g)(lY)})`
                                    }
                                  }), (0, oY.jsx)("input", {
                                    type: "color",
                                    value: (0, Rl.g)(YY.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*YY.timeFraction)}%`,
                                    onChange: bY => {
                                      HY(QY, {
                                        ...YY,
                                        minColor: [...(0, Rl.c)(bY.target.value), YY.minColor[3]]
                                      })
                                    }
                                  }), (0, oY.jsx)("input", {
                                    type: "color",
                                    value: (0, Rl.g)(lY),
                                    "aria-label": `Maximum colour at ${Math.round(100*YY.timeFraction)}%`,
                                    onChange: bY => {
                                      HY(QY, {
                                        ...YY,
                                        maxColor: [...(0, Rl.c)(bY.target.value), lY[3]]
                                      })
                                    }
                                  })]
                                }, QY)
                              }))]
                            })
                          }
                          const YH = [-.5, -.5, -.5],
                            QH = [.5, .5, .5],
                            bH = [0, 1, 2, 3, 4, 5, 6, 7].map((YY => [1 & YY ? QH[0] : YH[0], 2 & YY ? QH[1] : YH[1], 4 & YY ? QH[2] : YH[2]]));class lH {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(YY, QY, bY, lY) {
                              const HY = Math.round(31 * QY),
                                vY = Math.round(31 * bY),
                                qY = Math.round(31 * lY),
                                BY = `${HY}|${vY}|${qY}`;
                              let VY = this.tints.get(YY);
                              (!VY || VY.size > 2e3) && (VY = new Map, this.tints.set(YY, VY));
                              let yY = VY.get(BY);
                              if (yY) return yY;
                              yY = document.createElement("canvas"), yY.width = YY.naturalWidth || 16, yY.height = YY.naturalHeight || 16;
                              const pY = yY.getContext("2d");
                              return pY ? (pY.imageSmoothingEnabled = !1, pY.drawImage(YY, 0, 0, yY.width, yY.height), pY.globalCompositeOperation = "multiply", pY.fillStyle = `rgb(${HY/31*255}, ${vY/31*255}, ${qY/31*255})`, pY.fillRect(0, 0, yY.width, yY.height), pY.globalCompositeOperation = "destination-in", pY.drawImage(YY, 0, 0, yY.width, yY.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), VY.set(BY, yY), yY
                            }
                          }

                          function HH(YY) {
                            let {
                              opts: QY,
                              textureUrl: bY,
                              burst: HY,
                              paused: vY
                            } = YY;
                            const qY = (0, lY.useRef)(null),
                              BY = (0, lY.useRef)(QY);
                            BY.current = QY;
                            const VY = (0, lY.useRef)(vY);
                            VY.current = vY;
                            const yY = (0, lY.useRef)(null),
                              pY = (0, lY.useRef)(null),
                              ZY = (0, lY.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(YY) {
                                let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const bY = [-.5, -.5, -.5],
                                  lY = [.5, .5, .5];
                                let HY = .5;
                                for (let vY = 0; vY < 40; vY++) {
                                  const vY = Mb(YY, bY, lY, QY),
                                    qY = Math.max(vY.life / 30, .001);
                                  for (; Tb(vY, YY.gravity, qY);) HY = Math.max(HY, Math.hypot(vY.pos[0], vY.pos[1], vY.pos[2]) + vY.size / 2)
                                }
                                return HY
                              }(QY)))), [QY]),
                              fY = (0, lY.useRef)(ZY);
                            return fY.current = ZY, (0, lY.useEffect)((() => {
                              if (yY.current = null, !bY) return;
                              const YY = new Image;
                              let QY = !1;
                              return YY.onload = () => {
                                QY || (yY.current = YY)
                              }, YY.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${bY}`)
                              }, YY.src = bY, () => {
                                QY = !0
                              }
                            }), [bY]), (0, lY.useEffect)((() => {
                              var YY;
                              null === (YY = pY.current) || void 0 === YY || YY.call(pY)
                            }), [QY, HY]), (0, lY.useEffect)((() => {
                              const YY = qY.current,
                                QY = null === YY || void 0 === YY ? void 0 : YY.getContext("2d");
                              if (!YY || !QY) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const bY = new lH;
                              let lY = [],
                                HY = 0,
                                vY = -.7,
                                ZY = fY.current,
                                CY = performance.now(),
                                oY = 0,
                                FY = !0,
                                xY = null;
                              const KY = () => {
                                const YY = BY.current,
                                  QY = Math.min(400, Math.max(0, Math.ceil(YY.manualEmitCount)));
                                lY = [];
                                for (let bY = 0; bY < QY; bY++) lY.push(Mb(YY, YH, QH, Math.random));
                                HY = 0
                              };
                              pY.current = KY, KY();
                              const eY = qY => {
                                oY = requestAnimationFrame(eY);
                                const pY = Math.min(.05, (qY - CY) / 1e3);
                                if (CY = qY, !FY) return;
                                const DY = window.devicePixelRatio || 1,
                                  GY = Math.round(YY.clientWidth * DY),
                                  AY = Math.round(YY.clientHeight * DY);
                                if (0 === GY || 0 === AY) return;
                                YY.width === GY && YY.height === AY || (YY.width = GY, YY.height = AY);
                                const LY = BY.current;
                                null === xY && (vY += .18 * pY), ZY += (fY.current - ZY) * Math.min(1, 4 * pY);
                                const mY = .6 * pY;
                                lY = lY.filter((YY => Tb(YY, LY.gravity, mY))), 0 !== lY.length || VY.current || (HY += pY, HY > .6 && KY());
                                const PY = function(YY, QY, bY, lY) {
                                  const HY = 3.2 * lY,
                                    vY = .44 * Math.min(YY, QY) * HY / lY,
                                    qY = Math.cos(bY),
                                    BY = Math.sin(bY),
                                    VY = Math.cos(.42),
                                    yY = Math.sin(.42);
                                  return (bY, lY, pY) => {
                                    const ZY = bY * BY + pY * qY,
                                      fY = HY - (lY * yY + ZY * VY);
                                    if (fY < .05) return null;
                                    const CY = vY / fY;
                                    return {
                                      x: YY / 2 + (bY * qY - pY * BY) * CY,
                                      y: QY / 2 - (lY * VY - ZY * yY) * CY,
                                      scale: CY,
                                      depth: fY
                                    }
                                  }
                                }(GY, AY, vY, ZY);
                                ! function(YY, QY, bY, lY, HY) {
                                  const vY = YY.createLinearGradient(0, 0, 0, bY);
                                  vY.addColorStop(0, "#23262d"), vY.addColorStop(1, "#16181c"), YY.globalCompositeOperation = "source-over", YY.globalAlpha = 1, YY.fillStyle = vY, YY.fillRect(0, 0, QY, bY);
                                  const qY = (QY, bY) => {
                                      const HY = lY(QY[0], QY[1], QY[2]),
                                        vY = lY(bY[0], bY[1], bY[2]);
                                      HY && vY && (YY.beginPath(), YY.moveTo(HY.x, HY.y), YY.lineTo(vY.x, vY.y), YY.stroke())
                                    },
                                    BY = Math.ceil(HY) + 1,
                                    VY = YH[1];
                                  YY.lineWidth = 1, YY.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let yY = -BY; yY <= BY; yY++) qY([yY + .5, VY, .5 - BY], [yY + .5, VY, BY + .5]), qY([.5 - BY, VY, yY + .5], [BY + .5, VY, yY + .5]);
                                  YY.strokeStyle = "rgba(255, 255, 255, 0.28)", YY.setLineDash([4, 4]);
                                  for (const yY of bH)
                                    for (const YY of bH) {
                                      const QY = [0, 1, 2].filter((QY => yY[QY] !== YY[QY]));
                                      1 === QY.length && yY[QY[0]] < YY[QY[0]] && qY(yY, YY)
                                    }
                                  YY.setLineDash([])
                                }(QY, GY, AY, PY, ZY);
                                const rY = yY.current,
                                  jY = lY.map((YY => ({
                                    particle: YY,
                                    at: PY(YY.pos[0], YY.pos[1], YY.pos[2])
                                  }))).filter((YY => null !== YY.at)).sort(((YY, QY) => QY.at.depth - YY.at.depth));
                                QY.imageSmoothingEnabled = !1;
                                for (const YY of function(YY) {
                                    switch (YY) {
                                      case tb.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case tb.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case tb.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case tb.g.MultiplyAdd:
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
                                  }(LY.blendMode)) {
                                  QY.globalCompositeOperation = YY.operation;
                                  for (const {
                                      particle: lY,
                                      at: HY
                                    }
                                    of jY) {
                                    const [vY, qY, BY, VY] = Xb(lY), yY = Math.max(1, lY.size * HY.scale);
                                    QY.globalAlpha = YY.usesAlpha ? Math.min(1, Math.max(0, VY)) : 1, rY ? QY.drawImage(bY.get(rY, vY, qY, BY), HY.x - yY / 2, HY.y - yY / 2, yY, yY) : (QY.fillStyle = `rgb(${255*vY}, ${255*qY}, ${255*BY})`, QY.fillRect(HY.x - yY / 2, HY.y - yY / 2, yY, yY))
                                  }
                                }
                                QY.globalCompositeOperation = "source-over", QY.globalAlpha = 1
                              };
                              oY = requestAnimationFrame(eY);
                              const DY = new IntersectionObserver((YY => {
                                let [QY] = YY;
                                FY = QY.isIntersecting
                              }));
                              DY.observe(YY);
                              const GY = QY => {
                                  xY = QY.clientX, YY.setPointerCapture(QY.pointerId)
                                },
                                AY = YY => {
                                  null !== xY && (vY += .01 * (YY.clientX - xY), xY = YY.clientX)
                                },
                                LY = () => {
                                  xY = null
                                };
                              return YY.addEventListener("pointerdown", GY), YY.addEventListener("pointermove", AY), YY.addEventListener("pointerup", LY), YY.addEventListener("pointercancel", LY), () => {
                                cancelAnimationFrame(oY), DY.disconnect(), pY.current = null, YY.removeEventListener("pointerdown", GY), YY.removeEventListener("pointermove", AY), YY.removeEventListener("pointerup", LY), YY.removeEventListener("pointercancel", LY)
                              }
                            }), []), (0, oY.jsx)("canvas", {
                              ref: qY,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${QY.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const vH = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            qH = [{
                              mode: tb.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: tb.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: tb.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: tb.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: tb.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            BH = (0, lY.forwardRef)((function(YY, QY) {
                              var bY, HY;
                              let {
                                textures: qY
                              } = YY;
                              const BY = Dl(),
                                VY = (0, lY.useRef)(null),
                                [yY, pY] = (0, lY.useState)(Ub),
                                [ZY, fY] = (0, lY.useState)("example"),
                                [CY, FY] = (0, lY.useState)(0),
                                [KY, eY] = (0, lY.useState)(!1),
                                GY = YY => {
                                  const QY = "example" === YY ? Ub : Eb(YY);
                                  QY && (pY(QY), fY(YY))
                                };
                              (0, lY.useImperativeHandle)(QY, (() => ({
                                preview: YY => {
                                  var QY;
                                  GY(YY), null === (QY = VY.current) || void 0 === QY || QY.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const AY = YY => {
                                  pY({
                                    ...yY,
                                    ...YY
                                  }), fY(null)
                                },
                                LY = function(YY, QY) {
                                  if (null !== QY) return `${kb}    presetId: "${QY}",\n${Yl}\n})`;
                                  const bY = YY.velocityGradients.map((YY => `        {\n            timeFraction: ${Rb(YY.timeFraction)},\n            factor: ${Rb(YY.factor)},\n            factor2: ${Rb(YY.factor2)},\n        },`)),
                                    lY = [`    dir1: ${Sb(YY.dir1)},`, `    dir2: ${Sb(YY.dir2)},`, Yl, `    texture: "${YY.texture}",`, `    minLifeTime: ${Rb(YY.minLifeTime)},`, `    maxLifeTime: ${Rb(YY.maxLifeTime)},`, `    minEmitPower: ${Rb(YY.minEmitPower)},`, `    maxEmitPower: ${Rb(YY.maxEmitPower)},`, `    minSize: ${Rb(YY.minSize)},`, `    maxSize: ${Rb(YY.maxSize)},`, `    manualEmitCount: ${Rb(YY.manualEmitCount)},`, `    gravity: ${Sb(YY.gravity)},`, `    colorGradients: ${Jb(YY.colorGradients,"    ")},`, `    velocityGradients: ${bY.length>0?`[\n${bY.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Rb(YY.blendMode)},`];
                                  return void 0 !== YY.hideDist && lY.push(`    hideDist: ${Rb(YY.hideDist)},`), `${kb}${lY.join("\n")}\n})`
                                }(yY, null === ZY || "example" === ZY ? null : ZY),
                                PY = qY.includes(yY.texture) ? qY : [...qY, yY.texture];
                              return (0, oY.jsxs)("section", {
                                ref: VY,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, oY.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, oY.jsxs)("div", {
                                    children: [(0, oY.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, oY.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, oY.jsx)(DY, {
                                    text: LY,
                                    label: "Copy code"
                                  })]
                                }), (0, oY.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, oY.jsx)("button", {
                                    type: "button",
                                    className: vY()("DocsVariantChip", {
                                      Active: "example" === ZY
                                    }),
                                    onClick: () => {
                                      GY("example")
                                    },
                                    children: "Example"
                                  }), vH.filter((YY => null !== Eb(YY))).map((YY => (0, oY.jsx)("button", {
                                    type: "button",
                                    className: vY()("DocsVariantChip", {
                                      Active: ZY === YY
                                    }),
                                    onClick: () => {
                                      GY(YY)
                                    },
                                    children: YY
                                  }, YY))), (0, oY.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== ZY && void 0 !== ZY ? ZY : "custom",
                                    "aria-label": "Preset",
                                    onChange: YY => {
                                      GY(YY.target.value)
                                    },
                                    children: [(0, oY.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === ZY && (0, oY.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Wb.b.map((YY => (0, oY.jsx)("option", {
                                      value: YY,
                                      children: YY
                                    }, YY)))]
                                  })]
                                }), (0, oY.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, oY.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, oY.jsx)(HH, {
                                      opts: yY,
                                      textureUrl: null !== (bY = null === BY || void 0 === BY ? void 0 : BY.getParticleTextureUrl(yY.texture)) && void 0 !== bY ? bY : null,
                                      burst: CY,
                                      paused: KY
                                    }), (0, oY.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, oY.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          FY(CY + 1)
                                        },
                                        children: [(0, oY.jsx)(xY, {
                                          name: "replay"
                                        }), (0, oY.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, oY.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": KY,
                                        onClick: () => {
                                          eY(!KY)
                                        },
                                        children: [(0, oY.jsx)(xY, {
                                          name: KY ? "play" : "pause"
                                        }), (0, oY.jsx)("span", {
                                          children: KY ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, oY.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, oY.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, oY.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, oY.jsx)("span", {
                                          children: "Texture"
                                        }), (0, oY.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: yY.texture
                                        })]
                                      }), (0, oY.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: PY.map((YY => {
                                          var QY;
                                          const bY = null !== (QY = null === BY || void 0 === BY ? void 0 : BY.getParticleTextureUrl(YY)) && void 0 !== QY ? QY : null;
                                          return (0, oY.jsx)("button", {
                                            type: "button",
                                            className: vY()("DocsParticleTexture", {
                                              Active: yY.texture === YY
                                            }),
                                            title: YY,
                                            "aria-label": YY,
                                            "aria-pressed": yY.texture === YY,
                                            onClick: () => {
                                              AY({
                                                texture: YY
                                              })
                                            },
                                            children: bY ? (0, oY.jsx)("img", {
                                              src: bY,
                                              alt: ""
                                            }) : (0, oY.jsx)(xY, {
                                              name: "image"
                                            })
                                          }, YY)
                                        }))
                                      })]
                                    }), (0, oY.jsx)(Jl, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: yY.manualEmitCount,
                                      onChange: YY => {
                                        AY({
                                          manualEmitCount: YY
                                        })
                                      }
                                    }), (0, oY.jsx)(Sl, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: yY.minLifeTime,
                                      high: yY.maxLifeTime,
                                      onChange: (YY, QY) => {
                                        AY({
                                          minLifeTime: YY,
                                          maxLifeTime: QY
                                        })
                                      }
                                    }), (0, oY.jsx)(Sl, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: yY.minEmitPower,
                                      high: yY.maxEmitPower,
                                      onChange: (YY, QY) => {
                                        AY({
                                          minEmitPower: YY,
                                          maxEmitPower: QY
                                        })
                                      }
                                    }), (0, oY.jsx)(Sl, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: yY.minSize,
                                      high: yY.maxSize,
                                      onChange: (YY, QY) => {
                                        AY({
                                          minSize: YY,
                                          maxSize: QY
                                        })
                                      }
                                    }), (0, oY.jsx)(Jl, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (HY = yY.gravity[1]) && void 0 !== HY ? HY : 0,
                                      onChange: YY => {
                                        var QY, bY;
                                        AY({
                                          gravity: [null !== (QY = yY.gravity[0]) && void 0 !== QY ? QY : 0, YY, null !== (bY = yY.gravity[2]) && void 0 !== bY ? bY : 0]
                                        })
                                      }
                                    }), (0, oY.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, oY.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, oY.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, oY.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: yY.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: YY => {
                                          AY({
                                            blendMode: Number(YY.target.value)
                                          })
                                        },
                                        children: qH.map((YY => {
                                          let {
                                            mode: QY,
                                            label: bY
                                          } = YY;
                                          return (0, oY.jsx)("option", {
                                            value: QY,
                                            children: bY
                                          }, QY)
                                        }))
                                      })]
                                    }), (0, oY.jsx)(kl, {
                                      opts: yY,
                                      onChange: YY => {
                                        AY({
                                          colorGradients: YY
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, oY.jsx)(mY, {
                                  code: LY,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var VH = bY(7501),
                            yH = bY(2503);

                          function pH(YY, QY) {
                            return YY ? VH.b.includes(QY) ? YY.getIngameIconUrl(QY) : YY.getItemIconUrl(QY) : null
                          }

                          function ZH(YY) {
                            var QY, bY, lY;
                            let {
                              part: HY,
                              assets: qY
                            } = YY;
                            const BY = pH(qY, HY.icon),
                              VY = null !== (QY = null === (bY = HY.style) || void 0 === bY ? void 0 : bY.fontSize) && void 0 !== QY ? QY : "1.8em",
                              yY = (0, WQ.hc)(HY.style);
                            return (0, oY.jsxs)("span", {
                              className: vY()("DocsBloxdTextIcon", {
                                Missing: !BY
                              }),
                              style: {
                                width: VY,
                                height: VY,
                                opacity: null === (lY = HY.style) || void 0 === lY ? void 0 : lY.opacity
                              },
                              title: BY ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [BY && yY && (0, oY.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: yY,
                                  maskImage: `url("${BY}")`,
                                  WebkitMaskImage: `url("${BY}")`
                                }
                              }), BY ? (0, oY.jsx)("img", {
                                src: BY,
                                alt: "",
                                className: vY()({
                                  Tinted: yY
                                })
                              }) : (0, oY.jsx)(xY, {
                                name: "image"
                              })]
                            })
                          }

                          function fH(YY) {
                            let {
                              parts: QY,
                              className: bY
                            } = YY;
                            const lY = Dl(),
                              HY = [];
                            let qY = [];
                            const BY = YY => {
                              qY.length > 0 && (HY.push((0, oY.jsx)(yH.b, {
                                text: qY
                              }, `run-${YY}`)), qY = [])
                            };
                            return QY.forEach(((YY, QY) => {
                              "icon" !== IQ(YY) || EQ(YY.icon) ? qY.push(YY) : (BY(QY), HY.push((0, oY.jsx)(ZH, {
                                part: YY,
                                assets: lY
                              }, `icon-${QY}`)))
                            })), BY(QY.length), (0, oY.jsx)("div", {
                              className: vY()("DocsStyledTextPreview", bY),
                              children: HY
                            })
                          }
                          const CH = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let oH = null;

                          function FH(YY) {
                            if (oH ??= document.createElement("canvas").getContext("2d"), !oH) return "#000000";
                            oH.fillStyle = "#000000", oH.fillStyle = YY;
                            const QY = oH.fillStyle;
                            return QY.startsWith("#") ? QY : "#000000"
                          }

                          function xH(YY) {
                            let {
                              value: QY,
                              label: bY,
                              onChange: lY
                            } = YY;
                            return (0, oY.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, oY.jsx)("input", {
                                type: "color",
                                value: FH(QY),
                                "aria-label": `${bY} picker`,
                                onChange: YY => {
                                  lY(YY.target.value)
                                }
                              }), (0, oY.jsx)("input", {
                                type: "text",
                                value: QY,
                                placeholder: "#ffb914 or gold",
                                "aria-label": bY,
                                spellCheck: !1,
                                onChange: YY => {
                                  lY(YY.target.value)
                                }
                              })]
                            })
                          }

                          function KH(YY) {
                            let {
                              value: QY,
                              fontAwesomeIcons: bY,
                              onChange: HY
                            } = YY;
                            const qY = Dl(),
                              [BY, VY] = (0, lY.useState)(EQ(QY) ? "fontAwesome" : "bloxd"),
                              [yY, pY] = (0, lY.useState)(""),
                              ZY = yY.trim().toLowerCase(),
                              fY = "bloxd" === BY ? VH.b : bY,
                              CY = ZY ? fY.filter((YY => YY.toLowerCase().includes(ZY))) : fY;
                            return (0, oY.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, oY.jsx)("input", {
                                type: "text",
                                value: QY,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: YY => {
                                  HY(YY.target.value)
                                }
                              }), (0, oY.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, oY.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((YY => (0, oY.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": BY === YY,
                                    className: vY()("DocsVariantChip", {
                                      Active: BY === YY
                                    }),
                                    onClick: () => {
                                      VY(YY)
                                    },
                                    children: "bloxd" === YY ? `Bloxd icons (${VH.b.length})` : `Font Awesome (${bY.length})`
                                  }, YY))), (0, oY.jsx)("input", {
                                    type: "search",
                                    value: yY,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: YY => {
                                      pY(YY.target.value)
                                    }
                                  })
                                ]
                              }), (0, oY.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [CY.map((YY => {
                                  const bY = "bloxd" === BY ? pH(qY, YY) : null;
                                  return (0, oY.jsx)("button", {
                                    type: "button",
                                    title: YY,
                                    "aria-label": YY,
                                    "aria-pressed": YY === QY,
                                    className: vY()("DocsIconPickerOption", {
                                      Active: YY === QY
                                    }),
                                    onClick: () => {
                                      HY(YY)
                                    },
                                    children: "fontAwesome" === BY ? (0, oY.jsx)(Gb.e, {
                                      name: YY
                                    }) : bY ? (0, oY.jsx)("img", {
                                      src: bY,
                                      alt: ""
                                    }) : (0, oY.jsx)(xY, {
                                      name: "image"
                                    })
                                  }, YY)
                                })), 0 === CY.length && (0, oY.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", yY, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function eH(YY) {
                            let {
                              property: QY,
                              value: bY,
                              fontAwesomeIcons: lY,
                              onChange: HY
                            } = YY;
                            const {
                              field: vY,
                              label: qY
                            } = QY, BY = YY => "" !== YY || QY.isRequired ? YY : void 0;
                            switch (vY.kind) {
                              case "text":
                                return vY.multiline ? (0, oY.jsx)("textarea", {
                                  value: String(null !== bY && void 0 !== bY ? bY : ""),
                                  rows: 2,
                                  "aria-label": qY,
                                  onChange: YY => {
                                    HY(YY.target.value)
                                  }
                                }) : (0, oY.jsx)("input", {
                                  type: "text",
                                  value: String(null !== bY && void 0 !== bY ? bY : ""),
                                  "aria-label": qY,
                                  onChange: YY => {
                                    HY(BY(YY.target.value))
                                  }
                                });
                              case "size":
                                return (0, oY.jsx)("input", {
                                  type: "text",
                                  value: String(null !== bY && void 0 !== bY ? bY : ""),
                                  placeholder: QY.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": qY,
                                  spellCheck: !1,
                                  onChange: YY => {
                                    HY(BY(YY.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, oY.jsx)(xH, {
                                  value: String(null !== bY && void 0 !== bY ? bY : ""),
                                  label: qY,
                                  onChange: YY => {
                                    HY(BY(YY))
                                  }
                                });
                              case "colours": {
                                const YY = Array.isArray(bY) ? bY : [],
                                  QY = YY => {
                                    HY(YY.length > 0 ? YY : void 0)
                                  };
                                return (0, oY.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [YY.map(((bY, lY) => (0, oY.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, oY.jsx)(xH, {
                                      value: bY,
                                      label: `${qY} ${lY+1}`,
                                      onChange: bY => {
                                        QY(YY.map(((YY, QY) => QY === lY ? bY : YY)))
                                      }
                                    }), (0, oY.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${lY+1}`,
                                      onClick: () => {
                                        QY(YY.filter(((YY, QY) => QY !== lY)))
                                      },
                                      children: (0, oY.jsx)(xY, {
                                        name: "cross"
                                      })
                                    })]
                                  }, lY))), (0, oY.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var bY;
                                      QY([...YY, null !== (bY = YY.at(-1)) && void 0 !== bY ? bY : "#ffffff"])
                                    },
                                    children: [(0, oY.jsx)(xY, {
                                      name: "plus"
                                    }), 0 === YY.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var VY;
                                const YY = "number" === typeof bY ? bY : Number(null !== (VY = QY.defaultText) && void 0 !== VY ? VY : 0);
                                return (0, oY.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, oY.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: YY,
                                    "aria-label": qY,
                                    onChange: YY => {
                                      HY(Number(YY.target.value))
                                    }
                                  }), (0, oY.jsx)("output", {
                                    children: YY.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, oY.jsxs)("select", {
                                  value: String(null !== bY && void 0 !== bY ? bY : ""),
                                  "aria-label": qY,
                                  onChange: YY => {
                                    HY(BY(YY.target.value))
                                  },
                                  children: [!QY.isRequired && (0, oY.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", QY.defaultText, ")"]
                                  }), vY.options.map((YY => (0, oY.jsx)("option", {
                                    value: YY,
                                    children: YY
                                  }, YY)))]
                                });
                              case "icon":
                                return (0, oY.jsx)(KH, {
                                  value: String(null !== bY && void 0 !== bY ? bY : ""),
                                  fontAwesomeIcons: lY,
                                  onChange: HY
                                })
                            }
                          }

                          function DH(YY) {
                            let QY;
                            try {
                              QY = JSON.parse(YY)
                            } catch (bY) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${bY.message}`
                              }
                            }
                            return bb(QY) ? {
                              part: QY,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function GH(YY) {
                            let {
                              parts: QY,
                              index: bY,
                              fontAwesomeIcons: HY,
                              onChange: vY,
                              fN: qY,
                              onClose: BY
                            } = YY;
                            const VY = (0, lY.useContext)(FQ),
                              pY = (0, lY.useRef)(null),
                              ZY = QY[bY],
                              fY = IQ(ZY),
                              [CY, FY] = (0, lY.useState)((() => JSON.stringify(ZY, null, 2))),
                              KY = (0, lY.useMemo)((() => "other" === fY ? DH(CY).error : null), [fY, CY]);
                            (0, lY.useEffect)((() => {
                              var YY;
                              null === (YY = pY.current) || void 0 === YY || YY.focus()
                            }), []);
                            const eY = (0, oY.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: YY => {
                                YY.target === YY.currentTarget && BY()
                              },
                              children: (0, oY.jsxs)("div", {
                                ref: pY,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${bY+1}: ${UQ[fY]}`,
                                tabIndex: -1,
                                onKeyDown: YY => {
                                  "Escape" === YY.key ? (YY.stopPropagation(), BY()) : "Tab" === YY.key && pY.current && function(YY, QY) {
                                    const bY = Array.from(YY.querySelectorAll(CQ.d)),
                                      lY = bY[0],
                                      HY = bY.at(-1);
                                    if (!lY || !HY) return;
                                    const vY = document.activeElement;
                                    !QY.shiftKey || vY !== lY && vY !== YY ? QY.shiftKey || vY !== HY || (QY.preventDefault(), lY.focus()) : (QY.preventDefault(), HY.focus())
                                  }(pY.current, YY)
                                },
                                children: [(0, oY.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, oY.jsxs)("div", {
                                    children: [(0, oY.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", bY + 1]
                                    }), (0, oY.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: UQ[fY]
                                    })]
                                  }), (0, oY.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: BY,
                                    children: (0, oY.jsx)(xY, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, oY.jsx)(fH, {
                                  parts: QY,
                                  className: "DocsTextDialogPreview"
                                }), (0, oY.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === fY ? (0, oY.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, oY.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, oY.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: CY,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: YY => {
                                        FY(YY.target.value);
                                        const QY = DH(YY.target.value);
                                        null !== QY.part && vY(QY.part)
                                      }
                                    }), KY && (0, oY.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: KY
                                    })]
                                  }) : nQ[fY].map((YY => {
                                    const QY = aQ(ZY, YY.path),
                                      bY = YY.isRequired ? JSON.stringify(TQ(ZY, YY.path)) === JSON.stringify(ZY) : void 0 === QY;
                                    return (0, oY.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, oY.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, oY.jsx)("span", {
                                          children: YY.label
                                        }), (0, oY.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: bY,
                                          "aria-label": `Reset ${YY.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            vY(TQ(ZY, YY.path))
                                          },
                                          children: [(0, oY.jsx)(xY, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, oY.jsx)(eH, {
                                        property: YY,
                                        value: QY,
                                        fontAwesomeIcons: HY,
                                        onChange: QY => {
                                          vY(XQ(ZY, YY.path, QY))
                                        }
                                      }), !YY.isRequired && (0, oY.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", YY.defaultText]
                                      })]
                                    }, YY.path.join("."))
                                  }))
                                }), (0, oY.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, oY.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: qY,
                                    children: [(0, oY.jsx)(xY, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, oY.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: BY,
                                    children: "Done"
                                  })]
                                }), (0, oY.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: CH.map((YY => (0, oY.jsx)("option", {
                                    value: YY
                                  }, YY)))
                                })]
                              })
                            });
                            return VY ? (0, yY.createPortal)(eY, VY) : eY
                          }
                          const AH = [{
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
                            LH = Object.keys(NQ);

                          function mH(YY) {
                            let {
                              fontAwesomeIcons: QY
                            } = YY;
                            const [bY, HY] = (0, lY.useState)(AH[0].parts), [qY, BY] = (0, lY.useState)((() => kQ(AH[0].parts))), [VY, yY] = (0, lY.useState)(null), [pY, ZY] = (0, lY.useState)(!1), [fY, CY] = (0, lY.useState)(null), [FY, KY] = (0, lY.useState)(!1), [eY, DY] = (0, lY.useState)(null), GY = (0, lY.useRef)(null), AY = kQ(bY);
                            (0, lY.useLayoutEffect)((() => {
                              var YY;
                              if (!eY) return;
                              const QY = YY => {
                                  var QY;
                                  return null === (QY = GY.current) || void 0 === QY ? void 0 : QY.querySelector(`[data-focus-key="${YY}"]`)
                                },
                                bY = QY(eY.key);
                              null === (YY = bY && !bY.disabled ? bY : QY(eY.fallback)) || void 0 === YY || YY.focus(), DY(null)
                            }), [eY]);
                            const LY = YY => {
                                HY(YY), BY(kQ(YY)), yY(null)
                              },
                              PY = YY => {
                                LY(bY.filter(((QY, bY) => bY !== YY))), DY({
                                  key: `edit-${Math.min(YY,bY.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              rY = (YY, QY) => {
                                const lY = [...bY],
                                  [HY] = lY.splice(YY, 1);
                                lY.splice(YY + QY, 0, HY), LY(lY);
                                DY({
                                  key: `${QY<0?"up":"down"}-${YY+QY}`,
                                  fallback: `edit-${YY+QY}`
                                })
                              };
                            return (0, oY.jsxs)("section", {
                              ref: GY,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, oY.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, oY.jsxs)("div", {
                                  children: [(0, oY.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, oY.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, oY.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: AH.map((YY => (0, oY.jsx)("button", {
                                  type: "button",
                                  className: vY()("DocsVariantChip", {
                                    Active: AY === kQ(YY.parts)
                                  }),
                                  onClick: () => {
                                    LY(YY.parts)
                                  },
                                  children: YY.label
                                }, YY.label)))
                              }), (0, oY.jsx)(fH, {
                                parts: bY,
                                className: "DocsTextEditorPreview"
                              }), (0, oY.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, oY.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, oY.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, oY.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [bY.map(((YY, QY) => {
                                      const lY = IQ(YY);
                                      return (0, oY.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, oY.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${QY}`,
                                          "aria-label": `Edit part ${QY+1}, ${UQ[lY]}`,
                                          onClick: () => {
                                            CY(QY)
                                          },
                                          children: [(0, oY.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: UQ[lY]
                                          }), (0, oY.jsx)(fH, {
                                            parts: [YY],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== lY && (0, oY.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: RQ(YY)
                                          })]
                                        }), (0, oY.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, oY.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${QY+1} up`,
                                            "data-focus-key": `up-${QY}`,
                                            disabled: 0 === QY,
                                            onClick: () => {
                                              rY(QY, -1)
                                            },
                                            children: (0, oY.jsx)(xY, {
                                              name: "chevron-up"
                                            })
                                          }), (0, oY.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${QY+1} down`,
                                            "data-focus-key": `down-${QY}`,
                                            disabled: QY === bY.length - 1,
                                            onClick: () => {
                                              rY(QY, 1)
                                            },
                                            children: (0, oY.jsx)(xY, {
                                              name: "chevron-down"
                                            })
                                          }), (0, oY.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${QY+1}`,
                                            onClick: () => {
                                              PY(QY)
                                            },
                                            children: (0, oY.jsx)(xY, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, QY)
                                    })), 0 === bY.length && (0, oY.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, oY.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: YY => {
                                      "Escape" === YY.key && FY && (YY.stopPropagation(), KY(!1), DY({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, oY.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": FY,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        KY(!FY)
                                      },
                                      children: [(0, oY.jsx)(xY, {
                                        name: "plus"
                                      }), "Add a part", (0, oY.jsx)(xY, {
                                        name: FY ? "chevron-up" : "chevron-down"
                                      })]
                                    }), FY && (0, oY.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: LH.map((YY => (0, oY.jsx)("li", {
                                        children: (0, oY.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (YY => {
                                              LY([...bY, NQ[YY]]), KY(!1), CY(bY.length)
                                            })(YY)
                                          },
                                          children: UQ[YY]
                                        })
                                      }, YY)))
                                    })]
                                  })]
                                }), (0, oY.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, oY.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, oY.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": pY,
                                      onClick: () => {
                                        ZY(!pY)
                                      },
                                      children: [(0, oY.jsx)(xY, {
                                        name: pY ? "check" : "pencil"
                                      }), pY ? "Done" : "Edit"]
                                    })]
                                  }), pY ? (0, oY.jsxs)(oY.Fragment, {
                                    children: [(0, oY.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: qY,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: YY => {
                                        BY(YY.target.value);
                                        const QY = lb(YY.target.value);
                                        yY(QY.error), QY.parts && HY(QY.parts)
                                      }
                                    }), VY && (0, oY.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: VY
                                    })]
                                  }) : (0, oY.jsx)(mY, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${AY})`
                                  })]
                                })]
                              }), null !== fY && fY < bY.length && (0, oY.jsx)(GH, {
                                parts: bY,
                                index: fY,
                                fontAwesomeIcons: QY,
                                onChange: YY => {
                                  ((YY, QY) => {
                                    LY(bY.map(((bY, lY) => lY === YY ? QY : bY)))
                                  })(fY, YY)
                                },
                                fN: () => {
                                  PY(fY), CY(null)
                                },
                                onClose: () => {
                                  CY(null), DY({
                                    key: `edit-${fY}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var PH = bY(7531),
                            rH = bY(7507),
                            jH = bY(7523),
                            cH = bY(7536),
                            hH = bY(6488);
                          const wH = 40,
                            dH = 800,
                            gH = 150,
                            zH = 8e3,
                            iH = 2e3;

                          function uH(YY, QY) {
                            return 12 * Math.log2(QY / YY)
                          }

                          function OH(YY, QY) {
                            return Math.round(YY * 2 ** (QY / 12) * 10) / 10
                          }

                          function WH(YY) {
                            return `${YY} ms`
                          }

                          function tH(YY) {
                            return `${YY} st`
                          }
                          const EH = [{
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

                          function UH(YY) {
                            let {
                              synth: QY,
                              onChange: bY
                            } = YY;
                            const lY = (0, PH.h)(QY);
                            return (0, oY.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, oY.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, oY.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, oY.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, oY.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, oY.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, oY.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: PH.e.map((YY => (0, oY.jsx)("button", {
                                      type: "button",
                                      className: vY()("DocsVariantChip", {
                                        Active: QY.waveform === YY
                                      }),
                                      "aria-pressed": QY.waveform === YY,
                                      onClick: () => {
                                        bY({
                                          waveform: YY
                                        })
                                      },
                                      children: YY
                                    }, YY)))
                                  })]
                                }), (0, oY.jsx)(Jl, {
                                  label: "Pitch",
                                  min: 0,
                                  max: uH(wH, dH),
                                  step: .1,
                                  value: uH(wH, QY.pitchHz),
                                  format: () => `${QY.pitchHz} Hz`,
                                  onChange: YY => {
                                    bY({
                                      pitchHz: OH(wH, YY)
                                    })
                                  }
                                }), (0, oY.jsx)(Jl, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: QY.syllableMs,
                                  format: WH,
                                  onChange: YY => {
                                    bY({
                                      syllableMs: YY
                                    })
                                  }
                                }), (0, oY.jsx)(Jl, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: QY.volume,
                                  onChange: YY => {
                                    bY({
                                      volume: YY
                                    })
                                  }
                                })]
                              }), (0, oY.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, oY.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, oY.jsx)(Jl, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: QY.durationMs,
                                  format: WH,
                                  onChange: YY => {
                                    bY({
                                      durationMs: YY
                                    })
                                  }
                                }), (0, oY.jsx)(Jl, {
                                  label: "Fade in",
                                  min: 0,
                                  max: lY.durationMs,
                                  step: 1,
                                  value: lY.attackMs,
                                  format: WH,
                                  onChange: YY => {
                                    bY({
                                      attackMs: YY
                                    })
                                  }
                                }), (0, oY.jsx)(Jl, {
                                  label: "Fade out",
                                  min: 0,
                                  max: lY.durationMs - lY.attackMs,
                                  step: 1,
                                  value: lY.releaseMs,
                                  format: WH,
                                  onChange: YY => {
                                    bY({
                                      releaseMs: YY
                                    })
                                  }
                                }), (0, oY.jsx)(Jl, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: QY.glideSemitones,
                                  format: tH,
                                  onChange: YY => {
                                    bY({
                                      glideSemitones: YY
                                    })
                                  }
                                }), (0, oY.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, oY.jsx)(hH.c, {
                                    checked: null !== QY.lowpassHz,
                                    onChange: YY => {
                                      bY({
                                        lowpassHz: YY.target.checked ? iH : null
                                      })
                                    }
                                  }), (0, oY.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== QY.lowpassHz && (0, oY.jsx)(Jl, {
                                  label: "Filter",
                                  min: 0,
                                  max: uH(gH, zH),
                                  step: .1,
                                  value: uH(gH, QY.lowpassHz),
                                  format: () => `${QY.lowpassHz} Hz`,
                                  onChange: YY => {
                                    bY({
                                      lowpassHz: OH(gH, YY)
                                    })
                                  }
                                })]
                              }), (0, oY.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, oY.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), EH.map((YY => {
                                  let {
                                    key: lY,
                                    label: HY,
                                    max: vY
                                  } = YY;
                                  return (0, oY.jsx)(Jl, {
                                    label: HY,
                                    min: 0,
                                    max: vY,
                                    step: .1,
                                    value: QY.intonation[lY],
                                    format: tH,
                                    onChange: YY => {
                                      bY({
                                        intonation: {
                                          ...QY.intonation,
                                          [lY]: YY
                                        }
                                      })
                                    }
                                  }, lY)
                                }))]
                              })]
                            })
                          }
                          const NH = Object.keys(PH.g),
                            IH = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function sH(YY) {
                            var QY;
                            const bY = JSON.stringify((0, PH.h)(YY));
                            return null !== (QY = NH.find((YY => JSON.stringify((0, PH.h)(PH.g[YY])) === bY))) && void 0 !== QY ? QY : null
                          }

                          function nH(YY) {
                            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof YY || null === YY) return JSON.stringify(YY);
                            return `{\n${Object.entries(YY).map((YY=>{let[bY,lY]=YY;return`${QY}    ${bY}: ${nH(lY,`${QY}    `)},`})).join("\n")}\n${QY}}`
                          }

                          function MH(YY, QY, bY) {
                            const lY = sH(YY),
                              HY = [`    line: ${JSON.stringify(QY)},`];
                            return bY && HY.push(`    speakerName: ${JSON.stringify(bY)},`), HY.push("    voice,"), `const voice = ${lY?JSON.stringify(lY):nH((0,PH.h)(YY))}\n\napi.setClientOption(playerId, "dialogue", {\n${HY.join("\n")}\n})`
                          }
                          const aH = 400,
                            XH = 90;
                          let TH = null;

                          function RH(YY, QY, bY) {
                            return TH ??= new AudioContext, TH.resume(), (0, cH.d)(TH, TH.destination, YY, QY, bY, (() => {}))
                          }

                          function SH() {
                            const [YY, QY] = (0, lY.useState)(PH.g.regular), [bY, HY] = (0, lY.useState)(IH[0]), [qY, BY] = (0, lY.useState)("Innkeeper"), [VY, yY] = (0, lY.useState)(0), pY = pl((YY => YY.volume)), ZY = (0, lY.useRef)(null), fY = (0, lY.useRef)(0), CY = (0, lY.useRef)(0), FY = () => {
                              var YY;
                              null === (YY = ZY.current) || void 0 === YY || YY.call(ZY), ZY.current = null
                            };
                            (0, lY.useEffect)((() => () => {
                              var YY;
                              null === (YY = ZY.current) || void 0 === YY || YY.call(ZY), window.clearTimeout(fY.current)
                            }), []);
                            const KY = (0, lY.useMemo)((() => ({
                                line: bY,
                                speakerName: qY || void 0,
                                voice: YY
                              })), [bY, qY, YY]),
                              eY = (0, lY.useRef)(KY);
                            eY.current = KY;
                            const GY = sH(YY),
                              AY = YY => {
                                window.clearTimeout(fY.current), FY();
                                const {
                                  plan: QY,
                                  synth: bY
                                } = (0, jH.g)(YY);
                                bY && (ZY.current = RH(bY, QY.blips, pY)), yY((YY => YY + 1))
                              },
                              LY = MH(YY, bY, qY);
                            return (0, oY.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, oY.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, oY.jsxs)("div", {
                                  children: [(0, oY.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, oY.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, oY.jsx)(DY, {
                                  text: LY,
                                  label: "Copy code"
                                })]
                              }), (0, oY.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [NH.map((YY => (0, oY.jsx)("button", {
                                  type: "button",
                                  className: vY()("DocsVariantChip", {
                                    Active: GY === YY
                                  }),
                                  "aria-pressed": GY === YY,
                                  onClick: () => {
                                    (YY => {
                                      const bY = PH.g[YY];
                                      QY(bY), AY({
                                        ...KY,
                                        voice: bY
                                      })
                                    })(YY)
                                  },
                                  children: YY
                                }, YY))), !GY && (0, oY.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, oY.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, oY.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, oY.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, oY.jsx)(rH.b, {
                                      display: KY
                                    }, VY)
                                  }), (0, oY.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: YY => {
                                      YY.preventDefault(), AY(KY)
                                    },
                                    children: [(0, oY.jsx)("input", {
                                      value: bY,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: YY => {
                                        HY(YY.target.value)
                                      }
                                    }), (0, oY.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, oY.jsx)(xY, {
                                        name: "play"
                                      }), (0, oY.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, oY.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: IH.map((YY => (0, oY.jsx)("button", {
                                      type: "button",
                                      className: vY()("DocsVariantChip", {
                                        Active: bY === YY
                                      }),
                                      onClick: () => {
                                        var QY;
                                        HY(QY = YY), AY({
                                          ...KY,
                                          line: QY
                                        })
                                      },
                                      children: YY
                                    }, YY)))
                                  }), (0, oY.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, oY.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, oY.jsx)("input", {
                                      value: qY,
                                      placeholder: "No name",
                                      onChange: YY => {
                                        BY(YY.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, oY.jsx)(UH, {
                                  synth: YY,
                                  onChange: bY => {
                                    const lY = {
                                      ...YY,
                                      ...bY
                                    };
                                    QY(lY);
                                    const HY = {
                                        ...KY,
                                        voice: lY
                                      },
                                      vY = performance.now();
                                    if (vY - CY.current >= XH) {
                                      CY.current = vY, FY();
                                      const YY = (0, jH.g)(HY).plan.blips[0];
                                      YY && (ZY.current = RH((0, PH.h)(lY), [{
                                        ...YY,
                                        atMs: 0
                                      }], pY))
                                    }
                                    window.clearTimeout(fY.current), fY.current = window.setTimeout((() => {
                                      AY(eY.current)
                                    }), aH)
                                  }
                                })]
                              }), (0, oY.jsx)(mY, {
                                code: LY,
                                lang: "ts"
                              })]
                            })
                          }
                          var JH = bY(7554);
                          const kH = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Yv = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Qv = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Yv}`, "g"), JH.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, JH.m]
                            ];

                          function bv(YY) {
                            return `${YY.pageId}#${YY.anchor}`
                          }
                          let lv, Hv, vv;

                          function qv(YY) {
                            const QY = (0, PY.h)(YY),
                              bY = new Set;
                            for (const [, , lY] of QY.matchAll(PY.e)) {
                              const YY = lY.startsWith("#") ? IY(lY) : null,
                                QY = YY ? bv({
                                  pageId: YY.page.id,
                                  anchor: YY.anchor
                                }) : null;
                              null !== QY && (lv || (lv = new Set(OY.flatMap((YY => hY(YY.layout) ? UY(YY).sections.map((QY => bv({
                                pageId: YY.id,
                                anchor: QY.heading.anchor
                              }))) : [])))), lv).has(QY) && bY.add(QY)
                            }
                            for (const [, , lY] of QY.matchAll(kH)) {
                              const YY = fQ(lY);
                              YY && bY.add(bv(YY))
                            }
                            return bY
                          }

                          function Bv(YY, QY) {
                            const bY = new Set,
                              lY = function(YY) {
                                return YY.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(YY);
                            for (const [, HY] of lY.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) bY.add(HY);
                            for (const [HY, vY] of Qv)
                              for (const [, YY] of(0, JH.f)(lY, HY, vY)) QY.has(YY) && bY.add(YY);
                            return bY
                          }

                          function Vv(YY, QY, bY, lY) {
                            const HY = YY.get(QY);
                            HY ? !lY && HY.some((YY => YY.pageId === bY.pageId)) || HY.push(bY) : YY.set(QY, [bY])
                          }
                          const yv = /^[A-Za-z_$][\w$]*$/;

                          function pv(YY) {
                            return yv.test(YY.name) ? YY.name : "options"
                          }

                          function Zv(YY, QY) {
                            const bY = YY.params.map(pv).join(", ");
                            return QY ? `${YY.name} = (${bY}) => {\n\t\n}` : `api.${YY.name}(${bY})`
                          }

                          function fv(YY) {
                            let {
                              method: QY,
                              isCallback: bY
                            } = YY;
                            return (0, oY.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, oY.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [bY ? (0, oY.jsxs)(oY.Fragment, {
                                  children: [(0, oY.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: QY.name
                                  }), (0, oY.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, oY.jsxs)(oY.Fragment, {
                                  children: [(0, oY.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, oY.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: QY.name
                                  }), (0, oY.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), QY.params.map(((YY, bY) => (0, oY.jsxs)(lY.Fragment, {
                                  children: [bY > 0 && (0, oY.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, oY.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${QY.name}-${pv(YY)}`,
                                    children: YY.name
                                  })]
                                }, YY.name))), (0, oY.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: bY ? ") => " : ")"
                                }), bY && !QY.returns && (0, oY.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), QY.returns && QY.returns.type && (0, oY.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!bY && (0, oY.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, oY.jsx)(jQ, {
                                  type: QY.returns.type
                                })]
                              })]
                            })
                          }

                          function Cv(YY) {
                            let {
                              title: QY,
                              references: bY
                            } = YY;
                            const HY = (0, lY.useContext)(oQ);
                            return (0, oY.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, oY.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: QY
                              }), bY.map((YY => (0, oY.jsx)(qY.c, {
                                to: nY(HY, tY(YY.pageId), YY.anchor),
                                children: YY.label
                              }, `${YY.pageId}#${YY.anchor}`)))]
                            })
                          }

                          function ov(YY) {
                            var QY, bY;
                            let {
                              pageId: lY,
                              anchor: HY
                            } = YY;
                            const vY = bv({
                                pageId: lY,
                                anchor: HY
                              }),
                              qY = null !== (QY = function() {
                                if (!vv) {
                                  vv = new Map;
                                  const lY = new Set(OY.filter((YY => "callbacks" === YY.layout)).flatMap((YY => UY(YY).sections.map((YY => YY.heading.text)))));
                                  for (const HY of OY)
                                    if ("article" === HY.layout || "snippets" === HY.layout)
                                      for (const vY of (0, PY.u)(UY(HY)))
                                        for (const {
                                            code: qY
                                          }
                                          of(0, PY.i)(vY.blocks))
                                          for (const BY of Bv(qY, lY)) {
                                            const lY = ZQ().get(BY);
                                            if (lY) {
                                              var YY, QY, bY;
                                              const qY = {
                                                pageId: HY.id,
                                                anchor: null !== (YY = null === (QY = vY.heading) || void 0 === QY ? void 0 : QY.anchor) && void 0 !== YY ? YY : "",
                                                label: null !== (bY = HY.navTitle) && void 0 !== bY ? bY : HY.title
                                              };
                                              Vv(vv, bv(lY), qY, !1)
                                            }
                                          }
                                }
                                return vv
                              }().get(vY)) && void 0 !== QY ? QY : [],
                              BY = null !== (bY = function() {
                                if (!Hv) {
                                  Hv = new Map;
                                  const YY = tY("changelog");
                                  for (const QY of UY(YY).sections) {
                                    const bY = new Set(QY.blocks.flatMap((YY => [...qv(YY)])));
                                    for (const lY of bY) {
                                      const bY = {
                                        pageId: YY.id,
                                        anchor: QY.heading.anchor,
                                        label: QY.heading.text
                                      };
                                      Vv(Hv, lY, bY, !0)
                                    }
                                  }
                                }
                                return Hv
                              }().get(vY)) && void 0 !== bY ? bY : [];
                            return 0 === qY.length && 0 === BY.length ? null : (0, oY.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [qY.length > 0 && (0, oY.jsx)(Cv, {
                                title: "Used in",
                                references: qY
                              }), BY.length > 0 && (0, oY.jsx)(Cv, {
                                title: "Changelog",
                                references: BY
                              })]
                            })
                          }

                          function Fv(YY) {
                            let {
                              method: QY,
                              pageId: bY,
                              anchor: lY,
                              isCallback: HY
                            } = YY;
                            const vY = HY ? void 0 : BQ().get(QY.name),
                              qY = QY.description.length > 0 || null === vY || void 0 === vY || !vY.description ? QY.description : (0, PY.z)(vY.description);
                            return (0, oY.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, oY.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, oY.jsx)(yb, {
                                  level: 2,
                                  text: QY.name,
                                  anchor: lY,
                                  className: "DocsCardTitle"
                                }), (0, oY.jsx)(DY, {
                                  text: Zv(QY, HY),
                                  label: HY ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, oY.jsx)(fv, {
                                method: QY,
                                isCallback: HY
                              }), vY && null !== vY.deprecation && (0, oY.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, oY.jsx)("strong", {
                                  children: "Deprecated"
                                }), vY.deprecation && (0, oY.jsxs)(oY.Fragment, {
                                  children: [": ", (0, oY.jsx)(mQ, {
                                    text: (BY = vY.deprecation, (0, JH.s)(BY, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, JH.k)("`\\w"), (YY => {
                                      let [QY] = YY;
                                      return ZQ().has(QY) ? `\`${QY}\`` : QY
                                    })))
                                  })]
                                })]
                              }), qY.length > 0 && (0, oY.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, oY.jsx)(Cb, {
                                  blocks: qY
                                })
                              }), QY.params.length > 0 && (0, oY.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, oY.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, oY.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: QY.params.map((YY => (0, oY.jsxs)("div", {
                                    id: `${QY.name}-${pv(YY)}`,
                                    className: "DocsParam",
                                    children: [(0, oY.jsxs)("dt", {
                                      children: [(0, oY.jsx)("code", {
                                        className: "DocsParamName",
                                        children: YY.name
                                      }), (0, oY.jsx)(jQ, {
                                        type: YY.type
                                      })]
                                    }), YY.description && (0, oY.jsx)("dd", {
                                      children: (0, oY.jsx)(mQ, {
                                        text: YY.description
                                      })
                                    })]
                                  }, YY.name)))
                                })]
                              }), QY.returns && (QY.returns.type || QY.returns.description.length > 0) && (0, oY.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, oY.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, oY.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [QY.returns.type && (0, oY.jsx)(jQ, {
                                    type: QY.returns.type
                                  }), QY.returns.description.length > 0 && (0, oY.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, oY.jsx)(Cb, {
                                      blocks: QY.returns.description
                                    })
                                  })]
                                })]
                              }), (0, oY.jsx)(ov, {
                                pageId: bY,
                                anchor: lY
                              })]
                            });
                            var BY
                          }

                          function xv(YY) {
                            var QY;
                            return null !== YY.defaultValue && "undefined" !== YY.defaultValue ? YY.defaultValue : null !== (QY = YY.example) && void 0 !== QY ? QY : "value"
                          }

                          function Kv(YY) {
                            let {
                              setting: QY,
                              pageId: bY,
                              anchor: lY,
                              setterSnippet: HY
                            } = YY;
                            const vY = null === QY.defaultValue ? null : eQ(QY.defaultValue);
                            return (0, oY.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, oY.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, oY.jsx)(yb, {
                                  level: 2,
                                  text: QY.name,
                                  anchor: lY,
                                  className: "DocsCardTitle"
                                }), (0, oY.jsx)(DY, {
                                  text: HY(QY.name, xv(QY)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, oY.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, oY.jsxs)("div", {
                                  children: [(0, oY.jsx)("dt", {
                                    children: "Type"
                                  }), (0, oY.jsx)("dd", {
                                    children: (0, oY.jsx)(jQ, {
                                      type: QY.type
                                    })
                                  })]
                                }), null !== QY.defaultValue && (0, oY.jsxs)("div", {
                                  children: [(0, oY.jsx)("dt", {
                                    children: "Default"
                                  }), (0, oY.jsx)("dd", {
                                    children: (0, oY.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [vY && (0, oY.jsx)(DQ, {
                                        colour: vY
                                      }), QY.defaultValue]
                                    })
                                  })]
                                }), null !== QY.example && (0, oY.jsxs)("div", {
                                  children: [(0, oY.jsx)("dt", {
                                    children: "Example"
                                  }), (0, oY.jsx)("dd", {
                                    children: (0, oY.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: QY.example
                                    })
                                  })]
                                })]
                              }), QY.description.length > 0 && (0, oY.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, oY.jsx)(Cb, {
                                  blocks: QY.description
                                })
                              }), (0, oY.jsx)(ov, {
                                pageId: bY,
                                anchor: lY
                              })]
                            })
                          }

                          function ev(YY) {
                            let {
                              section: QY
                            } = YY;
                            return (0, oY.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, oY.jsx)(yb, {
                                level: 2,
                                text: QY.heading.text,
                                anchor: QY.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, oY.jsx)("div", {
                                className: "DocsProse",
                                children: (0, oY.jsx)(Cb, {
                                  blocks: QY.blocks
                                })
                              })]
                            })
                          }

                          function Dv(YY) {
                            let {
                              section: QY
                            } = YY;
                            return (0, oY.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, oY.jsx)(yb, {
                                level: QY.heading.level,
                                text: QY.heading.text,
                                anchor: QY.heading.anchor
                              }), (0, oY.jsx)(Cb, {
                                blocks: QY.blocks
                              })]
                            })
                          }
                          const Gv = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function Av(YY) {
                            let {
                              page: QY,
                              section: bY
                            } = YY;
                            if ("methods" === QY.layout || "callbacks" === QY.layout) return (0, oY.jsx)(Fv, {
                              method: mb(bY),
                              pageId: QY.id,
                              anchor: bY.heading.anchor,
                              isCallback: "callbacks" === QY.layout
                            });
                            if ("settings" === QY.layout) {
                              const YY = function(YY) {
                                const QY = {
                                  name: YY.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const lY of YY.blocks) {
                                  var bY;
                                  if (Lb(lY)) continue;
                                  const YY = "paragraph" === lY.kind ? lY.text.match(Pb) : null;
                                  if (!YY) {
                                    QY.description.push(lY);
                                    continue
                                  }
                                  const HY = null !== (bY = Ab(YY[2])) && void 0 !== bY ? bY : YY[2];
                                  "Type" === YY[1] ? QY.type = HY : "Default" === YY[1] ? QY.defaultValue = HY : "" !== HY && (QY.example = HY)
                                }
                                return QY.type ? QY : null
                              }(bY);
                              if (YY) return (0, oY.jsx)(Kv, {
                                setting: YY,
                                pageId: QY.id,
                                anchor: bY.heading.anchor,
                                setterSnippet: QY.setterSnippet
                              })
                            }
                            return "snippets" === QY.layout ? (0, oY.jsx)(ev, {
                              section: bY
                            }) : "changelog" === QY.layout ? (0, oY.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, oY.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, oY.jsx)(yb, {
                                  level: 2,
                                  text: bY.heading.text,
                                  anchor: bY.heading.anchor
                                })
                              }), (0, oY.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, oY.jsx)(Cb, {
                                  blocks: rb(bY.blocks)
                                })
                              })]
                            }) : QY.gallery ? (0, oY.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, oY.jsx)(yb, {
                                level: bY.heading.level,
                                text: bY.heading.text,
                                anchor: bY.heading.anchor
                              }), (0, oY.jsx)(jl, {
                                kind: QY.gallery,
                                content: UY(QY),
                                blocks: bY.blocks
                              })]
                            }) : (0, oY.jsx)(Dv, {
                              section: bY
                            })
                          }

                          function Lv(YY) {
                            let {
                              page: QY,
                              onTocChange: bY
                            } = YY;
                            const HY = UY(QY),
                              [vY, qY] = (0, lY.useState)(""),
                              BY = "article" !== QY.layout,
                              VY = xb(QY.gallery) ? QY.gallery : null,
                              yY = null !== VY,
                              pY = vY.trim().toLowerCase(),
                              ZY = (0, lY.useRef)(null),
                              fY = (0, lY.useCallback)((YY => {
                                var QY;
                                null === (QY = ZY.current) || void 0 === QY || QY.preview(YY)
                              }), []),
                              CY = (0, lY.useMemo)((() => {
                                if (!QY.hasParticlePlayground) return [];
                                const YY = wb(HY.intro).find((YY => "names" === YY.kind && !YY.names.some((YY => null !== Eb(YY.name)))));
                                return "names" === (null === YY || void 0 === YY ? void 0 : YY.kind) ? YY.names.map((YY => YY.name)) : []
                              }), [QY, HY]),
                              FY = (0, lY.useMemo)((() => {
                                if (!QY.hasTextPlayground) return [];
                                const YY = HY.sections.flatMap((YY => YY.blocks.flatMap((YY => {
                                  var QY;
                                  return (null !== (QY = hb(YY)) && void 0 !== QY ? QY : []).flatMap((YY => EQ(YY.name) ? [YY.name] : []))
                                }))));
                                return [...new Set(YY)]
                              }), [QY, HY]),
                              xY = (0, lY.useMemo)((() => pY ? HY.sections.filter((YY => function(YY, QY) {
                                return !!YY.heading.text.toLowerCase().includes(QY) || YY.blocks.some((YY => (0, PY.h)(YY).toLowerCase().includes(QY)))
                              }(YY, pY))) : HY.sections), [HY, pY]),
                              KY = (0, lY.useMemo)((() => function(YY, QY) {
                                return "article" !== YY.layout ? QY.map((YY => ({
                                  anchor: YY.heading.anchor,
                                  text: YY.heading.text,
                                  level: 2
                                }))) : QY.flatMap((YY => {
                                  const QY = YY.blocks.flatMap((YY => "heading" === YY.kind && 3 === YY.level ? [{
                                    anchor: YY.anchor,
                                    text: YY.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: YY.heading.anchor,
                                    text: YY.heading.text,
                                    level: 2
                                  }, ...QY]
                                }))
                              }(QY, xY)), [QY, xY]);
                            return (0, lY.useEffect)((() => {
                              bY(KY)
                            }), [KY, bY]), (0, oY.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, oY.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, oY.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: HY.title || QY.title
                                }), (0, oY.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: QY.summary
                                }), (0, oY.jsx)(Tl, {
                                  page: QY
                                }), BY && (0, oY.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, oY.jsxs)("span", {
                                    children: [(0, oY.jsx)("strong", {
                                      children: HY.sections.length
                                    }), " ", Gv[QY.layout]]
                                  })
                                })]
                              }), "" === QY.slug && (0, oY.jsx)(hl, {}), VY && (0, oY.jsx)(zl, {
                                kind: VY
                              }, VY), QY.hasParticlePlayground && (0, oY.jsx)(BH, {
                                ref: ZY,
                                textures: CY
                              }), !yY && HY.intro.length > 0 && (0, oY.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: QY.gallery ? (0, oY.jsx)(Kl.Provider, {
                                  value: QY.hasParticlePlayground ? fY : null,
                                  children: (0, oY.jsx)(jl, {
                                    kind: QY.gallery,
                                    content: HY,
                                    blocks: HY.intro
                                  })
                                }) : (0, oY.jsx)(Cb, {
                                  blocks: rb(HY.intro)
                                })
                              }), QY.hasTextPlayground && (0, oY.jsx)(mH, {
                                fontAwesomeIcons: FY
                              }), QY.hasVoicePlayground && (0, oY.jsx)(SH, {}), QY.childPageIds && (0, oY.jsx)(hl, {
                                cards: QY.childPageIds.map((YY => ({
                                  pageId: YY
                                }))),
                                label: QY.title
                              }), BY && (0, oY.jsx)(Db, {
                                className: "DocsFilterBar",
                                value: vY,
                                placeholder: `Filter ${HY.sections.length} ${Gv[QY.layout]}\u2026`,
                                label: `Filter ${Gv[QY.layout]}`,
                                onChange: qY,
                                count: pY ? {
                                  visible: xY.length,
                                  total: HY.sections.length
                                } : null
                              }), !yY && (0, oY.jsxs)("div", {
                                className: `DocsSections Layout-${QY.layout}`,
                                children: [xY.map((YY => (0, oY.jsx)(Av, {
                                  page: QY,
                                  section: YY
                                }, YY.heading.anchor))), 0 === xY.length && (0, oY.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Gv[QY.layout], " match \u201c", vY, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const mv = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Pv(YY) {
                            let {
                              entry: QY,
                              isActive: bY,
                              onNavigate: lY,
                              label: HY,
                              children: qY
                            } = YY;
                            return (0, oY.jsx)("a", {
                              href: `#${QY.anchor}`,
                              "aria-label": HY,
                              className: vY()(`Level${QY.level}`, {
                                Active: bY
                              }),
                              "aria-current": bY ? "location" : void 0,
                              onClick: YY => {
                                YY.preventDefault(), lY(QY.anchor)
                              },
                              children: qY
                            })
                          }

                          function rv(YY) {
                            let {
                              toc: QY,
                              activeAnchor: bY,
                              onNavigate: HY
                            } = YY;
                            const qY = Math.max(0, QY.findIndex((YY => YY.anchor === bY))),
                              BY = (0, lY.useRef)(null),
                              VY = (0, lY.useRef)(!1);
                            (0, lY.useEffect)((() => {
                              var YY, bY;
                              const lY = null === (YY = BY.current) || void 0 === YY ? void 0 : YY.closest(".DocsToc"),
                                HY = null === (bY = BY.current) || void 0 === bY ? void 0 : bY.querySelector(".DocsTimelineNotch.Active");
                              if (!lY || !HY) return;
                              let vY = 0;
                              if (qY === QY.length - 1) vY = lY.scrollHeight;
                              else if (qY > 0) {
                                const YY = lY.getBoundingClientRect(),
                                  QY = HY.getBoundingClientRect();
                                vY = lY.scrollTop + QY.top + QY.height / 2 - (YY.top + lY.clientHeight / 2)
                              }
                              lY.scrollTo({
                                top: vY,
                                behavior: VY.current ? "smooth" : "auto"
                              }), VY.current = !0
                            }), [qY, QY.length]);
                            const yY = [];
                            return QY.forEach(((YY, QY) => {
                              var bY, lY, HY;
                              const vY = function(YY) {
                                  const QY = YY.trim().match(mv);
                                  return QY ? {
                                    day: QY[1],
                                    month: `${QY[2]} ${QY[3]}`
                                  } : null
                                }(YY.text),
                                qY = null !== (bY = null === vY || void 0 === vY ? void 0 : vY.month) && void 0 !== bY ? bY : null;
                              null !== qY && (null === (lY = yY.at(-1)) || void 0 === lY ? void 0 : lY.month) === qY || yY.push({
                                month: qY,
                                entries: []
                              }), yY.at(-1).entries.push({
                                entry: YY,
                                day: null !== (HY = null === vY || void 0 === vY ? void 0 : vY.day) && void 0 !== HY ? HY : null,
                                index: QY
                              })
                            })), (0, oY.jsx)("ol", {
                              ref: BY,
                              className: "DocsTimeline",
                              children: yY.map((YY => {
                                let {
                                  month: QY,
                                  entries: bY
                                } = YY;
                                return (0, oY.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [QY && (0, oY.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: QY
                                  }), (0, oY.jsx)("ol", {
                                    children: bY.map((YY => {
                                      let {
                                        entry: QY,
                                        day: bY,
                                        index: lY
                                      } = YY;
                                      return (0, oY.jsx)("li", {
                                        className: vY()("DocsTimelineNotch", {
                                          Passed: lY < qY,
                                          Active: lY === qY
                                        }),
                                        children: (0, oY.jsx)(Pv, {
                                          entry: QY,
                                          isActive: lY === qY,
                                          onNavigate: HY,
                                          label: QY.text,
                                          children: (0, oY.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== bY && void 0 !== bY ? bY : QY.text
                                          })
                                        })
                                      }, QY.anchor)
                                    }))
                                  })]
                                }, bY[0].entry.anchor)
                              }))
                            })
                          }

                          function jv(YY) {
                            let {
                              isChangelog: QY,
                              toc: bY,
                              activeAnchor: lY,
                              onNavigate: HY
                            } = YY;
                            return 0 === bY.length ? null : (0, oY.jsxs)(oY.Fragment, {
                              children: [(0, oY.jsx)("div", {
                                className: "DocsTocTitle",
                                children: QY ? "Updates" : "On this page"
                              }), QY ? (0, oY.jsx)(rv, {
                                toc: bY,
                                activeAnchor: lY,
                                onNavigate: HY
                              }) : (0, oY.jsx)("ul", {
                                children: bY.map((YY => (0, oY.jsx)("li", {
                                  children: (0, oY.jsx)(Pv, {
                                    entry: YY,
                                    isActive: YY.anchor === lY,
                                    onNavigate: HY,
                                    children: YY.text.replace(/`/g, "")
                                  })
                                }, YY.anchor)))
                              })]
                            })
                          }
                          const cv = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            hv = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            wv = 20,
                            dv = 10,
                            gv = 40,
                            zv = 120;
                          let iv;

                          function uv(YY) {
                            const QY = YY.gallery;
                            if (!QY) return [];
                            if (xb(QY)) return function(YY) {
                              return eb(YY).entries.map((YY => YY.name))
                            }(QY).map((bY => ({
                              page: YY,
                              anchor: gb(QY, bY),
                              title: bY,
                              kind: hv[QY],
                              text: "",
                              listedUnder: YY.title
                            })));
                            const bY = UY(YY);
                            return (0, PY.u)(bY).flatMap((lY => {
                              const HY = lY.heading ? `${YY.title} \u203a ${lY.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : YY.title;
                              return ib(QY, bY, lY.blocks).flatMap((bY => "names" !== bY.kind ? [] : bY.names.map((lY => {
                                const vY = bY.isSongs ? "Song" : hv[QY];
                                return {
                                  page: YY,
                                  anchor: lY.anchor,
                                  title: lY.name,
                                  kind: vY,
                                  text: "",
                                  listedUnder: HY
                                }
                              }))))
                            }))
                          }

                          function Ov(YY, QY, bY) {
                            const lY = YY.title.toLowerCase();
                            let HY = 0;
                            if (lY === QY) HY = 100;
                            else if (lY.startsWith(QY)) HY = 80;
                            else if (lY.includes(QY)) HY = 60;
                            else if (bY.every((YY => lY.includes(YY)))) HY = 45;
                            else {
                              if (!YY.text.toLowerCase().includes(QY)) return 0;
                              HY = 20
                            }
                            return HY - Math.min(lY.length / 10, 9) + ("Page" === YY.kind ? 8 : "Method" === YY.kind ? 3 : 0) - (YY.listedUnder ? wv : 0)
                          }

                          function Wv(YY, QY) {
                            const bY = YY.toLowerCase().indexOf(QY),
                              lY = Math.max(0, bY - zv / 3);
                            return `${lY>0?"\u2026":""}${YY.slice(lY,lY+zv)}${lY+zv<YY.length?"\u2026":""}`
                          }

                          function tv(YY) {
                            let {
                              text: QY,
                              query: bY
                            } = YY;
                            const lY = bY ? QY.toLowerCase().indexOf(bY) : -1;
                            return -1 === lY ? (0, oY.jsx)(oY.Fragment, {
                              children: QY
                            }) : (0, oY.jsxs)(oY.Fragment, {
                              children: [QY.slice(0, lY), (0, oY.jsx)("mark", {
                                children: QY.slice(lY, lY + bY.length)
                              }), QY.slice(lY + bY.length)]
                            })
                          }

                          function Ev(YY) {
                            let {
                              basePath: QY,
                              onClose: bY
                            } = YY;
                            const HY = (0, BY.v)(),
                              [qY, VY] = (0, lY.useState)(""),
                              [yY, pY] = (0, lY.useState)(0),
                              ZY = (0, lY.useRef)(null),
                              fY = (0, lY.useRef)(null),
                              CY = qY.trim().toLowerCase(),
                              FY = (0, lY.useMemo)((() => {
                                const YY = (iv || (iv = OY.flatMap((YY => {
                                  const QY = UY(YY);
                                  return [{
                                    page: YY,
                                    anchor: "",
                                    title: YY.title,
                                    kind: "Page",
                                    text: YY.summary
                                  }, ...QY.sections.flatMap((QY => {
                                    const bY = QY.blocks.filter((YY => "paragraph" === YY.kind)).map(PY.h).join(" ").replace(/[`*]/g, ""),
                                      lY = {
                                        page: YY,
                                        anchor: QY.heading.anchor,
                                        title: QY.heading.text.replace(/`/g, ""),
                                        kind: cv[YY.layout],
                                        text: bY
                                      },
                                      HY = QY.blocks.flatMap((QY => "article" === YY.layout && "heading" === QY.kind && 3 === QY.level ? [{
                                        page: YY,
                                        anchor: QY.anchor,
                                        title: QY.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: lY.title
                                      }] : []));
                                    return [lY, ...HY]
                                  })), ...uv(YY)]
                                }))), iv);
                                if (!CY) return YY.filter((YY => "Page" === YY.kind));
                                const QY = CY.split(/\s+/);
                                let bY = 0;
                                return YY.map((YY => ({
                                  entry: YY,
                                  score: Ov(YY, CY, QY)
                                }))).filter((YY => YY.score > 0)).sort(((YY, QY) => QY.score - YY.score)).filter((YY => !YY.entry.listedUnder || (bY++, bY <= dv))).slice(0, gv).map((YY => YY.entry))
                              }), [CY]);
                            (0, lY.useEffect)((() => {
                              pY(0)
                            }), [CY]), (0, lY.useEffect)((() => {
                              const YY = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === YY || void 0 === YY || YY.focus()
                              }
                            }), []), (0, lY.useEffect)((() => {
                              var YY, QY;
                              null === (YY = ZY.current) || void 0 === YY || null === (QY = YY.querySelector(".Active")) || void 0 === QY || QY.scrollIntoView({
                                block: "nearest"
                              })
                            }), [yY]);
                            const KY = YY => {
                              HY(nY(QY, YY.page, YY.anchor)), bY()
                            };
                            return (0, oY.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: YY => {
                                YY.target === YY.currentTarget && bY()
                              },
                              children: (0, oY.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: YY => {
                                  YY.target !== fY.current && YY.preventDefault()
                                },
                                onKeyDown: YY => {
                                  if ("Escape" === YY.key) bY();
                                  else if ("Tab" === YY.key) {
                                    var QY;
                                    YY.preventDefault(), null === (QY = fY.current) || void 0 === QY || QY.focus()
                                  }
                                },
                                children: [(0, oY.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, oY.jsx)(xY, {
                                    name: "magnifying-glass"
                                  }), (0, oY.jsx)("input", {
                                    ref: fY,
                                    autoFocus: !0,
                                    value: qY,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": FY.length > 0 ? `DocsSearchResult-${yY}` : void 0,
                                    onChange: YY => {
                                      VY(YY.target.value)
                                    },
                                    onKeyDown: YY => {
                                      if ("ArrowDown" === YY.key || "ArrowUp" === YY.key) {
                                        YY.preventDefault();
                                        const QY = "ArrowDown" === YY.key ? 1 : -1;
                                        pY((yY + QY + FY.length) % Math.max(FY.length, 1))
                                      } else "Enter" === YY.key && FY[yY] && KY(FY[yY])
                                    }
                                  }), (0, oY.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, oY.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: ZY,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!CY && (0, oY.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), FY.map(((YY, QY) => {
                                    var bY;
                                    return (0, oY.jsxs)("li", {
                                      id: `DocsSearchResult-${QY}`,
                                      role: "option",
                                      "aria-selected": QY === yY,
                                      className: vY()("DocsSearchResult", {
                                        Active: QY === yY
                                      }),
                                      onMouseMove: () => {
                                        pY(QY)
                                      },
                                      onClick: () => {
                                        KY(YY)
                                      },
                                      children: [(0, oY.jsx)(xY, {
                                        name: YY.page.icon
                                      }), (0, oY.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, oY.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, oY.jsx)(tv, {
                                            text: YY.title,
                                            query: CY
                                          })
                                        }), YY.text && (0, oY.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, oY.jsx)(tv, {
                                            text: Wv(YY.text, CY),
                                            query: CY
                                          })
                                        })]
                                      }), (0, oY.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === YY.kind ? "Page" : null !== (bY = YY.listedUnder) && void 0 !== bY ? bY : `${YY.kind} \xb7 ${YY.page.title}`
                                      })]
                                    }, `${YY.page.id}#${YY.anchor}`)
                                  })), CY && 0 === FY.length && (0, oY.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", qY, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Uv(YY, QY) {
                            if (QY < 10) return `${YY.toFixed(1)}s`;
                            const bY = Math.floor(YY);
                            return `${Math.floor(bY/60)}:${String(bY%60).padStart(2,"0")}`
                          }

                          function Nv() {
                            const YY = pl((YY => YY.track)),
                              QY = pl((YY => YY.volume)),
                              [bY, HY] = (0, lY.useState)(0),
                              qY = (0, lY.useRef)(Ql);
                            if ((0, lY.useEffect)((() => {
                                if (!YY) return;
                                if (HY(ol()), "playing" !== YY.status) return;
                                let QY = 0;
                                const bY = () => {
                                  HY(ol()), QY = requestAnimationFrame(bY)
                                };
                                return QY = requestAnimationFrame(bY), () => {
                                  cancelAnimationFrame(QY)
                                }
                              }), [YY]), !YY) return null;
                            const BY = "paused" !== YY.status,
                              VY = Math.min(bY, YY.duration);
                            return (0, oY.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, oY.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, oY.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": BY ? `Pause ${YY.name}` : `Play ${YY.name}`,
                                  onClick: Cl,
                                  children: (0, oY.jsx)(xY, {
                                    name: BY ? "pause" : "play"
                                  })
                                }), (0, oY.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, oY.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, oY.jsx)("code", {
                                      children: YY.name
                                    }), (0, oY.jsx)("span", {
                                      children: YY.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, oY.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, oY.jsx)("span", {
                                      children: Uv(VY, YY.duration)
                                    }), (0, oY.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: YY.duration || 1,
                                      step: .01,
                                      value: VY,
                                      disabled: 0 === YY.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Uv(VY,YY.duration)} of ${Uv(YY.duration,YY.duration)}`,
                                      onChange: YY => {
                                        const QY = Number(YY.target.value);
                                        ! function(YY) {
                                          var QY;
                                          ql = YY, null === (QY = Hl) || void 0 === QY || QY.seek(YY)
                                        }(QY), HY(QY)
                                      }
                                    }), (0, oY.jsx)("span", {
                                      children: YY.duration > 0 ? Uv(YY.duration, YY.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, oY.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, oY.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === QY ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === QY ? Fl(qY.current) : (qY.current = QY, Fl(0))
                                    },
                                    children: (0, oY.jsx)(xY, {
                                      name: "volume",
                                      className: vY()({
                                        Muted: 0 === QY
                                      })
                                    })
                                  }), (0, oY.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: QY,
                                    "aria-label": "Volume",
                                    onChange: YY => {
                                      Fl(Number(YY.target.value))
                                    }
                                  })]
                                }), (0, oY.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var QY;
                                    null === (QY = document.querySelector(`[data-docs-track="${CSS.escape(bl(YY.name,YY.isSong))}"]`)) || void 0 === QY || QY.focus(), xl()
                                  },
                                  children: (0, oY.jsx)(xY, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Iv = bY(29);
                          const sv = "docsTheme",
                            nv = window.matchMedia("(prefers-color-scheme: light)");

                          function Mv(YY) {
                            let {
                              theme: QY,
                              onChange: bY
                            } = YY;
                            const lY = "dark" === QY ? "light" : "dark";
                            return (0, oY.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${lY} theme`,
                              title: `Switch to ${lY} theme`,
                              onClick: () => {
                                bY(lY)
                              },
                              children: (0, oY.jsx)(xY, {
                                name: "dark" === QY ? "moon" : "sun"
                              })
                            })
                          }
                          const av = "https://github.com/Bloxdy/code-api",
                            Xv = "https://discord.gg/playbloxd",
                            Tv = 180,
                            Rv = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Sv(YY) {
                            let {
                              basePath: QY,
                              activePageId: bY,
                              onNavigate: lY
                            } = YY;
                            return (0, oY.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: WY.map((YY => (0, oY.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, oY.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: YY.title
                                }), YY.pageIds.map((YY => {
                                  var HY;
                                  const BY = tY(YY);
                                  return (0, oY.jsxs)(qY.c, {
                                    to: nY(QY, BY),
                                    className: vY()("DocsNavLink", {
                                      Active: BY.id === bY
                                    }),
                                    "aria-current": BY.id === bY ? "page" : void 0,
                                    onClick: lY,
                                    children: [(0, oY.jsx)(xY, {
                                      name: BY.icon
                                    }), (0, oY.jsx)("span", {
                                      children: null !== (HY = BY.navTitle) && void 0 !== HY ? HY : BY.title
                                    })]
                                  }, BY.id)
                                }))]
                              }, YY.title)))
                            })
                          }

                          function Jv(YY) {
                            let {
                              basePath: QY,
                              pageId: bY
                            } = YY;
                            const lY = WY.flatMap((YY => YY.pageIds)),
                              HY = lY.indexOf(bY),
                              vY = HY > 0 ? tY(lY[HY - 1]) : null,
                              BY = HY < lY.length - 1 ? tY(lY[HY + 1]) : null;
                            return (0, oY.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [vY ? (0, oY.jsxs)(qY.c, {
                                className: "DocsPagerLink Previous",
                                to: nY(QY, vY),
                                children: [(0, oY.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, oY.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: vY.title
                                })]
                              }) : (0, oY.jsx)("span", {}), BY && (0, oY.jsxs)(qY.c, {
                                className: "DocsPagerLink Next",
                                to: nY(QY, BY),
                                children: [(0, oY.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, oY.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: BY.title
                                })]
                              })]
                            })
                          }

                          function kv(YY) {
                            let {
                              basePath: QY,
                              embedded: bY = !1
                            } = YY;
                            const {
                              pageSlug: HY = ""
                            } = (0, BY.B)(), yY = (0, BY.r)(), pY = (0, BY.v)(), ZY = (fY = HY, OY.find((YY => YY.slug === fY)));
                            var fY;
                            const [CY, FY] = function() {
                              const [YY, QY] = (0, lY.useState)((() => {
                                const YY = Iv.k.getItem(sv);
                                return "dark" === YY || "light" === YY ? YY : null
                              })), [bY, HY] = (0, lY.useState)(nv.matches ? "light" : "dark");
                              return (0, lY.useEffect)((() => {
                                const YY = () => {
                                  HY(nv.matches ? "light" : "dark")
                                };
                                return nv.addEventListener("change", YY), () => {
                                  nv.removeEventListener("change", YY)
                                }
                              }), []), [null !== YY && void 0 !== YY ? YY : bY, YY => {
                                Iv.k.setItem(sv, YY), QY(YY)
                              }]
                            }(), [KY, eY] = (0, lY.useState)(null), [DY, GY] = (0, lY.useState)(!1), [AY, LY] = (0, lY.useState)(!1), [mY, rY] = (0, lY.useState)([]), jY = function(YY, QY) {
                              const [bY, HY] = (0, lY.useState)("");
                              return (0, lY.useEffect)((() => {
                                if (!QY) return;
                                let bY = 0;
                                const lY = () => {
                                    var lY, vY;
                                    bY = 0;
                                    const qY = QY.getBoundingClientRect().top + Tv;
                                    let BY = null !== (lY = null === (vY = YY[0]) || void 0 === vY ? void 0 : vY.anchor) && void 0 !== lY ? lY : "";
                                    for (const QY of YY) {
                                      const YY = document.getElementById(QY.anchor);
                                      YY && YY.getBoundingClientRect().top <= qY && (BY = QY.anchor)
                                    }
                                    QY.scrollTop + QY.clientHeight >= QY.scrollHeight - 2 && QY.scrollTop > 0 && YY.length > 0 && (BY = YY[YY.length - 1].anchor), HY(BY)
                                  },
                                  vY = () => {
                                    bY || (bY = requestAnimationFrame(lY))
                                  };
                                return lY(), QY.addEventListener("scroll", vY, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(bY), QY.removeEventListener("scroll", vY)
                                }
                              }), [YY, QY]), bY
                            }(mY, KY), cY = "" === HY && yY.hash ? function(YY) {
                              const QY = (0, PY.m)(YY);
                              if (NY(tY("welcome"), QY)) return null;
                              const bY = Object.hasOwn(sY, QY) ? sY[QY] : null;
                              if (bY) return {
                                page: tY(bY.pageId),
                                anchor: bY.anchor
                              };
                              const lY = tY("readme");
                              return NY(lY, QY) ? {
                                page: lY,
                                anchor: QY
                              } : IY(`#${QY}`)
                            }(yY.hash) : null;
                            (0, lY.useEffect)((() => (VY.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              VY.d.set({
                                musicOnFromPage: !0
                              }), xl()
                            })), []), (0, lY.useEffect)((() => {
                              const YY = YY => {
                                const QY = YY.target;
                                if (QY.closest(".DocsTextDialog")) return;
                                const bY = QY.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(QY.tagName);
                                "k" === YY.key && (YY.metaKey || YY.ctrlKey) || "/" === YY.key && !bY ? (YY.preventDefault(), LY(!0)) : "Escape" === YY.key && GY(!1)
                              };
                              return window.addEventListener("keydown", YY), () => {
                                window.removeEventListener("keydown", YY)
                              }
                            }), []);
                            const hY = (0, lY.useRef)(null);
                            (0, lY.useLayoutEffect)((() => {
                              var YY, QY;
                              if (!KY) return;
                              const bY = hY.current === yY.pathname;
                              hY.current = yY.pathname;
                              const lY = (0, PY.m)(yY.hash),
                                HY = lY ? document.getElementById(lY) : null;
                              if (null === (YY = KY.querySelector(".DocsTargeted")) || void 0 === YY || YY.classList.remove("DocsTargeted"), null === HY || void 0 === HY || null === (QY = HY.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === QY || QY.classList.add("DocsTargeted"), HY) {
                                var vY;
                                const YY = HY.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (vY = HY.closest(".DocsChangelogEntry")) && void 0 !== vY ? vY : HY).scrollIntoView({
                                  block: YY ? "center" : "start",
                                  behavior: bY ? "smooth" : "auto"
                                })
                              } else bY || KY.scrollTo({
                                top: 0
                              })
                            }), [KY, yY.pathname, yY.hash, yY.key]);
                            const wY = (0, lY.useCallback)((() => {
                                GY(!1)
                              }), []),
                              dY = (0, lY.useCallback)((YY => {
                                pY({
                                  hash: YY
                                })
                              }), [pY]);
                            if (cY) return (0, oY.jsx)(BY.e, {
                              replace: !0,
                              to: nY(QY, cY.page, cY.anchor)
                            });
                            if (!ZY) return (0, oY.jsx)(BY.e, {
                              replace: !0,
                              to: QY
                            });
                            const gY = bY ? "div" : "main";
                            return (0, oY.jsx)(oQ.Provider, {
                              value: QY,
                              children: (0, oY.jsx)(FQ.Provider, {
                                value: KY,
                                children: (0, oY.jsxs)("div", {
                                  ref: eY,
                                  className: vY()("DocsSite", {
                                    Embedded: bY,
                                    NavOpen: DY
                                  }),
                                  "data-theme": CY,
                                  children: [(0, oY.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, oY.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": DY ? "Close menu" : "Open menu",
                                      "aria-expanded": DY,
                                      onClick: () => {
                                        GY(!DY)
                                      },
                                      children: (0, oY.jsx)(xY, {
                                        name: DY ? "cross" : "menu"
                                      })
                                    }), (0, oY.jsxs)(qY.c, {
                                      to: QY,
                                      className: "DocsBrand",
                                      children: [(0, oY.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, oY.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, oY.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, oY.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        LY(!0)
                                      },
                                      children: [(0, oY.jsx)(xY, {
                                        name: "magnifying-glass"
                                      }), (0, oY.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, oY.jsxs)("kbd", {
                                        children: [Rv ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, oY.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, oY.jsxs)("a", {
                                        href: Xv,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, oY.jsx)(xY, {
                                          name: "discord"
                                        }), (0, oY.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, oY.jsxs)("a", {
                                        href: av,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, oY.jsx)(xY, {
                                          name: "external-link"
                                        }), (0, oY.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !bY && (0, oY.jsxs)(qY.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, oY.jsx)(xY, {
                                          name: "play"
                                        }), (0, oY.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, oY.jsx)(Mv, {
                                        theme: CY,
                                        onChange: FY
                                      })]
                                    })]
                                  }), (0, oY.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, oY.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, oY.jsx)(Sv, {
                                        basePath: QY,
                                        activePageId: ZY.id,
                                        onNavigate: wY
                                      })
                                    }), (0, oY.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: wY
                                    }), (0, oY.jsxs)(gY, {
                                      className: "DocsMain",
                                      children: [(0, oY.jsx)(Lv, {
                                        page: ZY,
                                        onTocChange: rY
                                      }, ZY.id), (0, oY.jsx)(Jv, {
                                        basePath: QY,
                                        pageId: ZY.id
                                      })]
                                    }), (0, oY.jsx)("aside", {
                                      className: vY()("DocsToc", {
                                        Timeline: "changelog" === ZY.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, oY.jsx)(jv, {
                                        isChangelog: "changelog" === ZY.layout,
                                        toc: mY,
                                        activeAnchor: jY,
                                        onNavigate: dY
                                      })
                                    })]
                                  }), (0, oY.jsx)(Nv, {}), AY && (0, oY.jsx)(Ev, {
                                    basePath: QY,
                                    onClose: () => {
                                      LY(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7536: (YY, QY, bY) => {
                          bY.d(QY, {
                            d: () => pY,
                            f: () => ZY
                          });
                          var lY = bY(7544),
                            HY = bY(16);
                          const vY = .25,
                            qY = .85,
                            BY = .02,
                            VY = .01;

                          function yY(YY, QY, bY, lY, HY, vY, BY) {
                            const {
                              waveform: VY,
                              pitchHz: yY,
                              attackMs: pY,
                              releaseMs: ZY,
                              lowpassHz: fY
                            } = bY, CY = HY + lY.durationMs / 1e3, oY = yY * 2 ** (lY.semitones / 12), FY = YY.createOscillator();
                            FY.type = VY, FY.frequency.setValueAtTime(oY, HY), FY.frequency.exponentialRampToValueAtTime(oY * 2 ** (lY.glideSemitones / 12), CY);
                            const xY = HY + Math.min(pY, lY.durationMs) / 1e3,
                              KY = YY.createGain();
                            KY.gain.setValueAtTime(0, HY), KY.gain.linearRampToValueAtTime(vY, xY), KY.gain.linearRampToValueAtTime(vY * qY, Math.max(xY, CY - ZY / 1e3)), KY.gain.linearRampToValueAtTime(0, CY);
                            const eY = [FY];
                            if (null !== fY) {
                              const QY = YY.createBiquadFilter();
                              QY.type = "lowpass", QY.frequency.value = fY, eY.push(QY)
                            }
                            eY.push(KY, QY);
                            for (let qY = 1; qY < eY.length; qY++) eY[qY - 1].connect(eY[qY]);
                            return FY.onended = () => {
                              for (const YY of eY.slice(0, -1)) YY.disconnect();
                              BY()
                            }, FY.start(HY), FY.stop(CY), FY
                          }

                          function pY(YY, QY, bY, lY, HY, qY) {
                            if (0 === lY.length) return qY(), () => {};
                            const pY = vY * bY.volume * HY,
                              ZY = YY.createGain();
                            ZY.connect(QY);
                            const fY = YY.currentTime + BY,
                              CY = new Set;
                            for (const vY of lY) {
                              const QY = yY(YY, ZY, bY, vY, fY + vY.atMs / 1e3, pY * vY.level, (() => {
                                CY.delete(QY), 0 === CY.size && (ZY.disconnect(), qY())
                              }));
                              CY.add(QY)
                            }
                            return () => {
                              const QY = YY.currentTime;
                              ZY.gain.setTargetAtTime(0, QY, VY);
                              for (const YY of CY) try {
                                YY.stop(QY + 5 * VY)
                              } catch {}
                            }
                          }

                          function ZY(YY, QY) {
                            var bY;
                            const vY = lY.Howler.ctx,
                              qY = lY.Howler.masterGain;
                            if (!vY || !qY || !HY.d.get("soundOnFromAd")) return () => {};
                            const BY = lY.Howler;
                            return null === (bY = BY._autoResume) || void 0 === bY || bY.call(BY), pY(vY, qY, YY, QY, HY.d.get("soundVolume"), (() => {
                              var YY;
                              null === (YY = BY._autoSuspend) || void 0 === YY || YY.call(BY)
                            }))
                          }
                        }, 7490: (YY, QY, bY) => {
                          bY.d(QY, {
                            d: () => BY,
                            e: () => HY,
                            h: () => VY,
                            j: () => qY,
                            l: () => vY
                          });
                          var lY = bY(7487);
                          const HY = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            vY = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            qY = `${lY.q} lists every page of the Bloxd Code API docs.`;

                          function BY(YY, QY) {
                            return `${YY.url}${encodeURIComponent(QY.toWellFormed())}`
                          }

                          function VY(YY) {
                            const QY = BY(HY, YY);
                            return QY.length <= 3e4 ? {
                              url: QY,
                              sendsPrompt: !0
                            } : {
                              url: new URL(HY.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7544: (YY, QY, bY) => {
                          bY.r(QY), bY.d(QY, {
                            Howl: () => HY.Howl,
                            Howler: () => HY.Howler,
                            howlerOutput: () => VY,
                            howlerResumed: () => mY,
                            musicOutput: () => GY,
                            readyAudioContext: () => rY,
                            resumeHowler: () => LY,
                            whenAudioOutput: () => xY
                          });
                          var lY, HY = bY(7550),
                            vY = bY(6080),
                            qY = bY(6910);
                          const BY = HY.Howler,
                            VY = BY;

                          function yY() {
                            var YY, QY;
                            if (BY.ctx || !BY.usingWebAudio || "undefined" === typeof AudioContext || !(0, qY.i)()) return;
                            const bY = navigator.audioSession;
                            let lY;
                            "auto" === (null === bY || void 0 === bY ? void 0 : bY.type) && (bY.type = "ambient");
                            try {
                              lY = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const HY = lY.createGain();
                            HY.gain.setValueAtTime(BY._muted ? 0 : null !== (YY = BY._volume) && void 0 !== YY ? YY : 1, lY.currentTime), HY.connect(lY.destination), BY.ctx = lY, BY.masterGain = HY, null === (QY = BY._setup) || void 0 === QY || QY.call(BY)
                          }
                          BY._mobileUnloaded = !0;
                          const pY = BY.volume.bind(HY.Howler);
                          BY.volume = function() {
                            return yY(), pY(...arguments)
                          };
                          const ZY = BY.mute.bind(HY.Howler);
                          BY.mute = YY => (yY(), ZY(YY));
                          const fY = HY.Howl.prototype,
                            CY = fY.init;
                          fY.init = function(YY) {
                            return yY(), CY.call(this, YY)
                          };
                          let oY = [];
                          const FY = BY._setup;

                          function xY(YY) {
                            BY.ctx && BY.masterGain ? YY() : oY.push(YY)
                          }

                          function KY() {
                            for (; BY._html5AudioPool.length < BY.html5PoolSize;) {
                              const YY = new Audio;
                              YY._unlocked = !0, BY._releaseHtml5Audio(YY)
                            }
                            for (const QY of BY._howls)
                              if (!QY._webAudio)
                                for (const bY of QY._getSoundIds()) {
                                  var YY;
                                  const lY = null === (YY = QY._soundById(bY)) || void 0 === YY ? void 0 : YY._node;
                                  lY && !lY._unlocked && (lY._unlocked = !0, lY.load())
                                }
                          }
                          BY._setup = function() {
                            if (null === FY || void 0 === FY || FY.call(this), BY.ctx && BY.masterGain && oY.length > 0) {
                              const QY = oY;
                              oY = [];
                              for (const bY of QY) try {
                                bY()
                              } catch (YY) {
                                console.error("Audio output waiter failed", YY)
                              }
                            }
                          }, (0, qY.i)() && (BY._unlockAudio = () => {
                            const YY = BY.ctx;
                            if (BY._audioUnlocked || !YY) return;
                            BY.autoUnlock = !1;
                            const QY = YY.createBuffer(1, 1, 22050);
                            BY._scratchBuffer = QY;
                            const bY = new AbortController;
                            let lY = "afterPaint";
                            const HY = () => {
                                var lY;
                                if (BY._audioUnlocked) return;
                                null === (lY = BY._autoResume) || void 0 === lY || lY.call(BY);
                                const HY = YY.createBufferSource();
                                HY.buffer = QY, HY.connect(YY.destination), HY.start(0), YY.resume().catch((() => {})), HY.onended = () => {
                                  HY.disconnect(0), BY._audioUnlocked = !0, bY.abort();
                                  for (const YY of BY._howls) YY._emit("unlock")
                                }
                              },
                              VY = () => {
                                KY(), HY()
                              },
                              yY = QY => {
                                if (KY(), "inTap" === lY) {
                                  if ("running" === YY.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), HY()
                                } else "afterPaint" === lY && (lY = "queued", (0, vY.e)(QY.timeStamp, (() => {
                                  lY = "inTap", HY()
                                })))
                              };
                            for (const vY of ["touchstart", "touchend"]) document.addEventListener(vY, VY, {
                              capture: !0,
                              signal: bY.signal
                            });
                            for (const vY of qY.b) document.addEventListener(vY, yY, {
                              capture: !0,
                              signal: bY.signal
                            })
                          });
                          let eY = 0;
                          const DY = null === (lY = BY._autoSuspend) || void 0 === lY ? void 0 : lY.bind(HY.Howler);

                          function GY() {
                            rY();
                            const {
                              ctx: YY,
                              masterGain: QY
                            } = BY;
                            return YY && QY ? {
                              ctx: YY,
                              destination: QY,
                              holdAwake: YY => {
                                var QY, bY;
                                (eY += YY ? 1 : -1, YY) ? null === (QY = BY._autoResume) || void 0 === QY || QY.call(BY): null === (bY = BY._autoSuspend) || void 0 === bY || bY.call(BY)
                              },
                              sleep: () => {
                                var QY;
                                if (eY > 0 || "suspending" === BY.state || "running" !== YY.state) return;
                                AY(), null === (QY = BY._autoSuspend) || void 0 === QY || QY.call(BY);
                                const bY = BY._suspendTimer;
                                if (null === bY || void 0 === bY) return;
                                clearTimeout(bY), BY._suspendTimer = null, BY.state = "suspending";
                                const lY = () => {
                                  var YY, QY;
                                  (BY.state = "suspended", BY._resumeAfterSuspend) && (delete BY._resumeAfterSuspend, null === (YY = BY._autoResume) || void 0 === YY || YY.call(BY), null === (QY = BY._autoSuspend) || void 0 === QY || QY.call(BY))
                                };
                                YY.suspend().then(lY, lY)
                              },
                              wake: LY
                            } : null
                          }

                          function AY() {
                            BY._suspendTimer && (clearTimeout(BY._suspendTimer), BY._suspendTimer = null)
                          }

                          function LY() {
                            const YY = BY.ctx;
                            if (YY && "running" !== YY.state) {
                              if ("suspending" === BY.state) return BY._resumeAfterSuspend = !0, void YY.resume().catch((() => {}));
                              AY(), YY.resume().then(PY, (() => {}))
                            }
                          }

                          function mY() {
                            "suspending" !== BY.state ? PY() : BY._resumeAfterSuspend = !0
                          }

                          function PY() {
                            var YY;
                            BY.state = "running";
                            for (const QY of BY._howls) QY._emit("resume");
                            null === (YY = BY._autoSuspend) || void 0 === YY || YY.call(BY)
                          }

                          function rY() {
                            var YY;
                            (BY.volume(), BY.ctx && BY.autoUnlock) && (null === (YY = BY._unlockAudio) || void 0 === YY || YY.call(BY))
                          }
                          DY && (BY._autoSuspend = () => eY > 0 ? HY.Howler : DY()), Promise.all([bY.e(241), bY.e(240)]).then((() => bY(12503))).catch((YY => {
                            console.error("Button click sound failed to load", YY)
                          }))
                        }, 7443: (YY, QY, bY) => {
                          bY.d(QY, {
                            A: () => cY,
                            B: () => hY,
                            D: () => eY,
                            G: () => qY,
                            H: () => BY,
                            L: () => rY,
                            c: () => PY,
                            d: () => GY,
                            e: () => dY,
                            i: () => wY,
                            k: () => KY,
                            m: () => LY,
                            p: () => DY,
                            t: () => AY,
                            x: () => jY
                          });
                          var lY = bY(7450);
                          const HY = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let vY = HY;

                          function qY(YY) {
                            vY = null !== YY && void 0 !== YY ? YY : HY
                          }

                          function BY() {
                            return vY
                          }
                          const VY = new Set,
                            yY = new Set;
                          let pY = -1;
                          const ZY = new Set,
                            fY = new Set;
                          let CY = 0,
                            oY = 0;
                          const FY = new Set,
                            xY = new Set;

                          function KY(YY) {
                            return VY.add(YY), () => {
                              VY.delete(YY)
                            }
                          }

                          function eY(YY, QY) {
                            for (const lY of VY) try {
                              lY(YY)
                            } catch (bY) {
                              QY(bY)
                            }
                          }

                          function DY(YY) {
                            return yY.add(YY), () => {
                              yY.delete(YY)
                            }
                          }

                          function GY(YY, QY) {
                            const bY = pY < 0 ? 0 : YY - pY;
                            pY = YY;
                            for (const HY of yY) try {
                              HY(bY)
                            } catch (lY) {
                              QY(lY)
                            }
                          }

                          function AY(YY) {
                            return ZY.add(YY), () => {
                              ZY.delete(YY)
                            }
                          }

                          function LY(YY) {
                            return fY.add(YY), () => {
                              fY.delete(YY)
                            }
                          }
                          let mY = 0;

                          function PY(YY) {
                            mY += YY
                          }

                          function rY() {
                            const YY = mY;
                            return mY = 0, YY
                          }

                          function jY(YY) {
                            return FY.add(YY), () => {
                              FY.delete(YY)
                            }
                          }

                          function cY(YY) {
                            return xY.add(YY), () => {
                              xY.delete(YY)
                            }
                          }

                          function hY() {
                            CY = 0, oY = 0, pY = -1
                          }

                          function wY(YY, QY) {
                            if ("paced" === YY) return oY += QY, null;
                            if ("drawn" !== YY && "skipped" !== YY) return null;
                            const bY = QY + oY;
                            return oY = 0, bY
                          }

                          function dY(YY, QY, bY, HY) {
                            const vY = (0, lY.i)(QY),
                              qY = YY > 0 ? performance.now() : 0;
                            for (let lY = 0; lY < YY; lY++)
                              for (const YY of FY) try {
                                YY()
                              } catch (BY) {
                                HY(BY)
                              }
                            if (YY > 0 && PY(performance.now() - qY), null !== bY) {
                              for (const YY of ZY) try {
                                YY(bY)
                              } catch (BY) {
                                HY(BY)
                              }
                              CY += bY
                            }
                            if ("drawn" === QY) {
                              const YY = CY;
                              CY = 0;
                              for (const QY of fY) try {
                                QY(YY)
                              } catch (BY) {
                                HY(BY)
                              }
                            }
                            for (const lY of xY) try {
                              lY(YY, vY)
                            } catch (BY) {
                              HY(BY)
                            }
                          }
                        }, 7471: (YY, QY, bY) => {
                          bY.d(QY, {
                            c: () => VY,
                            e: () => vY,
                            h: () => BY
                          });
                          var lY = bY(4127),
                            HY = bY(7479);

                          function vY(YY) {
                            let {
                              action: QY,
                              flags: bY
                            } = YY;
                            return "mid-fire" === QY && 0 !== (bY & lY.d.AltLeftClick)
                          }
                          const qY = new Set;

                          function BY(YY) {
                            return qY.add(YY), () => {
                              qY.delete(YY)
                            }
                          }

                          function VY(YY) {
                            const QY = HY.c[255 & YY];
                            if (void 0 === QY) return;
                            const bY = YY >>> 8 & 255,
                              vY = {
                                action: QY,
                                down: 0 !== (bY & lY.d.Down),
                                flags: bY,
                                press: YY >>> 16
                              };
                            for (const lY of qY) lY(vY)
                          }
                        }, 7479: (YY, QY, bY) => {
                          bY.d(QY, {
                            c: () => HY,
                            e: () => vY,
                            g: () => qY,
                            h: () => lY,
                            j: () => BY
                          });
                          const lY = {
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
                            HY = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            vY = {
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
                            qY = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            BY = [16]
                        }, 7484: (YY, QY, bY) => {
                          bY.d(QY, {
                            c: () => BY,
                            d: () => qY,
                            f: () => yY
                          });
                          var lY = bY(4127),
                            HY = bY(4133);
                          const vY = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function qY(YY) {
                            return YY instanceof HTMLElement && (!!(YY.isContentEditable || YY instanceof HTMLTextAreaElement || YY instanceof HTMLSelectElement) || YY instanceof HTMLInputElement && !vY.has(YY.type))
                          }

                          function BY(YY) {
                            let QY = null;
                            const bY = bY => {
                                const HY = qY(bY);
                                HY !== QY && (QY = HY, YY(lY.i.UiCapture, lY.x.Keyboard, 0, 0, HY ? lY.x.Keyboard : 0))
                              },
                              HY = YY => {
                                bY(YY.target)
                              },
                              vY = YY => {
                                bY(YY.relatedTarget)
                              },
                              BY = () => {
                                bY(document.activeElement)
                              },
                              VY = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", HY, VY), document.addEventListener("focusout", vY, VY), document.addEventListener("keydown", BY, VY), bY(document.activeElement), () => {
                              document.removeEventListener("focusin", HY, VY), document.removeEventListener("focusout", vY, VY), document.removeEventListener("keydown", BY, VY)
                            }
                          }
                          const VY = new Map;

                          function yY(YY, QY) {
                            var bY;
                            let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            VY.set(lY, (null !== (bY = VY.get(lY)) && void 0 !== bY ? bY : 0) & ~YY | QY & YY);
                            let vY = 0;
                            for (const HY of VY.values()) vY |= HY;
                            return (0, HY.x)(YY, vY & YY)
                          }
                        }, 7422: (YY, QY, bY) => {
                          bY.d(QY, {
                            e: () => lY,
                            g: () => qY,
                            h: () => xY,
                            i: () => FY,
                            l: () => BY,
                            m: () => HY,
                            q: () => vY,
                            u: () => oY,
                            w: () => CY,
                            z: () => fY
                          });
                          const lY = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function HY(YY) {
                            try {
                              return decodeURIComponent(YY.slice(1))
                            } catch {
                              return YY.slice(1)
                            }
                          }

                          function vY(YY) {
                            return YY.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const qY = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${lY.source}`, "g");

                          function BY(YY, QY) {
                            return 2 === YY.length ? QY.replace(/^ (.*) $/, "$1") : QY
                          }

                          function VY(YY) {
                            return "" === YY.trim()
                          }

                          function yY(YY) {
                            const QY = [];
                            for (const bY of YY.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) QY.length > 0 && QY[QY.length - 1].endsWith("\\") ? QY[QY.length - 1] += `|${bY}` : QY.push(bY);
                            return QY.map((YY => YY.trim().replaceAll("\\|", "|")))
                          }
                          const pY = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function ZY(YY) {
                            const QY = [],
                              bY = [{
                                indent: -1,
                                items: QY
                              }];
                            let lY = null;
                            for (const HY of YY) {
                              const YY = HY.match(pY);
                              if (!YY) {
                                lY && (lY.text += ` ${HY.trim()}`);
                                continue
                              }
                              const QY = YY[1].replace(/\t/g, "  ").length;
                              for (; QY <= bY[bY.length - 1].indent;) bY.pop();
                              lY = {
                                text: YY[3].trim(),
                                children: []
                              }, bY[bY.length - 1].items.push(lY), bY.push({
                                indent: QY,
                                items: lY.children
                              })
                            }
                            return QY
                          }

                          function fY(YY) {
                            const QY = YY.replace(/\r\n/g, "\n").split("\n"),
                              bY = [];
                            let lY = 0;
                            for (; lY < QY.length;) {
                              const YY = QY[lY];
                              if (VY(YY)) {
                                lY++;
                                continue
                              }
                              const HY = YY.match(/^\s*```\s*(\w*)\s*$/);
                              if (HY) {
                                const YY = [];
                                for (lY++; lY < QY.length && !/^\s*```\s*$/.test(QY[lY]);) YY.push(QY[lY]), lY++;
                                lY++, bY.push({
                                  kind: "code",
                                  lang: HY[1] || "text",
                                  code: YY.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const qY = YY.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (qY) {
                                const YY = qY[2].trim();
                                bY.push({
                                  kind: "heading",
                                  level: qY[1].length,
                                  text: YY,
                                  anchor: vY(YY)
                                }), lY++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(YY)) {
                                bY.push({
                                  kind: "rule"
                                }), lY++;
                                continue
                              }
                              if (YY.trim().startsWith("|") && lY + 1 < QY.length && /^\s*\|[\s:|-]+\|\s*$/.test(QY[lY + 1])) {
                                const HY = yY(YY),
                                  vY = [];
                                for (lY += 2; lY < QY.length && QY[lY].trim().startsWith("|");) vY.push(yY(QY[lY])), lY++;
                                bY.push({
                                  kind: "table",
                                  header: HY,
                                  rows: vY
                                });
                                continue
                              }
                              if (YY.startsWith(">")) {
                                const YY = [];
                                for (; lY < QY.length && QY[lY].startsWith(">");) YY.push(QY[lY].replace(/^>\s?/, "")), lY++;
                                bY.push({
                                  kind: "quote",
                                  blocks: fY(YY.join("\n"))
                                });
                                continue
                              }
                              if (pY.test(YY)) {
                                const HY = [],
                                  vY = /^\s*\d+\./.test(YY);
                                for (; lY < QY.length && !VY(QY[lY]) && (pY.test(QY[lY]) || /^\s+\S/.test(QY[lY]));) HY.push(QY[lY]), lY++;
                                bY.push({
                                  kind: "list",
                                  ordered: vY,
                                  items: ZY(HY)
                                });
                                continue
                              }
                              const BY = [];
                              for (; lY < QY.length && !VY(QY[lY]) && !/^\s*```/.test(QY[lY]) && !/^#{1,6}\s/.test(QY[lY]) && !QY[lY].startsWith(">") && !pY.test(QY[lY]) && (!QY[lY].trim().startsWith("|") || 0 !== BY.length);) BY.push(QY[lY].trim()), lY++;
                              0 === BY.length && (BY.push(QY[lY].trim()), lY++), bY.push({
                                kind: "paragraph",
                                text: BY.join(" ")
                              })
                            }
                            return bY
                          }

                          function CY(YY) {
                            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const bY = fY(YY);
                            let lY = "";
                            const HY = [],
                              vY = [],
                              qY = new Map;
                            for (const yY of bY) {
                              if ("heading" === yY.kind) {
                                var BY;
                                const YY = (null !== (BY = qY.get(yY.anchor)) && void 0 !== BY ? BY : 0) + 1;
                                qY.set(yY.anchor, YY), YY > 1 && (yY.anchor = `${yY.anchor}-${YY}`)
                              }
                              if ("heading" === yY.kind && 1 === yY.level && !lY) {
                                lY = yY.text;
                                continue
                              }
                              if ("heading" === yY.kind && yY.level <= QY) {
                                vY.push({
                                  heading: yY,
                                  blocks: []
                                });
                                continue
                              }
                              const YY = vY.at(-1);
                              YY ? YY.blocks.push(yY) : HY.push(yY)
                            }
                            const VY = YY => {
                              for (;
                                "rule" === (null === (QY = YY.at(-1)) || void 0 === QY ? void 0 : QY.kind);) {
                                var QY;
                                YY.pop()
                              }
                            };
                            VY(HY);
                            for (const yY of vY) VY(yY.blocks);
                            return {
                              title: lY,
                              intro: HY,
                              sections: vY
                            }
                          }

                          function oY(YY) {
                            return [{
                              heading: null,
                              blocks: YY.intro
                            }, ...YY.sections.map((YY => ({
                              heading: YY.heading,
                              blocks: YY.blocks
                            })))]
                          }

                          function FY(YY) {
                            return YY.flatMap((YY => "code" === YY.kind ? [YY] : "quote" === YY.kind ? FY(YY.blocks) : []))
                          }

                          function xY(YY) {
                            switch (YY.kind) {
                              case "heading":
                              case "paragraph":
                                return YY.text;
                              case "code":
                                return YY.code;
                              case "table":
                                return [YY.header, ...YY.rows].map((YY => YY.join(" "))).join(" ");
                              case "list": {
                                const QY = YY => YY.map((YY => `${YY.text} ${QY(YY.children)}`)).join(" ");
                                return QY(YY.items)
                              }
                              case "quote":
                                return YY.blocks.map(xY).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7487: (YY, QY, bY) => {
                          bY.d(QY, {
                            B: () => ZY,
                            D: () => FY,
                            E: () => CY,
                            e: () => HY,
                            i: () => VY,
                            m: () => vY,
                            q: () => qY,
                            t: () => BY,
                            v: () => xY,
                            x: () => pY
                          });
                          var lY = bY(773);
                          const HY = 24e3,
                            vY = "/docs/llms.txt",
                            qY = `${lY.b}${vY}`,
                            BY = "/llms.txt",
                            VY = "/docs/llms-full.txt";

                          function yY(YY) {
                            return YY || "index"
                          }

                          function pY(YY) {
                            return `/docs/${yY(YY)}.md`
                          }

                          function ZY(YY, QY) {
                            return `/docs/${yY(YY)}/${QY+1}.md`
                          }
                          const fY = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function CY(YY) {
                            const QY = fY.exec(YY);
                            return null === QY ? null : {
                              name: QY[1],
                              part: void 0 === QY[2] ? null : Number(QY[2])
                            }
                          }
                          const oY = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function FY(YY) {
                            const QY = oY.exec(YY);
                            if (null === QY) return null;
                            const [, bY = "", lY] = QY;
                            return void 0 === lY ? pY(bY) : ZY(bY, Number(lY) - 1)
                          }

                          function xY(YY) {
                            return `/docsHtml/${yY(YY)}.html`
                          }
                        }, 7554: (YY, QY, bY) => {
                          function lY(YY) {
                            return {
                              notAfter: YY
                            }
                          }
                          bY.d(QY, {
                            d: () => VY,
                            f: () => yY,
                            j: () => BY,
                            k: () => lY,
                            m: () => HY,
                            n: () => vY,
                            o: () => qY,
                            s: () => pY,
                            u: () => ZY
                          });
                          const HY = lY("\\w$."),
                            vY = lY("\\w.,");

                          function qY(YY) {
                            return QY => VY(QY, YY)
                          }

                          function BY(YY) {
                            return QY => !YY.test(QY.input.slice(0, QY.index))
                          }

                          function VY(YY, QY) {
                            return YY.index > 0 && new RegExp(`[${QY}]`).test(YY.input[YY.index - 1])
                          }

                          function yY(YY, QY, bY) {
                            return function(YY) {
                              return void 0 !== YY && "function" !== typeof YY
                            }(bY) ? function(YY, QY, bY) {
                              const lY = QY.flags.replace(/[gy]/g, ""),
                                HY = new RegExp(`[^${bY}](?:${QY.source})`, `${lY}g`),
                                vY = [],
                                qY = bY => {
                                  const lY = bY.index + bY[0].length;
                                  return ("" === bY[0] ? fY(YY, QY, lY) : lY) - 1
                                },
                                BY = new RegExp(`(?:${QY.source})`, `${lY}y`).exec(YY);
                              if (BY) {
                                if (vY.push(BY), !QY.global) return vY;
                                HY.lastIndex = qY(BY)
                              }
                              for (let VY = HY.exec(YY); VY; VY = HY.exec(YY)) {
                                const bY = fY(YY, QY, VY.index) - VY.index;
                                if (VY[0] = VY[0].slice(bY), VY.index += bY, vY.push(VY), !QY.global) break;
                                HY.lastIndex = qY(VY)
                              }
                              return vY
                            }(YY, QY, bY.notAfter) : function(YY, QY, bY) {
                              const lY = new RegExp(QY.source, `${QY.flags.replace(/[gy]/g,"")}g`),
                                HY = [];
                              for (let vY = lY.exec(YY); vY; vY = lY.exec(YY))
                                if (!bY || bY(vY)) {
                                  if (HY.push(vY), !QY.global) break;
                                  "" === vY[0] && (lY.lastIndex = fY(YY, QY, lY.lastIndex))
                                } else lY.lastIndex = fY(YY, QY, vY.index);
                              return HY
                            }(YY, QY, bY)
                          }

                          function pY(YY, QY, bY, lY) {
                            let HY = "",
                              vY = 0;
                            for (const qY of yY(YY, QY, bY)) HY += YY.slice(vY, qY.index) + lY(qY), vY = qY.index + qY[0].length;
                            return HY + YY.slice(vY)
                          }

                          function ZY(YY, QY, bY) {
                            const lY = [];
                            let HY = 0;
                            for (const vY of yY(YY, QY, bY)) lY.push(YY.slice(HY, vY.index)), HY = vY.index + vY[0].length;
                            return [...lY, YY.slice(HY)]
                          }

                          function fY(YY, QY, bY) {
                            var lY;
                            return bY + (QY.unicode && (null !== (lY = YY.codePointAt(bY)) && void 0 !== lY ? lY : 0) > 65535 ? 2 : 1)
                          }
                        }, 7501: (YY, QY, bY) => {
                          bY.d(QY, {
                            b: () => lY
                          });
                          const lY = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }
                      }; Object.freeze(modules);
                      for (const YY in modules) Object.freeze(modules[YY]);