export const id = 109;
export const ids = [109, 127];
export const modules = {
    7175: (OO, yO, EO) => {
        EO.r(yO), EO.d(yO, {
          default: () => On
        });
        var kO = EO(58),
          LO = EO(1230),
          zO = EO.n(LO),
          nO = EO(1831),
          dO = EO(1836),
          BO = EO(21),
          HO = EO(74),
          QO = EO(7182),
          hO = EO(7193),
          VO = EO(7201),
          tO = EO(5019),
          gO = EO(1265);
        const wO = "/textures/docs/icons";

        function bO(OO) {
          let {
            name: yO,
            isTinted: EO,
            className: kO,
            style: LO
          } = OO;
          const nO = `${wO}/${yO}.png`;
          return EO ? (0, gO.jsxs)("span", {
            className: zO()("DocsPixelIcon", "Tinted", kO),
            "aria-hidden": "true",
            style: LO,
            children: [(0, gO.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${nO}")`,
                WebkitMaskImage: `url("${nO}")`
              }
            }), (0, gO.jsx)("img", {
              src: nO,
              alt: ""
            })]
          }) : (0, gO.jsx)("img", {
            className: zO()("DocsPixelIcon", kO),
            src: nO,
            alt: "",
            "aria-hidden": "true",
            style: LO
          })
        }
        const DO = 1500;

        function UO() {
          const [OO, yO] = (0, kO.useState)(null);
          (0, kO.useEffect)((() => {
            if (null === OO) return;
            const EO = setTimeout((() => {
              yO(null)
            }), DO);
            return () => {
              clearTimeout(EO)
            }
          }), [OO]);
          return [OO, OO => {
            (0, tO.g)(OO).then((() => {
              yO({
                text: OO,
                failed: !1
              })
            }), (EO => {
              console.error("Could not copy to the clipboard", EO), yO({
                text: OO,
                failed: !0
              })
            }))
          }]
        }

        function RO(OO) {
          let {
            text: yO,
            label: EO,
            className: kO
          } = OO;
          const [LO, nO] = UO(), dO = !1 === (null === LO || void 0 === LO ? void 0 : LO.failed);
          return (0, gO.jsxs)("button", {
            type: "button",
            className: zO()("DocsCopyButton", kO, {
              Copied: dO
            }),
            title: "Copy to clipboard",
            "aria-label": EO ? void 0 : `Copy ${yO}`,
            onClick: OO => {
              OO.stopPropagation(), nO(yO)
            },
            children: [(0, gO.jsx)(bO, {
              name: dO ? "check" : "copy"
            }), EO && (0, gO.jsx)("span", {
              children: dO ? "Copied" : null !== LO && void 0 !== LO && LO.failed ? "Copy failed" : EO
            })]
          })
        }
        QO.d.registerLanguage("javascript", hO.b), QO.d.registerLanguage("typescript", VO.c);
        const KO = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          cO = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          FO = 24;

        function fO(OO) {
          let {
            code: yO,
            lang: EO,
            compact: LO = !1
          } = OO;
          const nO = (0, kO.useMemo)((() => function(OO, yO) {
              const EO = KO[yO];
              return EO ? QO.d.highlight(OO, {
                language: EO
              }).value : OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(yO, EO)), [yO, EO]),
            dO = yO.split("\n").length,
            BO = !LO && dO > FO + 6,
            [HO, hO] = (0, kO.useState)(!1),
            VO = KO[EO];
          return (0, gO.jsxs)("div", {
            className: zO()("DocsCodeBlock", {
              Compact: LO,
              Collapsed: BO && !HO
            }),
            children: [!LO && (0, gO.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, gO.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: VO ? cO[VO] : "Text"
              }), (0, gO.jsx)(RO, {
                text: yO,
                label: "Copy"
              })]
            }), (0, gO.jsx)("pre", {
              children: (0, gO.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: nO
                }
              })
            }), BO && (0, gO.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": HO,
              onClick: () => {
                hO(!HO)
              },
              children: [(0, gO.jsx)(bO, {
                name: HO ? "chevron-up" : "chevron-down"
              }), HO ? "Show less" : `Show all ${dO} lines`]
            })]
          })
        }
        var GO = EO(7225);
        var ZO = EO(7210);
        const vO = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function JO(OO) {
          const yO = new Map;
          let EO, kO = [],
            LO = !1;
          const zO = () => {
            EO && yO.set(EO.name, EO.lines.join("\n").trimEnd())
          };
          for (const nO of OO.split("\n")) {
            const OO = nO.match(vO);
            LO || nO.startsWith("/*") ? (LO || (zO(), EO = void 0), kO.push(nO), LO = !nO.includes("*/")) : OO ? (zO(), EO = {
              name: OO[1],
              lines: [...kO, nO]
            }, kO = []) : EO && (nO.startsWith(" ") || nO.startsWith("\t") || /^[}\])|]/.test(nO)) ? EO.lines.push(nO) : EO && "" !== nO.trim() && (zO(), EO = void 0)
          }
          return zO(), yO
        }

        function pO(OO) {
          return "methods" === OO || "callbacks" === OO || "settings" === OO
        }
        const mO = {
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
              setterSnippet: (OO, yO) => `api.setClientOption(playerId, "${OO}", ${yO})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (OO, yO) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${OO}", ${yO})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (OO, yO) => `api.setMobSetting(mobId, "${OO}", ${yO})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (OO, yO) => `api.setVehicleSetting(vehicleId, "${OO}", ${yO})`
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
          jO = {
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

        function sO(OO) {
          return OO.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function oO(OO) {
          let yO = !1;
          return OO.split("\n").map((OO => (OO.startsWith("```") && (yO = !yO), !yO && /^#{3,} /.test(OO) ? OO.slice(1) : OO))).join("\n")
        }

        function iO(OO) {
          return "readme" === OO ? "getting-started" : sO(OO)
        }
        const lO = "## Glossary of Referenced Types";
        const TO = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...ZO.c.flatMap((OO => {
            const yO = {
              id: OO.id,
              slug: iO(OO.id),
              title: OO.title,
              markdown: OO.content,
              ...mO[OO.id]
            };
            if ("readme" === OO.id) return function(OO) {
              const yO = OO.markdown.indexOf(lO),
                EO = OO.markdown.indexOf("\n```", yO),
                kO = OO.markdown.indexOf("\n```", EO + 1);
              if (-1 === yO || -1 === EO || -1 === kO) throw new Error(`Getting started has no "${lO}" section with a code block`);
              const LO = OO.markdown.slice(yO + 31, EO).trim(),
                zO = [...JO(OO.markdown.slice(OO.markdown.indexOf("\n", EO + 1) + 1, kO))].map((OO => {
                  let [yO, EO] = OO;
                  return `## ${yO}\n\n\`\`\`ts\n${EO}\n\`\`\`\n`
                })),
                nO = OO.markdown.slice(OO.markdown.indexOf("\n", kO + 1) + 1);
              return [{
                ...OO,
                markdown: `${OO.markdown.slice(0,yO)}${nO}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${LO}\n\n${zO.join("\n")}`
              }]
            }(yO);
            if ("howTo" === OO.id) {
              const {
                parent: OO,
                guides: EO
              } = function(OO) {
                const [yO, ...EO] = OO.markdown.split(/^(?=## )/m), kO = [yO], LO = [];
                for (const nO of EO) {
                  var zO;
                  const yO = nO.indexOf("\n"),
                    EO = nO.slice(3, yO).trim(),
                    dO = nO.slice(yO + 1);
                  if (!dO.includes("```")) {
                    kO.push(nO);
                    continue
                  }
                  const BO = null !== (zO = jO[EO]) && void 0 !== zO ? zO : {
                    icon: "lightbulb",
                    summary: `How to use ${EO.toLowerCase()} in World Code.`
                  };
                  LO.push({
                    id: `${OO.id}${EO.split(/[^A-Za-z0-9]+/).map((OO=>OO.charAt(0).toUpperCase()+OO.slice(1))).join("")}`,
                    slug: `${OO.slug}-${sO(EO)}`,
                    title: EO,
                    layout: "article",
                    sourceAnchor: (0, GO.t)(EO),
                    markdown: `# ${EO}\n\n${oO(dO)}`,
                    ...BO
                  })
                }
                return {
                  parent: {
                    ...OO,
                    markdown: kO.join(""),
                    childPageIds: LO.map((OO => OO.id))
                  },
                  guides: LO
                }
              }(yO);
              return [OO, ...EO]
            }
            return [yO]
          }))],
          uO = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...TO.filter((OO => void 0 !== OO.sourceAnchor)).map((OO => OO.id))]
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

        function qO(OO) {
          return TO.find((yO => yO.id === OO))
        }
        const xO = new Map;

        function NO(OO) {
          let yO = xO.get(OO.id);
          return yO || (yO = (0, GO.z)(OO.markdown, "changelog" === OO.layout ? 3 : 2), xO.set(OO.id, yO)), yO
        }

        function IO(OO, yO) {
          return NO(OO).sections.some((OO => OO.heading.anchor === yO || OO.blocks.some((OO => "heading" === OO.kind && OO.anchor === yO))))
        }

        function YO(OO) {
          const [yO, ...EO] = OO.replace(/^#/, "").split("-"), kO = TO.find((OO => OO.id === yO));
          if (!kO) return null;
          const LO = EO.length > 0 ? (0, GO.t)(EO.join("-")) : "";
          for (const nO of null !== (zO = kO.childPageIds) && void 0 !== zO ? zO : []) {
            var zO;
            const OO = qO(nO);
            if (OO.sourceAnchor === LO) return {
              page: OO,
              anchor: ""
            };
            if (IO(OO, LO)) return {
              page: OO,
              anchor: LO
            }
          }
          return {
            page: kO,
            anchor: LO
          }
        }
        const XO = {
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

        function aO(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const kO = yO.slug ? `${OO}/${yO.slug}` : OO;
          return EO ? `${kO}#${EO}` : kO
        }
        var CO = EO(7233);
        const PO = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          rO = new Set(["GameApi", "Console", "_TypeOf"]),
          WO = 4;

        function AO(OO) {
          let yO = OO.length;
          for (; yO > 0 && "" === OO[yO - 1].trim();) yO--;
          return OO.slice(0, yO)
        }

        function eO(OO) {
          var yO;
          const EO = AO(OO);
          if (null === (yO = EO.at(-1)) || void 0 === yO || !yO.trimEnd().endsWith("*/")) return {
            lines: EO,
            doc: ""
          };
          const kO = EO.findLastIndex((OO => OO.startsWith("/**")));
          return -1 === kO ? {
            lines: EO,
            doc: ""
          } : {
            lines: AO(EO.slice(0, kO)),
            doc: EO.slice(kO).join("\n")
          }
        }

        function SO(OO) {
          var yO;
          const EO = OO.split("\n"),
            kO = EO.flatMap(((OO, yO) => PO.test(OO) ? [yO] : []));
          let LO = eO(EO.slice(0, null !== (yO = kO[0]) && void 0 !== yO ? yO : EO.length)).doc;
          return kO.map(((OO, yO) => {
            var zO;
            const nO = eO(EO.slice(OO, null !== (zO = kO[yO + 1]) && void 0 !== zO ? zO : EO.length)),
              dO = {
                name: EO[OO].match(PO)[1],
                doc: LO,
                lines: nO.lines
              };
            return LO = nO.doc, dO
          }))
        }

        function MO(OO) {
          var yO;
          const EO = OO.match(/^readonly \[([\s\S]*)\]$/);
          return EO ? null !== (yO = EO[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== yO ? yO : [] : null
        }

        function Oy(OO) {
          if (!OO.startsWith("{") || !OO.endsWith("}")) return null;
          const yO = {
              keys: [],
              values: []
            },
            EO = OO => {
              const EO = OO.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              EO && (yO.keys.push(EO[1].startsWith('"') ? EO[1] : `"${EO[1]}"`), yO.values.push(EO[2].trim()))
            };
          let kO = 0,
            LO = "";
          for (const zO of OO.slice(1, -1)) "{[(".includes(zO) ? kO++ : "}])".includes(zO) && kO--, ";" === zO && 0 === kO ? (EO(LO), LO = "") : LO += zO;
          return EO(LO), yO
        }

        function yy(OO) {
          return OO.length > WO ? `\n\t| ${OO.join("\n\t| ")}` : OO.join(" | ")
        }

        function Ey(OO, yO) {
          const EO = function(OO, yO) {
            return OO.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((OO, EO) => {
              var kO;
              const LO = null === (kO = yO.get(EO)) || void 0 === kO ? void 0 : kO.object;
              return LO ? yy(LO.values) : OO
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((OO, EO) => {
              var kO, LO;
              const zO = null === (kO = yO.get(EO)) || void 0 === kO || null === (LO = kO.object) || void 0 === LO ? void 0 : LO.values.map(MO);
              return null !== zO && void 0 !== zO && zO.every((OO => null !== OO)) ? yy([...new Set(zO.flat())]) : OO
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((OO, EO) => {
              var kO;
              const LO = null === (kO = yO.get(EO)) || void 0 === kO ? void 0 : kO.members;
              return LO ? yy(LO) : OO
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((OO, EO) => {
              var kO;
              const LO = null === (kO = yO.get(EO)) || void 0 === kO ? void 0 : kO.object;
              return LO ? yy(LO.keys) : OO
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((OO, EO) => {
              var kO, LO;
              return null !== (kO = null === (LO = yO.get(EO)) || void 0 === LO ? void 0 : LO.text) && void 0 !== kO ? kO : OO
            }))
          }(OO.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), yO);
          return [OO.doc, EO].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function ky(OO) {
          const yO = SO(OO),
            EO = function(OO) {
              const yO = new Map,
                EO = OO.find((OO => "_TypeOf" === OO.name));
              let kO = null;
              const LO = () => {
                if (kO) {
                  const OO = kO.lines.join("\n");
                  yO.set(kO.name, {
                    text: OO,
                    members: MO(OO),
                    object: Oy(OO)
                  })
                }
              };
              for (const zO of EO.lines.slice(1, -1)) {
                const OO = zO.match(/^\t([\w$]+): (.+)$/);
                OO ? (LO(), kO = {
                  name: OO[1],
                  lines: [OO[2]]
                }) : kO && kO.lines.push(zO.replace(/^\t/, ""))
              }
              return LO(), yO
            }(yO),
            kO = new Map;
          for (const LO of yO) rO.has(LO.name) || kO.has(LO.name) || kO.set(LO.name, Ey(LO, EO));
          return kO
        }
        let Ly, zy, ny;

        function dy() {
          return zy ??= function(OO) {
            const yO = SO(OO).find((OO => "GameApi" === OO.name)),
              EO = new Map,
              kO = yO.lines;
            for (let zO = 0; zO < kO.length; zO++) {
              var LO;
              if (!kO[zO].trimStart().startsWith("/**")) continue;
              const OO = zO;
              for (; zO < kO.length && !kO[zO].includes("*/");) zO++;
              const yO = null === (LO = kO[zO + 1]) || void 0 === LO ? void 0 : LO.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!yO) continue;
              let nO = null;
              const dO = [];
              let BO = "description",
                HO = !1;
              for (const EO of kO.slice(OO, zO + 1).join("\n").split("\n").map((OO => OO.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const OO = EO.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                OO ? (nO = OO[1].trim(), BO = "deprecation") : EO.startsWith("@") ? (BO = "otherTag", HO = !0) : "" === EO.trim() ? HO || (BO = "description", dO.push(EO)) : "deprecation" !== BO || /^[A-Z]/.test(EO.trim()) ? "otherTag" !== BO && (BO = "description", dO.push(EO)) : nO = `${nO} ${EO.trim()}`.trim()
              }
              EO.set(yO[1], {
                deprecation: nO,
                description: dO.join("\n").trim()
              })
            }
            return EO
          }(CO.default), zy
        }

        function By() {
          if (!ny) {
            ny = new Map;
            for (const OO of TO) {
              const yO = (0, GO.v)(NO(OO)).flatMap((OO => OO.blocks));
              for (const OO of (0, GO.n)(yO))
                if ("ts" === OO.lang || "typescript" === OO.lang)
                  for (const [yO, EO] of JO(OO.code)) ny.set(yO, EO)
            }
            for (const [OO, yO] of(Ly ??= ky(CO.default), Ly)) ny.has(OO) || ny.set(OO, yO)
          }
          return ny
        }
        const Hy = {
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
        let Qy;

        function hy() {
          if (!Qy) {
            Qy = new Map;
            for (const OO of TO)
              if (pO(OO.layout))
                for (const yO of NO(OO).sections) Qy.has(yO.heading.text) || Qy.set(yO.heading.text, {
                  pageId: OO.id,
                  anchor: yO.heading.anchor
                })
          }
          return Qy
        }

        function Vy(OO) {
          const yO = OO.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return yO ? hy().get(yO[1]) : void 0
        }
        var ty = EO(1452);
        const gy = (0, kO.createContext)("/docs"),
          wy = (0, kO.createContext)(null),
          by = (0, kO.createContext)(!1),
          Dy = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Uy(OO) {
          const yO = OO.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return yO ? yO[1] : null
        }

        function Ry(OO) {
          let {
            colour: yO
          } = OO;
          return (0, gO.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: yO
            },
            "aria-hidden": "true"
          })
        }

        function Ky(OO) {
          const yO = [];
          let EO = 0;
          for (const kO of OO.matchAll(Dy)) yO.push(OO.slice(EO, kO.index), (0, gO.jsx)(Ry, {
            colour: kO[0]
          }), kO[0]), EO = kO.index + kO[0].length;
          return yO.push(OO.slice(EO)), yO
        }

        function cy(OO) {
          let {
            href: yO,
            children: EO
          } = OO;
          const LO = (0, kO.useContext)(gy);
          if (yO.startsWith("#")) {
            const OO = YO(yO);
            if (OO) return (0, gO.jsx)(nO.c, {
              to: aO(LO, OO.page, OO.anchor),
              children: (0, gO.jsx)(by.Provider, {
                value: !0,
                children: EO
              })
            })
          }
          return (0, gO.jsx)("a", {
            href: yO,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, gO.jsx)(by.Provider, {
              value: !0,
              children: EO
            })
          })
        }

        function Fy(OO) {
          let {
            code: yO
          } = OO;
          const EO = (0, kO.useContext)(gy);
          if ((0, kO.useContext)(by)) return (0, gO.jsx)("code", {
            className: "DocsInlineCode",
            children: yO
          });
          if (By().has(yO)) return (0, gO.jsx)(vy, {
            type: yO
          });
          const LO = Vy(yO);
          if (LO) return (0, gO.jsx)(nO.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: aO(EO, qO(LO.pageId), LO.anchor),
            children: yO
          });
          const zO = Uy(yO);
          return (0, gO.jsxs)("code", {
            className: "DocsInlineCode",
            children: [zO && (0, gO.jsx)(Ry, {
              colour: zO
            }), yO]
          })
        }

        function fy(OO) {
          let {
            text: yO
          } = OO;
          const EO = [];
          let LO = 0;
          for (const kO of yO.matchAll(GO.h)) {
            kO.index > LO && EO.push(...Ky(yO.slice(LO, kO.index)));
            const [, OO, zO, nO, dO, BO] = kO;
            OO ? EO.push((0, gO.jsx)(Fy, {
              code: (0, GO.o)(OO, zO)
            })) : nO ? EO.push((0, gO.jsx)("strong", {
              children: (0, gO.jsx)(fy, {
                text: nO
              })
            })) : EO.push((0, gO.jsx)(cy, {
              href: BO,
              children: (0, gO.jsx)(fy, {
                text: dO
              })
            })), LO = kO.index + kO[0].length
          }
          return LO < yO.length && EO.push(...Ky(yO.slice(LO))), (0, gO.jsx)(gO.Fragment, {
            children: EO.map(((OO, yO) => (0, gO.jsx)(kO.Fragment, {
              children: OO
            }, yO)))
          })
        }
        const Gy = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Zy = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function vy(OO) {
          let {
            type: yO
          } = OO;
          const EO = By(),
            LO = [];
          for (const kO of yO.trim().matchAll(Gy)) {
            const [OO, yO, zO, nO, dO] = kO;
            yO ? LO.push((0, gO.jsx)("span", {
              className: "DocsTypeString",
              children: OO
            })) : zO && EO.has(zO) ? LO.push((0, gO.jsx)(jy, {
              name: zO,
              definition: EO.get(zO)
            })) : zO ? LO.push((0, gO.jsx)("span", {
              className: Zy.has(zO) ? "DocsTypeKeyword" : "DocsTypeName",
              children: OO
            })) : nO ? LO.push((0, gO.jsx)("span", {
              className: "DocsTypeNumber",
              children: OO
            })) : dO ? LO.push(" ") : LO.push((0, gO.jsx)("span", {
              className: "DocsTypePunctuation",
              children: OO
            }))
          }
          return (0, gO.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: LO.map(((OO, yO) => (0, gO.jsx)(kO.Fragment, {
              children: OO
            }, yO)))
          })
        }
        const Jy = 480,
          py = 6;
        let my = 0;

        function jy(OO) {
          let {
            name: yO,
            definition: EO
          } = OO;
          const LO = (0, kO.useContext)(gy),
            zO = Hy[yO],
            dO = (0, kO.useRef)(null),
            BO = (0, kO.useRef)(null),
            QO = (0, kO.useRef)(null),
            [hO, VO] = (0, kO.useState)(!1),
            [tO, wO] = (0, kO.useState)(null),
            DO = (0, kO.useRef)(),
            UO = (0, kO.useContext)(wy),
            [RO] = (0, kO.useState)((() => "DocsTypePopover-" + my++)),
            KO = () => {
              clearTimeout(DO.current), VO(!0)
            },
            cO = () => {
              clearTimeout(DO.current), DO.current = setTimeout((() => {
                VO(!1)
              }), 120)
            };
          return (0, kO.useEffect)((() => {
            if (!hO) return;
            const OO = OO => {
              if ("Escape" === OO.key) {
                var yO, EO;
                if (null !== (yO = BO.current) && void 0 !== yO && yO.contains(document.activeElement)) null === (EO = dO.current) || void 0 === EO || EO.focus();
                VO(!1)
              }
            };
            return document.addEventListener("keydown", OO), () => {
              document.removeEventListener("keydown", OO)
            }
          }), [hO]), (0, kO.useEffect)((() => () => {
            clearTimeout(DO.current)
          }), []), (0, kO.useLayoutEffect)((() => {
            if (!hO || !dO.current || !BO.current) return void wO(null);
            const OO = dO.current.getBoundingClientRect(),
              yO = BO.current.offsetHeight,
              EO = Math.min(Jy, window.innerWidth - 32),
              kO = Math.min(Math.max(16, OO.left), window.innerWidth - EO - 16),
              LO = OO.bottom + py + yO < window.innerHeight;
            wO({
              left: kO,
              top: LO ? OO.bottom + py : Math.max(16, OO.top - py - yO)
            })
          }), [hO]), (0, gO.jsxs)(gO.Fragment, {
            children: [(0, gO.jsx)("button", {
              type: "button",
              ref: dO,
              className: "DocsTypeLink",
              "aria-expanded": hO,
              "aria-describedby": hO ? RO : void 0,
              onMouseEnter: KO,
              onMouseLeave: cO,
              onFocus: KO,
              onBlur: cO,
              onKeyDown: OO => {
                "Tab" === OO.key && !OO.shiftKey && QO.current && (OO.preventDefault(), QO.current.focus())
              },
              onClick: KO,
              children: yO
            }), hO && (0, HO.createPortal)((0, gO.jsxs)("span", {
              ref: BO,
              id: RO,
              className: "DocsTypePopover",
              role: "tooltip",
              style: tO ? {
                left: tO.left,
                top: tO.top,
                maxWidth: Jy
              } : {
                visibility: "hidden"
              },
              onMouseEnter: KO,
              onMouseLeave: cO,
              onFocus: KO,
              onBlur: cO,
              children: [(0, gO.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, gO.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: yO
                }), zO && (0, gO.jsxs)(nO.c, {
                  ref: QO,
                  className: "DocsTypePopoverLink",
                  to: aO(LO, qO(zO)),
                  onClick: () => {
                    VO(!1)
                  },
                  onKeyDown: OO => {
                    if ("Tab" === OO.key) {
                      var yO;
                      if (OO.preventDefault(), OO.shiftKey || !dO.current || ! function(OO, yO) {
                          const EO = [...document.querySelectorAll(ty.b)],
                            kO = EO.slice(EO.indexOf(OO) + 1).find((OO => OO.getClientRects().length > 0 && !(null !== yO && void 0 !== yO && yO.contains(OO))));
                          return null === kO || void 0 === kO || kO.focus(), void 0 !== kO
                        }(dO.current, BO.current)) null === (yO = dO.current) || void 0 === yO || yO.focus();
                      OO.shiftKey || VO(!1)
                    }
                  },
                  children: [qO(zO).title, (0, gO.jsx)(bO, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, gO.jsx)(fO, {
                lang: "ts",
                code: EO,
                compact: !0
              })]
            }), null !== UO && void 0 !== UO ? UO : document.body)]
          })
        }
        var sy = EO(809),
          oy = EO(7238),
          iy = EO(7242),
          ly = EO(7249);
        const Ty = {
          progressBar: {
            lE: 30,
            TE: .075,
            uE: 5,
            qE: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            xE: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            IE: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            YE: !0,
            scale: 3,
            rotation: 15,
            XE: !1
          },
          gravityBar: {
            lE: 30,
            CE: .25,
            PE: 3,
            rE: .8,
            gravity: 1,
            WE: 1.5,
            AE: 8,
            eE: 4,
            qE: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            ME: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            yk: 5,
            Ek: 1200,
            kk: .15,
            Lk: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var uy = EO(399),
          qy = EO(2411);

        function xy(OO) {
          return OO.startsWith("fa-")
        }
        const Ny = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Iy = {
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

        function Yy(OO) {
          return "string" === typeof OO ? "text" : "entityName" in OO || "translationKey" in OO ? "other" : (0, uy.ob)(OO) ? "progressBar" : (0, uy.nb)(OO) ? "keyBinding" : "icon" in OO ? "icon" : "str" in OO && "string" === typeof OO.str ? "text" : "other"
        }
        const Xy = [{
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
          ay = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Xy],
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
                options: qy.l
              },
              isRequired: !0
            }, ...Xy],
            other: []
          };

        function Cy(OO) {
          return "string" === typeof OO ? {
            str: OO
          } : OO
        }

        function Py(OO, yO) {
          let EO = Cy(OO);
          for (const kO of yO) EO = EO && "object" === typeof EO ? EO[kO] : void 0;
          return EO
        }

        function ry(OO, yO, EO) {
          const kO = (OO, LO) => {
            var zO;
            const nO = yO[LO],
              dO = {
                ...OO
              };
            if (LO === yO.length - 1) return void 0 === EO ? delete dO[nO] : dO[nO] = EO, dO;
            const BO = kO(null !== (zO = OO[nO]) && void 0 !== zO ? zO : {}, LO + 1);
            return 0 === Object.keys(BO).length ? delete dO[nO] : dO[nO] = BO, dO
          };
          return function(OO) {
            const yO = Object.keys(OO);
            return "string" === typeof OO.str && 1 === yO.length ? OO.str : OO
          }(kO(Cy(OO), 0))
        }

        function Wy(OO, yO) {
          const EO = Yy(OO),
            kO = ay[EO].find((OO => OO.path.join(".") === yO.join("."))),
            LO = null !== kO && void 0 !== kO && kO.isRequired && "other" !== EO ? Py(Iy[EO], yO) : void 0;
          return ry(OO, yO, LO)
        }

        function Ay(OO) {
          switch (Yy(OO)) {
            case "text":
              return String(Py(OO, ["str"]));
            case "icon":
              return String(Py(OO, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Py(OO,["progress"])))}%`;
            case "keyBinding":
              return String(Py(OO, ["action"]));
            case "other":
              return JSON.stringify(OO)
          }
        }
        const ey = /^[A-Za-z_$][\w$]*$/;

        function Sy(OO) {
          if (Array.isArray(OO)) return `[${OO.map(Sy).join(", ")}]`;
          if (OO && "object" === typeof OO) {
            const yO = Object.entries(OO).map((OO => {
              let [yO, EO] = OO;
              return `${ey.test(yO)?yO:JSON.stringify(yO)}: ${Sy(EO)}`
            }));
            return 0 === yO.length ? "{}" : `{ ${yO.join(", ")} }`
          }
          return JSON.stringify(OO)
        }

        function My(OO) {
          const yO = OO.map(Sy),
            EO = `[${yO.join(", ")}]`;
          return EO.length <= 60 ? EO : `[\n${yO.map((OO=>`    ${OO},`)).join("\n")}\n]`
        }
        const OE = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function yE(OO) {
          let yO = "";
          for (let LO = 0; LO < OO.length; LO++) {
            const zO = OO[LO];
            if ("\\" === zO) {
              var EO;
              const kO = null !== (EO = OO[LO + 1]) && void 0 !== EO ? EO : "";
              yO += "'" === kO ? "'" : zO + kO, LO++
            } else if ('"' === zO) yO += '\\"';
            else {
              var kO;
              yO += null !== (kO = OE[zO]) && void 0 !== kO ? kO : zO
            }
          }
          return `"${yO}"`
        }

        function EE(OO) {
          if ("string" === typeof OO) return !0;
          if (!OO || "object" !== typeof OO || Array.isArray(OO)) return !1;
          const yO = OO;
          return "ProgressBar" === yO.type ? "number" === typeof yO.progress : "StyledKeyBinding" === yO.type ? qy.l.includes(yO.action) : "string" === typeof yO.icon || "string" === typeof yO.str || "string" === typeof yO.entityName || "string" === typeof yO.translationKey
        }

        function kE(OO) {
          let yO;
          try {
            yO = function(OO) {
              let yO = "",
                EO = "",
                kO = 0;
              const LO = () => {
                yO += EO.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), EO = ""
              };
              for (; kO < OO.length;) {
                const zO = OO.slice(kO).search(/["'`]|\/\//);
                if (-1 === zO) {
                  EO += OO.slice(kO);
                  break
                }
                EO += OO.slice(kO, kO + zO);
                const nO = kO + zO,
                  dO = OO[nO];
                if ("/" === dO) {
                  const yO = OO.indexOf("\n", nO);
                  kO = -1 === yO ? OO.length : yO;
                  continue
                }
                if (LO(), "`" === dO) throw new Error("Use quotes rather than template strings.");
                let BO = nO + 1;
                for (; BO < OO.length && OO[BO] !== dO;) BO += "\\" === OO[BO] ? 2 : 1;
                if (BO >= OO.length) throw new Error("A string is missing its closing quote.");
                const HO = OO.slice(nO + 1, BO);
                yO += yE(HO), kO = BO + 1
              }
              return LO(), JSON.parse(yO)
            }(OO.trim())
          } catch (kO) {
            return {
              parts: null,
              error: kO instanceof SyntaxError ? "This isn't a valid array yet." : kO.message
            }
          }
          if (!Array.isArray(yO)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const EO = yO.findIndex((OO => !EE(OO)));
          return -1 !== EO ? {
            parts: null,
            error: `Part ${EO+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: yO,
            error: null
          }
        }
        const LE = 1 / sy.i.clientTicksPerSecond,
          zE = 700,
          nE = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          dE = {
            progressBar: Ty.progressBar.xE,
            timedClick: Ty.timedClick.icon,
            gravityBar: Ty.gravityBar.icon,
            precisionBar: Ty.precisionBar.icon,
            rhythmClick: Ty.rhythmClick.icon
          };

        function BE(OO) {
          let {
            type: yO
          } = OO;
          const [EO, LO] = (0, kO.useState)("ready"), [nO, dO] = (0, kO.useState)(1), [BO, HO] = (0, kO.useState)(!0), QO = (0, kO.useRef)(null), hO = (0, kO.useRef)(null), VO = (0, kO.useRef)(null), tO = (0, kO.useRef)(new Set), wO = (0, kO.useRef)(!1), DO = dE[yO], UO = (0, kO.useMemo)((() => ({
            getState: () => {
              var OO, yO;
              return null !== (OO = null === (yO = VO.current) || void 0 === yO ? void 0 : yO.getState()) && void 0 !== OO ? OO : nE
            },
            onFrame: OO => (tO.current.add(OO), () => {
              tO.current.delete(OO)
            })
          })), []);
          (0, kO.useEffect)((() => {
            const OO = QO.current,
              yO = hO.current;
            if (!OO || !yO) return;
            const EO = new ResizeObserver((() => {
              dO(OO.clientWidth / Math.max(1, yO.offsetWidth))
            }));
            return EO.observe(OO), () => {
              EO.disconnect()
            }
          }), []), (0, kO.useEffect)((() => {
            var OO;
            if ("playing" !== EO) return;
            let kO = !1;
            const zO = new ly.g[yO](Ty[yO], (OO => {
              kO = !0, HO(!1), LO(OO ? "succeeded" : "failed")
            }), (() => {}));
            VO.current = zO;
            let nO = 0,
              dO = performance.now(),
              BO = requestAnimationFrame((function OO(yO) {
                for (nO += Math.min(.25, (yO - dO) / 1e3), dO = yO; nO >= LE && !kO;) nO -= LE, zO.handleTick(LE);
                for (const EO of tO.current) EO();
                kO || (BO = requestAnimationFrame(OO))
              }));
            return null === (OO = QO.current) || void 0 === OO || OO.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(BO), zO.tearDown(), VO.current = null, wO.current = !1
            }
          }), [EO, yO]), (0, kO.useEffect)((() => {
            if (BO) return;
            const OO = setTimeout((() => {
              HO(!0)
            }), zE);
            return () => {
              clearTimeout(OO)
            }
          }), [BO]);
          const RO = OO => {
            var yO;
            "playing" === EO && wO.current !== OO && (wO.current = OO, null === (yO = VO.current) || void 0 === yO || yO.handleMouseInput(OO))
          };
          return (0, gO.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, gO.jsxs)("div", {
              ref: QO,
              className: zO()("DocsQteStage", {
                Playing: "playing" === EO
              }),
              tabIndex: "playing" === EO ? 0 : -1,
              role: "playing" === EO ? "button" : void 0,
              "aria-label": "playing" === EO ? `${yO} quick time event: click or press Space` : void 0,
              onPointerDown: OO => {
                0 === OO.button && RO(!0)
              },
              onPointerUp: () => {
                RO(!1)
              },
              onPointerLeave: () => {
                RO(!1)
              },
              onPointerCancel: () => {
                RO(!1)
              },
              onKeyDown: OO => {
                "playing" !== EO || " " !== OO.key && "Enter" !== OO.key || (OO.preventDefault(), RO(!0))
              },
              onKeyUp: OO => {
                "playing" !== EO || " " !== OO.key && "Enter" !== OO.key || RO(!1)
              },
              children: [(0, gO.jsx)("div", {
                ref: hO,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${nO})`
                },
                children: "playing" === EO && (0, gO.jsx)(iy.e.Provider, {
                  value: UO,
                  children: (0, gO.jsx)(oy.c, {
                    qte: {
                      type: yO,
                      parameters: Ty[yO]
                    }
                  })
                })
              }), "playing" !== EO && (0, gO.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== EO && (0, gO.jsxs)("div", {
                  className: zO()("DocsQteResult", "succeeded" === EO ? "Succeeded" : "Failed"),
                  children: [(0, gO.jsx)(bO, {
                    name: "succeeded" === EO ? "check" : "cross",
                    isTinted: !0
                  }), (0, gO.jsx)("span", {
                    children: "succeeded" === EO ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, gO.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !BO,
                  onClick: () => {
                    LO("playing")
                  },
                  children: [(0, gO.jsx)(bO, {
                    name: "ready" === EO ? "play" : "replay"
                  }), (0, gO.jsx)("span", {
                    children: "ready" === EO ? `Try ${yO}` : "Play again"
                  })]
                })]
              })]
            }), DO && !xy(DO) && (0, gO.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, gO.jsx)("code", {
                children: DO
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function HE(OO) {
          let {
            level: yO,
            text: EO,
            anchor: kO,
            className: LO
          } = OO;
          const nO = `h${Math.min(yO,6)}`;
          return (0, gO.jsxs)(nO, {
                id: kO,
                className: zO()("DocsHeading", LO),
                children: [(0, gO.jsx)(fy, {
                      text: EO
                    }), (0, gO.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${kO}`,
                        "aria-label": `Link to ${EO.replace(/`/g,"")}`,children:"#"})]})}function QE(OO){let{items:yO,ordered:EO}=OO;const kO=EO?"ol":"ul";return(0,gO.jsx)(kO,{className:"DocsList",children:yO.map(((OO,yO)=>(0,gO.jsxs)("li",{children:[(0,gO.jsx)(fy,{text:OO.text}),OO.children.length>0&&(0,gO.jsx)(QE,{items:OO.children,ordered:EO})]},yO)))})}function hE(OO){const yO=OO[0],EO="paragraph"===(null===yO||void 0===yO?void 0:yO.kind)?yO.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(EO)?"warning":/^\*\*(tip|prefer)/.test(EO)?"tip":"note"}function VE(OO){let{block:yO}=OO;switch(yO.kind){case"heading":return(0,gO.jsx)(HE,{level:yO.level,text:yO.text,anchor:yO.anchor});case"paragraph":return(0,gO.jsx)("p",{children:(0,gO.jsx)(fy,{text:yO.text})});case"code":{const OO="ts"===yO.lang?function(OO){const yO=OO.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return yO&&Object.hasOwn(Ty,yO[1])?yO[1]:null}(yO.code):null;return(0,gO.jsxs)(gO.Fragment,{children:[(0,gO.jsx)(fO,{code:yO.code,lang:yO.lang}),OO&&(0,gO.jsx)(BE,{type:OO})]})}case"table":return(0,gO.jsx)("div",{className:"DocsTableScroll",children:(0,gO.jsxs)("table",{className:"DocsTable",children:[(0,gO.jsx)("thead",{children:(0,gO.jsx)("tr",{children:yO.header.map(((OO,yO)=>(0,gO.jsx)("th",{children:(0,gO.jsx)(fy,{text:OO})},yO)))})}),(0,gO.jsx)("tbody",{children:yO.rows.map(((OO,yO)=>(0,gO.jsx)("tr",{children:OO.map(((OO,yO)=>(0,gO.jsx)("td",{children:(0,gO.jsx)(fy,{text:OO})},yO)))},yO)))})]})});case"list":return(0,gO.jsx)(QE,{items:yO.items,ordered:yO.ordered});case"quote":return(0,gO.jsx)("aside",{className:zO()("DocsCallout",hE(yO.blocks)),children:(0,gO.jsx)(tE,{blocks:yO.blocks})});case"rule":return(0,gO.jsx)("hr",{className:"DocsRule"})}}function tE(OO){let{blocks:yO}=OO;return(0,gO.jsx)(gO.Fragment,{children:yO.map(((OO,yO)=>(0,gO.jsx)(VE,{block:OO},yO)))})}var gE=EO(7214),wE=EO(7220);function bE(OO){return"blocks"===OO||"items"===OO}const DE=new Map;function UE(OO){let yO=DE.get(OO);return yO||(yO=function(OO){const yO={entries:[],legend:[],notes:[],examples:[]};let EO=!1;for(const zO of OO.split(/\r?\n/).slice(1)){if(zO.startsWith("#")){const OO=zO.replace(/^# ?/,""),kO=OO.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);kO?yO.legend.push({code:kO[1],meaning:kO[2],usage:kO[3].trim()}):/^Examples:/.test(OO.trim())?EO=!0:EO&&OO.trim()?yO.examples.push(OO.trim()):OO.trim()&&!/^\s/.test(OO)&&yO.notes.push(OO.trim());continue}const OO=zO.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var kO,LO;OO&&yO.entries.push({name:OO[1],variants:null!==(kO=null===(LO=OO[2])||void 0===LO?void 0:LO.split(","))&&void 0!==kO?kO:[]})}return yO}("blocks"===OO?gE:wE),DE.set(OO,yO)),yO}function RE(OO){let{className:yO,value:EO,placeholder:kO,label:LO,onChange:zO,count:nO,children:dO}=OO;return(0,gO.jsxs)("div",{className:yO,children:[(0,gO.jsx)(bO,{name:"magnifying-glass"}),(0,gO.jsx)("input",{type:"search",value:EO,placeholder:kO,"aria-label":LO,onChange:OO=>{zO(OO.target.value)}}),dO,nO&&(0,gO.jsxs)("span",{className:"DocsFilterCount",children:[nO.visible," of ",nO.total]})]})}var KE=EO(1674);function cE(OO){const yO=OO.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return yO?yO[2]:null}function FE(OO){return"paragraph"===OO.kind&&""===OO.text.trim()}function fE(OO){const yO={name:OO.heading.text,description:[],params:[],returns:null};let EO="description";for(const LO of OO.blocks)if(!FE(LO))if("heading"===LO.kind&&/^Parameters:?$/.test(LO.text))EO="params";else if("heading"===LO.kind&&/^Returns:?$/.test(LO.text))EO="returns",yO.returns={type:"",description:[]};else if("params"!==EO||"table"!==LO.kind){if("returns"===EO&&"paragraph"===LO.kind&&""===yO.returns.type){const OO=cE(LO.text);if(null!==OO){yO.returns.type=OO.replaceAll("\\|","|");continue}}"returns"===EO?yO.returns.description.push(LO):yO.description.push(LO)}else for(const[OO,EO,zO]of LO.rows){var kO;yO.params.push({name:OO,type:null!==(kO=cE(EO))&&void 0!==kO?kO:EO,description:null!==zO&&void 0!==zO?zO:""})}return yO}const GE=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function ZE(OO){return OO.filter((OO=>!FE(OO)))}const vE=/^[\w][\w .'&!:()-]*$/,JE=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function pE(OO){var yO;if("code"===OO.kind&&"text"===OO.lang){const yO=OO.code.split("\n").map((OO=>OO.trim())).filter(Boolean);return yO.length>0&&yO.every((OO=>vE.test(OO)))?yO.map((OO=>({name:OO}))):null}return"paragraph"===OO.kind&&JE.test(OO.text.trim())?[...OO.text.matchAll(/`([ ^ `]+)` / g)].flatMap((OO => OO[1].split(/,\s*/).map((OO => ({
                              name: OO.trim()
                            }))))): "table" === OO.kind && null !== (yO = OO.header[0]) && void 0 !== yO && yO.startsWith("Song") ? OO.rows.map((OO => {
                              let [yO, EO] = OO;
                              return {
                                name: yO.replace(/`/g, ""),
                                caption: EO
                              }
                            })) : null
                          }

                          function mE(OO) {
                            const yO = [];
                            for (const EO of OO) {
                              const OO = pE(EO),
                                kO = yO.at(-1),
                                LO = "table" === EO.kind;
                              OO ? "names" === (null === kO || void 0 === kO ? void 0 : kO.kind) && kO.isSongs === LO ? kO.names.push(...OO) : yO.push({
                                kind: "names",
                                names: OO,
                                isSongs: LO
                              }) : yO.push({
                                kind: "block",
                                block: EO
                              })
                            }
                            return yO
                          }
                          const jE = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function sE(OO, yO) {
                            return `${jE[OO]}-${(0,GO.t)(yO)}`
                          }
                          const oE = new WeakMap;

                          function iE(OO, yO, EO) {
                            let kO = oE.get(yO);
                            if (!kO) {
                              kO = new Map;
                              const EO = new Set;
                              for (const LO of (0, GO.v)(yO)) {
                                const yO = mE(ZE(LO.blocks)).map((yO => {
                                  if ("block" === yO.kind) return yO;
                                  return {
                                    kind: "names",
                                    names: yO.names.map((yO => {
                                      var kO, zO;
                                      const nO = sE(OO, yO.name);
                                      let dO = nO;
                                      for (let OO = 2; EO.has(dO); OO++) dO = `${nO}-${OO}`;
                                      return EO.add(dO), {
                                        ...yO,
                                        anchor: dO,
                                        heading: null !== (kO = null === (zO = LO.heading) || void 0 === zO ? void 0 : zO.text) && void 0 !== kO ? kO : ""
                                      }
                                    })),
                                    isSongs: yO.isSongs
                                  }
                                }));
                                kO.set(LO.blocks, yO)
                              }
                              oE.set(yO, kO)
                            }
                            const LO = kO.get(EO);
                            if (!LO) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return LO
                          }
                          const lE = "/textures/docs/skinPreviews",
                            TE = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var uE = EO(3767),
                            qE = EO(3784);

                          function xE(OO) {
                            return Object.hasOwn(uE.g, OO) ? uE.g[OO] : null
                          }
                          const NE = {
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
                            blendMode: qE.f.Standard
                          };

                          function IE(OO, yO, EO) {
                            return yO + (EO - yO) * OO()
                          }

                          function YE(OO, yO, EO) {
                            return OO + (yO - OO) * EO
                          }

                          function XE(OO) {
                            return OO.length > 0 && "timeFraction" in OO[0]
                          }

                          function aE(OO, yO) {
                            if (0 === OO.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!XE(OO.colorGradients)) {
                              const EO = OO.colorGradients,
                                {
                                  color: kO
                                } = EO[Math.floor(yO() * EO.length) % EO.length];
                              return [{
                                at: 0,
                                colour: [kO[0] / 255, kO[1] / 255, kO[2] / 255, 1]
                              }]
                            }
                            return [...OO.colorGradients].sort(((OO, yO) => OO.timeFraction - yO.timeFraction)).map((OO => {
                              var EO, kO, LO;
                              const zO = OO.minColor,
                                nO = null !== (EO = OO.maxColor) && void 0 !== EO ? EO : zO,
                                dO = yO(),
                                BO = [YE(zO[0], nO[0], dO) / 255, YE(zO[1], nO[1], dO) / 255, YE(zO[2], nO[2], dO) / 255, YE(null !== (kO = zO[3]) && void 0 !== kO ? kO : 1, null !== (LO = nO[3]) && void 0 !== LO ? LO : 1, dO)];
                              return {
                                at: OO.timeFraction,
                                colour: BO
                              }
                            }))
                          }

                          function CE(OO, yO, EO, kO) {
                            const LO = IE(kO, OO.minEmitPower, OO.maxEmitPower),
                              zO = yO => IE(kO, Math.min(OO.dir1[yO], OO.dir2[yO]), Math.max(OO.dir1[yO], OO.dir2[yO])) * LO,
                              nO = [...OO.velocityGradients].sort(((OO, yO) => OO.timeFraction - yO.timeFraction)).map((OO => ({
                                at: OO.timeFraction,
                                factor: IE(kO, OO.factor, OO.factor2)
                              })));
                            return {
                              pos: [IE(kO, yO[0], EO[0]), IE(kO, yO[1], EO[1]), IE(kO, yO[2], EO[2])],
                              dir: [zO(0), zO(1), zO(2)],
                              age: 0,
                              life: IE(kO, OO.minLifeTime, OO.maxLifeTime),
                              size: IE(kO, OO.minSize, OO.maxSize),
                              colours: aE(OO, kO),
                              velocityFactors: nO
                            }
                          }

                          function PE(OO, yO, EO, kO) {
                            if (yO < OO[0].at) return EO(Math.min(1, OO.length - 1));
                            for (let LO = 0; LO < OO.length - 1; LO++)
                              if (yO <= OO[LO + 1].at) {
                                const zO = OO[LO + 1].at - OO[LO].at;
                                return kO(EO(LO), EO(LO + 1), zO > 0 ? (yO - OO[LO].at) / zO : 1)
                              } return EO(OO.length - 1)
                          }

                          function rE(OO) {
                            return PE(OO.colours, OO.age / OO.life, (yO => OO.colours[yO].colour), ((OO, yO, EO) => [YE(OO[0], yO[0], EO), YE(OO[1], yO[1], EO), YE(OO[2], yO[2], EO), YE(OO[3], yO[3], EO)]))
                          }

                          function WE(OO, yO, EO) {
                            if (OO.age += EO, OO.age >= OO.life) return !1;
                            const kO = function(OO) {
                              return 0 === OO.velocityFactors.length ? 1 : PE(OO.velocityFactors, OO.age / OO.life, (yO => OO.velocityFactors[yO].factor), YE)
                            }(OO) * EO;
                            for (let zO = 0; zO < 3; zO++) {
                              var LO;
                              OO.pos[zO] += OO.dir[zO] * kO, OO.dir[zO] += (null !== (LO = yO[zO]) && void 0 !== LO ? LO : 0) * EO
                            }
                            return !0
                          }

                          function AE(OO) {
                            return String(Math.round(1e6 * OO) / 1e6)
                          }

                          function eE(OO) {
                            return `[${OO.map(AE).join(", ")}]`
                          }

                          function SE(OO, yO) {
                            const EO = `${yO}    `;
                            return `[\n${(XE(OO)?OO.map((OO=>{const yO=[`${EO}    timeFraction: ${AE(OO.timeFraction)},`,`${EO}    minColor: ${eE(OO.minColor)},`];return OO.maxColor&&yO.push(`${EO}    maxColor: ${eE(OO.maxColor)},`),`${EO}{\n${yO.join("\n")}\n${EO}},`})):OO.map((OO=>`
                            $ {
                              EO
                            } {
                              color: $ {
                                eE(OO.color)
                              }
                            }, `))).join("\n")}\n${yO}]`
                          }
                          const ME = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Ok = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const yk = .6;

                          function Ek(OO, yO) {
                            return `${yO?"song":"sound"}:${OO}`
                          }
                          let kk = {
                              track: null,
                              volume: yk
                            },
                            Lk = null,
                            zk = 0,
                            nk = 0;
                          const dk = new Set;

                          function Bk(OO) {
                            kk = {
                              ...kk,
                              ...OO
                            }, dk.forEach((OO => {
                              OO()
                            }))
                          }

                          function Hk(OO) {
                            kk.track && Bk({
                              track: {
                                ...kk.track,
                                ...OO
                              }
                            })
                          }

                          function Qk(OO) {
                            const [yO, EO] = (0, kO.useState)((() => OO(kk))), LO = (0, kO.useRef)(OO);
                            return LO.current = OO, (0, kO.useEffect)((() => {
                              const OO = () => {
                                EO((() => LO.current(kk)))
                              };
                              return dk.add(OO), OO(), () => {
                                dk.delete(OO)
                              }
                            }), []), yO
                          }

                          function hk() {
                            zk++;
                            const OO = Lk;
                            Lk = null, null === OO || void 0 === OO || OO.stop()
                          }

                          function Vk(OO, yO) {
                            let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            hk();
                            const LO = zk,
                              {
                                track: zO
                              } = kk,
                              nO = zO && zO.name === OO && zO.isSong === yO ? zO.duration : 0;
                            nk = kO, Bk({
                              track: {
                                name: OO,
                                isSong: yO,
                                status: "loading",
                                duration: nO
                              }
                            }), Promise.all([EO.e(241), EO.e(318)]).then((() => EO(42003))).then((EO => {
                              let {
                                playDocsSound: zO
                              } = EO;
                              LO === zk && (Lk = zO(OO, yO, kk.volume, kO, {
                                onPlay: OO => {
                                  LO === zk && Hk({
                                    status: "playing",
                                    duration: OO
                                  })
                                },
                                onEnd: OO => {
                                  var yO, EO;
                                  LO === zk && (Lk = null, OO ? Bk({
                                    track: null
                                  }) : (nk = null !== (yO = null === (EO = kk.track) || void 0 === EO ? void 0 : EO.duration) && void 0 !== yO ? yO : 0, Hk({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((yO => {
                              console.error(`Could not play docs sound ${OO}`, yO), LO === zk && Bk({
                                track: null
                              })
                            }))
                          }

                          function tk() {
                            const {
                              track: OO
                            } = kk;
                            if (!OO) return;
                            if ("playing" === OO.status && Lk) return nk = Lk.oR(), Lk.pause(), void Hk({
                              status: "paused"
                            });
                            if ("loading" === OO.status) return hk(), void Hk({
                              status: "paused"
                            });
                            if (Lk) return void Lk.resume();
                            const yO = OO.duration > 0 && nk >= OO.duration - .05;
                            Vk(OO.name, OO.isSong, yO ? 0 : nk)
                          }

                          function gk() {
                            var OO;
                            return Lk && "playing" === (null === (OO = kk.track) || void 0 === OO ? void 0 : OO.status) ? Lk.oR() : nk
                          }

                          function wk(OO) {
                            var yO;
                            null === (yO = Lk) || void 0 === yO || yO.setVolume(OO), Bk({
                              volume: OO
                            })
                          }

                          function bk() {
                            hk(), nk = 0, Bk({
                              track: null
                            })
                          }
                          const Dk = (0, kO.createContext)(null);
                          let Uk = null;

                          function Rk() {
                            const [OO, yO] = (0, kO.useState)(null);
                            return (0, kO.useEffect)((() => {
                              let OO = !1;
                              return Uk ??= Promise.all([EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(247), EO.e(40), EO.e(317)]).then((() => EO(41952))), Uk.then((EO => {
                                OO || yO(EO)
                              }), (OO => {
                                console.error("Could not load the docs gallery's textures", OO), Uk = null
                              })), () => {
                                OO = !0
                              }
                            }), []), OO
                          }
                          const Kk = 24,
                            ck = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Fk(OO, yO) {
                            const EO = "skins" === OO ? function(OO, yO) {
                              const EO = TE.find((yO => OO.startsWith(yO.heading)));
                              return EO ? function(OO, yO) {
                                return `${OO}-${yO}`
                              }(EO.prefix, yO) : null
                            }(yO.heading, yO.name) : null;
                            return null === EO ? null : `${lE}/${EO}.webp`
                          }

                          function fk(OO) {
                            let {
                              kind: yO,
                              entry: EO,
                              assets: LO,
                              renderedUrl: nO
                            } = OO;
                            const {
                              name: dO
                            } = EO, [BO, HO] = (0, kO.useState)(!1);
                            if ("icons" === yO && xy(dO)) return (0, gO.jsx)(KE.c, {
                              className: "DocsTileIcon",
                              name: dO
                            });
                            let QO = null;
                            var hO;
                            if ("icons" === yO) QO = null !== (hO = null === LO || void 0 === LO ? void 0 : LO.getIngameIconUrl(dO)) && void 0 !== hO ? hO : null;
                            else if ("particles" === yO) {
                              var VO, tO, wO;
                              QO = null !== (VO = null === LO || void 0 === LO ? void 0 : LO.getParticleTextureUrl(null !== (tO = null === (wO = xE(dO)) || void 0 === wO ? void 0 : wO.texture) && void 0 !== tO ? tO : dO)) && void 0 !== VO ? VO : null
                            } else "skins" === yO && (QO = null !== nO && void 0 !== nO ? nO : ck.test(dO) ? `/textures/charSkins/previews/${dO}_preview.png` : null);
                            return !QO || BO ? (0, gO.jsx)(bO, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === yO ? "person" : "image"
                            }) : (0, gO.jsx)("img", {
                              className: zO()("DocsTileImage", {
                                Pixelated: "skins" !== yO
                              }),
                              src: QO,
                              srcSet: QO === nO ? `${QO} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${QO}`), HO(!0)
                              }
                            })
                          }

                          function Gk(OO) {
                            let {
                              entry: yO,
                              isSong: EO
                            } = OO;
                            const kO = Qk((OO => {
                                let {
                                  track: kO
                                } = OO;
                                return (null === kO || void 0 === kO ? void 0 : kO.name) === yO.name && kO.isSong === EO ? kO.status : null
                              })),
                              LO = null !== kO && "paused" !== kO;
                            return (0, gO.jsxs)("button", {
                              type: "button",
                              id: yO.anchor,
                              className: zO()("DocsSoundTile", {
                                Playing: LO
                              }),
                              "data-docs-track": Ek(yO.name, EO),
                              "aria-label": LO ? `Pause ${yO.name}` : `Play ${yO.name}`,
                              onClick: () => {
                                null !== kO ? tk() : Vk(yO.name, EO)
                              },
                              children: [(0, gO.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, gO.jsx)(bO, {
                                  name: LO ? "pause" : "play"
                                })
                              }), (0, gO.jsx)("code", {
                                className: "DocsSoundName",
                                children: yO.name
                              }), yO.caption && (0, gO.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: yO.caption
                              })]
                            })
                          }

                          function Zk(OO) {
                            let {
                              kind: yO,
                              names: EO,
                              isSongs: LO
                            } = OO;
                            const nO = Rk(),
                              [dO, BO] = UO(),
                              HO = !1 === (null === dO || void 0 === dO ? void 0 : dO.failed) ? dO.text : null,
                              QO = (0, kO.useContext)(Dk),
                              [hO, VO] = (0, kO.useState)(""),
                              tO = hO.trim().toLowerCase(),
                              wO = tO ? EO.filter((OO => OO.name.toLowerCase().includes(tO))) : EO;
                            return (0, gO.jsxs)("div", {
                              className: "DocsGallery",
                              children: [EO.length > Kk && (0, gO.jsx)(RE, {
                                className: "DocsGalleryFilter",
                                value: hO,
                                placeholder: `Filter ${EO.length} names\u2026`,
                                label: "Filter names",
                                onChange: VO,
                                count: tO ? {
                                  visible: wO.length,
                                  total: EO.length
                                } : null
                              }), (0, gO.jsx)("div", {
                                className: zO()("DocsGalleryGrid", `Kind-${yO}`, {
                                  Songs: LO
                                }),
                                children: wO.map((OO => {
                                  if ("sounds" === yO) return (0, gO.jsx)(Gk, {
                                    entry: OO,
                                    isSong: LO
                                  }, OO.anchor);
                                  if (QO && "particles" === yO && xE(OO.name)) return (0, gO.jsxs)("button", {
                                    type: "button",
                                    id: OO.anchor,
                                    className: zO()("DocsTile Previewable", {
                                      Copied: HO === OO.name
                                    }),
                                    title: `Play "${OO.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      QO(OO.name), BO(OO.name)
                                    },
                                    children: [(0, gO.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, gO.jsx)(fk, {
                                        kind: yO,
                                        entry: OO,
                                        assets: nO,
                                        renderedUrl: null
                                      }), (0, gO.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, gO.jsx)(bO, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, gO.jsx)("span", {
                                      className: "DocsTileName",
                                      children: HO === OO.name ? "Copied!" : OO.name
                                    })]
                                  }, OO.anchor);
                                  const EO = Fk(yO, OO);
                                  return (0, gO.jsxs)("button", {
                                    type: "button",
                                    id: OO.anchor,
                                    className: zO()("DocsTile", {
                                      Copied: HO === OO.name
                                    }),
                                    title: `Copy "${OO.name}"`,
                                    onClick: () => {
                                      BO(OO.name)
                                    },
                                    children: [(0, gO.jsx)("span", {
                                      className: zO()("DocsTilePreview", {
                                        Rendered: null !== EO
                                      }),
                                      children: (0, gO.jsx)(fk, {
                                        kind: yO,
                                        entry: OO,
                                        assets: nO,
                                        renderedUrl: EO
                                      })
                                    }), (0, gO.jsx)("span", {
                                      className: "DocsTileName",
                                      children: HO === OO.name ? "Copied!" : OO.name
                                    })]
                                  }, OO.anchor)
                                }))
                              })]
                            })
                          }

                          function vk(OO) {
                            let {
                              kind: yO,
                              content: EO,
                              blocks: kO
                            } = OO;
                            return (0, gO.jsx)(gO.Fragment, {
                              children: iE(yO, EO, kO).map(((OO, EO) => "block" === OO.kind ? (0, gO.jsx)(VE, {
                                block: OO.block
                              }, EO) : (0, gO.jsx)(Zk, {
                                kind: yO,
                                names: OO.names,
                                isSongs: OO.isSongs
                              }, EO)))
                            })
                          }
                          const Jk = [{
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

                          function pk(OO) {
                            let {
                              cards: yO = Jk,
                              label: EO = "Start here"
                            } = OO;
                            const LO = (0, kO.useContext)(gy);
                            return (0, gO.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": EO,
                              children: yO.map((OO => {
                                let {
                                  pageId: yO,
                                  countNoun: EO
                                } = OO;
                                const kO = qO(yO);
                                return (0, gO.jsxs)(nO.c, {
                                  to: aO(LO, kO),
                                  className: "DocsLandingCard",
                                  children: [(0, gO.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, gO.jsx)(bO, {
                                      name: kO.icon
                                    })
                                  }), (0, gO.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: kO.title
                                  }), (0, gO.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: kO.summary
                                  }), EO && (0, gO.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [NO(kO).sections.length, " ", EO]
                                  })]
                                }, yO)
                              }))
                            })
                          }
                          const mk = 240;

                          function jk(OO) {
                            let {
                              faces: yO
                            } = OO;
                            return (0, gO.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, gO.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${yO.top}")`
                                }
                              }), (0, gO.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${yO.left}")`
                                }
                              }), (0, gO.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${yO.right}")`
                                }
                              })]
                            })
                          }

                          function sk(OO) {
                            let {
                              src: yO
                            } = OO;
                            const [EO, LO] = (0, kO.useState)(!1);
                            return EO ? null : (0, gO.jsx)("img", {
                              src: yO,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${yO}`), LO(!0)
                              }
                            })
                          }

                          function ik(OO) {
                            let {
                              kind: yO
                            } = OO;
                            const EO = UE(yO),
                              LO = Rk(),
                              nO = (0, dO.s)(),
                              [BO, HO] = (0, kO.useState)(""),
                              [QO, hO] = (0, kO.useState)(null),
                              [VO, tO] = (0, kO.useState)(mk),
                              [wO, DO] = (0, kO.useState)(null),
                              UO = (0, kO.useRef)(null),
                              KO = BO.trim().toLowerCase();
                            (0, kO.useEffect)((() => {
                              const OO = (0, GO.q)(nO.hash),
                                kO = EO.entries.find((EO => sE(yO, EO.name) === OO));
                              if (kO) UO.current = kO.name, HO(kO.name), hO(null), DO(kO.name);
                              else if (null !== UO.current) {
                                const OO = UO.current;
                                UO.current = null, HO((yO => yO === OO ? "" : yO)), DO(null)
                              }
                            }), [EO, yO, nO.hash, nO.key]), (0, kO.useEffect)((() => {
                              var OO;
                              null !== wO && (null === (OO = document.getElementById(sE(yO, wO))) || void 0 === OO || OO.scrollIntoView({
                                block: "center"
                              }))
                            }), [yO, wO]);
                            const cO = EO.entries.filter((OO => (!KO || OO.name.toLowerCase().includes(KO)) && (!QO || OO.variants.includes(QO))));
                            return (0, gO.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [EO.notes.length > 0 && (0, gO.jsx)("div", {
                                className: "DocsProse",
                                children: EO.notes.map((OO => (0, gO.jsx)("p", {
                                  children: OO
                                }, OO)))
                              }), EO.legend.length > 0 && (0, gO.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, gO.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, gO.jsx)("thead", {
                                    children: (0, gO.jsxs)("tr", {
                                      children: [(0, gO.jsx)("th", {
                                        children: "Code"
                                      }), (0, gO.jsx)("th", {
                                        children: "Variant"
                                      }), (0, gO.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, gO.jsx)("tbody", {
                                    children: EO.legend.map((OO => (0, gO.jsxs)("tr", {
                                      children: [(0, gO.jsx)("td", {
                                        children: (0, gO.jsx)("button", {
                                          type: "button",
                                          className: zO()("DocsVariantChip", {
                                            Active: QO === OO.code
                                          }),
                                          "aria-pressed": QO === OO.code,
                                          title: `Show only ${yO} with ${OO.meaning} variants`,
                                          onClick: () => {
                                            hO(QO === OO.code ? null : OO.code)
                                          },
                                          children: OO.code
                                        })
                                      }), (0, gO.jsx)("td", {
                                        children: OO.meaning
                                      }), (0, gO.jsx)("td", {
                                        children: (0, gO.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: OO.usage
                                        })
                                      })]
                                    }, OO.code)))
                                  })]
                                })
                              }), EO.examples.length > 0 && (0, gO.jsx)(fO, {
                                lang: "text",
                                code: EO.examples.join("\n")
                              }), (0, gO.jsx)(RE, {
                                className: "DocsFilterBar",
                                value: BO,
                                placeholder: `Search ${EO.entries.length} ${yO}\u2026`,
                                label: `Search ${yO}`,
                                onChange: OO => {
                                  HO(OO), tO(mk)
                                },
                                count: KO || QO ? {
                                  visible: cO.length,
                                  total: EO.entries.length
                                } : null,
                                children: QO && (0, gO.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    hO(null)
                                  },
                                  children: [QO, " ", (0, gO.jsx)(bO, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, gO.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: cO.slice(0, VO).map((OO => {
                                  const EO = "blocks" === yO ? null === LO || void 0 === LO ? void 0 : LO.getBlockFaces(OO.name) : null,
                                    kO = LO && !EO ? LO.getItemTextureUrl(OO.name) : null;
                                  return (0, gO.jsxs)("div", {
                                    id: sE(yO, OO.name),
                                    className: zO()("DocsCatalogueTile", {
                                      Linked: OO.name === wO
                                    }),
                                    children: [(0, gO.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [EO && (0, gO.jsx)(jk, {
                                        faces: EO
                                      }), kO && (0, gO.jsx)(sk, {
                                        src: kO
                                      })]
                                    }), (0, gO.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: OO.name
                                    }), OO.variants.length > 0 && (0, gO.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: OO.variants.map((OO => (0, gO.jsx)("span", {
                                        children: OO
                                      }, OO)))
                                    }), (0, gO.jsx)(RO, {
                                      text: OO.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, OO.name)
                                }))
                              }), cO.length > VO && (0, gO.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  tO(cO.length)
                                },
                                children: ["Show all ", cO.length]
                              }), 0 === cO.length && (0, gO.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", yO, " match."]
                              })]
                            })
                          }
                          var lk = EO(7291),
                            Tk = EO(716);
                          const uk = .95 * lk.b;

                          function qk(OO) {
                            return /^\s*```/.test(OO)
                          }

                          function xk(OO, yO) {
                            const EO = [
                              []
                            ];
                            let kO = !1;
                            for (const LO of OO.split("\n")) !kO && yO(LO) && EO.at(-1).length > 0 && EO.push([]), qk(LO) && (kO = !kO), EO.at(-1).push(LO);
                            return EO.map((OO => OO.join("\n").trim())).filter(Boolean)
                          }

                          function Nk(OO, yO) {
                            const EO = `${"#".repeat(yO)} `,
                              kO = [];
                            let LO = !1;
                            for (const zO of OO.split("\n")) qk(zO) ? LO = !LO : !LO && zO.startsWith(EO) && kO.push(zO.slice(EO.length).trim());
                            return kO
                          }

                          function Ik(OO) {
                            return OO.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Yk {
                            constructor(OO, yO) {
                              this.origin = yO, this.pages = void 0, this.partPaths = new Map;
                              const EO = OO.map((OO => {
                                const yO = yO => this.resolveLinks(OO, yO).length,
                                  EO = function(OO, yO) {
                                    const EO = OO.map((OO => yO(OO.markdown) + 2)),
                                      kO = EO.reduce(((OO, yO) => OO + yO), 0),
                                      LO = kO / Math.ceil(kO / uk),
                                      zO = [];
                                    let nO = 0;
                                    return OO.forEach(((OO, yO) => {
                                      const kO = EO[yO];
                                      (0 === zO.length || nO + kO > uk || nO + kO / 2 > LO) && (zO.push([]), nO = 0), zO.at(-1).push(OO), nO += kO
                                    })), zO
                                  }(function(OO, yO) {
                                    return xk(OO, (OO => OO.startsWith("## "))).flatMap((OO => {
                                      var EO;
                                      const kO = null !== (EO = Nk(OO, 2)[0]) && void 0 !== EO ? EO : "";
                                      if (yO(OO) <= uk) return [{
                                        markdown: OO,
                                        section: kO
                                      }];
                                      let LO = !1,
                                        zO = "";
                                      return xk(OO, (OO => {
                                        const yO = LO && "" !== OO.trim();
                                        return LO = "" === OO.trim(), yO
                                      })).map((OO => {
                                        var yO;
                                        const EO = Nk(OO, 3),
                                          LO = OO.startsWith("### ") ? EO[0] : zO;
                                        return zO = null !== (yO = EO.at(-1)) && void 0 !== yO ? yO : zO, {
                                          markdown: OO,
                                          section: kO || LO
                                        }
                                      }))
                                    }))
                                  }(Ik(OO), yO), yO);
                                return {
                                  page: OO,
                                  groups: EO.length > 1 ? EO : []
                                }
                              }));
                              for (const {
                                  page: kO,
                                  groups: LO
                                }
                                of EO) LO.forEach(((OO, yO) => {
                                const EO = (0, lk.r)(kO.slug, yO);
                                for (const LO of OO.flatMap((OO => [...Nk(OO.markdown, 2), ...Nk(OO.markdown, 3)]))) {
                                  const OO = `${kO.id}#${(0,GO.t)(LO)}`;
                                  this.partPaths.has(OO) || this.partPaths.set(OO, EO)
                                }
                              }));
                              this.pages = EO.map((OO => {
                                let {
                                  page: yO,
                                  groups: EO
                                } = OO;
                                return {
                                  page: yO,
                                  path: (0, lk.o)(yO.slug),
                                  markdown: `# ${yO.title}\n\n${this.resolveLinks(yO,Ik(yO))}\n`,
                                  parts: EO.map(((OO, kO) => this.renderPart(yO, OO, kO, EO.length)))
                                }
                              }))
                            }
                            url(OO) {
                              return `${this.origin}${OO}`
                            }
                            getPage(OO) {
                              return this.pages.find((yO => yO.page.id === OO))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((OO => (OO.parts.length > 0 ? OO.parts : [{
                                path: OO.path,
                                label: "",
                                markdown: OO.markdown
                              }]).filter((OO => OO.markdown.length > lk.b))))
                            }
                            markdownUrl(OO, yO) {
                              const EO = yO && this.partPaths.get(`${OO.id}#${yO}`) || (0, lk.o)(OO.slug);
                              return this.url(yO ? `${EO}#${yO}` : EO)
                            }
                            resolveLinks(OO, yO) {
                              return yO.replace(/\]\((#[^)]+)\)/g, ((yO, EO) => {
                                var kO;
                                const LO = null !== (kO = YO(EO)) && void 0 !== kO ? kO : this.samePageTarget(OO, EO);
                                return LO ? `](${this.markdownUrl(LO.page,LO.anchor)})` : yO
                              }))
                            }
                            samePageTarget(OO, yO) {
                              const EO = (0, GO.t)(yO.slice(1));
                              return IO(OO, EO) ? {
                                page: OO,
                                anchor: EO
                              } : null
                            }
                            renderPart(OO, yO, EO, kO) {
                              const LO = function(OO) {
                                  const yO = OO.map((OO => OO.section)).filter(Boolean);
                                  if (0 === yO.length) return "";
                                  const EO = yO[0],
                                    kO = yO.at(-1);
                                  return EO === kO ? EO : `${EO} to ${kO}`
                                }(yO),
                                zO = yO.map((OO => OO.markdown)).join("\n\n"),
                                nO = LO ? `It covers ${LO}. ` : "",
                                dO = `Part ${EO+1} of ${kO} of [${OO.title}](${this.url((0,lk.o)(OO.slug))}). ${nO}[llms.txt](${this.url(lk.f)}) lists every part.`;
                              return {
                                path: (0, lk.r)(OO.slug, EO),
                                label: LO,
                                markdown: `# ${OO.title}, part ${EO+1} of ${kO}\n\n${dO}\n\n${this.resolveLinks(OO,zO)}\n`
                              }
                            }
                            llmsTxt(OO) {
                              const yO = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Xk(lk.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const EO of uO) {
                                yO.push("", `## ${EO.title}`, "");
                                for (const OO of EO.pageIds) {
                                  const EO = this.getPage(OO),
                                    {
                                      page: kO,
                                      parts: LO
                                    } = EO,
                                    zO = `About ${Xk(EO.markdown.length)} tokens${LO.length>0?`, in ${LO.length} parts:`:"."}`;
                                  yO.push(`- [${kO.title}](${this.url(EO.path)}): ${kO.summary} ${zO}`), LO.forEach(((OO, EO) => {
                                    yO.push(`  - [Part ${EO+1}${OO.label?`: ${OO.label}`:""}](${this.url(OO.path)})`)
                                  }))
                                }
                              }
                              return yO.push("", "## Optional", "", `- [Every page in one file](${this.url(lk.c)}): About ${Xk(OO.length)} tokens, for a model with a large context window.`, ""), yO.join("\n")
                            }
                            llmsFullTxt() {
                              return uO.flatMap((OO => OO.pageIds.map((OO => this.getPage(OO).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const OO = this.llmsFullTxt(),
                                yO = this.llmsTxt(OO),
                                EO = new Map([
                                  [lk.h, yO],
                                  [lk.f, yO],
                                  [lk.c, OO]
                                ]);
                              for (const kO of this.pages) {
                                EO.set(kO.path, kO.markdown);
                                for (const OO of kO.parts) EO.set(OO.path, OO.markdown)
                              }
                              return EO
                            }
                          }

                          function Xk(OO) {
                            return `${Math.max(1,Math.round(OO/4e3))}K`
                          }
                          let ak = null;

                          function Ck() {
                            return ak ??= new Yk(TO, Tk.c), ak
                          }
                          var Pk = EO(7300);
                          const rk = [Pk.d, Pk.m];

                          function Wk(OO) {
                            return Ck().getPage(OO.id).parts.length > 0 ? `Read ${lk.g}, then the parts of the Bloxd Code API's ${OO.title} page it lists, so I can ask questions about it.` : `Read ${Tk.c}${(0,lk.o)(OO.slug)} so I can ask questions about it. ${Pk.k}`
                          }

                          function Ak(OO) {
                            let {
                              page: yO
                            } = OO;
                            const [EO, kO] = UO();
                            return (0, gO.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, gO.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  kO(Ck().getPage(yO.id).markdown)
                                },
                                children: [(0, gO.jsx)(bO, {
                                  name: !1 === (null === EO || void 0 === EO ? void 0 : EO.failed) ? "check" : "copy"
                                }), (0, gO.jsx)("span", {
                                  children: EO ? EO.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), rk.map((OO => (0, gO.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Pk.c)(OO, Wk(yO)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, gO.jsx)(bO, {
                                  name: "external-link"
                                }), (0, gO.jsxs)("span", {
                                  children: ["Open in ", OO.name]
                                })]
                              }, OO.name)))]
                            })
                          }
                          var ek = EO(7302);

                          function Sk(OO) {
                            let {
                              label: yO,
                              min: EO,
                              max: kO,
                              step: LO,
                              low: zO,
                              high: nO,
                              onChange: dO
                            } = OO;
                            return (0, gO.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, gO.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, gO.jsx)("span", {
                                  children: yO
                                }), (0, gO.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: zO === nO ? zO : `${zO}\u2013${nO}`
                                })]
                              }), (0, gO.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, gO.jsx)("input", {
                                  type: "range",
                                  min: EO,
                                  max: kO,
                                  step: LO,
                                  value: Math.min(kO, zO),
                                  "aria-label": `Minimum ${yO.toLowerCase()}`,
                                  onChange: OO => {
                                    const yO = Number(OO.target.value);
                                    dO(yO, Math.max(yO, nO))
                                  }
                                }), (0, gO.jsx)("input", {
                                  type: "range",
                                  min: EO,
                                  max: kO,
                                  step: LO,
                                  value: Math.min(kO, nO),
                                  "aria-label": `Maximum ${yO.toLowerCase()}`,
                                  onChange: OO => {
                                    const yO = Number(OO.target.value);
                                    dO(Math.min(yO, zO), yO)
                                  }
                                })]
                              })]
                            })
                          }

                          function Mk(OO) {
                            let {
                              label: yO,
                              min: EO,
                              max: kO,
                              step: LO,
                              value: zO,
                              onChange: nO,
                              format: dO = String
                            } = OO;
                            return (0, gO.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, gO.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, gO.jsx)("span", {
                                  children: yO
                                }), (0, gO.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: dO(zO)
                                })]
                              }), (0, gO.jsx)("input", {
                                type: "range",
                                min: EO,
                                max: kO,
                                step: LO,
                                value: Math.min(kO, Math.max(EO, zO)),
                                "aria-label": yO,
                                onChange: OO => {
                                  nO(Number(OO.target.value))
                                }
                              })]
                            })
                          }

                          function OL(OO) {
                            let {
                              opts: yO,
                              onChange: EO
                            } = OO;
                            const kO = yO.colorGradients;
                            if (!XE(kO)) return (0, gO.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, gO.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, gO.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, gO.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: kO.map(((OO, yO) => (0, gO.jsx)("input", {
                                  type: "color",
                                  value: (0, ek.f)(OO.color),
                                  "aria-label": `Colour ${yO+1}`,
                                  onChange: OO => {
                                    const LO = [...kO];
                                    LO[yO] = {
                                      color: (0, ek.b)(OO.target.value)
                                    }, EO(LO)
                                  }
                                }, yO)))
                              })]
                            });
                            const LO = (OO, yO) => {
                              const LO = [...kO];
                              LO[OO] = yO, EO(LO)
                            };
                            return (0, gO.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, gO.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, gO.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, gO.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), kO.map(((OO, yO) => {
                                var EO;
                                const kO = null !== (EO = OO.maxColor) && void 0 !== EO ? EO : OO.minColor;
                                return (0, gO.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, gO.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * OO.timeFraction), "%"]
                                  }), (0, gO.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,ek.f)(OO.minColor)}, ${(0,ek.f)(kO)})`
                                    }
                                  }), (0, gO.jsx)("input", {
                                    type: "color",
                                    value: (0, ek.f)(OO.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*OO.timeFraction)}%`,
                                    onChange: EO => {
                                      LO(yO, {
                                        ...OO,
                                        minColor: [...(0, ek.b)(EO.target.value), OO.minColor[3]]
                                      })
                                    }
                                  }), (0, gO.jsx)("input", {
                                    type: "color",
                                    value: (0, ek.f)(kO),
                                    "aria-label": `Maximum colour at ${Math.round(100*OO.timeFraction)}%`,
                                    onChange: EO => {
                                      LO(yO, {
                                        ...OO,
                                        maxColor: [...(0, ek.b)(EO.target.value), kO[3]]
                                      })
                                    }
                                  })]
                                }, yO)
                              }))]
                            })
                          }
                          const yL = [-.5, -.5, -.5],
                            EL = [.5, .5, .5],
                            kL = [0, 1, 2, 3, 4, 5, 6, 7].map((OO => [1 & OO ? EL[0] : yL[0], 2 & OO ? EL[1] : yL[1], 4 & OO ? EL[2] : yL[2]]));class LL {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(OO, yO, EO, kO) {
                              const LO = Math.round(31 * yO),
                                zO = Math.round(31 * EO),
                                nO = Math.round(31 * kO),
                                dO = `${LO}|${zO}|${nO}`;
                              let BO = this.tints.get(OO);
                              (!BO || BO.size > 2e3) && (BO = new Map, this.tints.set(OO, BO));
                              let HO = BO.get(dO);
                              if (HO) return HO;
                              HO = document.createElement("canvas"), HO.width = OO.naturalWidth || 16, HO.height = OO.naturalHeight || 16;
                              const QO = HO.getContext("2d");
                              return QO ? (QO.imageSmoothingEnabled = !1, QO.drawImage(OO, 0, 0, HO.width, HO.height), QO.globalCompositeOperation = "multiply", QO.fillStyle = `rgb(${LO/31*255}, ${zO/31*255}, ${nO/31*255})`, QO.fillRect(0, 0, HO.width, HO.height), QO.globalCompositeOperation = "destination-in", QO.drawImage(OO, 0, 0, HO.width, HO.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), BO.set(dO, HO), HO
                            }
                          }

                          function zL(OO) {
                            let {
                              opts: yO,
                              textureUrl: EO,
                              burst: LO,
                              paused: zO
                            } = OO;
                            const nO = (0, kO.useRef)(null),
                              dO = (0, kO.useRef)(yO);
                            dO.current = yO;
                            const BO = (0, kO.useRef)(zO);
                            BO.current = zO;
                            const HO = (0, kO.useRef)(null),
                              QO = (0, kO.useRef)(null),
                              hO = (0, kO.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(OO) {
                                let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const EO = [-.5, -.5, -.5],
                                  kO = [.5, .5, .5];
                                let LO = .5;
                                for (let zO = 0; zO < 40; zO++) {
                                  const zO = CE(OO, EO, kO, yO),
                                    nO = Math.max(zO.life / 30, .001);
                                  for (; WE(zO, OO.gravity, nO);) LO = Math.max(LO, Math.hypot(zO.pos[0], zO.pos[1], zO.pos[2]) + zO.size / 2)
                                }
                                return LO
                              }(yO)))), [yO]),
                              VO = (0, kO.useRef)(hO);
                            return VO.current = hO, (0, kO.useEffect)((() => {
                              if (HO.current = null, !EO) return;
                              const OO = new Image;
                              let yO = !1;
                              return OO.onload = () => {
                                yO || (HO.current = OO)
                              }, OO.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${EO}`)
                              }, OO.src = EO, () => {
                                yO = !0
                              }
                            }), [EO]), (0, kO.useEffect)((() => {
                              var OO;
                              null === (OO = QO.current) || void 0 === OO || OO.call(QO)
                            }), [yO, LO]), (0, kO.useEffect)((() => {
                              const OO = nO.current,
                                yO = null === OO || void 0 === OO ? void 0 : OO.getContext("2d");
                              if (!OO || !yO) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const EO = new LL;
                              let kO = [],
                                LO = 0,
                                zO = -.7,
                                hO = VO.current,
                                tO = performance.now(),
                                gO = 0,
                                wO = !0,
                                bO = null;
                              const DO = () => {
                                const OO = dO.current,
                                  yO = Math.min(400, Math.max(0, Math.ceil(OO.manualEmitCount)));
                                kO = [];
                                for (let EO = 0; EO < yO; EO++) kO.push(CE(OO, yL, EL, Math.random));
                                LO = 0
                              };
                              QO.current = DO, DO();
                              const UO = nO => {
                                gO = requestAnimationFrame(UO);
                                const QO = Math.min(.05, (nO - tO) / 1e3);
                                if (tO = nO, !wO) return;
                                const RO = window.devicePixelRatio || 1,
                                  KO = Math.round(OO.clientWidth * RO),
                                  cO = Math.round(OO.clientHeight * RO);
                                if (0 === KO || 0 === cO) return;
                                OO.width === KO && OO.height === cO || (OO.width = KO, OO.height = cO);
                                const FO = dO.current;
                                null === bO && (zO += .18 * QO), hO += (VO.current - hO) * Math.min(1, 4 * QO);
                                const fO = .6 * QO;
                                kO = kO.filter((OO => WE(OO, FO.gravity, fO))), 0 !== kO.length || BO.current || (LO += QO, LO > .6 && DO());
                                const GO = function(OO, yO, EO, kO) {
                                  const LO = 3.2 * kO,
                                    zO = .44 * Math.min(OO, yO) * LO / kO,
                                    nO = Math.cos(EO),
                                    dO = Math.sin(EO),
                                    BO = Math.cos(.42),
                                    HO = Math.sin(.42);
                                  return (EO, kO, QO) => {
                                    const hO = EO * dO + QO * nO,
                                      VO = LO - (kO * HO + hO * BO);
                                    if (VO < .05) return null;
                                    const tO = zO / VO;
                                    return {
                                      x: OO / 2 + (EO * nO - QO * dO) * tO,
                                      y: yO / 2 - (kO * BO - hO * HO) * tO,
                                      scale: tO,
                                      depth: VO
                                    }
                                  }
                                }(KO, cO, zO, hO);
                                ! function(OO, yO, EO, kO, LO) {
                                  const zO = OO.createLinearGradient(0, 0, 0, EO);
                                  zO.addColorStop(0, "#23262d"), zO.addColorStop(1, "#16181c"), OO.globalCompositeOperation = "source-over", OO.globalAlpha = 1, OO.fillStyle = zO, OO.fillRect(0, 0, yO, EO);
                                  const nO = (yO, EO) => {
                                      const LO = kO(yO[0], yO[1], yO[2]),
                                        zO = kO(EO[0], EO[1], EO[2]);
                                      LO && zO && (OO.beginPath(), OO.moveTo(LO.x, LO.y), OO.lineTo(zO.x, zO.y), OO.stroke())
                                    },
                                    dO = Math.ceil(LO) + 1,
                                    BO = yL[1];
                                  OO.lineWidth = 1, OO.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let HO = -dO; HO <= dO; HO++) nO([HO + .5, BO, .5 - dO], [HO + .5, BO, dO + .5]), nO([.5 - dO, BO, HO + .5], [dO + .5, BO, HO + .5]);
                                  OO.strokeStyle = "rgba(255, 255, 255, 0.28)", OO.setLineDash([4, 4]);
                                  for (const HO of kL)
                                    for (const OO of kL) {
                                      const yO = [0, 1, 2].filter((yO => HO[yO] !== OO[yO]));
                                      1 === yO.length && HO[yO[0]] < OO[yO[0]] && nO(HO, OO)
                                    }
                                  OO.setLineDash([])
                                }(yO, KO, cO, GO, hO);
                                const ZO = HO.current,
                                  vO = kO.map((OO => ({
                                    particle: OO,
                                    at: GO(OO.pos[0], OO.pos[1], OO.pos[2])
                                  }))).filter((OO => null !== OO.at)).sort(((OO, yO) => yO.at.depth - OO.at.depth));
                                yO.imageSmoothingEnabled = !1;
                                for (const OO of function(OO) {
                                    switch (OO) {
                                      case qE.f.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case qE.f.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case qE.f.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case qE.f.MultiplyAdd:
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
                                  }(FO.blendMode)) {
                                  yO.globalCompositeOperation = OO.operation;
                                  for (const {
                                      particle: kO,
                                      at: LO
                                    }
                                    of vO) {
                                    const [zO, nO, dO, BO] = rE(kO), HO = Math.max(1, kO.size * LO.scale);
                                    yO.globalAlpha = OO.usesAlpha ? Math.min(1, Math.max(0, BO)) : 1, ZO ? yO.drawImage(EO.get(ZO, zO, nO, dO), LO.x - HO / 2, LO.y - HO / 2, HO, HO) : (yO.fillStyle = `rgb(${255*zO}, ${255*nO}, ${255*dO})`, yO.fillRect(LO.x - HO / 2, LO.y - HO / 2, HO, HO))
                                  }
                                }
                                yO.globalCompositeOperation = "source-over", yO.globalAlpha = 1
                              };
                              gO = requestAnimationFrame(UO);
                              const RO = new IntersectionObserver((OO => {
                                let [yO] = OO;
                                wO = yO.isIntersecting
                              }));
                              RO.observe(OO);
                              const KO = yO => {
                                  bO = yO.clientX, OO.setPointerCapture(yO.pointerId)
                                },
                                cO = OO => {
                                  null !== bO && (zO += .01 * (OO.clientX - bO), bO = OO.clientX)
                                },
                                FO = () => {
                                  bO = null
                                };
                              return OO.addEventListener("pointerdown", KO), OO.addEventListener("pointermove", cO), OO.addEventListener("pointerup", FO), OO.addEventListener("pointercancel", FO), () => {
                                cancelAnimationFrame(gO), RO.disconnect(), QO.current = null, OO.removeEventListener("pointerdown", KO), OO.removeEventListener("pointermove", cO), OO.removeEventListener("pointerup", FO), OO.removeEventListener("pointercancel", FO)
                              }
                            }), []), (0, gO.jsx)("canvas", {
                              ref: nO,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${yO.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const nL = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            dL = [{
                              mode: qE.f.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: qE.f.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: qE.f.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: qE.f.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: qE.f.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            BL = (0, kO.forwardRef)((function(OO, yO) {
                              var EO, LO;
                              let {
                                textures: nO
                              } = OO;
                              const dO = Rk(),
                                BO = (0, kO.useRef)(null),
                                [HO, QO] = (0, kO.useState)(NE),
                                [hO, VO] = (0, kO.useState)("example"),
                                [tO, wO] = (0, kO.useState)(0),
                                [DO, UO] = (0, kO.useState)(!1),
                                KO = OO => {
                                  const yO = "example" === OO ? NE : xE(OO);
                                  yO && (QO(yO), VO(OO))
                                };
                              (0, kO.useImperativeHandle)(yO, (() => ({
                                preview: OO => {
                                  var yO;
                                  KO(OO), null === (yO = BO.current) || void 0 === yO || yO.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const cO = OO => {
                                  QO({
                                    ...HO,
                                    ...OO
                                  }), VO(null)
                                },
                                FO = function(OO, yO) {
                                  if (null !== yO) return `${ME}    presetId: "${yO}",\n${Ok}\n})`;
                                  const EO = OO.velocityGradients.map((OO => `        {\n            timeFraction: ${AE(OO.timeFraction)},\n            factor: ${AE(OO.factor)},\n            factor2: ${AE(OO.factor2)},\n        },`)),
                                    kO = [`    dir1: ${eE(OO.dir1)},`, `    dir2: ${eE(OO.dir2)},`, Ok, `    texture: "${OO.texture}",`, `    minLifeTime: ${AE(OO.minLifeTime)},`, `    maxLifeTime: ${AE(OO.maxLifeTime)},`, `    minEmitPower: ${AE(OO.minEmitPower)},`, `    maxEmitPower: ${AE(OO.maxEmitPower)},`, `    minSize: ${AE(OO.minSize)},`, `    maxSize: ${AE(OO.maxSize)},`, `    manualEmitCount: ${AE(OO.manualEmitCount)},`, `    gravity: ${eE(OO.gravity)},`, `    colorGradients: ${SE(OO.colorGradients,"    ")},`, `    velocityGradients: ${EO.length>0?`[\n${EO.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${AE(OO.blendMode)},`];
                                  return void 0 !== OO.hideDist && kO.push(`    hideDist: ${AE(OO.hideDist)},`), `${ME}${kO.join("\n")}\n})`
                                }(HO, null === hO || "example" === hO ? null : hO),
                                GO = nO.includes(HO.texture) ? nO : [...nO, HO.texture];
                              return (0, gO.jsxs)("section", {
                                ref: BO,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, gO.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, gO.jsxs)("div", {
                                    children: [(0, gO.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, gO.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, gO.jsx)(RO, {
                                    text: FO,
                                    label: "Copy code"
                                  })]
                                }), (0, gO.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, gO.jsx)("button", {
                                    type: "button",
                                    className: zO()("DocsVariantChip", {
                                      Active: "example" === hO
                                    }),
                                    onClick: () => {
                                      KO("example")
                                    },
                                    children: "Example"
                                  }), nL.filter((OO => null !== xE(OO))).map((OO => (0, gO.jsx)("button", {
                                    type: "button",
                                    className: zO()("DocsVariantChip", {
                                      Active: hO === OO
                                    }),
                                    onClick: () => {
                                      KO(OO)
                                    },
                                    children: OO
                                  }, OO))), (0, gO.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== hO && void 0 !== hO ? hO : "custom",
                                    "aria-label": "Preset",
                                    onChange: OO => {
                                      KO(OO.target.value)
                                    },
                                    children: [(0, gO.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === hO && (0, gO.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), uE.d.map((OO => (0, gO.jsx)("option", {
                                      value: OO,
                                      children: OO
                                    }, OO)))]
                                  })]
                                }), (0, gO.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, gO.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, gO.jsx)(zL, {
                                      opts: HO,
                                      textureUrl: null !== (EO = null === dO || void 0 === dO ? void 0 : dO.getParticleTextureUrl(HO.texture)) && void 0 !== EO ? EO : null,
                                      burst: tO,
                                      paused: DO
                                    }), (0, gO.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, gO.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          wO(tO + 1)
                                        },
                                        children: [(0, gO.jsx)(bO, {
                                          name: "replay"
                                        }), (0, gO.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, gO.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": DO,
                                        onClick: () => {
                                          UO(!DO)
                                        },
                                        children: [(0, gO.jsx)(bO, {
                                          name: DO ? "play" : "pause"
                                        }), (0, gO.jsx)("span", {
                                          children: DO ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, gO.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, gO.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, gO.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, gO.jsx)("span", {
                                          children: "Texture"
                                        }), (0, gO.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: HO.texture
                                        })]
                                      }), (0, gO.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: GO.map((OO => {
                                          var yO;
                                          const EO = null !== (yO = null === dO || void 0 === dO ? void 0 : dO.getParticleTextureUrl(OO)) && void 0 !== yO ? yO : null;
                                          return (0, gO.jsx)("button", {
                                            type: "button",
                                            className: zO()("DocsParticleTexture", {
                                              Active: HO.texture === OO
                                            }),
                                            title: OO,
                                            "aria-label": OO,
                                            "aria-pressed": HO.texture === OO,
                                            onClick: () => {
                                              cO({
                                                texture: OO
                                              })
                                            },
                                            children: EO ? (0, gO.jsx)("img", {
                                              src: EO,
                                              alt: ""
                                            }) : (0, gO.jsx)(bO, {
                                              name: "image"
                                            })
                                          }, OO)
                                        }))
                                      })]
                                    }), (0, gO.jsx)(Mk, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: HO.manualEmitCount,
                                      onChange: OO => {
                                        cO({
                                          manualEmitCount: OO
                                        })
                                      }
                                    }), (0, gO.jsx)(Sk, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: HO.minLifeTime,
                                      high: HO.maxLifeTime,
                                      onChange: (OO, yO) => {
                                        cO({
                                          minLifeTime: OO,
                                          maxLifeTime: yO
                                        })
                                      }
                                    }), (0, gO.jsx)(Sk, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: HO.minEmitPower,
                                      high: HO.maxEmitPower,
                                      onChange: (OO, yO) => {
                                        cO({
                                          minEmitPower: OO,
                                          maxEmitPower: yO
                                        })
                                      }
                                    }), (0, gO.jsx)(Sk, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: HO.minSize,
                                      high: HO.maxSize,
                                      onChange: (OO, yO) => {
                                        cO({
                                          minSize: OO,
                                          maxSize: yO
                                        })
                                      }
                                    }), (0, gO.jsx)(Mk, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (LO = HO.gravity[1]) && void 0 !== LO ? LO : 0,
                                      onChange: OO => {
                                        var yO, EO;
                                        cO({
                                          gravity: [null !== (yO = HO.gravity[0]) && void 0 !== yO ? yO : 0, OO, null !== (EO = HO.gravity[2]) && void 0 !== EO ? EO : 0]
                                        })
                                      }
                                    }), (0, gO.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, gO.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, gO.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, gO.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: HO.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: OO => {
                                          cO({
                                            blendMode: Number(OO.target.value)
                                          })
                                        },
                                        children: dL.map((OO => {
                                          let {
                                            mode: yO,
                                            label: EO
                                          } = OO;
                                          return (0, gO.jsx)("option", {
                                            value: yO,
                                            children: EO
                                          }, yO)
                                        }))
                                      })]
                                    }), (0, gO.jsx)(OL, {
                                      opts: HO,
                                      onChange: OO => {
                                        cO({
                                          colorGradients: OO
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, gO.jsx)(fO, {
                                  code: FO,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var HL = EO(7309),
                            QL = EO(2391);

                          function hL(OO, yO) {
                            return OO ? HL.d.includes(yO) ? OO.getIngameIconUrl(yO) : OO.getItemIconUrl(yO) : null
                          }

                          function VL(OO) {
                            var yO, EO, kO;
                            let {
                              part: LO,
                              assets: nO
                            } = OO;
                            const dO = hL(nO, LO.icon),
                              BO = null !== (yO = null === (EO = LO.style) || void 0 === EO ? void 0 : EO.fontSize) && void 0 !== yO ? yO : "1.8em",
                              HO = (0, uy.Kb)(LO.style);
                            return (0, gO.jsxs)("span", {
                              className: zO()("DocsBloxdTextIcon", {
                                Missing: !dO
                              }),
                              style: {
                                width: BO,
                                height: BO,
                                opacity: null === (kO = LO.style) || void 0 === kO ? void 0 : kO.opacity
                              },
                              title: dO ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [dO && HO && (0, gO.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: HO,
                                  maskImage: `url("${dO}")`,
                                  WebkitMaskImage: `url("${dO}")`
                                }
                              }), dO ? (0, gO.jsx)("img", {
                                src: dO,
                                alt: "",
                                className: zO()({
                                  Tinted: HO
                                })
                              }) : (0, gO.jsx)(bO, {
                                name: "image"
                              })]
                            })
                          }

                          function tL(OO) {
                            let {
                              parts: yO,
                              className: EO
                            } = OO;
                            const kO = Rk(),
                              LO = [];
                            let nO = [];
                            const dO = OO => {
                              nO.length > 0 && (LO.push((0, gO.jsx)(QL.b, {
                                text: nO
                              }, `run-${OO}`)), nO = [])
                            };
                            return yO.forEach(((OO, yO) => {
                              "icon" !== Yy(OO) || xy(OO.icon) ? nO.push(OO) : (dO(yO), LO.push((0, gO.jsx)(VL, {
                                part: OO,
                                assets: kO
                              }, `icon-${yO}`)))
                            })), dO(yO.length), (0, gO.jsx)("div", {
                              className: zO()("DocsStyledTextPreview", EO),
                              children: LO
                            })
                          }
                          const gL = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let wL = null;

                          function bL(OO) {
                            if (wL ??= document.createElement("canvas").getContext("2d"), !wL) return "#000000";
                            wL.fillStyle = "#000000", wL.fillStyle = OO;
                            const yO = wL.fillStyle;
                            return yO.startsWith("#") ? yO : "#000000"
                          }

                          function DL(OO) {
                            let {
                              value: yO,
                              label: EO,
                              onChange: kO
                            } = OO;
                            return (0, gO.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, gO.jsx)("input", {
                                type: "color",
                                value: bL(yO),
                                "aria-label": `${EO} picker`,
                                onChange: OO => {
                                  kO(OO.target.value)
                                }
                              }), (0, gO.jsx)("input", {
                                type: "text",
                                value: yO,
                                placeholder: "#ffb914 or gold",
                                "aria-label": EO,
                                spellCheck: !1,
                                onChange: OO => {
                                  kO(OO.target.value)
                                }
                              })]
                            })
                          }

                          function UL(OO) {
                            let {
                              value: yO,
                              fontAwesomeIcons: EO,
                              onChange: LO
                            } = OO;
                            const nO = Rk(),
                              [dO, BO] = (0, kO.useState)(xy(yO) ? "fontAwesome" : "bloxd"),
                              [HO, QO] = (0, kO.useState)(""),
                              hO = HO.trim().toLowerCase(),
                              VO = "bloxd" === dO ? HL.d : EO,
                              tO = hO ? VO.filter((OO => OO.toLowerCase().includes(hO))) : VO;
                            return (0, gO.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, gO.jsx)("input", {
                                type: "text",
                                value: yO,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: OO => {
                                  LO(OO.target.value)
                                }
                              }), (0, gO.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, gO.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((OO => (0, gO.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": dO === OO,
                                    className: zO()("DocsVariantChip", {
                                      Active: dO === OO
                                    }),
                                    onClick: () => {
                                      BO(OO)
                                    },
                                    children: "bloxd" === OO ? `Bloxd icons (${HL.d.length})` : `Font Awesome (${EO.length})`
                                  }, OO))), (0, gO.jsx)("input", {
                                    type: "search",
                                    value: HO,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: OO => {
                                      QO(OO.target.value)
                                    }
                                  })
                                ]
                              }), (0, gO.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [tO.map((OO => {
                                  const EO = "bloxd" === dO ? hL(nO, OO) : null;
                                  return (0, gO.jsx)("button", {
                                    type: "button",
                                    title: OO,
                                    "aria-label": OO,
                                    "aria-pressed": OO === yO,
                                    className: zO()("DocsIconPickerOption", {
                                      Active: OO === yO
                                    }),
                                    onClick: () => {
                                      LO(OO)
                                    },
                                    children: "fontAwesome" === dO ? (0, gO.jsx)(KE.c, {
                                      name: OO
                                    }) : EO ? (0, gO.jsx)("img", {
                                      src: EO,
                                      alt: ""
                                    }) : (0, gO.jsx)(bO, {
                                      name: "image"
                                    })
                                  }, OO)
                                })), 0 === tO.length && (0, gO.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", HO, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function RL(OO) {
                            let {
                              property: yO,
                              value: EO,
                              fontAwesomeIcons: kO,
                              onChange: LO
                            } = OO;
                            const {
                              field: zO,
                              label: nO
                            } = yO, dO = OO => "" !== OO || yO.isRequired ? OO : void 0;
                            switch (zO.kind) {
                              case "text":
                                return zO.multiline ? (0, gO.jsx)("textarea", {
                                  value: String(null !== EO && void 0 !== EO ? EO : ""),
                                  rows: 2,
                                  "aria-label": nO,
                                  onChange: OO => {
                                    LO(OO.target.value)
                                  }
                                }) : (0, gO.jsx)("input", {
                                  type: "text",
                                  value: String(null !== EO && void 0 !== EO ? EO : ""),
                                  "aria-label": nO,
                                  onChange: OO => {
                                    LO(dO(OO.target.value))
                                  }
                                });
                              case "size":
                                return (0, gO.jsx)("input", {
                                  type: "text",
                                  value: String(null !== EO && void 0 !== EO ? EO : ""),
                                  placeholder: yO.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": nO,
                                  spellCheck: !1,
                                  onChange: OO => {
                                    LO(dO(OO.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, gO.jsx)(DL, {
                                  value: String(null !== EO && void 0 !== EO ? EO : ""),
                                  label: nO,
                                  onChange: OO => {
                                    LO(dO(OO))
                                  }
                                });
                              case "colours": {
                                const OO = Array.isArray(EO) ? EO : [],
                                  yO = OO => {
                                    LO(OO.length > 0 ? OO : void 0)
                                  };
                                return (0, gO.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [OO.map(((EO, kO) => (0, gO.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, gO.jsx)(DL, {
                                      value: EO,
                                      label: `${nO} ${kO+1}`,
                                      onChange: EO => {
                                        yO(OO.map(((OO, yO) => yO === kO ? EO : OO)))
                                      }
                                    }), (0, gO.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${kO+1}`,
                                      onClick: () => {
                                        yO(OO.filter(((OO, yO) => yO !== kO)))
                                      },
                                      children: (0, gO.jsx)(bO, {
                                        name: "cross"
                                      })
                                    })]
                                  }, kO))), (0, gO.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var EO;
                                      yO([...OO, null !== (EO = OO.at(-1)) && void 0 !== EO ? EO : "#ffffff"])
                                    },
                                    children: [(0, gO.jsx)(bO, {
                                      name: "plus"
                                    }), 0 === OO.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var BO;
                                const OO = "number" === typeof EO ? EO : Number(null !== (BO = yO.defaultText) && void 0 !== BO ? BO : 0);
                                return (0, gO.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, gO.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: OO,
                                    "aria-label": nO,
                                    onChange: OO => {
                                      LO(Number(OO.target.value))
                                    }
                                  }), (0, gO.jsx)("output", {
                                    children: OO.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, gO.jsxs)("select", {
                                  value: String(null !== EO && void 0 !== EO ? EO : ""),
                                  "aria-label": nO,
                                  onChange: OO => {
                                    LO(dO(OO.target.value))
                                  },
                                  children: [!yO.isRequired && (0, gO.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", yO.defaultText, ")"]
                                  }), zO.options.map((OO => (0, gO.jsx)("option", {
                                    value: OO,
                                    children: OO
                                  }, OO)))]
                                });
                              case "icon":
                                return (0, gO.jsx)(UL, {
                                  value: String(null !== EO && void 0 !== EO ? EO : ""),
                                  fontAwesomeIcons: kO,
                                  onChange: LO
                                })
                            }
                          }

                          function KL(OO) {
                            let yO;
                            try {
                              yO = JSON.parse(OO)
                            } catch (EO) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${EO.message}`
                              }
                            }
                            return EE(yO) ? {
                              part: yO,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function cL(OO) {
                            let {
                              parts: yO,
                              index: EO,
                              fontAwesomeIcons: LO,
                              onChange: zO,
                              pT: nO,
                              onClose: dO
                            } = OO;
                            const BO = (0, kO.useContext)(wy),
                              QO = (0, kO.useRef)(null),
                              hO = yO[EO],
                              VO = Yy(hO),
                              [tO, wO] = (0, kO.useState)((() => JSON.stringify(hO, null, 2))),
                              DO = (0, kO.useMemo)((() => "other" === VO ? KL(tO).error : null), [VO, tO]);
                            (0, kO.useEffect)((() => {
                              var OO;
                              null === (OO = QO.current) || void 0 === OO || OO.focus()
                            }), []);
                            const UO = (0, gO.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: OO => {
                                OO.target === OO.currentTarget && dO()
                              },
                              children: (0, gO.jsxs)("div", {
                                ref: QO,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${EO+1}: ${Ny[VO]}`,
                                tabIndex: -1,
                                onKeyDown: OO => {
                                  "Escape" === OO.key ? (OO.stopPropagation(), dO()) : "Tab" === OO.key && QO.current && function(OO, yO) {
                                    const EO = Array.from(OO.querySelectorAll(ty.b)),
                                      kO = EO[0],
                                      LO = EO.at(-1);
                                    if (!kO || !LO) return;
                                    const zO = document.activeElement;
                                    !yO.shiftKey || zO !== kO && zO !== OO ? yO.shiftKey || zO !== LO || (yO.preventDefault(), kO.focus()) : (yO.preventDefault(), LO.focus())
                                  }(QO.current, OO)
                                },
                                children: [(0, gO.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, gO.jsxs)("div", {
                                    children: [(0, gO.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", EO + 1]
                                    }), (0, gO.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Ny[VO]
                                    })]
                                  }), (0, gO.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: dO,
                                    children: (0, gO.jsx)(bO, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, gO.jsx)(tL, {
                                  parts: yO,
                                  className: "DocsTextDialogPreview"
                                }), (0, gO.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === VO ? (0, gO.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, gO.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, gO.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: tO,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: OO => {
                                        wO(OO.target.value);
                                        const yO = KL(OO.target.value);
                                        null !== yO.part && zO(yO.part)
                                      }
                                    }), DO && (0, gO.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: DO
                                    })]
                                  }) : ay[VO].map((OO => {
                                    const yO = Py(hO, OO.path),
                                      EO = OO.isRequired ? JSON.stringify(Wy(hO, OO.path)) === JSON.stringify(hO) : void 0 === yO;
                                    return (0, gO.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, gO.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, gO.jsx)("span", {
                                          children: OO.label
                                        }), (0, gO.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: EO,
                                          "aria-label": `Reset ${OO.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            zO(Wy(hO, OO.path))
                                          },
                                          children: [(0, gO.jsx)(bO, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, gO.jsx)(RL, {
                                        property: OO,
                                        value: yO,
                                        fontAwesomeIcons: LO,
                                        onChange: yO => {
                                          zO(ry(hO, OO.path, yO))
                                        }
                                      }), !OO.isRequired && (0, gO.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", OO.defaultText]
                                      })]
                                    }, OO.path.join("."))
                                  }))
                                }), (0, gO.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, gO.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: nO,
                                    children: [(0, gO.jsx)(bO, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, gO.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: dO,
                                    children: "Done"
                                  })]
                                }), (0, gO.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: gL.map((OO => (0, gO.jsx)("option", {
                                    value: OO
                                  }, OO)))
                                })]
                              })
                            });
                            return BO ? (0, HO.createPortal)(UO, BO) : UO
                          }
                          const FL = [{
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
                            fL = Object.keys(Iy);

                          function GL(OO) {
                            let {
                              fontAwesomeIcons: yO
                            } = OO;
                            const [EO, LO] = (0, kO.useState)(FL[0].parts), [nO, dO] = (0, kO.useState)((() => My(FL[0].parts))), [BO, HO] = (0, kO.useState)(null), [QO, hO] = (0, kO.useState)(!1), [VO, tO] = (0, kO.useState)(null), [wO, DO] = (0, kO.useState)(!1), [UO, RO] = (0, kO.useState)(null), KO = (0, kO.useRef)(null), cO = My(EO);
                            (0, kO.useLayoutEffect)((() => {
                              var OO;
                              if (!UO) return;
                              const yO = OO => {
                                  var yO;
                                  return null === (yO = KO.current) || void 0 === yO ? void 0 : yO.querySelector(`[data-focus-key="${OO}"]`)
                                },
                                EO = yO(UO.key);
                              null === (OO = EO && !EO.disabled ? EO : yO(UO.fallback)) || void 0 === OO || OO.focus(), RO(null)
                            }), [UO]);
                            const FO = OO => {
                                LO(OO), dO(My(OO)), HO(null)
                              },
                              GO = OO => {
                                FO(EO.filter(((yO, EO) => EO !== OO))), RO({
                                  key: `edit-${Math.min(OO,EO.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              ZO = (OO, yO) => {
                                const kO = [...EO],
                                  [LO] = kO.splice(OO, 1);
                                kO.splice(OO + yO, 0, LO), FO(kO);
                                RO({
                                  key: `${yO<0?"up":"down"}-${OO+yO}`,
                                  fallback: `edit-${OO+yO}`
                                })
                              };
                            return (0, gO.jsxs)("section", {
                              ref: KO,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, gO.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, gO.jsxs)("div", {
                                  children: [(0, gO.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, gO.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, gO.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: FL.map((OO => (0, gO.jsx)("button", {
                                  type: "button",
                                  className: zO()("DocsVariantChip", {
                                    Active: cO === My(OO.parts)
                                  }),
                                  onClick: () => {
                                    FO(OO.parts)
                                  },
                                  children: OO.label
                                }, OO.label)))
                              }), (0, gO.jsx)(tL, {
                                parts: EO,
                                className: "DocsTextEditorPreview"
                              }), (0, gO.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, gO.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, gO.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, gO.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [EO.map(((OO, yO) => {
                                      const kO = Yy(OO);
                                      return (0, gO.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, gO.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${yO}`,
                                          "aria-label": `Edit part ${yO+1}, ${Ny[kO]}`,
                                          onClick: () => {
                                            tO(yO)
                                          },
                                          children: [(0, gO.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Ny[kO]
                                          }), (0, gO.jsx)(tL, {
                                            parts: [OO],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== kO && (0, gO.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: Ay(OO)
                                          })]
                                        }), (0, gO.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, gO.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${yO+1} up`,
                                            "data-focus-key": `up-${yO}`,
                                            disabled: 0 === yO,
                                            onClick: () => {
                                              ZO(yO, -1)
                                            },
                                            children: (0, gO.jsx)(bO, {
                                              name: "chevron-up"
                                            })
                                          }), (0, gO.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${yO+1} down`,
                                            "data-focus-key": `down-${yO}`,
                                            disabled: yO === EO.length - 1,
                                            onClick: () => {
                                              ZO(yO, 1)
                                            },
                                            children: (0, gO.jsx)(bO, {
                                              name: "chevron-down"
                                            })
                                          }), (0, gO.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${yO+1}`,
                                            onClick: () => {
                                              GO(yO)
                                            },
                                            children: (0, gO.jsx)(bO, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, yO)
                                    })), 0 === EO.length && (0, gO.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, gO.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: OO => {
                                      "Escape" === OO.key && wO && (OO.stopPropagation(), DO(!1), RO({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, gO.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": wO,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        DO(!wO)
                                      },
                                      children: [(0, gO.jsx)(bO, {
                                        name: "plus"
                                      }), "Add a part", (0, gO.jsx)(bO, {
                                        name: wO ? "chevron-up" : "chevron-down"
                                      })]
                                    }), wO && (0, gO.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: fL.map((OO => (0, gO.jsx)("li", {
                                        children: (0, gO.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (OO => {
                                              FO([...EO, Iy[OO]]), DO(!1), tO(EO.length)
                                            })(OO)
                                          },
                                          children: Ny[OO]
                                        })
                                      }, OO)))
                                    })]
                                  })]
                                }), (0, gO.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, gO.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, gO.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": QO,
                                      onClick: () => {
                                        hO(!QO)
                                      },
                                      children: [(0, gO.jsx)(bO, {
                                        name: QO ? "check" : "pencil"
                                      }), QO ? "Done" : "Edit"]
                                    })]
                                  }), QO ? (0, gO.jsxs)(gO.Fragment, {
                                    children: [(0, gO.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: nO,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: OO => {
                                        dO(OO.target.value);
                                        const yO = kE(OO.target.value);
                                        HO(yO.error), yO.parts && LO(yO.parts)
                                      }
                                    }), BO && (0, gO.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: BO
                                    })]
                                  }) : (0, gO.jsx)(fO, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${cO})`
                                  })]
                                })]
                              }), null !== VO && VO < EO.length && (0, gO.jsx)(cL, {
                                parts: EO,
                                index: VO,
                                fontAwesomeIcons: yO,
                                onChange: OO => {
                                  ((OO, yO) => {
                                    FO(EO.map(((EO, kO) => kO === OO ? yO : EO)))
                                  })(VO, OO)
                                },
                                pT: () => {
                                  GO(VO), tO(null)
                                },
                                onClose: () => {
                                  tO(null), RO({
                                    key: `edit-${VO}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var ZL = EO(7329),
                            vL = EO(7316),
                            JL = EO(7324),
                            pL = EO(7335),
                            mL = EO(6302);
                          const jL = 40,
                            sL = 800,
                            oL = 150,
                            iL = 8e3,
                            lL = 2e3;

                          function TL(OO, yO) {
                            return 12 * Math.log2(yO / OO)
                          }

                          function uL(OO, yO) {
                            return Math.round(OO * 2 ** (yO / 12) * 10) / 10
                          }

                          function qL(OO) {
                            return `${OO} ms`
                          }

                          function xL(OO) {
                            return `${OO} st`
                          }
                          const NL = [{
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

                          function IL(OO) {
                            let {
                              synth: yO,
                              onChange: EO
                            } = OO;
                            const kO = (0, ZL.j)(yO);
                            return (0, gO.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, gO.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, gO.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, gO.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, gO.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, gO.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, gO.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: ZL.g.map((OO => (0, gO.jsx)("button", {
                                      type: "button",
                                      className: zO()("DocsVariantChip", {
                                        Active: yO.waveform === OO
                                      }),
                                      "aria-pressed": yO.waveform === OO,
                                      onClick: () => {
                                        EO({
                                          waveform: OO
                                        })
                                      },
                                      children: OO
                                    }, OO)))
                                  })]
                                }), (0, gO.jsx)(Mk, {
                                  label: "Pitch",
                                  min: 0,
                                  max: TL(jL, sL),
                                  step: .1,
                                  value: TL(jL, yO.pitchHz),
                                  format: () => `${yO.pitchHz} Hz`,
                                  onChange: OO => {
                                    EO({
                                      pitchHz: uL(jL, OO)
                                    })
                                  }
                                }), (0, gO.jsx)(Mk, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: yO.syllableMs,
                                  format: qL,
                                  onChange: OO => {
                                    EO({
                                      syllableMs: OO
                                    })
                                  }
                                }), (0, gO.jsx)(Mk, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: yO.volume,
                                  onChange: OO => {
                                    EO({
                                      volume: OO
                                    })
                                  }
                                })]
                              }), (0, gO.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, gO.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, gO.jsx)(Mk, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: yO.durationMs,
                                  format: qL,
                                  onChange: OO => {
                                    EO({
                                      durationMs: OO
                                    })
                                  }
                                }), (0, gO.jsx)(Mk, {
                                  label: "Fade in",
                                  min: 0,
                                  max: kO.durationMs,
                                  step: 1,
                                  value: kO.attackMs,
                                  format: qL,
                                  onChange: OO => {
                                    EO({
                                      attackMs: OO
                                    })
                                  }
                                }), (0, gO.jsx)(Mk, {
                                  label: "Fade out",
                                  min: 0,
                                  max: kO.durationMs - kO.attackMs,
                                  step: 1,
                                  value: kO.releaseMs,
                                  format: qL,
                                  onChange: OO => {
                                    EO({
                                      releaseMs: OO
                                    })
                                  }
                                }), (0, gO.jsx)(Mk, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: yO.glideSemitones,
                                  format: xL,
                                  onChange: OO => {
                                    EO({
                                      glideSemitones: OO
                                    })
                                  }
                                }), (0, gO.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, gO.jsx)(mL.d, {
                                    checked: null !== yO.lowpassHz,
                                    onChange: OO => {
                                      EO({
                                        lowpassHz: OO.target.checked ? lL : null
                                      })
                                    }
                                  }), (0, gO.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== yO.lowpassHz && (0, gO.jsx)(Mk, {
                                  label: "Filter",
                                  min: 0,
                                  max: TL(oL, iL),
                                  step: .1,
                                  value: TL(oL, yO.lowpassHz),
                                  format: () => `${yO.lowpassHz} Hz`,
                                  onChange: OO => {
                                    EO({
                                      lowpassHz: uL(oL, OO)
                                    })
                                  }
                                })]
                              }), (0, gO.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, gO.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), NL.map((OO => {
                                  let {
                                    key: kO,
                                    label: LO,
                                    max: zO
                                  } = OO;
                                  return (0, gO.jsx)(Mk, {
                                    label: LO,
                                    min: 0,
                                    max: zO,
                                    step: .1,
                                    value: yO.intonation[kO],
                                    format: xL,
                                    onChange: OO => {
                                      EO({
                                        intonation: {
                                          ...yO.intonation,
                                          [kO]: OO
                                        }
                                      })
                                    }
                                  }, kO)
                                }))]
                              })]
                            })
                          }
                          const YL = Object.keys(ZL.h),
                            XL = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function aL(OO) {
                            var yO;
                            const EO = JSON.stringify((0, ZL.j)(OO));
                            return null !== (yO = YL.find((OO => JSON.stringify((0, ZL.j)(ZL.h[OO])) === EO))) && void 0 !== yO ? yO : null
                          }

                          function CL(OO) {
                            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof OO || null === OO) return JSON.stringify(OO);
                            return `{\n${Object.entries(OO).map((OO=>{let[EO,kO]=OO;return`${yO}    ${EO}: ${CL(kO,`${yO}    `)},`})).join("\n")}\n${yO}}`
                          }

                          function PL(OO, yO, EO) {
                            const kO = aL(OO),
                              LO = [`    line: ${JSON.stringify(yO)},`];
                            return EO && LO.push(`    speakerName: ${JSON.stringify(EO)},`), LO.push("    voice,"), `const voice = ${kO?JSON.stringify(kO):CL((0,ZL.j)(OO))}\n\napi.setClientOption(playerId, "dialogue", {\n${LO.join("\n")}\n})`
                          }
                          const rL = 400,
                            WL = 90;
                          let AL = null;

                          function eL(OO, yO, EO) {
                            return AL ??= new AudioContext, AL.resume(), (0, pL.e)(AL, AL.destination, OO, yO, EO, (() => {}))
                          }

                          function SL() {
                            const [OO, yO] = (0, kO.useState)(ZL.h.regular), [EO, LO] = (0, kO.useState)(XL[0]), [nO, dO] = (0, kO.useState)("Innkeeper"), [BO, HO] = (0, kO.useState)(0), QO = Qk((OO => OO.volume)), hO = (0, kO.useRef)(null), VO = (0, kO.useRef)(0), tO = (0, kO.useRef)(0), wO = () => {
                              var OO;
                              null === (OO = hO.current) || void 0 === OO || OO.call(hO), hO.current = null
                            };
                            (0, kO.useEffect)((() => () => {
                              var OO;
                              null === (OO = hO.current) || void 0 === OO || OO.call(hO), window.clearTimeout(VO.current)
                            }), []);
                            const DO = (0, kO.useMemo)((() => ({
                                line: EO,
                                speakerName: nO || void 0,
                                voice: OO
                              })), [EO, nO, OO]),
                              UO = (0, kO.useRef)(DO);
                            UO.current = DO;
                            const KO = aL(OO),
                              cO = OO => {
                                window.clearTimeout(VO.current), wO();
                                const {
                                  plan: yO,
                                  synth: EO
                                } = (0, JL.h)(OO);
                                EO && (hO.current = eL(EO, yO.blips, QO)), HO((OO => OO + 1))
                              },
                              FO = PL(OO, EO, nO);
                            return (0, gO.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, gO.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, gO.jsxs)("div", {
                                  children: [(0, gO.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, gO.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, gO.jsx)(RO, {
                                  text: FO,
                                  label: "Copy code"
                                })]
                              }), (0, gO.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [YL.map((OO => (0, gO.jsx)("button", {
                                  type: "button",
                                  className: zO()("DocsVariantChip", {
                                    Active: KO === OO
                                  }),
                                  "aria-pressed": KO === OO,
                                  onClick: () => {
                                    (OO => {
                                      const EO = ZL.h[OO];
                                      yO(EO), cO({
                                        ...DO,
                                        voice: EO
                                      })
                                    })(OO)
                                  },
                                  children: OO
                                }, OO))), !KO && (0, gO.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, gO.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, gO.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, gO.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, gO.jsx)(vL.d, {
                                      display: DO
                                    }, BO)
                                  }), (0, gO.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: OO => {
                                      OO.preventDefault(), cO(DO)
                                    },
                                    children: [(0, gO.jsx)("input", {
                                      value: EO,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: OO => {
                                        LO(OO.target.value)
                                      }
                                    }), (0, gO.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, gO.jsx)(bO, {
                                        name: "play"
                                      }), (0, gO.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, gO.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: XL.map((OO => (0, gO.jsx)("button", {
                                      type: "button",
                                      className: zO()("DocsVariantChip", {
                                        Active: EO === OO
                                      }),
                                      onClick: () => {
                                        var yO;
                                        LO(yO = OO), cO({
                                          ...DO,
                                          line: yO
                                        })
                                      },
                                      children: OO
                                    }, OO)))
                                  }), (0, gO.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, gO.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, gO.jsx)("input", {
                                      value: nO,
                                      placeholder: "No name",
                                      onChange: OO => {
                                        dO(OO.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, gO.jsx)(IL, {
                                  synth: OO,
                                  onChange: EO => {
                                    const kO = {
                                      ...OO,
                                      ...EO
                                    };
                                    yO(kO);
                                    const LO = {
                                        ...DO,
                                        voice: kO
                                      },
                                      zO = performance.now();
                                    if (zO - tO.current >= WL) {
                                      tO.current = zO, wO();
                                      const OO = (0, JL.h)(LO).plan.blips[0];
                                      OO && (hO.current = eL((0, ZL.j)(kO), [{
                                        ...OO,
                                        atMs: 0
                                      }], QO))
                                    }
                                    window.clearTimeout(VO.current), VO.current = window.setTimeout((() => {
                                      cO(UO.current)
                                    }), rL)
                                  }
                                })]
                              }), (0, gO.jsx)(fO, {
                                code: FO,
                                lang: "ts"
                              })]
                            })
                          }
                          var ML = EO(7348);
                          const Oz = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            yz = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Ez = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${yz}`, "g"), ML.o],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, ML.o]
                            ];

                          function kz(OO) {
                            return `${OO.pageId}#${OO.anchor}`
                          }
                          let Lz, zz, nz;

                          function dz(OO) {
                            const yO = (0, GO.k)(OO),
                              EO = new Set;
                            for (const [, , kO] of yO.matchAll(GO.d)) {
                              const OO = kO.startsWith("#") ? YO(kO) : null,
                                yO = OO ? kz({
                                  pageId: OO.page.id,
                                  anchor: OO.anchor
                                }) : null;
                              null !== yO && (Lz || (Lz = new Set(TO.flatMap((OO => pO(OO.layout) ? NO(OO).sections.map((yO => kz({
                                pageId: OO.id,
                                anchor: yO.heading.anchor
                              }))) : [])))), Lz).has(yO) && EO.add(yO)
                            }
                            for (const [, , kO] of yO.matchAll(Oz)) {
                              const OO = Vy(kO);
                              OO && EO.add(kz(OO))
                            }
                            return EO
                          }

                          function Bz(OO, yO) {
                            const EO = new Set,
                              kO = function(OO) {
                                return OO.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(OO);
                            for (const [, LO] of kO.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) EO.add(LO);
                            for (const [LO, zO] of Ez)
                              for (const [, OO] of(0, ML.g)(kO, LO, zO)) yO.has(OO) && EO.add(OO);
                            return EO
                          }

                          function Hz(OO, yO, EO, kO) {
                            const LO = OO.get(yO);
                            LO ? !kO && LO.some((OO => OO.pageId === EO.pageId)) || LO.push(EO) : OO.set(yO, [EO])
                          }
                          const Qz = /^[A-Za-z_$][\w$]*$/;

                          function hz(OO) {
                            return Qz.test(OO.name) ? OO.name : "options"
                          }

                          function Vz(OO, yO) {
                            const EO = OO.params.map(hz).join(", ");
                            return yO ? `${OO.name} = (${EO}) => {\n\t\n}` : `api.${OO.name}(${EO})`
                          }

                          function tz(OO) {
                            let {
                              method: yO,
                              isCallback: EO
                            } = OO;
                            return (0, gO.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, gO.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [EO ? (0, gO.jsxs)(gO.Fragment, {
                                  children: [(0, gO.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: yO.name
                                  }), (0, gO.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, gO.jsxs)(gO.Fragment, {
                                  children: [(0, gO.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, gO.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: yO.name
                                  }), (0, gO.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), yO.params.map(((OO, EO) => (0, gO.jsxs)(kO.Fragment, {
                                  children: [EO > 0 && (0, gO.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, gO.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${yO.name}-${hz(OO)}`,
                                    children: OO.name
                                  })]
                                }, OO.name))), (0, gO.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: EO ? ") => " : ")"
                                }), EO && !yO.returns && (0, gO.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), yO.returns && yO.returns.type && (0, gO.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!EO && (0, gO.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, gO.jsx)(vy, {
                                  type: yO.returns.type
                                })]
                              })]
                            })
                          }

                          function gz(OO) {
                            let {
                              title: yO,
                              references: EO
                            } = OO;
                            const LO = (0, kO.useContext)(gy);
                            return (0, gO.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, gO.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: yO
                              }), EO.map((OO => (0, gO.jsx)(nO.c, {
                                to: aO(LO, qO(OO.pageId), OO.anchor),
                                children: OO.label
                              }, `${OO.pageId}#${OO.anchor}`)))]
                            })
                          }

                          function wz(OO) {
                            var yO, EO;
                            let {
                              pageId: kO,
                              anchor: LO
                            } = OO;
                            const zO = kz({
                                pageId: kO,
                                anchor: LO
                              }),
                              nO = null !== (yO = function() {
                                if (!nz) {
                                  nz = new Map;
                                  const kO = new Set(TO.filter((OO => "callbacks" === OO.layout)).flatMap((OO => NO(OO).sections.map((OO => OO.heading.text)))));
                                  for (const LO of TO)
                                    if ("article" === LO.layout || "snippets" === LO.layout)
                                      for (const zO of (0, GO.v)(NO(LO)))
                                        for (const {
                                            code: nO
                                          }
                                          of(0, GO.n)(zO.blocks))
                                          for (const dO of Bz(nO, kO)) {
                                            const kO = hy().get(dO);
                                            if (kO) {
                                              var OO, yO, EO;
                                              const nO = {
                                                pageId: LO.id,
                                                anchor: null !== (OO = null === (yO = zO.heading) || void 0 === yO ? void 0 : yO.anchor) && void 0 !== OO ? OO : "",
                                                label: null !== (EO = LO.navTitle) && void 0 !== EO ? EO : LO.title
                                              };
                                              Hz(nz, kz(kO), nO, !1)
                                            }
                                          }
                                }
                                return nz
                              }().get(zO)) && void 0 !== yO ? yO : [],
                              dO = null !== (EO = function() {
                                if (!zz) {
                                  zz = new Map;
                                  const OO = qO("changelog");
                                  for (const yO of NO(OO).sections) {
                                    const EO = new Set(yO.blocks.flatMap((OO => [...dz(OO)])));
                                    for (const kO of EO) {
                                      const EO = {
                                        pageId: OO.id,
                                        anchor: yO.heading.anchor,
                                        label: yO.heading.text
                                      };
                                      Hz(zz, kO, EO, !0)
                                    }
                                  }
                                }
                                return zz
                              }().get(zO)) && void 0 !== EO ? EO : [];
                            return 0 === nO.length && 0 === dO.length ? null : (0, gO.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [nO.length > 0 && (0, gO.jsx)(gz, {
                                title: "Used in",
                                references: nO
                              }), dO.length > 0 && (0, gO.jsx)(gz, {
                                title: "Changelog",
                                references: dO
                              })]
                            })
                          }

                          function bz(OO) {
                            let {
                              method: yO,
                              pageId: EO,
                              anchor: kO,
                              isCallback: LO
                            } = OO;
                            const zO = LO ? void 0 : dy().get(yO.name),
                              nO = yO.description.length > 0 || null === zO || void 0 === zO || !zO.description ? yO.description : (0, GO.A)(zO.description);
                            return (0, gO.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, gO.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, gO.jsx)(HE, {
                                  level: 2,
                                  text: yO.name,
                                  anchor: kO,
                                  className: "DocsCardTitle"
                                }), (0, gO.jsx)(RO, {
                                  text: Vz(yO, LO),
                                  label: LO ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, gO.jsx)(tz, {
                                method: yO,
                                isCallback: LO
                              }), zO && null !== zO.deprecation && (0, gO.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, gO.jsx)("strong", {
                                  children: "Deprecated"
                                }), zO.deprecation && (0, gO.jsxs)(gO.Fragment, {
                                  children: [": ", (0, gO.jsx)(fy, {
                                    text: (dO = zO.deprecation, (0, ML.t)(dO, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, ML.n)("`\\w"), (OO => {
                                      let [yO] = OO;
                                      return hy().has(yO) ? `\`${yO}\`` : yO
                                    })))
                                  })]
                                })]
                              }), nO.length > 0 && (0, gO.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, gO.jsx)(tE, {
                                  blocks: nO
                                })
                              }), yO.params.length > 0 && (0, gO.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, gO.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, gO.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: yO.params.map((OO => (0, gO.jsxs)("div", {
                                    id: `${yO.name}-${hz(OO)}`,
                                    className: "DocsParam",
                                    children: [(0, gO.jsxs)("dt", {
                                      children: [(0, gO.jsx)("code", {
                                        className: "DocsParamName",
                                        children: OO.name
                                      }), (0, gO.jsx)(vy, {
                                        type: OO.type
                                      })]
                                    }), OO.description && (0, gO.jsx)("dd", {
                                      children: (0, gO.jsx)(fy, {
                                        text: OO.description
                                      })
                                    })]
                                  }, OO.name)))
                                })]
                              }), yO.returns && (yO.returns.type || yO.returns.description.length > 0) && (0, gO.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, gO.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, gO.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [yO.returns.type && (0, gO.jsx)(vy, {
                                    type: yO.returns.type
                                  }), yO.returns.description.length > 0 && (0, gO.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, gO.jsx)(tE, {
                                      blocks: yO.returns.description
                                    })
                                  })]
                                })]
                              }), (0, gO.jsx)(wz, {
                                pageId: EO,
                                anchor: kO
                              })]
                            });
                            var dO
                          }

                          function Dz(OO) {
                            var yO;
                            return null !== OO.defaultValue && "undefined" !== OO.defaultValue ? OO.defaultValue : null !== (yO = OO.example) && void 0 !== yO ? yO : "value"
                          }

                          function Uz(OO) {
                            let {
                              setting: yO,
                              pageId: EO,
                              anchor: kO,
                              setterSnippet: LO
                            } = OO;
                            const zO = null === yO.defaultValue ? null : Uy(yO.defaultValue);
                            return (0, gO.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, gO.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, gO.jsx)(HE, {
                                  level: 2,
                                  text: yO.name,
                                  anchor: kO,
                                  className: "DocsCardTitle"
                                }), (0, gO.jsx)(RO, {
                                  text: LO(yO.name, Dz(yO)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, gO.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, gO.jsxs)("div", {
                                  children: [(0, gO.jsx)("dt", {
                                    children: "Type"
                                  }), (0, gO.jsx)("dd", {
                                    children: (0, gO.jsx)(vy, {
                                      type: yO.type
                                    })
                                  })]
                                }), null !== yO.defaultValue && (0, gO.jsxs)("div", {
                                  children: [(0, gO.jsx)("dt", {
                                    children: "Default"
                                  }), (0, gO.jsx)("dd", {
                                    children: (0, gO.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [zO && (0, gO.jsx)(Ry, {
                                        colour: zO
                                      }), yO.defaultValue]
                                    })
                                  })]
                                }), null !== yO.example && (0, gO.jsxs)("div", {
                                  children: [(0, gO.jsx)("dt", {
                                    children: "Example"
                                  }), (0, gO.jsx)("dd", {
                                    children: (0, gO.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: yO.example
                                    })
                                  })]
                                })]
                              }), yO.description.length > 0 && (0, gO.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, gO.jsx)(tE, {
                                  blocks: yO.description
                                })
                              }), (0, gO.jsx)(wz, {
                                pageId: EO,
                                anchor: kO
                              })]
                            })
                          }

                          function Rz(OO) {
                            let {
                              section: yO
                            } = OO;
                            return (0, gO.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, gO.jsx)(HE, {
                                level: 2,
                                text: yO.heading.text,
                                anchor: yO.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, gO.jsx)("div", {
                                className: "DocsProse",
                                children: (0, gO.jsx)(tE, {
                                  blocks: yO.blocks
                                })
                              })]
                            })
                          }

                          function Kz(OO) {
                            let {
                              section: yO
                            } = OO;
                            return (0, gO.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, gO.jsx)(HE, {
                                level: yO.heading.level,
                                text: yO.heading.text,
                                anchor: yO.heading.anchor
                              }), (0, gO.jsx)(tE, {
                                blocks: yO.blocks
                              })]
                            })
                          }
                          const cz = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function Fz(OO) {
                            let {
                              page: yO,
                              section: EO
                            } = OO;
                            if ("methods" === yO.layout || "callbacks" === yO.layout) return (0, gO.jsx)(bz, {
                              method: fE(EO),
                              pageId: yO.id,
                              anchor: EO.heading.anchor,
                              isCallback: "callbacks" === yO.layout
                            });
                            if ("settings" === yO.layout) {
                              const OO = function(OO) {
                                const yO = {
                                  name: OO.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const kO of OO.blocks) {
                                  var EO;
                                  if (FE(kO)) continue;
                                  const OO = "paragraph" === kO.kind ? kO.text.match(GE) : null;
                                  if (!OO) {
                                    yO.description.push(kO);
                                    continue
                                  }
                                  const LO = null !== (EO = cE(OO[2])) && void 0 !== EO ? EO : OO[2];
                                  "Type" === OO[1] ? yO.type = LO : "Default" === OO[1] ? yO.defaultValue = LO : "" !== LO && (yO.example = LO)
                                }
                                return yO.type ? yO : null
                              }(EO);
                              if (OO) return (0, gO.jsx)(Uz, {
                                setting: OO,
                                pageId: yO.id,
                                anchor: EO.heading.anchor,
                                setterSnippet: yO.setterSnippet
                              })
                            }
                            return "snippets" === yO.layout ? (0, gO.jsx)(Rz, {
                              section: EO
                            }) : "changelog" === yO.layout ? (0, gO.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, gO.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, gO.jsx)(HE, {
                                  level: 2,
                                  text: EO.heading.text,
                                  anchor: EO.heading.anchor
                                })
                              }), (0, gO.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, gO.jsx)(tE, {
                                  blocks: ZE(EO.blocks)
                                })
                              })]
                            }) : yO.gallery ? (0, gO.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, gO.jsx)(HE, {
                                level: EO.heading.level,
                                text: EO.heading.text,
                                anchor: EO.heading.anchor
                              }), (0, gO.jsx)(vk, {
                                kind: yO.gallery,
                                content: NO(yO),
                                blocks: EO.blocks
                              })]
                            }) : (0, gO.jsx)(Kz, {
                              section: EO
                            })
                          }

                          function fz(OO) {
                            let {
                              page: yO,
                              onTocChange: EO
                            } = OO;
                            const LO = NO(yO),
                              [zO, nO] = (0, kO.useState)(""),
                              dO = "article" !== yO.layout,
                              BO = bE(yO.gallery) ? yO.gallery : null,
                              HO = null !== BO,
                              QO = zO.trim().toLowerCase(),
                              hO = (0, kO.useRef)(null),
                              VO = (0, kO.useCallback)((OO => {
                                var yO;
                                null === (yO = hO.current) || void 0 === yO || yO.preview(OO)
                              }), []),
                              tO = (0, kO.useMemo)((() => {
                                if (!yO.hasParticlePlayground) return [];
                                const OO = mE(LO.intro).find((OO => "names" === OO.kind && !OO.names.some((OO => null !== xE(OO.name)))));
                                return "names" === (null === OO || void 0 === OO ? void 0 : OO.kind) ? OO.names.map((OO => OO.name)) : []
                              }), [yO, LO]),
                              wO = (0, kO.useMemo)((() => {
                                if (!yO.hasTextPlayground) return [];
                                const OO = LO.sections.flatMap((OO => OO.blocks.flatMap((OO => {
                                  var yO;
                                  return (null !== (yO = pE(OO)) && void 0 !== yO ? yO : []).flatMap((OO => xy(OO.name) ? [OO.name] : []))
                                }))));
                                return [...new Set(OO)]
                              }), [yO, LO]),
                              bO = (0, kO.useMemo)((() => QO ? LO.sections.filter((OO => function(OO, yO) {
                                return !!OO.heading.text.toLowerCase().includes(yO) || OO.blocks.some((OO => (0, GO.k)(OO).toLowerCase().includes(yO)))
                              }(OO, QO))) : LO.sections), [LO, QO]),
                              DO = (0, kO.useMemo)((() => function(OO, yO) {
                                return "article" !== OO.layout ? yO.map((OO => ({
                                  anchor: OO.heading.anchor,
                                  text: OO.heading.text,
                                  level: 2
                                }))) : yO.flatMap((OO => {
                                  const yO = OO.blocks.flatMap((OO => "heading" === OO.kind && 3 === OO.level ? [{
                                    anchor: OO.anchor,
                                    text: OO.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: OO.heading.anchor,
                                    text: OO.heading.text,
                                    level: 2
                                  }, ...yO]
                                }))
                              }(yO, bO)), [yO, bO]);
                            return (0, kO.useEffect)((() => {
                              EO(DO)
                            }), [DO, EO]), (0, gO.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, gO.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, gO.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: LO.title || yO.title
                                }), (0, gO.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: yO.summary
                                }), (0, gO.jsx)(Ak, {
                                  page: yO
                                }), dO && (0, gO.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, gO.jsxs)("span", {
                                    children: [(0, gO.jsx)("strong", {
                                      children: LO.sections.length
                                    }), " ", cz[yO.layout]]
                                  })
                                })]
                              }), "" === yO.slug && (0, gO.jsx)(pk, {}), BO && (0, gO.jsx)(ik, {
                                kind: BO
                              }, BO), yO.hasParticlePlayground && (0, gO.jsx)(BL, {
                                ref: hO,
                                textures: tO
                              }), !HO && LO.intro.length > 0 && (0, gO.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: yO.gallery ? (0, gO.jsx)(Dk.Provider, {
                                  value: yO.hasParticlePlayground ? VO : null,
                                  children: (0, gO.jsx)(vk, {
                                    kind: yO.gallery,
                                    content: LO,
                                    blocks: LO.intro
                                  })
                                }) : (0, gO.jsx)(tE, {
                                  blocks: ZE(LO.intro)
                                })
                              }), yO.hasTextPlayground && (0, gO.jsx)(GL, {
                                fontAwesomeIcons: wO
                              }), yO.hasVoicePlayground && (0, gO.jsx)(SL, {}), yO.childPageIds && (0, gO.jsx)(pk, {
                                cards: yO.childPageIds.map((OO => ({
                                  pageId: OO
                                }))),
                                label: yO.title
                              }), dO && (0, gO.jsx)(RE, {
                                className: "DocsFilterBar",
                                value: zO,
                                placeholder: `Filter ${LO.sections.length} ${cz[yO.layout]}\u2026`,
                                label: `Filter ${cz[yO.layout]}`,
                                onChange: nO,
                                count: QO ? {
                                  visible: bO.length,
                                  total: LO.sections.length
                                } : null
                              }), !HO && (0, gO.jsxs)("div", {
                                className: `DocsSections Layout-${yO.layout}`,
                                children: [bO.map((OO => (0, gO.jsx)(Fz, {
                                  page: yO,
                                  section: OO
                                }, OO.heading.anchor))), 0 === bO.length && (0, gO.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", cz[yO.layout], " match \u201c", zO, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Gz = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Zz(OO) {
                            let {
                              entry: yO,
                              isActive: EO,
                              onNavigate: kO,
                              label: LO,
                              children: nO
                            } = OO;
                            return (0, gO.jsx)("a", {
                              href: `#${yO.anchor}`,
                              "aria-label": LO,
                              className: zO()(`Level${yO.level}`, {
                                Active: EO
                              }),
                              "aria-current": EO ? "location" : void 0,
                              onClick: OO => {
                                OO.preventDefault(), kO(yO.anchor)
                              },
                              children: nO
                            })
                          }

                          function vz(OO) {
                            let {
                              toc: yO,
                              activeAnchor: EO,
                              onNavigate: LO
                            } = OO;
                            const nO = Math.max(0, yO.findIndex((OO => OO.anchor === EO))),
                              dO = (0, kO.useRef)(null),
                              BO = (0, kO.useRef)(!1);
                            (0, kO.useEffect)((() => {
                              var OO, EO;
                              const kO = null === (OO = dO.current) || void 0 === OO ? void 0 : OO.closest(".DocsToc"),
                                LO = null === (EO = dO.current) || void 0 === EO ? void 0 : EO.querySelector(".DocsTimelineNotch.Active");
                              if (!kO || !LO) return;
                              let zO = 0;
                              if (nO === yO.length - 1) zO = kO.scrollHeight;
                              else if (nO > 0) {
                                const OO = kO.getBoundingClientRect(),
                                  yO = LO.getBoundingClientRect();
                                zO = kO.scrollTop + yO.top + yO.height / 2 - (OO.top + kO.clientHeight / 2)
                              }
                              kO.scrollTo({
                                top: zO,
                                behavior: BO.current ? "smooth" : "auto"
                              }), BO.current = !0
                            }), [nO, yO.length]);
                            const HO = [];
                            return yO.forEach(((OO, yO) => {
                              var EO, kO, LO;
                              const zO = function(OO) {
                                  const yO = OO.trim().match(Gz);
                                  return yO ? {
                                    day: yO[1],
                                    month: `${yO[2]} ${yO[3]}`
                                  } : null
                                }(OO.text),
                                nO = null !== (EO = null === zO || void 0 === zO ? void 0 : zO.month) && void 0 !== EO ? EO : null;
                              null !== nO && (null === (kO = HO.at(-1)) || void 0 === kO ? void 0 : kO.month) === nO || HO.push({
                                month: nO,
                                entries: []
                              }), HO.at(-1).entries.push({
                                entry: OO,
                                day: null !== (LO = null === zO || void 0 === zO ? void 0 : zO.day) && void 0 !== LO ? LO : null,
                                index: yO
                              })
                            })), (0, gO.jsx)("ol", {
                              ref: dO,
                              className: "DocsTimeline",
                              children: HO.map((OO => {
                                let {
                                  month: yO,
                                  entries: EO
                                } = OO;
                                return (0, gO.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [yO && (0, gO.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: yO
                                  }), (0, gO.jsx)("ol", {
                                    children: EO.map((OO => {
                                      let {
                                        entry: yO,
                                        day: EO,
                                        index: kO
                                      } = OO;
                                      return (0, gO.jsx)("li", {
                                        className: zO()("DocsTimelineNotch", {
                                          Passed: kO < nO,
                                          Active: kO === nO
                                        }),
                                        children: (0, gO.jsx)(Zz, {
                                          entry: yO,
                                          isActive: kO === nO,
                                          onNavigate: LO,
                                          label: yO.text,
                                          children: (0, gO.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== EO && void 0 !== EO ? EO : yO.text
                                          })
                                        })
                                      }, yO.anchor)
                                    }))
                                  })]
                                }, EO[0].entry.anchor)
                              }))
                            })
                          }

                          function Jz(OO) {
                            let {
                              isChangelog: yO,
                              toc: EO,
                              activeAnchor: kO,
                              onNavigate: LO
                            } = OO;
                            return 0 === EO.length ? null : (0, gO.jsxs)(gO.Fragment, {
                              children: [(0, gO.jsx)("div", {
                                className: "DocsTocTitle",
                                children: yO ? "Updates" : "On this page"
                              }), yO ? (0, gO.jsx)(vz, {
                                toc: EO,
                                activeAnchor: kO,
                                onNavigate: LO
                              }) : (0, gO.jsx)("ul", {
                                children: EO.map((OO => (0, gO.jsx)("li", {
                                  children: (0, gO.jsx)(Zz, {
                                    entry: OO,
                                    isActive: OO.anchor === kO,
                                    onNavigate: LO,
                                    children: OO.text.replace(/`/g, "")
                                  })
                                }, OO.anchor)))
                              })]
                            })
                          }
                          const pz = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            mz = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            jz = 20,
                            sz = 10,
                            oz = 40,
                            iz = 120;
                          let lz;

                          function Tz(OO) {
                            const yO = OO.gallery;
                            if (!yO) return [];
                            if (bE(yO)) return function(OO) {
                              return UE(OO).entries.map((OO => OO.name))
                            }(yO).map((EO => ({
                              page: OO,
                              anchor: sE(yO, EO),
                              title: EO,
                              kind: mz[yO],
                              text: "",
                              listedUnder: OO.title
                            })));
                            const EO = NO(OO);
                            return (0, GO.v)(EO).flatMap((kO => {
                              const LO = kO.heading ? `${OO.title} \u203a ${kO.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : OO.title;
                              return iE(yO, EO, kO.blocks).flatMap((EO => "names" !== EO.kind ? [] : EO.names.map((kO => {
                                const zO = EO.isSongs ? "Song" : mz[yO];
                                return {
                                  page: OO,
                                  anchor: kO.anchor,
                                  title: kO.name,
                                  kind: zO,
                                  text: "",
                                  listedUnder: LO
                                }
                              }))))
                            }))
                          }

                          function uz(OO, yO, EO) {
                            const kO = OO.title.toLowerCase();
                            let LO = 0;
                            if (kO === yO) LO = 100;
                            else if (kO.startsWith(yO)) LO = 80;
                            else if (kO.includes(yO)) LO = 60;
                            else if (EO.every((OO => kO.includes(OO)))) LO = 45;
                            else {
                              if (!OO.text.toLowerCase().includes(yO)) return 0;
                              LO = 20
                            }
                            return LO - Math.min(kO.length / 10, 9) + ("Page" === OO.kind ? 8 : "Method" === OO.kind ? 3 : 0) - (OO.listedUnder ? jz : 0)
                          }

                          function qz(OO, yO) {
                            const EO = OO.toLowerCase().indexOf(yO),
                              kO = Math.max(0, EO - iz / 3);
                            return `${kO>0?"\u2026":""}${OO.slice(kO,kO+iz)}${kO+iz<OO.length?"\u2026":""}`
                          }

                          function xz(OO) {
                            let {
                              text: yO,
                              query: EO
                            } = OO;
                            const kO = EO ? yO.toLowerCase().indexOf(EO) : -1;
                            return -1 === kO ? (0, gO.jsx)(gO.Fragment, {
                              children: yO
                            }) : (0, gO.jsxs)(gO.Fragment, {
                              children: [yO.slice(0, kO), (0, gO.jsx)("mark", {
                                children: yO.slice(kO, kO + EO.length)
                              }), yO.slice(kO + EO.length)]
                            })
                          }

                          function Nz(OO) {
                            let {
                              basePath: yO,
                              onClose: EO
                            } = OO;
                            const LO = (0, dO.v)(),
                              [nO, BO] = (0, kO.useState)(""),
                              [HO, QO] = (0, kO.useState)(0),
                              hO = (0, kO.useRef)(null),
                              VO = (0, kO.useRef)(null),
                              tO = nO.trim().toLowerCase(),
                              wO = (0, kO.useMemo)((() => {
                                const OO = (lz || (lz = TO.flatMap((OO => {
                                  const yO = NO(OO);
                                  return [{
                                    page: OO,
                                    anchor: "",
                                    title: OO.title,
                                    kind: "Page",
                                    text: OO.summary
                                  }, ...yO.sections.flatMap((yO => {
                                    const EO = yO.blocks.filter((OO => "paragraph" === OO.kind)).map(GO.k).join(" ").replace(/[`*]/g, ""),
                                      kO = {
                                        page: OO,
                                        anchor: yO.heading.anchor,
                                        title: yO.heading.text.replace(/`/g, ""),
                                        kind: pz[OO.layout],
                                        text: EO
                                      },
                                      LO = yO.blocks.flatMap((yO => "article" === OO.layout && "heading" === yO.kind && 3 === yO.level ? [{
                                        page: OO,
                                        anchor: yO.anchor,
                                        title: yO.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: kO.title
                                      }] : []));
                                    return [kO, ...LO]
                                  })), ...Tz(OO)]
                                }))), lz);
                                if (!tO) return OO.filter((OO => "Page" === OO.kind));
                                const yO = tO.split(/\s+/);
                                let EO = 0;
                                return OO.map((OO => ({
                                  entry: OO,
                                  score: uz(OO, tO, yO)
                                }))).filter((OO => OO.score > 0)).sort(((OO, yO) => yO.score - OO.score)).filter((OO => !OO.entry.listedUnder || (EO++, EO <= sz))).slice(0, oz).map((OO => OO.entry))
                              }), [tO]);
                            (0, kO.useEffect)((() => {
                              QO(0)
                            }), [tO]), (0, kO.useEffect)((() => {
                              const OO = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === OO || void 0 === OO || OO.focus()
                              }
                            }), []), (0, kO.useEffect)((() => {
                              var OO, yO;
                              null === (OO = hO.current) || void 0 === OO || null === (yO = OO.querySelector(".Active")) || void 0 === yO || yO.scrollIntoView({
                                block: "nearest"
                              })
                            }), [HO]);
                            const DO = OO => {
                              LO(aO(yO, OO.page, OO.anchor)), EO()
                            };
                            return (0, gO.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: OO => {
                                OO.target === OO.currentTarget && EO()
                              },
                              children: (0, gO.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: OO => {
                                  OO.target !== VO.current && OO.preventDefault()
                                },
                                onKeyDown: OO => {
                                  if ("Escape" === OO.key) EO();
                                  else if ("Tab" === OO.key) {
                                    var yO;
                                    OO.preventDefault(), null === (yO = VO.current) || void 0 === yO || yO.focus()
                                  }
                                },
                                children: [(0, gO.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, gO.jsx)(bO, {
                                    name: "magnifying-glass"
                                  }), (0, gO.jsx)("input", {
                                    ref: VO,
                                    autoFocus: !0,
                                    value: nO,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": wO.length > 0 ? `DocsSearchResult-${HO}` : void 0,
                                    onChange: OO => {
                                      BO(OO.target.value)
                                    },
                                    onKeyDown: OO => {
                                      if ("ArrowDown" === OO.key || "ArrowUp" === OO.key) {
                                        OO.preventDefault();
                                        const yO = "ArrowDown" === OO.key ? 1 : -1;
                                        QO((HO + yO + wO.length) % Math.max(wO.length, 1))
                                      } else "Enter" === OO.key && wO[HO] && DO(wO[HO])
                                    }
                                  }), (0, gO.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, gO.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: hO,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!tO && (0, gO.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), wO.map(((OO, yO) => {
                                    var EO;
                                    return (0, gO.jsxs)("li", {
                                      id: `DocsSearchResult-${yO}`,
                                      role: "option",
                                      "aria-selected": yO === HO,
                                      className: zO()("DocsSearchResult", {
                                        Active: yO === HO
                                      }),
                                      onMouseMove: () => {
                                        QO(yO)
                                      },
                                      onClick: () => {
                                        DO(OO)
                                      },
                                      children: [(0, gO.jsx)(bO, {
                                        name: OO.page.icon
                                      }), (0, gO.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, gO.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, gO.jsx)(xz, {
                                            text: OO.title,
                                            query: tO
                                          })
                                        }), OO.text && (0, gO.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, gO.jsx)(xz, {
                                            text: qz(OO.text, tO),
                                            query: tO
                                          })
                                        })]
                                      }), (0, gO.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === OO.kind ? "Page" : null !== (EO = OO.listedUnder) && void 0 !== EO ? EO : `${OO.kind} \xb7 ${OO.page.title}`
                                      })]
                                    }, `${OO.page.id}#${OO.anchor}`)
                                  })), tO && 0 === wO.length && (0, gO.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", nO, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Iz(OO, yO) {
                            if (yO < 10) return `${OO.toFixed(1)}s`;
                            const EO = Math.floor(OO);
                            return `${Math.floor(EO/60)}:${String(EO%60).padStart(2,"0")}`
                          }

                          function Yz() {
                            const OO = Qk((OO => OO.track)),
                              yO = Qk((OO => OO.volume)),
                              [EO, LO] = (0, kO.useState)(0),
                              nO = (0, kO.useRef)(yk);
                            if ((0, kO.useEffect)((() => {
                                if (!OO) return;
                                if (LO(gk()), "playing" !== OO.status) return;
                                let yO = 0;
                                const EO = () => {
                                  LO(gk()), yO = requestAnimationFrame(EO)
                                };
                                return yO = requestAnimationFrame(EO), () => {
                                  cancelAnimationFrame(yO)
                                }
                              }), [OO]), !OO) return null;
                            const dO = "paused" !== OO.status,
                              BO = Math.min(EO, OO.duration);
                            return (0, gO.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, gO.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, gO.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": dO ? `Pause ${OO.name}` : `Play ${OO.name}`,
                                  onClick: tk,
                                  children: (0, gO.jsx)(bO, {
                                    name: dO ? "pause" : "play"
                                  })
                                }), (0, gO.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, gO.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, gO.jsx)("code", {
                                      children: OO.name
                                    }), (0, gO.jsx)("span", {
                                      children: OO.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, gO.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, gO.jsx)("span", {
                                      children: Iz(BO, OO.duration)
                                    }), (0, gO.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: OO.duration || 1,
                                      step: .01,
                                      value: BO,
                                      disabled: 0 === OO.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Iz(BO,OO.duration)} of ${Iz(OO.duration,OO.duration)}`,
                                      onChange: OO => {
                                        const yO = Number(OO.target.value);
                                        ! function(OO) {
                                          var yO;
                                          nk = OO, null === (yO = Lk) || void 0 === yO || yO.seek(OO)
                                        }(yO), LO(yO)
                                      }
                                    }), (0, gO.jsx)("span", {
                                      children: OO.duration > 0 ? Iz(OO.duration, OO.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, gO.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, gO.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === yO ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === yO ? wk(nO.current) : (nO.current = yO, wk(0))
                                    },
                                    children: (0, gO.jsx)(bO, {
                                      name: "volume",
                                      className: zO()({
                                        Muted: 0 === yO
                                      })
                                    })
                                  }), (0, gO.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: yO,
                                    "aria-label": "Volume",
                                    onChange: OO => {
                                      wk(Number(OO.target.value))
                                    }
                                  })]
                                }), (0, gO.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var yO;
                                    null === (yO = document.querySelector(`[data-docs-track="${CSS.escape(Ek(OO.name,OO.isSong))}"]`)) || void 0 === yO || yO.focus(), bk()
                                  },
                                  children: (0, gO.jsx)(bO, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Xz = EO(32);
                          const az = "docsTheme",
                            Cz = window.matchMedia("(prefers-color-scheme: light)");

                          function Pz(OO) {
                            let {
                              theme: yO,
                              onChange: EO
                            } = OO;
                            const kO = "dark" === yO ? "light" : "dark";
                            return (0, gO.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${kO} theme`,
                              title: `Switch to ${kO} theme`,
                              onClick: () => {
                                EO(kO)
                              },
                              children: (0, gO.jsx)(bO, {
                                name: "dark" === yO ? "moon" : "sun"
                              })
                            })
                          }
                          const rz = "https://github.com/Bloxdy/code-api",
                            Wz = "https://discord.gg/playbloxd",
                            Az = 180,
                            ez = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Sz(OO) {
                            let {
                              basePath: yO,
                              activePageId: EO,
                              onNavigate: kO
                            } = OO;
                            return (0, gO.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: uO.map((OO => (0, gO.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, gO.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: OO.title
                                }), OO.pageIds.map((OO => {
                                  var LO;
                                  const dO = qO(OO);
                                  return (0, gO.jsxs)(nO.c, {
                                    to: aO(yO, dO),
                                    className: zO()("DocsNavLink", {
                                      Active: dO.id === EO
                                    }),
                                    "aria-current": dO.id === EO ? "page" : void 0,
                                    onClick: kO,
                                    children: [(0, gO.jsx)(bO, {
                                      name: dO.icon
                                    }), (0, gO.jsx)("span", {
                                      children: null !== (LO = dO.navTitle) && void 0 !== LO ? LO : dO.title
                                    })]
                                  }, dO.id)
                                }))]
                              }, OO.title)))
                            })
                          }

                          function Mz(OO) {
                            let {
                              basePath: yO,
                              pageId: EO
                            } = OO;
                            const kO = uO.flatMap((OO => OO.pageIds)),
                              LO = kO.indexOf(EO),
                              zO = LO > 0 ? qO(kO[LO - 1]) : null,
                              dO = LO < kO.length - 1 ? qO(kO[LO + 1]) : null;
                            return (0, gO.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [zO ? (0, gO.jsxs)(nO.c, {
                                className: "DocsPagerLink Previous",
                                to: aO(yO, zO),
                                children: [(0, gO.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, gO.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: zO.title
                                })]
                              }) : (0, gO.jsx)("span", {}), dO && (0, gO.jsxs)(nO.c, {
                                className: "DocsPagerLink Next",
                                to: aO(yO, dO),
                                children: [(0, gO.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, gO.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: dO.title
                                })]
                              })]
                            })
                          }

                          function On(OO) {
                            let {
                              basePath: yO,
                              embedded: EO = !1
                            } = OO;
                            const {
                              pageSlug: LO = ""
                            } = (0, dO.z)(), HO = (0, dO.s)(), QO = (0, dO.v)(), hO = (VO = LO, TO.find((OO => OO.slug === VO)));
                            var VO;
                            const [tO, wO] = function() {
                              const [OO, yO] = (0, kO.useState)((() => {
                                const OO = Xz.i.getItem(az);
                                return "dark" === OO || "light" === OO ? OO : null
                              })), [EO, LO] = (0, kO.useState)(Cz.matches ? "light" : "dark");
                              return (0, kO.useEffect)((() => {
                                const OO = () => {
                                  LO(Cz.matches ? "light" : "dark")
                                };
                                return Cz.addEventListener("change", OO), () => {
                                  Cz.removeEventListener("change", OO)
                                }
                              }), []), [null !== OO && void 0 !== OO ? OO : EO, OO => {
                                Xz.i.setItem(az, OO), yO(OO)
                              }]
                            }(), [DO, UO] = (0, kO.useState)(null), [RO, KO] = (0, kO.useState)(!1), [cO, FO] = (0, kO.useState)(!1), [fO, ZO] = (0, kO.useState)([]), vO = function(OO, yO) {
                              const [EO, LO] = (0, kO.useState)("");
                              return (0, kO.useEffect)((() => {
                                if (!yO) return;
                                let EO = 0;
                                const kO = () => {
                                    var kO, zO;
                                    EO = 0;
                                    const nO = yO.getBoundingClientRect().top + Az;
                                    let dO = null !== (kO = null === (zO = OO[0]) || void 0 === zO ? void 0 : zO.anchor) && void 0 !== kO ? kO : "";
                                    for (const yO of OO) {
                                      const OO = document.getElementById(yO.anchor);
                                      OO && OO.getBoundingClientRect().top <= nO && (dO = yO.anchor)
                                    }
                                    yO.scrollTop + yO.clientHeight >= yO.scrollHeight - 2 && yO.scrollTop > 0 && OO.length > 0 && (dO = OO[OO.length - 1].anchor), LO(dO)
                                  },
                                  zO = () => {
                                    EO || (EO = requestAnimationFrame(kO))
                                  };
                                return kO(), yO.addEventListener("scroll", zO, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(EO), yO.removeEventListener("scroll", zO)
                                }
                              }), [OO, yO]), EO
                            }(fO, DO), JO = "" === LO && HO.hash ? function(OO) {
                              const yO = (0, GO.q)(OO);
                              if (IO(qO("welcome"), yO)) return null;
                              const EO = Object.hasOwn(XO, yO) ? XO[yO] : null;
                              if (EO) return {
                                page: qO(EO.pageId),
                                anchor: EO.anchor
                              };
                              const kO = qO("readme");
                              return IO(kO, yO) ? {
                                page: kO,
                                anchor: yO
                              } : YO(`#${yO}`)
                            }(HO.hash) : null;
                            (0, kO.useEffect)((() => (BO.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              BO.e.set({
                                musicOnFromPage: !0
                              }), bk()
                            })), []), (0, kO.useEffect)((() => {
                              const OO = OO => {
                                const yO = OO.target;
                                if (yO.closest(".DocsTextDialog")) return;
                                const EO = yO.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(yO.tagName);
                                "k" === OO.key && (OO.metaKey || OO.ctrlKey) || "/" === OO.key && !EO ? (OO.preventDefault(), FO(!0)) : "Escape" === OO.key && KO(!1)
                              };
                              return window.addEventListener("keydown", OO), () => {
                                window.removeEventListener("keydown", OO)
                              }
                            }), []);
                            const pO = (0, kO.useRef)(null);
                            (0, kO.useLayoutEffect)((() => {
                              var OO, yO;
                              if (!DO) return;
                              const EO = pO.current === HO.pathname;
                              pO.current = HO.pathname;
                              const kO = (0, GO.q)(HO.hash),
                                LO = kO ? document.getElementById(kO) : null;
                              if (null === (OO = DO.querySelector(".DocsTargeted")) || void 0 === OO || OO.classList.remove("DocsTargeted"), null === LO || void 0 === LO || null === (yO = LO.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === yO || yO.classList.add("DocsTargeted"), LO) {
                                var zO;
                                const OO = LO.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (zO = LO.closest(".DocsChangelogEntry")) && void 0 !== zO ? zO : LO).scrollIntoView({
                                  block: OO ? "center" : "start",
                                  behavior: EO ? "smooth" : "auto"
                                })
                              } else EO || DO.scrollTo({
                                top: 0
                              })
                            }), [DO, HO.pathname, HO.hash, HO.key]);
                            const mO = (0, kO.useCallback)((() => {
                                KO(!1)
                              }), []),
                              jO = (0, kO.useCallback)((OO => {
                                QO({
                                  hash: OO
                                })
                              }), [QO]);
                            if (JO) return (0, gO.jsx)(dO.e, {
                              replace: !0,
                              to: aO(yO, JO.page, JO.anchor)
                            });
                            if (!hO) return (0, gO.jsx)(dO.e, {
                              replace: !0,
                              to: yO
                            });
                            const sO = EO ? "div" : "main";
                            return (0, gO.jsx)(gy.Provider, {
                              value: yO,
                              children: (0, gO.jsx)(wy.Provider, {
                                value: DO,
                                children: (0, gO.jsxs)("div", {
                                  ref: UO,
                                  className: zO()("DocsSite", {
                                    Embedded: EO,
                                    NavOpen: RO
                                  }),
                                  "data-theme": tO,
                                  children: [(0, gO.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, gO.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": RO ? "Close menu" : "Open menu",
                                      "aria-expanded": RO,
                                      onClick: () => {
                                        KO(!RO)
                                      },
                                      children: (0, gO.jsx)(bO, {
                                        name: RO ? "cross" : "menu"
                                      })
                                    }), (0, gO.jsxs)(nO.c, {
                                      to: yO,
                                      className: "DocsBrand",
                                      children: [(0, gO.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, gO.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, gO.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, gO.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        FO(!0)
                                      },
                                      children: [(0, gO.jsx)(bO, {
                                        name: "magnifying-glass"
                                      }), (0, gO.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, gO.jsxs)("kbd", {
                                        children: [ez ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, gO.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, gO.jsxs)("a", {
                                        href: Wz,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, gO.jsx)(bO, {
                                          name: "discord"
                                        }), (0, gO.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, gO.jsxs)("a", {
                                        href: rz,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, gO.jsx)(bO, {
                                          name: "external-link"
                                        }), (0, gO.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !EO && (0, gO.jsxs)(nO.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, gO.jsx)(bO, {
                                          name: "play"
                                        }), (0, gO.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, gO.jsx)(Pz, {
                                        theme: tO,
                                        onChange: wO
                                      })]
                                    })]
                                  }), (0, gO.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, gO.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, gO.jsx)(Sz, {
                                        basePath: yO,
                                        activePageId: hO.id,
                                        onNavigate: mO
                                      })
                                    }), (0, gO.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: mO
                                    }), (0, gO.jsxs)(sO, {
                                      className: "DocsMain",
                                      children: [(0, gO.jsx)(fz, {
                                        page: hO,
                                        onTocChange: ZO
                                      }, hO.id), (0, gO.jsx)(Mz, {
                                        basePath: yO,
                                        pageId: hO.id
                                      })]
                                    }), (0, gO.jsx)("aside", {
                                      className: zO()("DocsToc", {
                                        Timeline: "changelog" === hO.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, gO.jsx)(Jz, {
                                        isChangelog: "changelog" === hO.layout,
                                        toc: fO,
                                        activeAnchor: vO,
                                        onNavigate: jO
                                      })
                                    })]
                                  }), (0, gO.jsx)(Yz, {}), cO && (0, gO.jsx)(Nz, {
                                    basePath: yO,
                                    onClose: () => {
                                      FO(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7335: (OO, yO, EO) => {
                          EO.d(yO, {
                            e: () => QO,
                            i: () => hO
                          });
                          var kO = EO(7338),
                            LO = EO(21);
                          const zO = .25,
                            nO = .85,
                            dO = .02,
                            BO = .01;

                          function HO(OO, yO, EO, kO, LO, zO, dO) {
                            const {
                              waveform: BO,
                              pitchHz: HO,
                              attackMs: QO,
                              releaseMs: hO,
                              lowpassHz: VO
                            } = EO, tO = LO + kO.durationMs / 1e3, gO = HO * 2 ** (kO.semitones / 12), wO = OO.createOscillator();
                            wO.type = BO, wO.frequency.setValueAtTime(gO, LO), wO.frequency.exponentialRampToValueAtTime(gO * 2 ** (kO.glideSemitones / 12), tO);
                            const bO = LO + Math.min(QO, kO.durationMs) / 1e3,
                              DO = OO.createGain();
                            DO.gain.setValueAtTime(0, LO), DO.gain.linearRampToValueAtTime(zO, bO), DO.gain.linearRampToValueAtTime(zO * nO, Math.max(bO, tO - hO / 1e3)), DO.gain.linearRampToValueAtTime(0, tO);
                            const UO = [wO];
                            if (null !== VO) {
                              const yO = OO.createBiquadFilter();
                              yO.type = "lowpass", yO.frequency.value = VO, UO.push(yO)
                            }
                            UO.push(DO, yO);
                            for (let nO = 1; nO < UO.length; nO++) UO[nO - 1].connect(UO[nO]);
                            return wO.onended = () => {
                              for (const OO of UO.slice(0, -1)) OO.disconnect();
                              dO()
                            }, wO.start(LO), wO.stop(tO), wO
                          }

                          function QO(OO, yO, EO, kO, LO, nO) {
                            if (0 === kO.length) return nO(), () => {};
                            const QO = zO * EO.volume * LO,
                              hO = OO.createGain();
                            hO.connect(yO);
                            const VO = OO.currentTime + dO,
                              tO = new Set;
                            for (const zO of kO) {
                              const yO = HO(OO, hO, EO, zO, VO + zO.atMs / 1e3, QO * zO.level, (() => {
                                tO.delete(yO), 0 === tO.size && (hO.disconnect(), nO())
                              }));
                              tO.add(yO)
                            }
                            return () => {
                              const yO = OO.currentTime;
                              hO.gain.setTargetAtTime(0, yO, BO);
                              for (const OO of tO) try {
                                OO.stop(yO + 5 * BO)
                              } catch {}
                            }
                          }

                          function hO(OO, yO) {
                            var EO;
                            const zO = kO.Howler.ctx,
                              nO = kO.Howler.masterGain;
                            if (!zO || !nO || !LO.e.get("soundOnFromAd")) return () => {};
                            const dO = kO.Howler;
                            return null === (EO = dO._autoResume) || void 0 === EO || EO.call(dO), QO(zO, nO, OO, yO, LO.e.get("soundVolume"), (() => {
                              var OO;
                              null === (OO = dO._autoSuspend) || void 0 === OO || OO.call(dO)
                            }))
                          }
                        }, 7300: (OO, yO, EO) => {
                          EO.d(yO, {
                            c: () => dO,
                            d: () => LO,
                            h: () => BO,
                            k: () => nO,
                            m: () => zO
                          });
                          var kO = EO(7291);
                          const LO = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            zO = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            nO = `${kO.g} lists every page of the Bloxd Code API docs.`;

                          function dO(OO, yO) {
                            return `${OO.url}${encodeURIComponent(yO.toWellFormed())}`
                          }

                          function BO(OO) {
                            const yO = dO(LO, OO);
                            return yO.length <= 3e4 ? {
                              url: yO,
                              sendsPrompt: !0
                            } : {
                              url: new URL(LO.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7338: (OO, yO, EO) => {
                          EO.r(yO), EO.d(yO, {
                            Howl: () => LO.Howl,
                            Howler: () => LO.Howler,
                            howlerOutput: () => BO,
                            howlerResumed: () => fO,
                            musicOutput: () => KO,
                            readyAudioContext: () => ZO,
                            resumeHowler: () => FO,
                            whenAudioOutput: () => bO
                          });
                          var kO, LO = EO(7344),
                            zO = EO(5947),
                            nO = EO(6713);
                          const dO = LO.Howler,
                            BO = dO;

                          function HO() {
                            var OO, yO;
                            if (dO.ctx || !dO.usingWebAudio || "undefined" === typeof AudioContext || !(0, nO.n)()) return;
                            const EO = navigator.audioSession;
                            let kO;
                            "auto" === (null === EO || void 0 === EO ? void 0 : EO.type) && (EO.type = "ambient");
                            try {
                              kO = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const LO = kO.createGain();
                            LO.gain.setValueAtTime(dO._muted ? 0 : null !== (OO = dO._volume) && void 0 !== OO ? OO : 1, kO.currentTime), LO.connect(kO.destination), dO.ctx = kO, dO.masterGain = LO, null === (yO = dO._setup) || void 0 === yO || yO.call(dO)
                          }
                          dO._mobileUnloaded = !0;
                          const QO = dO.volume.bind(LO.Howler);
                          dO.volume = function() {
                            return HO(), QO(...arguments)
                          };
                          const hO = dO.mute.bind(LO.Howler);
                          dO.mute = OO => (HO(), hO(OO));
                          const VO = LO.Howl.prototype,
                            tO = VO.init;
                          VO.init = function(OO) {
                            return HO(), tO.call(this, OO)
                          };
                          let gO = [];
                          const wO = dO._setup;

                          function bO(OO) {
                            dO.ctx && dO.masterGain ? OO() : gO.push(OO)
                          }

                          function DO() {
                            for (; dO._html5AudioPool.length < dO.html5PoolSize;) {
                              const OO = new Audio;
                              OO._unlocked = !0, dO._releaseHtml5Audio(OO)
                            }
                            for (const yO of dO._howls)
                              if (!yO._webAudio)
                                for (const EO of yO._getSoundIds()) {
                                  var OO;
                                  const kO = null === (OO = yO._soundById(EO)) || void 0 === OO ? void 0 : OO._node;
                                  kO && !kO._unlocked && (kO._unlocked = !0, kO.load())
                                }
                          }
                          dO._setup = function() {
                            if (null === wO || void 0 === wO || wO.call(this), dO.ctx && dO.masterGain && gO.length > 0) {
                              const yO = gO;
                              gO = [];
                              for (const EO of yO) try {
                                EO()
                              } catch (OO) {
                                console.error("Audio output waiter failed", OO)
                              }
                            }
                          }, (0, nO.n)() && (dO._unlockAudio = () => {
                            const OO = dO.ctx;
                            if (dO._audioUnlocked || !OO) return;
                            dO.autoUnlock = !1;
                            const yO = OO.createBuffer(1, 1, 22050);
                            dO._scratchBuffer = yO;
                            const EO = new AbortController;
                            let kO = "afterPaint";
                            const LO = () => {
                                var kO;
                                if (dO._audioUnlocked) return;
                                null === (kO = dO._autoResume) || void 0 === kO || kO.call(dO);
                                const LO = OO.createBufferSource();
                                LO.buffer = yO, LO.connect(OO.destination), LO.start(0), OO.resume().catch((() => {})), LO.onended = () => {
                                  LO.disconnect(0), dO._audioUnlocked = !0, EO.abort();
                                  for (const OO of dO._howls) OO._emit("unlock")
                                }
                              },
                              BO = () => {
                                DO(), LO()
                              },
                              HO = yO => {
                                if (DO(), "inTap" === kO) {
                                  if ("running" === OO.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), LO()
                                } else "afterPaint" === kO && (kO = "queued", (0, zO.b)(yO.timeStamp, (() => {
                                  kO = "inTap", LO()
                                })))
                              };
                            for (const zO of ["touchstart", "touchend"]) document.addEventListener(zO, BO, {
                              capture: !0,
                              signal: EO.signal
                            });
                            for (const zO of nO.e) document.addEventListener(zO, HO, {
                              capture: !0,
                              signal: EO.signal
                            })
                          });
                          let UO = 0;
                          const RO = null === (kO = dO._autoSuspend) || void 0 === kO ? void 0 : kO.bind(LO.Howler);

                          function KO() {
                            ZO();
                            const {
                              ctx: OO,
                              masterGain: yO
                            } = dO;
                            return OO && yO ? {
                              ctx: OO,
                              destination: yO,
                              holdAwake: OO => {
                                var yO, EO;
                                (UO += OO ? 1 : -1, OO) ? null === (yO = dO._autoResume) || void 0 === yO || yO.call(dO): null === (EO = dO._autoSuspend) || void 0 === EO || EO.call(dO)
                              },
                              sleep: () => {
                                var yO;
                                if (UO > 0 || "suspending" === dO.state || "running" !== OO.state) return;
                                cO(), null === (yO = dO._autoSuspend) || void 0 === yO || yO.call(dO);
                                const EO = dO._suspendTimer;
                                if (null === EO || void 0 === EO) return;
                                clearTimeout(EO), dO._suspendTimer = null, dO.state = "suspending";
                                const kO = () => {
                                  var OO, yO;
                                  (dO.state = "suspended", dO._resumeAfterSuspend) && (delete dO._resumeAfterSuspend, null === (OO = dO._autoResume) || void 0 === OO || OO.call(dO), null === (yO = dO._autoSuspend) || void 0 === yO || yO.call(dO))
                                };
                                OO.suspend().then(kO, kO)
                              },
                              wake: FO
                            } : null
                          }

                          function cO() {
                            dO._suspendTimer && (clearTimeout(dO._suspendTimer), dO._suspendTimer = null)
                          }

                          function FO() {
                            const OO = dO.ctx;
                            if (OO && "running" !== OO.state) {
                              if ("suspending" === dO.state) return dO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
                              cO(), OO.resume().then(GO, (() => {}))
                            }
                          }

                          function fO() {
                            "suspending" !== dO.state ? GO() : dO._resumeAfterSuspend = !0
                          }

                          function GO() {
                            var OO;
                            dO.state = "running";
                            for (const yO of dO._howls) yO._emit("resume");
                            null === (OO = dO._autoSuspend) || void 0 === OO || OO.call(dO)
                          }

                          function ZO() {
                            var OO;
                            (dO.volume(), dO.ctx && dO.autoUnlock) && (null === (OO = dO._unlockAudio) || void 0 === OO || OO.call(dO))
                          }
                          RO && (dO._autoSuspend = () => UO > 0 ? LO.Howler : RO()), Promise.all([EO.e(241), EO.e(240)]).then((() => EO(12267))).catch((OO => {
                            console.error("Button click sound failed to load", OO)
                          }))
                        }, 7253: (OO, yO, EO) => {
                          EO.d(yO, {
                            C: () => vO,
                            D: () => JO,
                            H: () => pO,
                            J: () => UO,
                            M: () => nO,
                            O: () => dO,
                            R: () => ZO,
                            b: () => GO,
                            f: () => KO,
                            j: () => jO,
                            l: () => mO,
                            p: () => DO,
                            s: () => FO,
                            v: () => RO,
                            z: () => cO
                          });
                          var kO = EO(7262);
                          const LO = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let zO = LO;

                          function nO(OO) {
                            zO = null !== OO && void 0 !== OO ? OO : LO
                          }

                          function dO() {
                            return zO
                          }
                          const BO = new Set,
                            HO = new Set;
                          let QO = -1;
                          const hO = new Set,
                            VO = new Set;
                          let tO = 0,
                            gO = 0;
                          const wO = new Set,
                            bO = new Set;

                          function DO(OO) {
                            return BO.add(OO), () => {
                              BO.delete(OO)
                            }
                          }

                          function UO(OO, yO) {
                            for (const kO of BO) try {
                              kO(OO)
                            } catch (EO) {
                              yO(EO)
                            }
                          }

                          function RO(OO) {
                            return HO.add(OO), () => {
                              HO.delete(OO)
                            }
                          }

                          function KO(OO, yO) {
                            const EO = QO < 0 ? 0 : OO - QO;
                            QO = OO;
                            for (const LO of HO) try {
                              LO(EO)
                            } catch (kO) {
                              yO(kO)
                            }
                          }

                          function cO(OO) {
                            return hO.add(OO), () => {
                              hO.delete(OO)
                            }
                          }

                          function FO(OO) {
                            return VO.add(OO), () => {
                              VO.delete(OO)
                            }
                          }
                          let fO = 0;

                          function GO(OO) {
                            fO += OO
                          }

                          function ZO() {
                            const OO = fO;
                            return fO = 0, OO
                          }

                          function vO(OO) {
                            return wO.add(OO), () => {
                              wO.delete(OO)
                            }
                          }

                          function JO(OO) {
                            return bO.add(OO), () => {
                              bO.delete(OO)
                            }
                          }

                          function pO() {
                            tO = 0, gO = 0, QO = -1
                          }

                          function mO(OO, yO) {
                            if ("paced" === OO) return gO += yO, null;
                            if ("drawn" !== OO && "skipped" !== OO) return null;
                            const EO = yO + gO;
                            return gO = 0, EO
                          }

                          function jO(OO, yO, EO, LO) {
                            const zO = (0, kO.i)(yO),
                              nO = OO > 0 ? performance.now() : 0;
                            for (let kO = 0; kO < OO; kO++)
                              for (const OO of wO) try {
                                OO()
                              } catch (dO) {
                                LO(dO)
                              }
                            if (OO > 0 && GO(performance.now() - nO), null !== EO) {
                              for (const OO of hO) try {
                                OO(EO)
                              } catch (dO) {
                                LO(dO)
                              }
                              tO += EO
                            }
                            if ("drawn" === yO) {
                              const OO = tO;
                              tO = 0;
                              for (const yO of VO) try {
                                yO(OO)
                              } catch (dO) {
                                LO(dO)
                              }
                            }
                            for (const kO of bO) try {
                              kO(OO, zO)
                            } catch (dO) {
                              LO(dO)
                            }
                          }
                        }, 7275: (OO, yO, EO) => {
                          EO.d(yO, {
                            b: () => BO,
                            c: () => zO,
                            f: () => dO
                          });
                          var kO = EO(4041),
                            LO = EO(7279);

                          function zO(OO) {
                            let {
                              action: yO,
                              flags: EO
                            } = OO;
                            return "mid-fire" === yO && 0 !== (EO & kO.e.AltLeftClick)
                          }
                          const nO = new Set;

                          function dO(OO) {
                            return nO.add(OO), () => {
                              nO.delete(OO)
                            }
                          }

                          function BO(OO) {
                            const yO = LO.d[255 & OO];
                            if (void 0 === yO) return;
                            const EO = OO >>> 8 & 255,
                              zO = {
                                action: yO,
                                down: 0 !== (EO & kO.e.Down),
                                flags: EO,
                                press: OO >>> 16
                              };
                            for (const kO of nO) kO(zO)
                          }
                        }, 7279: (OO, yO, EO) => {
                          EO.d(yO, {
                            d: () => LO,
                            f: () => zO,
                            i: () => nO,
                            k: () => kO,
                            n: () => dO
                          });
                          const kO = {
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
                            LO = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            zO = {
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
                            nO = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            dO = [16]
                        }, 7286: (OO, yO, EO) => {
                          EO.d(yO, {
                            d: () => dO,
                            e: () => nO,
                            f: () => HO
                          });
                          var kO = EO(4041),
                            LO = EO(4050);
                          const zO = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function nO(OO) {
                            return OO instanceof HTMLElement && (!!(OO.isContentEditable || OO instanceof HTMLTextAreaElement || OO instanceof HTMLSelectElement) || OO instanceof HTMLInputElement && !zO.has(OO.type))
                          }

                          function dO(OO) {
                            let yO = null;
                            const EO = EO => {
                                const LO = nO(EO);
                                LO !== yO && (yO = LO, OO(kO.j.UiCapture, kO.z.Keyboard, 0, 0, LO ? kO.z.Keyboard : 0))
                              },
                              LO = OO => {
                                EO(OO.target)
                              },
                              zO = OO => {
                                EO(OO.relatedTarget)
                              },
                              dO = () => {
                                EO(document.activeElement)
                              },
                              BO = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", LO, BO), document.addEventListener("focusout", zO, BO), document.addEventListener("keydown", dO, BO), EO(document.activeElement), () => {
                              document.removeEventListener("focusin", LO, BO), document.removeEventListener("focusout", zO, BO), document.removeEventListener("keydown", dO, BO)
                            }
                          }
                          const BO = new Map;

                          function HO(OO, yO) {
                            var EO;
                            let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            BO.set(kO, (null !== (EO = BO.get(kO)) && void 0 !== EO ? EO : 0) & ~OO | yO & OO);
                            let zO = 0;
                            for (const LO of BO.values()) zO |= LO;
                            return (0, LO.B)(OO, zO & OO)
                          }
                        }, 7225: (OO, yO, EO) => {
                          EO.d(yO, {
                            A: () => VO,
                            d: () => kO,
                            h: () => nO,
                            k: () => bO,
                            n: () => wO,
                            o: () => dO,
                            q: () => LO,
                            t: () => zO,
                            v: () => gO,
                            z: () => tO
                          });
                          const kO = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function LO(OO) {
                            try {
                              return decodeURIComponent(OO.slice(1))
                            } catch {
                              return OO.slice(1)
                            }
                          }

                          function zO(OO) {
                            return OO.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const nO = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${kO.source}`, "g");

                          function dO(OO, yO) {
                            return 2 === OO.length ? yO.replace(/^ (.*) $/, "$1") : yO
                          }

                          function BO(OO) {
                            return "" === OO.trim()
                          }

                          function HO(OO) {
                            const yO = [];
                            for (const EO of OO.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) yO.length > 0 && yO[yO.length - 1].endsWith("\\") ? yO[yO.length - 1] += `|${EO}` : yO.push(EO);
                            return yO.map((OO => OO.trim().replaceAll("\\|", "|")))
                          }
                          const QO = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function hO(OO) {
                            const yO = [],
                              EO = [{
                                indent: -1,
                                items: yO
                              }];
                            let kO = null;
                            for (const LO of OO) {
                              const OO = LO.match(QO);
                              if (!OO) {
                                kO && (kO.text += ` ${LO.trim()}`);
                                continue
                              }
                              const yO = OO[1].replace(/\t/g, "  ").length;
                              for (; yO <= EO[EO.length - 1].indent;) EO.pop();
                              kO = {
                                text: OO[3].trim(),
                                children: []
                              }, EO[EO.length - 1].items.push(kO), EO.push({
                                indent: yO,
                                items: kO.children
                              })
                            }
                            return yO
                          }

                          function VO(OO) {
                            const yO = OO.replace(/\r\n/g, "\n").split("\n"),
                              EO = [];
                            let kO = 0;
                            for (; kO < yO.length;) {
                              const OO = yO[kO];
                              if (BO(OO)) {
                                kO++;
                                continue
                              }
                              const LO = OO.match(/^\s*```\s*(\w*)\s*$/);
                              if (LO) {
                                const OO = [];
                                for (kO++; kO < yO.length && !/^\s*```\s*$/.test(yO[kO]);) OO.push(yO[kO]), kO++;
                                kO++, EO.push({
                                  kind: "code",
                                  lang: LO[1] || "text",
                                  code: OO.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const nO = OO.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (nO) {
                                const OO = nO[2].trim();
                                EO.push({
                                  kind: "heading",
                                  level: nO[1].length,
                                  text: OO,
                                  anchor: zO(OO)
                                }), kO++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(OO)) {
                                EO.push({
                                  kind: "rule"
                                }), kO++;
                                continue
                              }
                              if (OO.trim().startsWith("|") && kO + 1 < yO.length && /^\s*\|[\s:|-]+\|\s*$/.test(yO[kO + 1])) {
                                const LO = HO(OO),
                                  zO = [];
                                for (kO += 2; kO < yO.length && yO[kO].trim().startsWith("|");) zO.push(HO(yO[kO])), kO++;
                                EO.push({
                                  kind: "table",
                                  header: LO,
                                  rows: zO
                                });
                                continue
                              }
                              if (OO.startsWith(">")) {
                                const OO = [];
                                for (; kO < yO.length && yO[kO].startsWith(">");) OO.push(yO[kO].replace(/^>\s?/, "")), kO++;
                                EO.push({
                                  kind: "quote",
                                  blocks: VO(OO.join("\n"))
                                });
                                continue
                              }
                              if (QO.test(OO)) {
                                const LO = [],
                                  zO = /^\s*\d+\./.test(OO);
                                for (; kO < yO.length && !BO(yO[kO]) && (QO.test(yO[kO]) || /^\s+\S/.test(yO[kO]));) LO.push(yO[kO]), kO++;
                                EO.push({
                                  kind: "list",
                                  ordered: zO,
                                  items: hO(LO)
                                });
                                continue
                              }
                              const dO = [];
                              for (; kO < yO.length && !BO(yO[kO]) && !/^\s*```/.test(yO[kO]) && !/^#{1,6}\s/.test(yO[kO]) && !yO[kO].startsWith(">") && !QO.test(yO[kO]) && (!yO[kO].trim().startsWith("|") || 0 !== dO.length);) dO.push(yO[kO].trim()), kO++;
                              0 === dO.length && (dO.push(yO[kO].trim()), kO++), EO.push({
                                kind: "paragraph",
                                text: dO.join(" ")
                              })
                            }
                            return EO
                          }

                          function tO(OO) {
                            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const EO = VO(OO);
                            let kO = "";
                            const LO = [],
                              zO = [],
                              nO = new Map;
                            for (const HO of EO) {
                              if ("heading" === HO.kind) {
                                var dO;
                                const OO = (null !== (dO = nO.get(HO.anchor)) && void 0 !== dO ? dO : 0) + 1;
                                nO.set(HO.anchor, OO), OO > 1 && (HO.anchor = `${HO.anchor}-${OO}`)
                              }
                              if ("heading" === HO.kind && 1 === HO.level && !kO) {
                                kO = HO.text;
                                continue
                              }
                              if ("heading" === HO.kind && HO.level <= yO) {
                                zO.push({
                                  heading: HO,
                                  blocks: []
                                });
                                continue
                              }
                              const OO = zO.at(-1);
                              OO ? OO.blocks.push(HO) : LO.push(HO)
                            }
                            const BO = OO => {
                              for (;
                                "rule" === (null === (yO = OO.at(-1)) || void 0 === yO ? void 0 : yO.kind);) {
                                var yO;
                                OO.pop()
                              }
                            };
                            BO(LO);
                            for (const HO of zO) BO(HO.blocks);
                            return {
                              title: kO,
                              intro: LO,
                              sections: zO
                            }
                          }

                          function gO(OO) {
                            return [{
                              heading: null,
                              blocks: OO.intro
                            }, ...OO.sections.map((OO => ({
                              heading: OO.heading,
                              blocks: OO.blocks
                            })))]
                          }

                          function wO(OO) {
                            return OO.flatMap((OO => "code" === OO.kind ? [OO] : "quote" === OO.kind ? wO(OO.blocks) : []))
                          }

                          function bO(OO) {
                            switch (OO.kind) {
                              case "heading":
                              case "paragraph":
                                return OO.text;
                              case "code":
                                return OO.code;
                              case "table":
                                return [OO.header, ...OO.rows].map((OO => OO.join(" "))).join(" ");
                              case "list": {
                                const yO = OO => OO.map((OO => `${OO.text} ${yO(OO.children)}`)).join(" ");
                                return yO(OO.items)
                              }
                              case "quote":
                                return OO.blocks.map(bO).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7291: (OO, yO, EO) => {
                          EO.d(yO, {
                            b: () => LO,
                            c: () => BO,
                            f: () => zO,
                            g: () => nO,
                            h: () => dO,
                            l: () => bO,
                            o: () => QO,
                            r: () => hO,
                            v: () => wO,
                            z: () => tO
                          });
                          var kO = EO(716);
                          const LO = 24e3,
                            zO = "/docs/llms.txt",
                            nO = `${kO.c}${zO}`,
                            dO = "/llms.txt",
                            BO = "/docs/llms-full.txt";

                          function HO(OO) {
                            return OO || "index"
                          }

                          function QO(OO) {
                            return `/docs/${HO(OO)}.md`
                          }

                          function hO(OO, yO) {
                            return `/docs/${HO(OO)}/${yO+1}.md`
                          }
                          const VO = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function tO(OO) {
                            const yO = VO.exec(OO);
                            return null === yO ? null : {
                              name: yO[1],
                              part: void 0 === yO[2] ? null : Number(yO[2])
                            }
                          }
                          const gO = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function wO(OO) {
                            const yO = gO.exec(OO);
                            if (null === yO) return null;
                            const [, EO = "", kO] = yO;
                            return void 0 === kO ? QO(EO) : hO(EO, Number(kO) - 1)
                          }

                          function bO(OO) {
                            return `/docsHtml/${HO(OO)}.html`
                          }
                        }, 7348: (OO, yO, EO) => {
                          function kO(OO) {
                            return {
                              notAfter: OO
                            }
                          }
                          EO.d(yO, {
                            e: () => BO,
                            g: () => HO,
                            k: () => dO,
                            n: () => kO,
                            o: () => LO,
                            p: () => zO,
                            q: () => nO,
                            t: () => QO,
                            x: () => hO
                          });
                          const LO = kO("\\w$."),
                            zO = kO("\\w.,");

                          function nO(OO) {
                            return yO => BO(yO, OO)
                          }

                          function dO(OO) {
                            return yO => !OO.test(yO.input.slice(0, yO.index))
                          }

                          function BO(OO, yO) {
                            return OO.index > 0 && new RegExp(`[${yO}]`).test(OO.input[OO.index - 1])
                          }

                          function HO(OO, yO, EO) {
                            return function(OO) {
                              return void 0 !== OO && "function" !== typeof OO
                            }(EO) ? function(OO, yO, EO) {
                              const kO = yO.flags.replace(/[gy]/g, ""),
                                LO = new RegExp(`[^${EO}](?:${yO.source})`, `${kO}g`),
                                zO = [],
                                nO = EO => {
                                  const kO = EO.index + EO[0].length;
                                  return ("" === EO[0] ? VO(OO, yO, kO) : kO) - 1
                                },
                                dO = new RegExp(`(?:${yO.source})`, `${kO}y`).exec(OO);
                              if (dO) {
                                if (zO.push(dO), !yO.global) return zO;
                                LO.lastIndex = nO(dO)
                              }
                              for (let BO = LO.exec(OO); BO; BO = LO.exec(OO)) {
                                const EO = VO(OO, yO, BO.index) - BO.index;
                                if (BO[0] = BO[0].slice(EO), BO.index += EO, zO.push(BO), !yO.global) break;
                                LO.lastIndex = nO(BO)
                              }
                              return zO
                            }(OO, yO, EO.notAfter) : function(OO, yO, EO) {
                              const kO = new RegExp(yO.source, `${yO.flags.replace(/[gy]/g,"")}g`),
                                LO = [];
                              for (let zO = kO.exec(OO); zO; zO = kO.exec(OO))
                                if (!EO || EO(zO)) {
                                  if (LO.push(zO), !yO.global) break;
                                  "" === zO[0] && (kO.lastIndex = VO(OO, yO, kO.lastIndex))
                                } else kO.lastIndex = VO(OO, yO, zO.index);
                              return LO
                            }(OO, yO, EO)
                          }

                          function QO(OO, yO, EO, kO) {
                            let LO = "",
                              zO = 0;
                            for (const nO of HO(OO, yO, EO)) LO += OO.slice(zO, nO.index) + kO(nO), zO = nO.index + nO[0].length;
                            return LO + OO.slice(zO)
                          }

                          function hO(OO, yO, EO) {
                            const kO = [];
                            let LO = 0;
                            for (const zO of HO(OO, yO, EO)) kO.push(OO.slice(LO, zO.index)), LO = zO.index + zO[0].length;
                            return [...kO, OO.slice(LO)]
                          }

                          function VO(OO, yO, EO) {
                            var kO;
                            return EO + (yO.unicode && (null !== (kO = OO.codePointAt(EO)) && void 0 !== kO ? kO : 0) > 65535 ? 2 : 1)
                          }
                        }, 7309: (OO, yO, EO) => {
                          EO.d(yO, {
                            d: () => kO
                          });
                          const kO = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }
                      }; Object.freeze(modules);
                      for (const OO in modules) Object.freeze(modules[OO]);