export const id = 100;
export const ids = [100, 116];
export const modules = {
    6279: (VV, XV, PV) => {
      PV.d(XV, {
        c: () => wV,
        g: () => nV
      });
      var tV = PV(1250),
        pV = PV.n(tV),
        fV = PV(70),
        IV = PV(1338),
        SV = PV(6285),
        gV = PV(2271),
        jV = PV(3727),
        ZV = PV(6290),
        cV = PV(1452);
      const bV = new WeakMap;
      let kV = 0;

      function LV(VV) {
        let XV = bV.get(VV);
        return void 0 === XV && (XV = kV++, bV.set(VV, XV)), XV
      }

      function TV(VV) {
        let {
          piece: XV
        } = VV;
        return "space" === XV.kind ? (0, cV.jsx)(cV.Fragment, {
          children: XV.text
        }) : (0, cV.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${XV.delayMs}ms`
          },
          children: (0, cV.jsx)(SV.e, {
            text: "icon" === XV.kind ? `[[${XV.icon}]]` : XV.text
          })
        })
      }

      function wV(VV) {
        let {
          display: XV
        } = VV;
        const {
          selectedLanguage: PV
        } = (0, IV.F)(), tV = (0, fV.useMemo)((() => (0, ZV.e)((0, ZV.f)(XV).plan.pieces)), [XV, PV.code]);
        return (0, cV.jsxs)("div", {
          className: pV()("Dialogue", {
            DialogueAnimateIn: !1 !== XV.animateIn
          }),
          children: [XV.speakerName && (0, cV.jsx)(gV.b, {
            text: XV.speakerName,
            className: "DialogueSpeaker"
          }), (0, cV.jsx)("p", {
            className: "DialogueLine",
            children: tV.map(((VV, XV) => 1 === VV.length && "space" === VV[0].kind ? VV[0].text : (0, cV.jsx)("span", {
              className: "DialogueGlue",
              children: VV.map(((VV, XV) => (0, cV.jsx)(TV, {
                piece: VV
              }, XV)))
            }, XV)))
          })]
        })
      }
      const nV = (0, fV.memo)((function() {
        const VV = (0, jV.k)("dialogue");
        return (0, cV.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: VV && (0, cV.jsx)(wV, {
            display: VV
          }, LV(VV))
        })
      }))
    },
    6131: (VV, XV, PV) => {
        PV.r(XV), PV.d(XV, {
          default: () => tI
        });
        var tV = PV(70),
          pV = PV(1250),
          fV = PV.n(pV),
          IV = PV(1801),
          SV = PV(1807),
          gV = PV(24),
          jV = PV(87),
          ZV = PV(6137),
          cV = PV(6148),
          bV = PV(6151),
          kV = PV(5601),
          LV = PV(1452);
        const TV = "/textures/docs/icons";

        function wV(VV) {
          let {
            name: XV,
            isTinted: PV,
            className: tV,
            style: pV
          } = VV;
          const IV = `${TV}/${XV}.png`;
          return PV ? (0, LV.jsxs)("span", {
            className: fV()("DocsPixelIcon", "Tinted", tV),
            "aria-hidden": "true",
            style: pV,
            children: [(0, LV.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${IV}")`,
                WebkitMaskImage: `url("${IV}")`
              }
            }), (0, LV.jsx)("img", {
              src: IV,
              alt: ""
            })]
          }) : (0, LV.jsx)("img", {
            className: fV()("DocsPixelIcon", tV),
            src: IV,
            alt: "",
            "aria-hidden": "true",
            style: pV
          })
        }
        const nV = 1500;

        function eV() {
          const [VV, XV] = (0, tV.useState)(null);
          (0, tV.useEffect)((() => {
            if (null === VV) return;
            const PV = setTimeout((() => {
              XV(null)
            }), nV);
            return () => {
              clearTimeout(PV)
            }
          }), [VV]);
          return [VV, VV => {
            (0, kV.e)(VV).then((() => {
              XV({
                text: VV,
                failed: !1
              })
            }), (PV => {
              console.error("Could not copy to the clipboard", PV), XV({
                text: VV,
                failed: !0
              })
            }))
          }]
        }

        function sV(VV) {
          let {
            text: XV,
            label: PV,
            className: tV
          } = VV;
          const [pV, IV] = eV(), SV = !1 === (null === pV || void 0 === pV ? void 0 : pV.failed);
          return (0, LV.jsxs)("button", {
            type: "button",
            className: fV()("DocsCopyButton", tV, {
              Copied: SV
            }),
            title: "Copy to clipboard",
            "aria-label": PV ? void 0 : `Copy ${XV}`,
            onClick: VV => {
              VV.stopPropagation(), IV(XV)
            },
            children: [(0, LV.jsx)(wV, {
              name: SV ? "check" : "copy"
            }), PV && (0, LV.jsx)("span", {
              children: SV ? "Copied" : null !== pV && void 0 !== pV && pV.failed ? "Copy failed" : PV
            })]
          })
        }
        ZV.c.registerLanguage("javascript", cV.e), ZV.c.registerLanguage("typescript", bV.c);
        const YV = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          UV = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          CV = 24;

        function lV(VV) {
          let {
            code: XV,
            lang: PV,
            compact: pV = !1
          } = VV;
          const IV = (0, tV.useMemo)((() => function(VV, XV) {
              const PV = YV[XV];
              return PV ? ZV.c.highlight(VV, {
                language: PV
              }).value : VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(XV, PV)), [XV, PV]),
            SV = XV.split("\n").length,
            gV = !pV && SV > CV + 6,
            [jV, cV] = (0, tV.useState)(!1),
            bV = YV[PV];
          return (0, LV.jsxs)("div", {
            className: fV()("DocsCodeBlock", {
              Compact: pV,
              Collapsed: gV && !jV
            }),
            children: [!pV && (0, LV.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, LV.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: bV ? UV[bV] : "Text"
              }), (0, LV.jsx)(sV, {
                text: XV,
                label: "Copy"
              })]
            }), (0, LV.jsx)("pre", {
              children: (0, LV.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: IV
                }
              })
            }), gV && (0, LV.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": jV,
              onClick: () => {
                cV(!jV)
              },
              children: [(0, LV.jsx)(wV, {
                name: jV ? "chevron-up" : "chevron-down"
              }), jV ? "Show less" : `Show all ${SV} lines`]
            })]
          })
        }
        var EV = PV(6178);
        var OV = PV(6158);
        const FV = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function KV(VV) {
          const XV = new Map;
          let PV, tV = [],
            pV = !1;
          const fV = () => {
            PV && XV.set(PV.name, PV.lines.join("\n").trimEnd())
          };
          for (const IV of VV.split("\n")) {
            const VV = IV.match(FV);
            pV || IV.startsWith("/*") ? (pV || (fV(), PV = void 0), tV.push(IV), pV = !IV.includes("*/")) : VV ? (fV(), PV = {
              name: VV[1],
              lines: [...tV, IV]
            }, tV = []) : PV && (IV.startsWith(" ") || IV.startsWith("\t") || /^[}\])|]/.test(IV)) ? PV.lines.push(IV) : PV && "" !== IV.trim() && (fV(), PV = void 0)
          }
          return fV(), XV
        }

        function rV(VV) {
          return "methods" === VV || "callbacks" === VV || "settings" === VV
        }
        const WV = {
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
              setterSnippet: (VV, XV) => `api.setClientOption(playerId, "${VV}", ${XV})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (VV, XV) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${VV}", ${XV})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (VV, XV) => `api.setMobSetting(mobId, "${VV}", ${XV})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (VV, XV) => `api.setVehicleSetting(vehicleId, "${VV}", ${XV})`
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
          dV = {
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

        function aV(VV) {
          return VV.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function iV(VV) {
          let XV = !1;
          return VV.split("\n").map((VV => (VV.startsWith("```") && (XV = !XV), !XV && /^#{3,} /.test(VV) ? VV.slice(1) : VV))).join("\n")
        }

        function zV(VV) {
          return "readme" === VV ? "getting-started" : aV(VV)
        }
        const uV = "## Glossary of Referenced Types";
        const vV = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...OV.e.flatMap((VV => {
            const XV = {
              id: VV.id,
              slug: zV(VV.id),
              title: VV.title,
              markdown: VV.content,
              ...WV[VV.id]
            };
            if ("readme" === VV.id) return function(VV) {
              const XV = VV.markdown.indexOf(uV),
                PV = VV.markdown.indexOf("\n```", XV),
                tV = VV.markdown.indexOf("\n```", PV + 1);
              if (-1 === XV || -1 === PV || -1 === tV) throw new Error(`Getting started has no "${uV}" section with a code block`);
              const pV = VV.markdown.slice(XV + 31, PV).trim(),
                fV = [...KV(VV.markdown.slice(VV.markdown.indexOf("\n", PV + 1) + 1, tV))].map((VV => {
                  let [XV, PV] = VV;
                  return `## ${XV}\n\n\`\`\`ts\n${PV}\n\`\`\`\n`
                })),
                IV = VV.markdown.slice(VV.markdown.indexOf("\n", tV + 1) + 1);
              return [{
                ...VV,
                markdown: `${VV.markdown.slice(0,XV)}${IV}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${pV}\n\n${fV.join("\n")}`
              }]
            }(XV);
            if ("howTo" === VV.id) {
              const {
                parent: VV,
                guides: PV
              } = function(VV) {
                const [XV, ...PV] = VV.markdown.split(/^(?=## )/m), tV = [XV], pV = [];
                for (const IV of PV) {
                  var fV;
                  const XV = IV.indexOf("\n"),
                    PV = IV.slice(3, XV).trim(),
                    SV = IV.slice(XV + 1);
                  if (!SV.includes("```")) {
                    tV.push(IV);
                    continue
                  }
                  const gV = null !== (fV = dV[PV]) && void 0 !== fV ? fV : {
                    icon: "lightbulb",
                    summary: `How to use ${PV.toLowerCase()} in World Code.`
                  };
                  pV.push({
                    id: `${VV.id}${PV.split(/[^A-Za-z0-9]+/).map((VV=>VV.charAt(0).toUpperCase()+VV.slice(1))).join("")}`,
                    slug: `${VV.slug}-${aV(PV)}`,
                    title: PV,
                    layout: "article",
                    sourceAnchor: (0, EV.p)(PV),
                    markdown: `# ${PV}\n\n${iV(SV)}`,
                    ...gV
                  })
                }
                return {
                  parent: {
                    ...VV,
                    markdown: tV.join(""),
                    childPageIds: pV.map((VV => VV.id))
                  },
                  guides: pV
                }
              }(XV);
              return [VV, ...PV]
            }
            return [XV]
          }))],
          DV = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...vV.filter((VV => void 0 !== VV.sourceAnchor)).map((VV => VV.id))]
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

        function BV(VV) {
          return vV.find((XV => XV.id === VV))
        }
        const QV = new Map;

        function oV(VV) {
          let XV = QV.get(VV.id);
          return XV || (XV = (0, EV.x)(VV.markdown, "changelog" === VV.layout ? 3 : 2), QV.set(VV.id, XV)), XV
        }

        function hV(VV, XV) {
          return oV(VV).sections.some((VV => VV.heading.anchor === XV || VV.blocks.some((VV => "heading" === VV.kind && VV.anchor === XV))))
        }

        function qV(VV) {
          const [XV, ...PV] = VV.replace(/^#/, "").split("-"), tV = vV.find((VV => VV.id === XV));
          if (!tV) return null;
          const pV = PV.length > 0 ? (0, EV.p)(PV.join("-")) : "";
          for (const IV of null !== (fV = tV.childPageIds) && void 0 !== fV ? fV : []) {
            var fV;
            const VV = BV(IV);
            if (VV.sourceAnchor === pV) return {
              page: VV,
              anchor: ""
            };
            if (hV(VV, pV)) return {
              page: VV,
              anchor: pV
            }
          }
          return {
            page: tV,
            anchor: pV
          }
        }
        const GV = {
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

        function JV(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const tV = XV.slug ? `${VV}/${XV.slug}` : VV;
          return PV ? `${tV}#${PV}` : tV
        }
        var NV = PV(6187);
        const RV = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          MV = new Set(["GameApi", "Console", "_TypeOf"]),
          AV = 4;

        function yV(VV) {
          let XV = VV.length;
          for (; XV > 0 && "" === VV[XV - 1].trim();) XV--;
          return VV.slice(0, XV)
        }

        function xV(VV) {
          var XV;
          const PV = yV(VV);
          if (null === (XV = PV.at(-1)) || void 0 === XV || !XV.trimEnd().endsWith("*/")) return {
            lines: PV,
            doc: ""
          };
          const tV = PV.findLastIndex((VV => VV.startsWith("/**")));
          return -1 === tV ? {
            lines: PV,
            doc: ""
          } : {
            lines: yV(PV.slice(0, tV)),
            doc: PV.slice(tV).join("\n")
          }
        }

        function HV(VV) {
          var XV;
          const PV = VV.split("\n"),
            tV = PV.flatMap(((VV, XV) => RV.test(VV) ? [XV] : []));
          let pV = xV(PV.slice(0, null !== (XV = tV[0]) && void 0 !== XV ? XV : PV.length)).doc;
          return tV.map(((VV, XV) => {
            var fV;
            const IV = xV(PV.slice(VV, null !== (fV = tV[XV + 1]) && void 0 !== fV ? fV : PV.length)),
              SV = {
                name: PV[VV].match(RV)[1],
                doc: pV,
                lines: IV.lines
              };
            return pV = IV.doc, SV
          }))
        }

        function mV(VV) {
          var XV;
          const PV = VV.match(/^readonly \[([\s\S]*)\]$/);
          return PV ? null !== (XV = PV[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== XV ? XV : [] : null
        }

        function VX(VV) {
          if (!VV.startsWith("{") || !VV.endsWith("}")) return null;
          const XV = {
              keys: [],
              values: []
            },
            PV = VV => {
              const PV = VV.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              PV && (XV.keys.push(PV[1].startsWith('"') ? PV[1] : `"${PV[1]}"`), XV.values.push(PV[2].trim()))
            };
          let tV = 0,
            pV = "";
          for (const fV of VV.slice(1, -1)) "{[(".includes(fV) ? tV++ : "}])".includes(fV) && tV--, ";" === fV && 0 === tV ? (PV(pV), pV = "") : pV += fV;
          return PV(pV), XV
        }

        function XX(VV) {
          return VV.length > AV ? `\n\t| ${VV.join("\n\t| ")}` : VV.join(" | ")
        }

        function PX(VV, XV) {
          const PV = function(VV, XV) {
            return VV.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((VV, PV) => {
              var tV;
              const pV = null === (tV = XV.get(PV)) || void 0 === tV ? void 0 : tV.object;
              return pV ? XX(pV.values) : VV
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((VV, PV) => {
              var tV, pV;
              const fV = null === (tV = XV.get(PV)) || void 0 === tV || null === (pV = tV.object) || void 0 === pV ? void 0 : pV.values.map(mV);
              return null !== fV && void 0 !== fV && fV.every((VV => null !== VV)) ? XX([...new Set(fV.flat())]) : VV
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((VV, PV) => {
              var tV;
              const pV = null === (tV = XV.get(PV)) || void 0 === tV ? void 0 : tV.members;
              return pV ? XX(pV) : VV
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((VV, PV) => {
              var tV;
              const pV = null === (tV = XV.get(PV)) || void 0 === tV ? void 0 : tV.object;
              return pV ? XX(pV.keys) : VV
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((VV, PV) => {
              var tV, pV;
              return null !== (tV = null === (pV = XV.get(PV)) || void 0 === pV ? void 0 : pV.text) && void 0 !== tV ? tV : VV
            }))
          }(VV.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), XV);
          return [VV.doc, PV].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function tX(VV) {
          const XV = HV(VV),
            PV = function(VV) {
              const XV = new Map,
                PV = VV.find((VV => "_TypeOf" === VV.name));
              let tV = null;
              const pV = () => {
                if (tV) {
                  const VV = tV.lines.join("\n");
                  XV.set(tV.name, {
                    text: VV,
                    members: mV(VV),
                    object: VX(VV)
                  })
                }
              };
              for (const fV of PV.lines.slice(1, -1)) {
                const VV = fV.match(/^\t([\w$]+): (.+)$/);
                VV ? (pV(), tV = {
                  name: VV[1],
                  lines: [VV[2]]
                }) : tV && tV.lines.push(fV.replace(/^\t/, ""))
              }
              return pV(), XV
            }(XV),
            tV = new Map;
          for (const pV of XV) MV.has(pV.name) || tV.has(pV.name) || tV.set(pV.name, PX(pV, PV));
          return tV
        }
        let pX, fX, IX;

        function SX() {
          return fX ??= function(VV) {
            const XV = HV(VV).find((VV => "GameApi" === VV.name)),
              PV = new Map,
              tV = XV.lines;
            for (let fV = 0; fV < tV.length; fV++) {
              var pV;
              if (!tV[fV].trimStart().startsWith("/**")) continue;
              const VV = fV;
              for (; fV < tV.length && !tV[fV].includes("*/");) fV++;
              const XV = null === (pV = tV[fV + 1]) || void 0 === pV ? void 0 : pV.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!XV) continue;
              let IV = null;
              const SV = [];
              let gV = "description",
                jV = !1;
              for (const PV of tV.slice(VV, fV + 1).join("\n").split("\n").map((VV => VV.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const VV = PV.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                VV ? (IV = VV[1].trim(), gV = "deprecation") : PV.startsWith("@") ? (gV = "otherTag", jV = !0) : "" === PV.trim() ? jV || (gV = "description", SV.push(PV)) : "deprecation" !== gV || /^[A-Z]/.test(PV.trim()) ? "otherTag" !== gV && (gV = "description", SV.push(PV)) : IV = `${IV} ${PV.trim()}`.trim()
              }
              PV.set(XV[1], {
                deprecation: IV,
                description: SV.join("\n").trim()
              })
            }
            return PV
          }(NV.default), fX
        }

        function gX() {
          if (!IX) {
            IX = new Map;
            for (const VV of vV) {
              const XV = (0, EV.t)(oV(VV)).flatMap((VV => VV.blocks));
              for (const VV of (0, EV.k)(XV))
                if ("ts" === VV.lang || "typescript" === VV.lang)
                  for (const [XV, PV] of KV(VV.code)) IX.set(XV, PV)
            }
            for (const [VV, XV] of(pX ??= tX(NV.default), pX)) IX.has(VV) || IX.set(VV, XV)
          }
          return IX
        }
        const jX = {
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
        let ZX;

        function cX() {
          if (!ZX) {
            ZX = new Map;
            for (const VV of vV)
              if (rV(VV.layout))
                for (const XV of oV(VV).sections) ZX.has(XV.heading.text) || ZX.set(XV.heading.text, {
                  pageId: VV.id,
                  anchor: XV.heading.anchor
                })
          }
          return ZX
        }

        function bX(VV) {
          const XV = VV.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return XV ? cX().get(XV[1]) : void 0
        }
        var kX = PV(1447);
        const LX = (0, tV.createContext)("/docs"),
          TX = (0, tV.createContext)(null),
          wX = (0, tV.createContext)(!1),
          nX = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function eX(VV) {
          const XV = VV.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return XV ? XV[1] : null
        }

        function sX(VV) {
          let {
            colour: XV
          } = VV;
          return (0, LV.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: XV
            },
            "aria-hidden": "true"
          })
        }

        function YX(VV) {
          const XV = [];
          let PV = 0;
          for (const tV of VV.matchAll(nX)) XV.push(VV.slice(PV, tV.index), (0, LV.jsx)(sX, {
            colour: tV[0]
          }), tV[0]), PV = tV.index + tV[0].length;
          return XV.push(VV.slice(PV)), XV
        }

        function UX(VV) {
          let {
            href: XV,
            children: PV
          } = VV;
          const pV = (0, tV.useContext)(LX);
          if (XV.startsWith("#")) {
            const VV = qV(XV);
            if (VV) return (0, LV.jsx)(IV.c, {
              to: JV(pV, VV.page, VV.anchor),
              children: (0, LV.jsx)(wX.Provider, {
                value: !0,
                children: PV
              })
            })
          }
          return (0, LV.jsx)("a", {
            href: XV,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, LV.jsx)(wX.Provider, {
              value: !0,
              children: PV
            })
          })
        }

        function CX(VV) {
          let {
            code: XV
          } = VV;
          const PV = (0, tV.useContext)(LX);
          if ((0, tV.useContext)(wX)) return (0, LV.jsx)("code", {
            className: "DocsInlineCode",
            children: XV
          });
          if (gX().has(XV)) return (0, LV.jsx)(FX, {
            type: XV
          });
          const pV = bX(XV);
          if (pV) return (0, LV.jsx)(IV.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: JV(PV, BV(pV.pageId), pV.anchor),
            children: XV
          });
          const fV = eX(XV);
          return (0, LV.jsxs)("code", {
            className: "DocsInlineCode",
            children: [fV && (0, LV.jsx)(sX, {
              colour: fV
            }), XV]
          })
        }

        function lX(VV) {
          let {
            text: XV
          } = VV;
          const PV = [];
          let pV = 0;
          for (const tV of XV.matchAll(EV.f)) {
            tV.index > pV && PV.push(...YX(XV.slice(pV, tV.index)));
            const [, VV, fV, IV, SV, gV] = tV;
            VV ? PV.push((0, LV.jsx)(CX, {
              code: (0, EV.l)(VV, fV)
            })) : IV ? PV.push((0, LV.jsx)("strong", {
              children: (0, LV.jsx)(lX, {
                text: IV
              })
            })) : PV.push((0, LV.jsx)(UX, {
              href: gV,
              children: (0, LV.jsx)(lX, {
                text: SV
              })
            })), pV = tV.index + tV[0].length
          }
          return pV < XV.length && PV.push(...YX(XV.slice(pV))), (0, LV.jsx)(LV.Fragment, {
            children: PV.map(((VV, XV) => (0, LV.jsx)(tV.Fragment, {
              children: VV
            }, XV)))
          })
        }
        const EX = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          OX = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function FX(VV) {
          let {
            type: XV
          } = VV;
          const PV = gX(),
            pV = [];
          for (const tV of XV.trim().matchAll(EX)) {
            const [VV, XV, fV, IV, SV] = tV;
            XV ? pV.push((0, LV.jsx)("span", {
              className: "DocsTypeString",
              children: VV
            })) : fV && PV.has(fV) ? pV.push((0, LV.jsx)(dX, {
              name: fV,
              definition: PV.get(fV)
            })) : fV ? pV.push((0, LV.jsx)("span", {
              className: OX.has(fV) ? "DocsTypeKeyword" : "DocsTypeName",
              children: VV
            })) : IV ? pV.push((0, LV.jsx)("span", {
              className: "DocsTypeNumber",
              children: VV
            })) : SV ? pV.push(" ") : pV.push((0, LV.jsx)("span", {
              className: "DocsTypePunctuation",
              children: VV
            }))
          }
          return (0, LV.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: pV.map(((VV, XV) => (0, LV.jsx)(tV.Fragment, {
              children: VV
            }, XV)))
          })
        }
        const KX = 480,
          rX = 6;
        let WX = 0;

        function dX(VV) {
          let {
            name: XV,
            definition: PV
          } = VV;
          const pV = (0, tV.useContext)(LX),
            fV = jX[XV],
            SV = (0, tV.useRef)(null),
            gV = (0, tV.useRef)(null),
            ZV = (0, tV.useRef)(null),
            [cV, bV] = (0, tV.useState)(!1),
            [kV, TV] = (0, tV.useState)(null),
            nV = (0, tV.useRef)(),
            eV = (0, tV.useContext)(TX),
            [sV] = (0, tV.useState)((() => "DocsTypePopover-" + WX++)),
            YV = () => {
              clearTimeout(nV.current), bV(!0)
            },
            UV = () => {
              clearTimeout(nV.current), nV.current = setTimeout((() => {
                bV(!1)
              }), 120)
            };
          return (0, tV.useEffect)((() => {
            if (!cV) return;
            const VV = VV => {
              if ("Escape" === VV.key) {
                var XV, PV;
                if (null !== (XV = gV.current) && void 0 !== XV && XV.contains(document.activeElement)) null === (PV = SV.current) || void 0 === PV || PV.focus();
                bV(!1)
              }
            };
            return document.addEventListener("keydown", VV), () => {
              document.removeEventListener("keydown", VV)
            }
          }), [cV]), (0, tV.useEffect)((() => () => {
            clearTimeout(nV.current)
          }), []), (0, tV.useLayoutEffect)((() => {
            if (!cV || !SV.current || !gV.current) return void TV(null);
            const VV = SV.current.getBoundingClientRect(),
              XV = gV.current.offsetHeight,
              PV = Math.min(KX, window.innerWidth - 32),
              tV = Math.min(Math.max(16, VV.left), window.innerWidth - PV - 16),
              pV = VV.bottom + rX + XV < window.innerHeight;
            TV({
              left: tV,
              top: pV ? VV.bottom + rX : Math.max(16, VV.top - rX - XV)
            })
          }), [cV]), (0, LV.jsxs)(LV.Fragment, {
            children: [(0, LV.jsx)("button", {
              type: "button",
              ref: SV,
              className: "DocsTypeLink",
              "aria-expanded": cV,
              "aria-describedby": cV ? sV : void 0,
              onMouseEnter: YV,
              onMouseLeave: UV,
              onFocus: YV,
              onBlur: UV,
              onKeyDown: VV => {
                "Tab" === VV.key && !VV.shiftKey && ZV.current && (VV.preventDefault(), ZV.current.focus())
              },
              onClick: YV,
              children: XV
            }), cV && (0, jV.createPortal)((0, LV.jsxs)("span", {
              ref: gV,
              id: sV,
              className: "DocsTypePopover",
              role: "tooltip",
              style: kV ? {
                left: kV.left,
                top: kV.top,
                maxWidth: KX
              } : {
                visibility: "hidden"
              },
              onMouseEnter: YV,
              onMouseLeave: UV,
              onFocus: YV,
              onBlur: UV,
              children: [(0, LV.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, LV.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: XV
                }), fV && (0, LV.jsxs)(IV.c, {
                  ref: ZV,
                  className: "DocsTypePopoverLink",
                  to: JV(pV, BV(fV)),
                  onClick: () => {
                    bV(!1)
                  },
                  onKeyDown: VV => {
                    if ("Tab" === VV.key) {
                      var XV;
                      if (VV.preventDefault(), VV.shiftKey || !SV.current || ! function(VV, XV) {
                          const PV = [...document.querySelectorAll(kX.b)],
                            tV = PV.slice(PV.indexOf(VV) + 1).find((VV => VV.getClientRects().length > 0 && !(null !== XV && void 0 !== XV && XV.contains(VV))));
                          return null === tV || void 0 === tV || tV.focus(), void 0 !== tV
                        }(SV.current, gV.current)) null === (XV = SV.current) || void 0 === XV || XV.focus();
                      VV.shiftKey || bV(!1)
                    }
                  },
                  children: [BV(fV).title, (0, LV.jsx)(wV, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, LV.jsx)(lV, {
                lang: "ts",
                code: PV,
                compact: !0
              })]
            }), null !== eV && void 0 !== eV ? eV : document.body)]
          })
        }
        var aX = PV(219),
          iX = PV(6194),
          zX = PV(6201),
          uX = PV(6210);
        const vX = {
          progressBar: {
            wt: 30,
            nt: .075,
            et: 5,
            st: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Yt: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Ct: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            lt: !0,
            scale: 3,
            rotation: 15,
            Et: !1
          },
          gravityBar: {
            wt: 30,
            Ft: .25,
            Kt: 3,
            rt: .8,
            gravity: 1,
            Wt: 1.5,
            dt: 8,
            zt: 4,
            st: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            vt: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Bt: 5,
            Qt: 1200,
            ot: .15,
            ht: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var DX = PV(396),
          BX = PV(2370);

        function QX(VV) {
          return VV.startsWith("fa-")
        }
        const oX = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          hX = {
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

        function qX(VV) {
          return "string" === typeof VV ? "text" : "entityName" in VV || "translationKey" in VV ? "other" : (0, DX.vb)(VV) ? "progressBar" : (0, DX.tb)(VV) ? "keyBinding" : "icon" in VV ? "icon" : "str" in VV && "string" === typeof VV.str ? "text" : "other"
        }
        const GX = [{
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
          JX = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...GX],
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
                options: BX.p
              },
              isRequired: !0
            }, ...GX],
            other: []
          };

        function NX(VV) {
          return "string" === typeof VV ? {
            str: VV
          } : VV
        }

        function RX(VV, XV) {
          let PV = NX(VV);
          for (const tV of XV) PV = PV && "object" === typeof PV ? PV[tV] : void 0;
          return PV
        }

        function MX(VV, XV, PV) {
          const tV = (VV, pV) => {
            var fV;
            const IV = XV[pV],
              SV = {
                ...VV
              };
            if (pV === XV.length - 1) return void 0 === PV ? delete SV[IV] : SV[IV] = PV, SV;
            const gV = tV(null !== (fV = VV[IV]) && void 0 !== fV ? fV : {}, pV + 1);
            return 0 === Object.keys(gV).length ? delete SV[IV] : SV[IV] = gV, SV
          };
          return function(VV) {
            const XV = Object.keys(VV);
            return "string" === typeof VV.str && 1 === XV.length ? VV.str : VV
          }(tV(NX(VV), 0))
        }

        function AX(VV, XV) {
          const PV = qX(VV),
            tV = JX[PV].find((VV => VV.path.join(".") === XV.join("."))),
            pV = null !== tV && void 0 !== tV && tV.isRequired && "other" !== PV ? RX(hX[PV], XV) : void 0;
          return MX(VV, XV, pV)
        }

        function yX(VV) {
          switch (qX(VV)) {
            case "text":
              return String(RX(VV, ["str"]));
            case "icon":
              return String(RX(VV, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(RX(VV,["progress"])))}%`;
            case "keyBinding":
              return String(RX(VV, ["action"]));
            case "other":
              return JSON.stringify(VV)
          }
        }
        const xX = /^[A-Za-z_$][\w$]*$/;

        function HX(VV) {
          if (Array.isArray(VV)) return `[${VV.map(HX).join(", ")}]`;
          if (VV && "object" === typeof VV) {
            const XV = Object.entries(VV).map((VV => {
              let [XV, PV] = VV;
              return `${xX.test(XV)?XV:JSON.stringify(XV)}: ${HX(PV)}`
            }));
            return 0 === XV.length ? "{}" : `{ ${XV.join(", ")} }`
          }
          return JSON.stringify(VV)
        }

        function mX(VV) {
          const XV = VV.map(HX),
            PV = `[${XV.join(", ")}]`;
          return PV.length <= 60 ? PV : `[\n${XV.map((VV=>`    ${VV},`)).join("\n")}\n]`
        }
        const VP = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function XP(VV) {
          let XV = "";
          for (let pV = 0; pV < VV.length; pV++) {
            const fV = VV[pV];
            if ("\\" === fV) {
              var PV;
              const tV = null !== (PV = VV[pV + 1]) && void 0 !== PV ? PV : "";
              XV += "'" === tV ? "'" : fV + tV, pV++
            } else if ('"' === fV) XV += '\\"';
            else {
              var tV;
              XV += null !== (tV = VP[fV]) && void 0 !== tV ? tV : fV
            }
          }
          return `"${XV}"`
        }

        function PP(VV) {
          if ("string" === typeof VV) return !0;
          if (!VV || "object" !== typeof VV || Array.isArray(VV)) return !1;
          const XV = VV;
          return "ProgressBar" === XV.type ? "number" === typeof XV.progress : "StyledKeyBinding" === XV.type ? BX.p.includes(XV.action) : "string" === typeof XV.icon || "string" === typeof XV.str || "string" === typeof XV.entityName || "string" === typeof XV.translationKey
        }

        function tP(VV) {
          let XV;
          try {
            XV = function(VV) {
              let XV = "",
                PV = "",
                tV = 0;
              const pV = () => {
                XV += PV.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), PV = ""
              };
              for (; tV < VV.length;) {
                const fV = VV.slice(tV).search(/["'`]|\/\//);
                if (-1 === fV) {
                  PV += VV.slice(tV);
                  break
                }
                PV += VV.slice(tV, tV + fV);
                const IV = tV + fV,
                  SV = VV[IV];
                if ("/" === SV) {
                  const XV = VV.indexOf("\n", IV);
                  tV = -1 === XV ? VV.length : XV;
                  continue
                }
                if (pV(), "`" === SV) throw new Error("Use quotes rather than template strings.");
                let gV = IV + 1;
                for (; gV < VV.length && VV[gV] !== SV;) gV += "\\" === VV[gV] ? 2 : 1;
                if (gV >= VV.length) throw new Error("A string is missing its closing quote.");
                const jV = VV.slice(IV + 1, gV);
                XV += XP(jV), tV = gV + 1
              }
              return pV(), JSON.parse(XV)
            }(VV.trim())
          } catch (tV) {
            return {
              parts: null,
              error: tV instanceof SyntaxError ? "This isn't a valid array yet." : tV.message
            }
          }
          if (!Array.isArray(XV)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const PV = XV.findIndex((VV => !PP(VV)));
          return -1 !== PV ? {
            parts: null,
            error: `Part ${PV+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: XV,
            error: null
          }
        }
        const pP = 1 / aX.e.clientTicksPerSecond,
          fP = 700,
          IP = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          SP = {
            progressBar: vX.progressBar.Yt,
            timedClick: vX.timedClick.icon,
            gravityBar: vX.gravityBar.icon,
            precisionBar: vX.precisionBar.icon,
            rhythmClick: vX.rhythmClick.icon
          };

        function gP(VV) {
          let {
            type: XV
          } = VV;
          const [PV, pV] = (0, tV.useState)("ready"), [IV, SV] = (0, tV.useState)(1), [gV, jV] = (0, tV.useState)(!0), ZV = (0, tV.useRef)(null), cV = (0, tV.useRef)(null), bV = (0, tV.useRef)(null), kV = (0, tV.useRef)(new Set), TV = (0, tV.useRef)(!1), nV = SP[XV], eV = (0, tV.useMemo)((() => ({
            getState: () => {
              var VV, XV;
              return null !== (VV = null === (XV = bV.current) || void 0 === XV ? void 0 : XV.getState()) && void 0 !== VV ? VV : IP
            },
            onFrame: VV => (kV.current.add(VV), () => {
              kV.current.delete(VV)
            })
          })), []);
          (0, tV.useEffect)((() => {
            const VV = ZV.current,
              XV = cV.current;
            if (!VV || !XV) return;
            const PV = new ResizeObserver((() => {
              SV(VV.clientWidth / Math.max(1, XV.offsetWidth))
            }));
            return PV.observe(VV), () => {
              PV.disconnect()
            }
          }), []), (0, tV.useEffect)((() => {
            var VV;
            if ("playing" !== PV) return;
            let tV = !1;
            const fV = new uX.g[XV](vX[XV], (VV => {
              tV = !0, jV(!1), pV(VV ? "succeeded" : "failed")
            }), (() => {}));
            bV.current = fV;
            let IV = 0,
              SV = performance.now(),
              gV = requestAnimationFrame((function VV(XV) {
                for (IV += Math.min(.25, (XV - SV) / 1e3), SV = XV; IV >= pP && !tV;) IV -= pP, fV.handleTick(pP);
                for (const PV of kV.current) PV();
                tV || (gV = requestAnimationFrame(VV))
              }));
            return null === (VV = ZV.current) || void 0 === VV || VV.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(gV), fV.tearDown(), bV.current = null, TV.current = !1
            }
          }), [PV, XV]), (0, tV.useEffect)((() => {
            if (gV) return;
            const VV = setTimeout((() => {
              jV(!0)
            }), fP);
            return () => {
              clearTimeout(VV)
            }
          }), [gV]);
          const sV = VV => {
            var XV;
            "playing" === PV && TV.current !== VV && (TV.current = VV, null === (XV = bV.current) || void 0 === XV || XV.handleMouseInput(VV))
          };
          return (0, LV.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, LV.jsxs)("div", {
              ref: ZV,
              className: fV()("DocsQteStage", {
                Playing: "playing" === PV
              }),
              tabIndex: "playing" === PV ? 0 : -1,
              role: "playing" === PV ? "button" : void 0,
              "aria-label": "playing" === PV ? `${XV} quick time event: click or press Space` : void 0,
              onPointerDown: VV => {
                0 === VV.button && sV(!0)
              },
              onPointerUp: () => {
                sV(!1)
              },
              onPointerLeave: () => {
                sV(!1)
              },
              onPointerCancel: () => {
                sV(!1)
              },
              onKeyDown: VV => {
                "playing" !== PV || " " !== VV.key && "Enter" !== VV.key || (VV.preventDefault(), sV(!0))
              },
              onKeyUp: VV => {
                "playing" !== PV || " " !== VV.key && "Enter" !== VV.key || sV(!1)
              },
              children: [(0, LV.jsx)("div", {
                ref: cV,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${IV})`
                },
                children: "playing" === PV && (0, LV.jsx)(zX.b.Provider, {
                  value: eV,
                  children: (0, LV.jsx)(iX.c, {
                    qte: {
                      type: XV,
                      parameters: vX[XV]
                    }
                  })
                })
              }), "playing" !== PV && (0, LV.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== PV && (0, LV.jsxs)("div", {
                  className: fV()("DocsQteResult", "succeeded" === PV ? "Succeeded" : "Failed"),
                  children: [(0, LV.jsx)(wV, {
                    name: "succeeded" === PV ? "check" : "cross",
                    isTinted: !0
                  }), (0, LV.jsx)("span", {
                    children: "succeeded" === PV ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, LV.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !gV,
                  onClick: () => {
                    pV("playing")
                  },
                  children: [(0, LV.jsx)(wV, {
                    name: "ready" === PV ? "play" : "replay"
                  }), (0, LV.jsx)("span", {
                    children: "ready" === PV ? `Try ${XV}` : "Play again"
                  })]
                })]
              })]
            }), nV && !QX(nV) && (0, LV.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, LV.jsx)("code", {
                children: nV
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function jP(VV) {
          let {
            level: XV,
            text: PV,
            anchor: tV,
            className: pV
          } = VV;
          const IV = `h${Math.min(XV,6)}`;
          return (0, LV.jsxs)(IV, {
                id: tV,
                className: fV()("DocsHeading", pV),
                children: [(0, LV.jsx)(lX, {
                      text: PV
                    }), (0, LV.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${tV}`,
                        "aria-label": `Link to ${PV.replace(/`/g,"")}`,children:"#"})]})}function ZP(VV){let{items:XV,ordered:PV}=VV;const tV=PV?"ol":"ul";return(0,LV.jsx)(tV,{className:"DocsList",children:XV.map(((VV,XV)=>(0,LV.jsxs)("li",{children:[(0,LV.jsx)(lX,{text:VV.text}),VV.children.length>0&&(0,LV.jsx)(ZP,{items:VV.children,ordered:PV})]},XV)))})}function cP(VV){const XV=VV[0],PV="paragraph"===(null===XV||void 0===XV?void 0:XV.kind)?XV.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(PV)?"warning":/^\*\*(tip|prefer)/.test(PV)?"tip":"note"}function bP(VV){let{block:XV}=VV;switch(XV.kind){case"heading":return(0,LV.jsx)(jP,{level:XV.level,text:XV.text,anchor:XV.anchor});case"paragraph":return(0,LV.jsx)("p",{children:(0,LV.jsx)(lX,{text:XV.text})});case"code":{const VV="ts"===XV.lang?function(VV){const XV=VV.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return XV&&Object.hasOwn(vX,XV[1])?XV[1]:null}(XV.code):null;return(0,LV.jsxs)(LV.Fragment,{children:[(0,LV.jsx)(lV,{code:XV.code,lang:XV.lang}),VV&&(0,LV.jsx)(gP,{type:VV})]})}case"table":return(0,LV.jsx)("div",{className:"DocsTableScroll",children:(0,LV.jsxs)("table",{className:"DocsTable",children:[(0,LV.jsx)("thead",{children:(0,LV.jsx)("tr",{children:XV.header.map(((VV,XV)=>(0,LV.jsx)("th",{children:(0,LV.jsx)(lX,{text:VV})},XV)))})}),(0,LV.jsx)("tbody",{children:XV.rows.map(((VV,XV)=>(0,LV.jsx)("tr",{children:VV.map(((VV,XV)=>(0,LV.jsx)("td",{children:(0,LV.jsx)(lX,{text:VV})},XV)))},XV)))})]})});case"list":return(0,LV.jsx)(ZP,{items:XV.items,ordered:XV.ordered});case"quote":return(0,LV.jsx)("aside",{className:fV()("DocsCallout",cP(XV.blocks)),children:(0,LV.jsx)(kP,{blocks:XV.blocks})});case"rule":return(0,LV.jsx)("hr",{className:"DocsRule"})}}function kP(VV){let{blocks:XV}=VV;return(0,LV.jsx)(LV.Fragment,{children:XV.map(((VV,XV)=>(0,LV.jsx)(bP,{block:VV},XV)))})}var LP=PV(6167),TP=PV(6174);function wP(VV){return"blocks"===VV||"items"===VV}const nP=new Map;function eP(VV){let XV=nP.get(VV);return XV||(XV=function(VV){const XV={entries:[],legend:[],notes:[],examples:[]};let PV=!1;for(const fV of VV.split(/\r?\n/).slice(1)){if(fV.startsWith("#")){const VV=fV.replace(/^# ?/,""),tV=VV.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);tV?XV.legend.push({code:tV[1],meaning:tV[2],usage:tV[3].trim()}):/^Examples:/.test(VV.trim())?PV=!0:PV&&VV.trim()?XV.examples.push(VV.trim()):VV.trim()&&!/^\s/.test(VV)&&XV.notes.push(VV.trim());continue}const VV=fV.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var tV,pV;VV&&XV.entries.push({name:VV[1],variants:null!==(tV=null===(pV=VV[2])||void 0===pV?void 0:pV.split(","))&&void 0!==tV?tV:[]})}return XV}("blocks"===VV?LP:TP),nP.set(VV,XV)),XV}function sP(VV){let{className:XV,value:PV,placeholder:tV,label:pV,onChange:fV,count:IV,children:SV}=VV;return(0,LV.jsxs)("div",{className:XV,children:[(0,LV.jsx)(wV,{name:"magnifying-glass"}),(0,LV.jsx)("input",{type:"search",value:PV,placeholder:tV,"aria-label":pV,onChange:VV=>{fV(VV.target.value)}}),SV,IV&&(0,LV.jsxs)("span",{className:"DocsFilterCount",children:[IV.visible," of ",IV.total]})]})}var YP=PV(1596);function UP(VV){const XV=VV.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return XV?XV[2]:null}function CP(VV){return"paragraph"===VV.kind&&""===VV.text.trim()}function lP(VV){const XV={name:VV.heading.text,description:[],params:[],returns:null};let PV="description";for(const pV of VV.blocks)if(!CP(pV))if("heading"===pV.kind&&/^Parameters:?$/.test(pV.text))PV="params";else if("heading"===pV.kind&&/^Returns:?$/.test(pV.text))PV="returns",XV.returns={type:"",description:[]};else if("params"!==PV||"table"!==pV.kind){if("returns"===PV&&"paragraph"===pV.kind&&""===XV.returns.type){const VV=UP(pV.text);if(null!==VV){XV.returns.type=VV.replaceAll("\\|","|");continue}}"returns"===PV?XV.returns.description.push(pV):XV.description.push(pV)}else for(const[VV,PV,fV]of pV.rows){var tV;XV.params.push({name:VV,type:null!==(tV=UP(PV))&&void 0!==tV?tV:PV,description:null!==fV&&void 0!==fV?fV:""})}return XV}const EP=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function OP(VV){return VV.filter((VV=>!CP(VV)))}const FP=/^[\w][\w .'&!:()-]*$/,KP=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function rP(VV){var XV;if("code"===VV.kind&&"text"===VV.lang){const XV=VV.code.split("\n").map((VV=>VV.trim())).filter(Boolean);return XV.length>0&&XV.every((VV=>FP.test(VV)))?XV.map((VV=>({name:VV}))):null}return"paragraph"===VV.kind&&KP.test(VV.text.trim())?[...VV.text.matchAll(/`([ ^ `]+)` / g)].flatMap((VV => VV[1].split(/,\s*/).map((VV => ({
                              name: VV.trim()
                            }))))): "table" === VV.kind && null !== (XV = VV.header[0]) && void 0 !== XV && XV.startsWith("Song") ? VV.rows.map((VV => {
                              let [XV, PV] = VV;
                              return {
                                name: XV.replace(/`/g, ""),
                                caption: PV
                              }
                            })) : null
                          }

                          function WP(VV) {
                            const XV = [];
                            for (const PV of VV) {
                              const VV = rP(PV),
                                tV = XV.at(-1),
                                pV = "table" === PV.kind;
                              VV ? "names" === (null === tV || void 0 === tV ? void 0 : tV.kind) && tV.isSongs === pV ? tV.names.push(...VV) : XV.push({
                                kind: "names",
                                names: VV,
                                isSongs: pV
                              }) : XV.push({
                                kind: "block",
                                block: PV
                              })
                            }
                            return XV
                          }
                          const dP = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function aP(VV, XV) {
                            return `${dP[VV]}-${(0,EV.p)(XV)}`
                          }
                          const iP = new WeakMap;

                          function zP(VV, XV, PV) {
                            let tV = iP.get(XV);
                            if (!tV) {
                              tV = new Map;
                              const PV = new Set;
                              for (const pV of (0, EV.t)(XV)) {
                                const XV = WP(OP(pV.blocks)).map((XV => {
                                  if ("block" === XV.kind) return XV;
                                  return {
                                    kind: "names",
                                    names: XV.names.map((XV => {
                                      var tV, fV;
                                      const IV = aP(VV, XV.name);
                                      let SV = IV;
                                      for (let VV = 2; PV.has(SV); VV++) SV = `${IV}-${VV}`;
                                      return PV.add(SV), {
                                        ...XV,
                                        anchor: SV,
                                        heading: null !== (tV = null === (fV = pV.heading) || void 0 === fV ? void 0 : fV.text) && void 0 !== tV ? tV : ""
                                      }
                                    })),
                                    isSongs: XV.isSongs
                                  }
                                }));
                                tV.set(pV.blocks, XV)
                              }
                              iP.set(XV, tV)
                            }
                            const pV = tV.get(PV);
                            if (!pV) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return pV
                          }
                          const uP = "/textures/docs/skinPreviews",
                            vP = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var DP = PV(3320),
                            BP = PV(3333);

                          function QP(VV) {
                            return Object.hasOwn(DP.f, VV) ? DP.f[VV] : null
                          }
                          const oP = {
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
                            blendMode: BP.g.Standard
                          };

                          function hP(VV, XV, PV) {
                            return XV + (PV - XV) * VV()
                          }

                          function qP(VV, XV, PV) {
                            return VV + (XV - VV) * PV
                          }

                          function GP(VV) {
                            return VV.length > 0 && "timeFraction" in VV[0]
                          }

                          function JP(VV, XV) {
                            if (0 === VV.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!GP(VV.colorGradients)) {
                              const PV = VV.colorGradients,
                                {
                                  color: tV
                                } = PV[Math.floor(XV() * PV.length) % PV.length];
                              return [{
                                at: 0,
                                colour: [tV[0] / 255, tV[1] / 255, tV[2] / 255, 1]
                              }]
                            }
                            return [...VV.colorGradients].sort(((VV, XV) => VV.timeFraction - XV.timeFraction)).map((VV => {
                              var PV, tV, pV;
                              const fV = VV.minColor,
                                IV = null !== (PV = VV.maxColor) && void 0 !== PV ? PV : fV,
                                SV = XV(),
                                gV = [qP(fV[0], IV[0], SV) / 255, qP(fV[1], IV[1], SV) / 255, qP(fV[2], IV[2], SV) / 255, qP(null !== (tV = fV[3]) && void 0 !== tV ? tV : 1, null !== (pV = IV[3]) && void 0 !== pV ? pV : 1, SV)];
                              return {
                                at: VV.timeFraction,
                                colour: gV
                              }
                            }))
                          }

                          function NP(VV, XV, PV, tV) {
                            const pV = hP(tV, VV.minEmitPower, VV.maxEmitPower),
                              fV = XV => hP(tV, Math.min(VV.dir1[XV], VV.dir2[XV]), Math.max(VV.dir1[XV], VV.dir2[XV])) * pV,
                              IV = [...VV.velocityGradients].sort(((VV, XV) => VV.timeFraction - XV.timeFraction)).map((VV => ({
                                at: VV.timeFraction,
                                factor: hP(tV, VV.factor, VV.factor2)
                              })));
                            return {
                              pos: [hP(tV, XV[0], PV[0]), hP(tV, XV[1], PV[1]), hP(tV, XV[2], PV[2])],
                              dir: [fV(0), fV(1), fV(2)],
                              age: 0,
                              life: hP(tV, VV.minLifeTime, VV.maxLifeTime),
                              size: hP(tV, VV.minSize, VV.maxSize),
                              colours: JP(VV, tV),
                              velocityFactors: IV
                            }
                          }

                          function RP(VV, XV, PV, tV) {
                            if (XV < VV[0].at) return PV(Math.min(1, VV.length - 1));
                            for (let pV = 0; pV < VV.length - 1; pV++)
                              if (XV <= VV[pV + 1].at) {
                                const fV = VV[pV + 1].at - VV[pV].at;
                                return tV(PV(pV), PV(pV + 1), fV > 0 ? (XV - VV[pV].at) / fV : 1)
                              } return PV(VV.length - 1)
                          }

                          function MP(VV) {
                            return RP(VV.colours, VV.age / VV.life, (XV => VV.colours[XV].colour), ((VV, XV, PV) => [qP(VV[0], XV[0], PV), qP(VV[1], XV[1], PV), qP(VV[2], XV[2], PV), qP(VV[3], XV[3], PV)]))
                          }

                          function AP(VV, XV, PV) {
                            if (VV.age += PV, VV.age >= VV.life) return !1;
                            const tV = function(VV) {
                              return 0 === VV.velocityFactors.length ? 1 : RP(VV.velocityFactors, VV.age / VV.life, (XV => VV.velocityFactors[XV].factor), qP)
                            }(VV) * PV;
                            for (let fV = 0; fV < 3; fV++) {
                              var pV;
                              VV.pos[fV] += VV.dir[fV] * tV, VV.dir[fV] += (null !== (pV = XV[fV]) && void 0 !== pV ? pV : 0) * PV
                            }
                            return !0
                          }

                          function yP(VV) {
                            return String(Math.round(1e6 * VV) / 1e6)
                          }

                          function xP(VV) {
                            return `[${VV.map(yP).join(", ")}]`
                          }

                          function HP(VV, XV) {
                            const PV = `${XV}    `;
                            return `[\n${(GP(VV)?VV.map((VV=>{const XV=[`${PV}    timeFraction: ${yP(VV.timeFraction)},`,`${PV}    minColor: ${xP(VV.minColor)},`];return VV.maxColor&&XV.push(`${PV}    maxColor: ${xP(VV.maxColor)},`),`${PV}{\n${XV.join("\n")}\n${PV}},`})):VV.map((VV=>`
                            $ {
                              PV
                            } {
                              color: $ {
                                xP(VV.color)
                              }
                            }, `))).join("\n")}\n${XV}]`
                          }
                          const mP = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Vt = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Xt = .6;

                          function Pt(VV, XV) {
                            return `${XV?"song":"sound"}:${VV}`
                          }
                          let tt = {
                              track: null,
                              volume: Xt
                            },
                            pt = null,
                            ft = 0,
                            It = 0;
                          const St = new Set;

                          function gt(VV) {
                            tt = {
                              ...tt,
                              ...VV
                            }, St.forEach((VV => {
                              VV()
                            }))
                          }

                          function jt(VV) {
                            tt.track && gt({
                              track: {
                                ...tt.track,
                                ...VV
                              }
                            })
                          }

                          function Zt(VV) {
                            const [XV, PV] = (0, tV.useState)((() => VV(tt))), pV = (0, tV.useRef)(VV);
                            return pV.current = VV, (0, tV.useEffect)((() => {
                              const VV = () => {
                                PV((() => pV.current(tt)))
                              };
                              return St.add(VV), VV(), () => {
                                St.delete(VV)
                              }
                            }), []), XV
                          }

                          function ct() {
                            ft++;
                            const VV = pt;
                            pt = null, null === VV || void 0 === VV || VV.stop()
                          }

                          function bt(VV, XV) {
                            let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            ct();
                            const pV = ft,
                              {
                                track: fV
                              } = tt,
                              IV = fV && fV.name === VV && fV.isSong === XV ? fV.duration : 0;
                            It = tV, gt({
                              track: {
                                name: VV,
                                isSong: XV,
                                status: "loading",
                                duration: IV
                              }
                            }), Promise.all([PV.e(268), PV.e(300)]).then((() => PV(43135))).then((PV => {
                              let {
                                playDocsSound: fV
                              } = PV;
                              pV === ft && (pt = fV(VV, XV, tt.volume, tV, {
                                onPlay: VV => {
                                  pV === ft && jt({
                                    status: "playing",
                                    duration: VV
                                  })
                                },
                                onEnd: VV => {
                                  var XV, PV;
                                  pV === ft && (pt = null, VV ? gt({
                                    track: null
                                  }) : (It = null !== (XV = null === (PV = tt.track) || void 0 === PV ? void 0 : PV.duration) && void 0 !== XV ? XV : 0, jt({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((XV => {
                              console.error(`Could not play docs sound ${VV}`, XV), pV === ft && gt({
                                track: null
                              })
                            }))
                          }

                          function kt() {
                            const {
                              track: VV
                            } = tt;
                            if (!VV) return;
                            if ("playing" === VV.status && pt) return It = pt.jU(), pt.pause(), void jt({
                              status: "paused"
                            });
                            if ("loading" === VV.status) return ct(), void jt({
                              status: "paused"
                            });
                            if (pt) return void pt.resume();
                            const XV = VV.duration > 0 && It >= VV.duration - .05;
                            bt(VV.name, VV.isSong, XV ? 0 : It)
                          }

                          function Lt() {
                            var VV;
                            return pt && "playing" === (null === (VV = tt.track) || void 0 === VV ? void 0 : VV.status) ? pt.jU() : It
                          }

                          function Tt(VV) {
                            var XV;
                            null === (XV = pt) || void 0 === XV || XV.setVolume(VV), gt({
                              volume: VV
                            })
                          }

                          function wt() {
                            ct(), It = 0, gt({
                              track: null
                            })
                          }
                          const nt = (0, tV.createContext)(null);
                          let et = null;

                          function st() {
                            const [VV, XV] = (0, tV.useState)(null);
                            return (0, tV.useEffect)((() => {
                              let VV = !1;
                              return et ??= Promise.all([PV.e(89), PV.e(93), PV.e(90), PV.e(91), PV.e(92), PV.e(219), PV.e(38), PV.e(273)]).then((() => PV(43132))), et.then((PV => {
                                VV || XV(PV)
                              }), (VV => {
                                console.error("Could not load the docs gallery's textures", VV), et = null
                              })), () => {
                                VV = !0
                              }
                            }), []), VV
                          }
                          const Yt = 24,
                            Ut = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Ct(VV, XV) {
                            const PV = "skins" === VV ? function(VV, XV) {
                              const PV = vP.find((XV => VV.startsWith(XV.heading)));
                              return PV ? function(VV, XV) {
                                return `${VV}-${XV}`
                              }(PV.prefix, XV) : null
                            }(XV.heading, XV.name) : null;
                            return null === PV ? null : `${uP}/${PV}.webp`
                          }

                          function lt(VV) {
                            let {
                              kind: XV,
                              entry: PV,
                              assets: pV,
                              renderedUrl: IV
                            } = VV;
                            const {
                              name: SV
                            } = PV, [gV, jV] = (0, tV.useState)(!1);
                            if ("icons" === XV && QX(SV)) return (0, LV.jsx)(YP.e, {
                              className: "DocsTileIcon",
                              name: SV
                            });
                            let ZV = null;
                            var cV;
                            if ("icons" === XV) ZV = null !== (cV = null === pV || void 0 === pV ? void 0 : pV.getIngameIconUrl(SV)) && void 0 !== cV ? cV : null;
                            else if ("particles" === XV) {
                              var bV, kV, TV;
                              ZV = null !== (bV = null === pV || void 0 === pV ? void 0 : pV.getParticleTextureUrl(null !== (kV = null === (TV = QP(SV)) || void 0 === TV ? void 0 : TV.texture) && void 0 !== kV ? kV : SV)) && void 0 !== bV ? bV : null
                            } else "skins" === XV && (ZV = null !== IV && void 0 !== IV ? IV : Ut.test(SV) ? `/textures/charSkins/previews/${SV}_preview.png` : null);
                            return !ZV || gV ? (0, LV.jsx)(wV, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === XV ? "person" : "image"
                            }) : (0, LV.jsx)("img", {
                              className: fV()("DocsTileImage", {
                                Pixelated: "skins" !== XV
                              }),
                              src: ZV,
                              srcSet: ZV === IV ? `${ZV} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${ZV}`), jV(!0)
                              }
                            })
                          }

                          function Et(VV) {
                            let {
                              entry: XV,
                              isSong: PV
                            } = VV;
                            const tV = Zt((VV => {
                                let {
                                  track: tV
                                } = VV;
                                return (null === tV || void 0 === tV ? void 0 : tV.name) === XV.name && tV.isSong === PV ? tV.status : null
                              })),
                              pV = null !== tV && "paused" !== tV;
                            return (0, LV.jsxs)("button", {
                              type: "button",
                              id: XV.anchor,
                              className: fV()("DocsSoundTile", {
                                Playing: pV
                              }),
                              "data-docs-track": Pt(XV.name, PV),
                              "aria-label": pV ? `Pause ${XV.name}` : `Play ${XV.name}`,
                              onClick: () => {
                                null !== tV ? kt() : bt(XV.name, PV)
                              },
                              children: [(0, LV.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, LV.jsx)(wV, {
                                  name: pV ? "pause" : "play"
                                })
                              }), (0, LV.jsx)("code", {
                                className: "DocsSoundName",
                                children: XV.name
                              }), XV.caption && (0, LV.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: XV.caption
                              })]
                            })
                          }

                          function Ot(VV) {
                            let {
                              kind: XV,
                              names: PV,
                              isSongs: pV
                            } = VV;
                            const IV = st(),
                              [SV, gV] = eV(),
                              jV = !1 === (null === SV || void 0 === SV ? void 0 : SV.failed) ? SV.text : null,
                              ZV = (0, tV.useContext)(nt),
                              [cV, bV] = (0, tV.useState)(""),
                              kV = cV.trim().toLowerCase(),
                              TV = kV ? PV.filter((VV => VV.name.toLowerCase().includes(kV))) : PV;
                            return (0, LV.jsxs)("div", {
                              className: "DocsGallery",
                              children: [PV.length > Yt && (0, LV.jsx)(sP, {
                                className: "DocsGalleryFilter",
                                value: cV,
                                placeholder: `Filter ${PV.length} names\u2026`,
                                label: "Filter names",
                                onChange: bV,
                                count: kV ? {
                                  visible: TV.length,
                                  total: PV.length
                                } : null
                              }), (0, LV.jsx)("div", {
                                className: fV()("DocsGalleryGrid", `Kind-${XV}`, {
                                  Songs: pV
                                }),
                                children: TV.map((VV => {
                                  if ("sounds" === XV) return (0, LV.jsx)(Et, {
                                    entry: VV,
                                    isSong: pV
                                  }, VV.anchor);
                                  if (ZV && "particles" === XV && QP(VV.name)) return (0, LV.jsxs)("button", {
                                    type: "button",
                                    id: VV.anchor,
                                    className: fV()("DocsTile Previewable", {
                                      Copied: jV === VV.name
                                    }),
                                    title: `Play "${VV.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      ZV(VV.name), gV(VV.name)
                                    },
                                    children: [(0, LV.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, LV.jsx)(lt, {
                                        kind: XV,
                                        entry: VV,
                                        assets: IV,
                                        renderedUrl: null
                                      }), (0, LV.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, LV.jsx)(wV, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, LV.jsx)("span", {
                                      className: "DocsTileName",
                                      children: jV === VV.name ? "Copied!" : VV.name
                                    })]
                                  }, VV.anchor);
                                  const PV = Ct(XV, VV);
                                  return (0, LV.jsxs)("button", {
                                    type: "button",
                                    id: VV.anchor,
                                    className: fV()("DocsTile", {
                                      Copied: jV === VV.name
                                    }),
                                    title: `Copy "${VV.name}"`,
                                    onClick: () => {
                                      gV(VV.name)
                                    },
                                    children: [(0, LV.jsx)("span", {
                                      className: fV()("DocsTilePreview", {
                                        Rendered: null !== PV
                                      }),
                                      children: (0, LV.jsx)(lt, {
                                        kind: XV,
                                        entry: VV,
                                        assets: IV,
                                        renderedUrl: PV
                                      })
                                    }), (0, LV.jsx)("span", {
                                      className: "DocsTileName",
                                      children: jV === VV.name ? "Copied!" : VV.name
                                    })]
                                  }, VV.anchor)
                                }))
                              })]
                            })
                          }

                          function Ft(VV) {
                            let {
                              kind: XV,
                              content: PV,
                              blocks: tV
                            } = VV;
                            return (0, LV.jsx)(LV.Fragment, {
                              children: zP(XV, PV, tV).map(((VV, PV) => "block" === VV.kind ? (0, LV.jsx)(bP, {
                                block: VV.block
                              }, PV) : (0, LV.jsx)(Ot, {
                                kind: XV,
                                names: VV.names,
                                isSongs: VV.isSongs
                              }, PV)))
                            })
                          }
                          const Kt = [{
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

                          function rt(VV) {
                            let {
                              cards: XV = Kt,
                              label: PV = "Start here"
                            } = VV;
                            const pV = (0, tV.useContext)(LX);
                            return (0, LV.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": PV,
                              children: XV.map((VV => {
                                let {
                                  pageId: XV,
                                  countNoun: PV
                                } = VV;
                                const tV = BV(XV);
                                return (0, LV.jsxs)(IV.c, {
                                  to: JV(pV, tV),
                                  className: "DocsLandingCard",
                                  children: [(0, LV.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, LV.jsx)(wV, {
                                      name: tV.icon
                                    })
                                  }), (0, LV.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: tV.title
                                  }), (0, LV.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: tV.summary
                                  }), PV && (0, LV.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [oV(tV).sections.length, " ", PV]
                                  })]
                                }, XV)
                              }))
                            })
                          }
                          const Wt = 240;

                          function dt(VV) {
                            let {
                              faces: XV
                            } = VV;
                            return (0, LV.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, LV.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${XV.top}")`
                                }
                              }), (0, LV.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${XV.left}")`
                                }
                              }), (0, LV.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${XV.right}")`
                                }
                              })]
                            })
                          }

                          function it(VV) {
                            let {
                              src: XV
                            } = VV;
                            const [PV, pV] = (0, tV.useState)(!1);
                            return PV ? null : (0, LV.jsx)("img", {
                              src: XV,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${XV}`), pV(!0)
                              }
                            })
                          }

                          function zt(VV) {
                            let {
                              kind: XV
                            } = VV;
                            const PV = eP(XV),
                              pV = st(),
                              IV = (0, SV.s)(),
                              [gV, jV] = (0, tV.useState)(""),
                              [ZV, cV] = (0, tV.useState)(null),
                              [bV, kV] = (0, tV.useState)(Wt),
                              [TV, nV] = (0, tV.useState)(null),
                              eV = (0, tV.useRef)(null),
                              YV = gV.trim().toLowerCase();
                            (0, tV.useEffect)((() => {
                              const VV = (0, EV.m)(IV.hash),
                                tV = PV.entries.find((PV => aP(XV, PV.name) === VV));
                              if (tV) eV.current = tV.name, jV(tV.name), cV(null), nV(tV.name);
                              else if (null !== eV.current) {
                                const VV = eV.current;
                                eV.current = null, jV((XV => XV === VV ? "" : XV)), nV(null)
                              }
                            }), [PV, XV, IV.hash, IV.key]), (0, tV.useEffect)((() => {
                              var VV;
                              null !== TV && (null === (VV = document.getElementById(aP(XV, TV))) || void 0 === VV || VV.scrollIntoView({
                                block: "center"
                              }))
                            }), [XV, TV]);
                            const UV = PV.entries.filter((VV => (!YV || VV.name.toLowerCase().includes(YV)) && (!ZV || VV.variants.includes(ZV))));
                            return (0, LV.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [PV.notes.length > 0 && (0, LV.jsx)("div", {
                                className: "DocsProse",
                                children: PV.notes.map((VV => (0, LV.jsx)("p", {
                                  children: VV
                                }, VV)))
                              }), PV.legend.length > 0 && (0, LV.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, LV.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, LV.jsx)("thead", {
                                    children: (0, LV.jsxs)("tr", {
                                      children: [(0, LV.jsx)("th", {
                                        children: "Code"
                                      }), (0, LV.jsx)("th", {
                                        children: "Variant"
                                      }), (0, LV.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, LV.jsx)("tbody", {
                                    children: PV.legend.map((VV => (0, LV.jsxs)("tr", {
                                      children: [(0, LV.jsx)("td", {
                                        children: (0, LV.jsx)("button", {
                                          type: "button",
                                          className: fV()("DocsVariantChip", {
                                            Active: ZV === VV.code
                                          }),
                                          "aria-pressed": ZV === VV.code,
                                          title: `Show only ${XV} with ${VV.meaning} variants`,
                                          onClick: () => {
                                            cV(ZV === VV.code ? null : VV.code)
                                          },
                                          children: VV.code
                                        })
                                      }), (0, LV.jsx)("td", {
                                        children: VV.meaning
                                      }), (0, LV.jsx)("td", {
                                        children: (0, LV.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: VV.usage
                                        })
                                      })]
                                    }, VV.code)))
                                  })]
                                })
                              }), PV.examples.length > 0 && (0, LV.jsx)(lV, {
                                lang: "text",
                                code: PV.examples.join("\n")
                              }), (0, LV.jsx)(sP, {
                                className: "DocsFilterBar",
                                value: gV,
                                placeholder: `Search ${PV.entries.length} ${XV}\u2026`,
                                label: `Search ${XV}`,
                                onChange: VV => {
                                  jV(VV), kV(Wt)
                                },
                                count: YV || ZV ? {
                                  visible: UV.length,
                                  total: PV.entries.length
                                } : null,
                                children: ZV && (0, LV.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    cV(null)
                                  },
                                  children: [ZV, " ", (0, LV.jsx)(wV, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, LV.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: UV.slice(0, bV).map((VV => {
                                  const PV = "blocks" === XV ? null === pV || void 0 === pV ? void 0 : pV.getBlockFaces(VV.name) : null,
                                    tV = pV && !PV ? pV.getItemTextureUrl(VV.name) : null;
                                  return (0, LV.jsxs)("div", {
                                    id: aP(XV, VV.name),
                                    className: fV()("DocsCatalogueTile", {
                                      Linked: VV.name === TV
                                    }),
                                    children: [(0, LV.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [PV && (0, LV.jsx)(dt, {
                                        faces: PV
                                      }), tV && (0, LV.jsx)(it, {
                                        src: tV
                                      })]
                                    }), (0, LV.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: VV.name
                                    }), VV.variants.length > 0 && (0, LV.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: VV.variants.map((VV => (0, LV.jsx)("span", {
                                        children: VV
                                      }, VV)))
                                    }), (0, LV.jsx)(sV, {
                                      text: VV.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, VV.name)
                                }))
                              }), UV.length > bV && (0, LV.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  kV(UV.length)
                                },
                                children: ["Show all ", UV.length]
                              }), 0 === UV.length && (0, LV.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", XV, " match."]
                              })]
                            })
                          }
                          var ut = PV(6264),
                            vt = PV(1900);
                          const Dt = .95 * ut.b;

                          function Bt(VV) {
                            return /^\s*```/.test(VV)
                          }

                          function Qt(VV, XV) {
                            const PV = [
                              []
                            ];
                            let tV = !1;
                            for (const pV of VV.split("\n")) !tV && XV(pV) && PV.at(-1).length > 0 && PV.push([]), Bt(pV) && (tV = !tV), PV.at(-1).push(pV);
                            return PV.map((VV => VV.join("\n").trim())).filter(Boolean)
                          }

                          function ot(VV, XV) {
                            const PV = `${"#".repeat(XV)} `,
                              tV = [];
                            let pV = !1;
                            for (const fV of VV.split("\n")) Bt(fV) ? pV = !pV : !pV && fV.startsWith(PV) && tV.push(fV.slice(PV.length).trim());
                            return tV
                          }

                          function ht(VV) {
                            return VV.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class qt {
                            constructor(VV, XV) {
                              this.origin = XV, this.pages = void 0, this.partPaths = new Map;
                              const PV = VV.map((VV => {
                                const XV = XV => this.resolveLinks(VV, XV).length,
                                  PV = function(VV, XV) {
                                    const PV = VV.map((VV => XV(VV.markdown) + 2)),
                                      tV = PV.reduce(((VV, XV) => VV + XV), 0),
                                      pV = tV / Math.ceil(tV / Dt),
                                      fV = [];
                                    let IV = 0;
                                    return VV.forEach(((VV, XV) => {
                                      const tV = PV[XV];
                                      (0 === fV.length || IV + tV > Dt || IV + tV / 2 > pV) && (fV.push([]), IV = 0), fV.at(-1).push(VV), IV += tV
                                    })), fV
                                  }(function(VV, XV) {
                                    return Qt(VV, (VV => VV.startsWith("## "))).flatMap((VV => {
                                      var PV;
                                      const tV = null !== (PV = ot(VV, 2)[0]) && void 0 !== PV ? PV : "";
                                      if (XV(VV) <= Dt) return [{
                                        markdown: VV,
                                        section: tV
                                      }];
                                      let pV = !1,
                                        fV = "";
                                      return Qt(VV, (VV => {
                                        const XV = pV && "" !== VV.trim();
                                        return pV = "" === VV.trim(), XV
                                      })).map((VV => {
                                        var XV;
                                        const PV = ot(VV, 3),
                                          pV = VV.startsWith("### ") ? PV[0] : fV;
                                        return fV = null !== (XV = PV.at(-1)) && void 0 !== XV ? XV : fV, {
                                          markdown: VV,
                                          section: tV || pV
                                        }
                                      }))
                                    }))
                                  }(ht(VV), XV), XV);
                                return {
                                  page: VV,
                                  groups: PV.length > 1 ? PV : []
                                }
                              }));
                              for (const {
                                  page: tV,
                                  groups: pV
                                }
                                of PV) pV.forEach(((VV, XV) => {
                                const PV = (0, ut.u)(tV.slug, XV);
                                for (const pV of VV.flatMap((VV => [...ot(VV.markdown, 2), ...ot(VV.markdown, 3)]))) {
                                  const VV = `${tV.id}#${(0,EV.p)(pV)}`;
                                  this.partPaths.has(VV) || this.partPaths.set(VV, PV)
                                }
                              }));
                              this.pages = PV.map((VV => {
                                let {
                                  page: XV,
                                  groups: PV
                                } = VV;
                                return {
                                  page: XV,
                                  path: (0, ut.q)(XV.slug),
                                  markdown: `# ${XV.title}\n\n${this.resolveLinks(XV,ht(XV))}\n`,
                                  parts: PV.map(((VV, tV) => this.renderPart(XV, VV, tV, PV.length)))
                                }
                              }))
                            }
                            url(VV) {
                              return `${this.origin}${VV}`
                            }
                            getPage(VV) {
                              return this.pages.find((XV => XV.page.id === VV))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((VV => (VV.parts.length > 0 ? VV.parts : [{
                                path: VV.path,
                                label: "",
                                markdown: VV.markdown
                              }]).filter((VV => VV.markdown.length > ut.b))))
                            }
                            markdownUrl(VV, XV) {
                              const PV = XV && this.partPaths.get(`${VV.id}#${XV}`) || (0, ut.q)(VV.slug);
                              return this.url(XV ? `${PV}#${XV}` : PV)
                            }
                            resolveLinks(VV, XV) {
                              return XV.replace(/\]\((#[^)]+)\)/g, ((XV, PV) => {
                                var tV;
                                const pV = null !== (tV = qV(PV)) && void 0 !== tV ? tV : this.samePageTarget(VV, PV);
                                return pV ? `](${this.markdownUrl(pV.page,pV.anchor)})` : XV
                              }))
                            }
                            samePageTarget(VV, XV) {
                              const PV = (0, EV.p)(XV.slice(1));
                              return hV(VV, PV) ? {
                                page: VV,
                                anchor: PV
                              } : null
                            }
                            renderPart(VV, XV, PV, tV) {
                              const pV = function(VV) {
                                  const XV = VV.map((VV => VV.section)).filter(Boolean);
                                  if (0 === XV.length) return "";
                                  const PV = XV[0],
                                    tV = XV.at(-1);
                                  return PV === tV ? PV : `${PV} to ${tV}`
                                }(XV),
                                fV = XV.map((VV => VV.markdown)).join("\n\n"),
                                IV = pV ? `It covers ${pV}. ` : "",
                                SV = `Part ${PV+1} of ${tV} of [${VV.title}](${this.url((0,ut.q)(VV.slug))}). ${IV}[llms.txt](${this.url(ut.g)}) lists every part.`;
                              return {
                                path: (0, ut.u)(VV.slug, PV),
                                label: pV,
                                markdown: `# ${VV.title}, part ${PV+1} of ${tV}\n\n${SV}\n\n${this.resolveLinks(VV,fV)}\n`
                              }
                            }
                            llmsTxt(VV) {
                              const XV = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Gt(ut.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const PV of DV) {
                                XV.push("", `## ${PV.title}`, "");
                                for (const VV of PV.pageIds) {
                                  const PV = this.getPage(VV),
                                    {
                                      page: tV,
                                      parts: pV
                                    } = PV,
                                    fV = `About ${Gt(PV.markdown.length)} tokens${pV.length>0?`, in ${pV.length} parts:`:"."}`;
                                  XV.push(`- [${tV.title}](${this.url(PV.path)}): ${tV.summary} ${fV}`), pV.forEach(((VV, PV) => {
                                    XV.push(`  - [Part ${PV+1}${VV.label?`: ${VV.label}`:""}](${this.url(VV.path)})`)
                                  }))
                                }
                              }
                              return XV.push("", "## Optional", "", `- [Every page in one file](${this.url(ut.e)}): About ${Gt(VV.length)} tokens, for a model with a large context window.`, ""), XV.join("\n")
                            }
                            llmsFullTxt() {
                              return DV.flatMap((VV => VV.pageIds.map((VV => this.getPage(VV).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const VV = this.llmsFullTxt(),
                                XV = this.llmsTxt(VV),
                                PV = new Map([
                                  [ut.l, XV],
                                  [ut.g, XV],
                                  [ut.e, VV]
                                ]);
                              for (const tV of this.pages) {
                                PV.set(tV.path, tV.markdown);
                                for (const VV of tV.parts) PV.set(VV.path, VV.markdown)
                              }
                              return PV
                            }
                          }

                          function Gt(VV) {
                            return `${Math.max(1,Math.round(VV/4e3))}K`
                          }
                          let Jt = null;

                          function Nt() {
                            return Jt ??= new qt(vV, vt.d), Jt
                          }
                          var Rt = PV(6271);
                          const Mt = [Rt.d, Rt.k];

                          function At(VV) {
                            return Nt().getPage(VV.id).parts.length > 0 ? `Read ${ut.h}, then the parts of the Bloxd Code API's ${VV.title} page it lists, so I can ask questions about it.` : `Read ${vt.d}${(0,ut.q)(VV.slug)} so I can ask questions about it. ${Rt.h}`
                          }

                          function yt(VV) {
                            let {
                              page: XV
                            } = VV;
                            const [PV, tV] = eV();
                            return (0, LV.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, LV.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  tV(Nt().getPage(XV.id).markdown)
                                },
                                children: [(0, LV.jsx)(wV, {
                                  name: !1 === (null === PV || void 0 === PV ? void 0 : PV.failed) ? "check" : "copy"
                                }), (0, LV.jsx)("span", {
                                  children: PV ? PV.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Mt.map((VV => (0, LV.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Rt.c)(VV, At(XV)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, LV.jsx)(wV, {
                                  name: "external-link"
                                }), (0, LV.jsxs)("span", {
                                  children: ["Open in ", VV.name]
                                })]
                              }, VV.name)))]
                            })
                          }

                          function xt(VV) {
                            return `#${[0,1,2].map((XV=>Math.round(Math.min(255,Math.max(0,VV[XV]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Ht(VV) {
                            return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
                          }

                          function mt(VV) {
                            let {
                              label: XV,
                              min: PV,
                              max: tV,
                              step: pV,
                              low: fV,
                              high: IV,
                              onChange: SV
                            } = VV;
                            return (0, LV.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, LV.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, LV.jsx)("span", {
                                  children: XV
                                }), (0, LV.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: fV === IV ? fV : `${fV}\u2013${IV}`
                                })]
                              }), (0, LV.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, LV.jsx)("input", {
                                  type: "range",
                                  min: PV,
                                  max: tV,
                                  step: pV,
                                  value: Math.min(tV, fV),
                                  "aria-label": `Minimum ${XV.toLowerCase()}`,
                                  onChange: VV => {
                                    const XV = Number(VV.target.value);
                                    SV(XV, Math.max(XV, IV))
                                  }
                                }), (0, LV.jsx)("input", {
                                  type: "range",
                                  min: PV,
                                  max: tV,
                                  step: pV,
                                  value: Math.min(tV, IV),
                                  "aria-label": `Maximum ${XV.toLowerCase()}`,
                                  onChange: VV => {
                                    const XV = Number(VV.target.value);
                                    SV(Math.min(XV, fV), XV)
                                  }
                                })]
                              })]
                            })
                          }

                          function Vp(VV) {
                            let {
                              label: XV,
                              min: PV,
                              max: tV,
                              step: pV,
                              value: fV,
                              onChange: IV,
                              format: SV = String
                            } = VV;
                            return (0, LV.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, LV.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, LV.jsx)("span", {
                                  children: XV
                                }), (0, LV.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: SV(fV)
                                })]
                              }), (0, LV.jsx)("input", {
                                type: "range",
                                min: PV,
                                max: tV,
                                step: pV,
                                value: Math.min(tV, Math.max(PV, fV)),
                                "aria-label": XV,
                                onChange: VV => {
                                  IV(Number(VV.target.value))
                                }
                              })]
                            })
                          }

                          function Xp(VV) {
                            let {
                              opts: XV,
                              onChange: PV
                            } = VV;
                            const tV = XV.colorGradients;
                            if (!GP(tV)) return (0, LV.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, LV.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, LV.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, LV.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: tV.map(((VV, XV) => (0, LV.jsx)("input", {
                                  type: "color",
                                  value: xt(VV.color),
                                  "aria-label": `Colour ${XV+1}`,
                                  onChange: VV => {
                                    const pV = [...tV];
                                    pV[XV] = {
                                      color: Ht(VV.target.value)
                                    }, PV(pV)
                                  }
                                }, XV)))
                              })]
                            });
                            const pV = (VV, XV) => {
                              const pV = [...tV];
                              pV[VV] = XV, PV(pV)
                            };
                            return (0, LV.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, LV.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, LV.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, LV.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), tV.map(((VV, XV) => {
                                var PV;
                                const tV = null !== (PV = VV.maxColor) && void 0 !== PV ? PV : VV.minColor;
                                return (0, LV.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, LV.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * VV.timeFraction), "%"]
                                  }), (0, LV.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${xt(VV.minColor)}, ${xt(tV)})`
                                    }
                                  }), (0, LV.jsx)("input", {
                                    type: "color",
                                    value: xt(VV.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*VV.timeFraction)}%`,
                                    onChange: PV => {
                                      pV(XV, {
                                        ...VV,
                                        minColor: [...Ht(PV.target.value), VV.minColor[3]]
                                      })
                                    }
                                  }), (0, LV.jsx)("input", {
                                    type: "color",
                                    value: xt(tV),
                                    "aria-label": `Maximum colour at ${Math.round(100*VV.timeFraction)}%`,
                                    onChange: PV => {
                                      pV(XV, {
                                        ...VV,
                                        maxColor: [...Ht(PV.target.value), tV[3]]
                                      })
                                    }
                                  })]
                                }, XV)
                              }))]
                            })
                          }
                          const Pp = [-.5, -.5, -.5],
                            tp = [.5, .5, .5],
                            pp = [0, 1, 2, 3, 4, 5, 6, 7].map((VV => [1 & VV ? tp[0] : Pp[0], 2 & VV ? tp[1] : Pp[1], 4 & VV ? tp[2] : Pp[2]]));class fp {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(VV, XV, PV, tV) {
                              const pV = Math.round(31 * XV),
                                fV = Math.round(31 * PV),
                                IV = Math.round(31 * tV),
                                SV = `${pV}|${fV}|${IV}`;
                              let gV = this.tints.get(VV);
                              (!gV || gV.size > 2e3) && (gV = new Map, this.tints.set(VV, gV));
                              let jV = gV.get(SV);
                              if (jV) return jV;
                              jV = document.createElement("canvas"), jV.width = VV.naturalWidth || 16, jV.height = VV.naturalHeight || 16;
                              const ZV = jV.getContext("2d");
                              return ZV ? (ZV.imageSmoothingEnabled = !1, ZV.drawImage(VV, 0, 0, jV.width, jV.height), ZV.globalCompositeOperation = "multiply", ZV.fillStyle = `rgb(${pV/31*255}, ${fV/31*255}, ${IV/31*255})`, ZV.fillRect(0, 0, jV.width, jV.height), ZV.globalCompositeOperation = "destination-in", ZV.drawImage(VV, 0, 0, jV.width, jV.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), gV.set(SV, jV), jV
                            }
                          }

                          function Ip(VV) {
                            let {
                              opts: XV,
                              textureUrl: PV,
                              burst: pV,
                              paused: fV
                            } = VV;
                            const IV = (0, tV.useRef)(null),
                              SV = (0, tV.useRef)(XV);
                            SV.current = XV;
                            const gV = (0, tV.useRef)(fV);
                            gV.current = fV;
                            const jV = (0, tV.useRef)(null),
                              ZV = (0, tV.useRef)(null),
                              cV = (0, tV.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(VV) {
                                let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const PV = [-.5, -.5, -.5],
                                  tV = [.5, .5, .5];
                                let pV = .5;
                                for (let fV = 0; fV < 40; fV++) {
                                  const fV = NP(VV, PV, tV, XV),
                                    IV = Math.max(fV.life / 30, .001);
                                  for (; AP(fV, VV.gravity, IV);) pV = Math.max(pV, Math.hypot(fV.pos[0], fV.pos[1], fV.pos[2]) + fV.size / 2)
                                }
                                return pV
                              }(XV)))), [XV]),
                              bV = (0, tV.useRef)(cV);
                            return bV.current = cV, (0, tV.useEffect)((() => {
                              if (jV.current = null, !PV) return;
                              const VV = new Image;
                              let XV = !1;
                              return VV.onload = () => {
                                XV || (jV.current = VV)
                              }, VV.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${PV}`)
                              }, VV.src = PV, () => {
                                XV = !0
                              }
                            }), [PV]), (0, tV.useEffect)((() => {
                              var VV;
                              null === (VV = ZV.current) || void 0 === VV || VV.call(ZV)
                            }), [XV, pV]), (0, tV.useEffect)((() => {
                              const VV = IV.current,
                                XV = null === VV || void 0 === VV ? void 0 : VV.getContext("2d");
                              if (!VV || !XV) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const PV = new fp;
                              let tV = [],
                                pV = 0,
                                fV = -.7,
                                cV = bV.current,
                                kV = performance.now(),
                                LV = 0,
                                TV = !0,
                                wV = null;
                              const nV = () => {
                                const VV = SV.current,
                                  XV = Math.min(400, Math.max(0, Math.ceil(VV.manualEmitCount)));
                                tV = [];
                                for (let PV = 0; PV < XV; PV++) tV.push(NP(VV, Pp, tp, Math.random));
                                pV = 0
                              };
                              ZV.current = nV, nV();
                              const eV = IV => {
                                LV = requestAnimationFrame(eV);
                                const ZV = Math.min(.05, (IV - kV) / 1e3);
                                if (kV = IV, !TV) return;
                                const sV = window.devicePixelRatio || 1,
                                  YV = Math.round(VV.clientWidth * sV),
                                  UV = Math.round(VV.clientHeight * sV);
                                if (0 === YV || 0 === UV) return;
                                VV.width === YV && VV.height === UV || (VV.width = YV, VV.height = UV);
                                const CV = SV.current;
                                null === wV && (fV += .18 * ZV), cV += (bV.current - cV) * Math.min(1, 4 * ZV);
                                const lV = .6 * ZV;
                                tV = tV.filter((VV => AP(VV, CV.gravity, lV))), 0 !== tV.length || gV.current || (pV += ZV, pV > .6 && nV());
                                const EV = function(VV, XV, PV, tV) {
                                  const pV = 3.2 * tV,
                                    fV = .44 * Math.min(VV, XV) * pV / tV,
                                    IV = Math.cos(PV),
                                    SV = Math.sin(PV),
                                    gV = Math.cos(.42),
                                    jV = Math.sin(.42);
                                  return (PV, tV, ZV) => {
                                    const cV = PV * SV + ZV * IV,
                                      bV = pV - (tV * jV + cV * gV);
                                    if (bV < .05) return null;
                                    const kV = fV / bV;
                                    return {
                                      x: VV / 2 + (PV * IV - ZV * SV) * kV,
                                      y: XV / 2 - (tV * gV - cV * jV) * kV,
                                      scale: kV,
                                      depth: bV
                                    }
                                  }
                                }(YV, UV, fV, cV);
                                ! function(VV, XV, PV, tV, pV) {
                                  const fV = VV.createLinearGradient(0, 0, 0, PV);
                                  fV.addColorStop(0, "#23262d"), fV.addColorStop(1, "#16181c"), VV.globalCompositeOperation = "source-over", VV.globalAlpha = 1, VV.fillStyle = fV, VV.fillRect(0, 0, XV, PV);
                                  const IV = (XV, PV) => {
                                      const pV = tV(XV[0], XV[1], XV[2]),
                                        fV = tV(PV[0], PV[1], PV[2]);
                                      pV && fV && (VV.beginPath(), VV.moveTo(pV.x, pV.y), VV.lineTo(fV.x, fV.y), VV.stroke())
                                    },
                                    SV = Math.ceil(pV) + 1,
                                    gV = Pp[1];
                                  VV.lineWidth = 1, VV.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let jV = -SV; jV <= SV; jV++) IV([jV + .5, gV, .5 - SV], [jV + .5, gV, SV + .5]), IV([.5 - SV, gV, jV + .5], [SV + .5, gV, jV + .5]);
                                  VV.strokeStyle = "rgba(255, 255, 255, 0.28)", VV.setLineDash([4, 4]);
                                  for (const jV of pp)
                                    for (const VV of pp) {
                                      const XV = [0, 1, 2].filter((XV => jV[XV] !== VV[XV]));
                                      1 === XV.length && jV[XV[0]] < VV[XV[0]] && IV(jV, VV)
                                    }
                                  VV.setLineDash([])
                                }(XV, YV, UV, EV, cV);
                                const OV = jV.current,
                                  FV = tV.map((VV => ({
                                    particle: VV,
                                    at: EV(VV.pos[0], VV.pos[1], VV.pos[2])
                                  }))).filter((VV => null !== VV.at)).sort(((VV, XV) => XV.at.depth - VV.at.depth));
                                XV.imageSmoothingEnabled = !1;
                                for (const VV of function(VV) {
                                    switch (VV) {
                                      case BP.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case BP.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case BP.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case BP.g.MultiplyAdd:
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
                                  }(CV.blendMode)) {
                                  XV.globalCompositeOperation = VV.operation;
                                  for (const {
                                      particle: tV,
                                      at: pV
                                    }
                                    of FV) {
                                    const [fV, IV, SV, gV] = MP(tV), jV = Math.max(1, tV.size * pV.scale);
                                    XV.globalAlpha = VV.usesAlpha ? Math.min(1, Math.max(0, gV)) : 1, OV ? XV.drawImage(PV.get(OV, fV, IV, SV), pV.x - jV / 2, pV.y - jV / 2, jV, jV) : (XV.fillStyle = `rgb(${255*fV}, ${255*IV}, ${255*SV})`, XV.fillRect(pV.x - jV / 2, pV.y - jV / 2, jV, jV))
                                  }
                                }
                                XV.globalCompositeOperation = "source-over", XV.globalAlpha = 1
                              };
                              LV = requestAnimationFrame(eV);
                              const sV = new IntersectionObserver((VV => {
                                let [XV] = VV;
                                TV = XV.isIntersecting
                              }));
                              sV.observe(VV);
                              const YV = XV => {
                                  wV = XV.clientX, VV.setPointerCapture(XV.pointerId)
                                },
                                UV = VV => {
                                  null !== wV && (fV += .01 * (VV.clientX - wV), wV = VV.clientX)
                                },
                                CV = () => {
                                  wV = null
                                };
                              return VV.addEventListener("pointerdown", YV), VV.addEventListener("pointermove", UV), VV.addEventListener("pointerup", CV), VV.addEventListener("pointercancel", CV), () => {
                                cancelAnimationFrame(LV), sV.disconnect(), ZV.current = null, VV.removeEventListener("pointerdown", YV), VV.removeEventListener("pointermove", UV), VV.removeEventListener("pointerup", CV), VV.removeEventListener("pointercancel", CV)
                              }
                            }), []), (0, LV.jsx)("canvas", {
                              ref: IV,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${XV.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Sp = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            gp = [{
                              mode: BP.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: BP.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: BP.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: BP.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: BP.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            jp = (0, tV.forwardRef)((function(VV, XV) {
                              var PV, pV;
                              let {
                                textures: IV
                              } = VV;
                              const SV = st(),
                                gV = (0, tV.useRef)(null),
                                [jV, ZV] = (0, tV.useState)(oP),
                                [cV, bV] = (0, tV.useState)("example"),
                                [kV, TV] = (0, tV.useState)(0),
                                [nV, eV] = (0, tV.useState)(!1),
                                YV = VV => {
                                  const XV = "example" === VV ? oP : QP(VV);
                                  XV && (ZV(XV), bV(VV))
                                };
                              (0, tV.useImperativeHandle)(XV, (() => ({
                                preview: VV => {
                                  var XV;
                                  YV(VV), null === (XV = gV.current) || void 0 === XV || XV.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const UV = VV => {
                                  ZV({
                                    ...jV,
                                    ...VV
                                  }), bV(null)
                                },
                                CV = function(VV, XV) {
                                  if (null !== XV) return `${mP}    presetId: "${XV}",\n${Vt}\n})`;
                                  const PV = VV.velocityGradients.map((VV => `        {\n            timeFraction: ${yP(VV.timeFraction)},\n            factor: ${yP(VV.factor)},\n            factor2: ${yP(VV.factor2)},\n        },`)),
                                    tV = [`    dir1: ${xP(VV.dir1)},`, `    dir2: ${xP(VV.dir2)},`, Vt, `    texture: "${VV.texture}",`, `    minLifeTime: ${yP(VV.minLifeTime)},`, `    maxLifeTime: ${yP(VV.maxLifeTime)},`, `    minEmitPower: ${yP(VV.minEmitPower)},`, `    maxEmitPower: ${yP(VV.maxEmitPower)},`, `    minSize: ${yP(VV.minSize)},`, `    maxSize: ${yP(VV.maxSize)},`, `    manualEmitCount: ${yP(VV.manualEmitCount)},`, `    gravity: ${xP(VV.gravity)},`, `    colorGradients: ${HP(VV.colorGradients,"    ")},`, `    velocityGradients: ${PV.length>0?`[\n${PV.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${yP(VV.blendMode)},`];
                                  return void 0 !== VV.hideDist && tV.push(`    hideDist: ${yP(VV.hideDist)},`), `${mP}${tV.join("\n")}\n})`
                                }(jV, null === cV || "example" === cV ? null : cV),
                                EV = IV.includes(jV.texture) ? IV : [...IV, jV.texture];
                              return (0, LV.jsxs)("section", {
                                ref: gV,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, LV.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, LV.jsxs)("div", {
                                    children: [(0, LV.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, LV.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, LV.jsx)(sV, {
                                    text: CV,
                                    label: "Copy code"
                                  })]
                                }), (0, LV.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, LV.jsx)("button", {
                                    type: "button",
                                    className: fV()("DocsVariantChip", {
                                      Active: "example" === cV
                                    }),
                                    onClick: () => {
                                      YV("example")
                                    },
                                    children: "Example"
                                  }), Sp.filter((VV => null !== QP(VV))).map((VV => (0, LV.jsx)("button", {
                                    type: "button",
                                    className: fV()("DocsVariantChip", {
                                      Active: cV === VV
                                    }),
                                    onClick: () => {
                                      YV(VV)
                                    },
                                    children: VV
                                  }, VV))), (0, LV.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== cV && void 0 !== cV ? cV : "custom",
                                    "aria-label": "Preset",
                                    onChange: VV => {
                                      YV(VV.target.value)
                                    },
                                    children: [(0, LV.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === cV && (0, LV.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), DP.b.map((VV => (0, LV.jsx)("option", {
                                      value: VV,
                                      children: VV
                                    }, VV)))]
                                  })]
                                }), (0, LV.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, LV.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, LV.jsx)(Ip, {
                                      opts: jV,
                                      textureUrl: null !== (PV = null === SV || void 0 === SV ? void 0 : SV.getParticleTextureUrl(jV.texture)) && void 0 !== PV ? PV : null,
                                      burst: kV,
                                      paused: nV
                                    }), (0, LV.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, LV.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          TV(kV + 1)
                                        },
                                        children: [(0, LV.jsx)(wV, {
                                          name: "replay"
                                        }), (0, LV.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, LV.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": nV,
                                        onClick: () => {
                                          eV(!nV)
                                        },
                                        children: [(0, LV.jsx)(wV, {
                                          name: nV ? "play" : "pause"
                                        }), (0, LV.jsx)("span", {
                                          children: nV ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, LV.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, LV.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, LV.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, LV.jsx)("span", {
                                          children: "Texture"
                                        }), (0, LV.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: jV.texture
                                        })]
                                      }), (0, LV.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: EV.map((VV => {
                                          var XV;
                                          const PV = null !== (XV = null === SV || void 0 === SV ? void 0 : SV.getParticleTextureUrl(VV)) && void 0 !== XV ? XV : null;
                                          return (0, LV.jsx)("button", {
                                            type: "button",
                                            className: fV()("DocsParticleTexture", {
                                              Active: jV.texture === VV
                                            }),
                                            title: VV,
                                            "aria-label": VV,
                                            "aria-pressed": jV.texture === VV,
                                            onClick: () => {
                                              UV({
                                                texture: VV
                                              })
                                            },
                                            children: PV ? (0, LV.jsx)("img", {
                                              src: PV,
                                              alt: ""
                                            }) : (0, LV.jsx)(wV, {
                                              name: "image"
                                            })
                                          }, VV)
                                        }))
                                      })]
                                    }), (0, LV.jsx)(Vp, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: jV.manualEmitCount,
                                      onChange: VV => {
                                        UV({
                                          manualEmitCount: VV
                                        })
                                      }
                                    }), (0, LV.jsx)(mt, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: jV.minLifeTime,
                                      high: jV.maxLifeTime,
                                      onChange: (VV, XV) => {
                                        UV({
                                          minLifeTime: VV,
                                          maxLifeTime: XV
                                        })
                                      }
                                    }), (0, LV.jsx)(mt, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: jV.minEmitPower,
                                      high: jV.maxEmitPower,
                                      onChange: (VV, XV) => {
                                        UV({
                                          minEmitPower: VV,
                                          maxEmitPower: XV
                                        })
                                      }
                                    }), (0, LV.jsx)(mt, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: jV.minSize,
                                      high: jV.maxSize,
                                      onChange: (VV, XV) => {
                                        UV({
                                          minSize: VV,
                                          maxSize: XV
                                        })
                                      }
                                    }), (0, LV.jsx)(Vp, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (pV = jV.gravity[1]) && void 0 !== pV ? pV : 0,
                                      onChange: VV => {
                                        var XV, PV;
                                        UV({
                                          gravity: [null !== (XV = jV.gravity[0]) && void 0 !== XV ? XV : 0, VV, null !== (PV = jV.gravity[2]) && void 0 !== PV ? PV : 0]
                                        })
                                      }
                                    }), (0, LV.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, LV.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, LV.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, LV.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: jV.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: VV => {
                                          UV({
                                            blendMode: Number(VV.target.value)
                                          })
                                        },
                                        children: gp.map((VV => {
                                          let {
                                            mode: XV,
                                            label: PV
                                          } = VV;
                                          return (0, LV.jsx)("option", {
                                            value: XV,
                                            children: PV
                                          }, XV)
                                        }))
                                      })]
                                    }), (0, LV.jsx)(Xp, {
                                      opts: jV,
                                      onChange: VV => {
                                        UV({
                                          colorGradients: VV
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, LV.jsx)(lV, {
                                  code: CV,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Zp = PV(5781),
                            cp = PV(2271);

                          function bp(VV, XV) {
                            return VV ? Zp.b.includes(XV) ? VV.getIngameIconUrl(XV) : VV.getItemIconUrl(XV) : null
                          }

                          function kp(VV) {
                            var XV, PV, tV;
                            let {
                              part: pV,
                              assets: IV
                            } = VV;
                            const SV = bp(IV, pV.icon),
                              gV = null !== (XV = null === (PV = pV.style) || void 0 === PV ? void 0 : PV.fontSize) && void 0 !== XV ? XV : "1.8em",
                              jV = (0, DX.Yb)(pV.style);
                            return (0, LV.jsxs)("span", {
                              className: fV()("DocsBloxdTextIcon", {
                                Missing: !SV
                              }),
                              style: {
                                width: gV,
                                height: gV,
                                opacity: null === (tV = pV.style) || void 0 === tV ? void 0 : tV.opacity
                              },
                              title: SV ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [SV && jV && (0, LV.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: jV,
                                  maskImage: `url("${SV}")`,
                                  WebkitMaskImage: `url("${SV}")`
                                }
                              }), SV ? (0, LV.jsx)("img", {
                                src: SV,
                                alt: "",
                                className: fV()({
                                  Tinted: jV
                                })
                              }) : (0, LV.jsx)(wV, {
                                name: "image"
                              })]
                            })
                          }

                          function Lp(VV) {
                            let {
                              parts: XV,
                              className: PV
                            } = VV;
                            const tV = st(),
                              pV = [];
                            let IV = [];
                            const SV = VV => {
                              IV.length > 0 && (pV.push((0, LV.jsx)(cp.b, {
                                text: IV
                              }, `run-${VV}`)), IV = [])
                            };
                            return XV.forEach(((VV, XV) => {
                              "icon" !== qX(VV) || QX(VV.icon) ? IV.push(VV) : (SV(XV), pV.push((0, LV.jsx)(kp, {
                                part: VV,
                                assets: tV
                              }, `icon-${XV}`)))
                            })), SV(XV.length), (0, LV.jsx)("div", {
                              className: fV()("DocsStyledTextPreview", PV),
                              children: pV
                            })
                          }
                          const Tp = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let wp = null;

                          function np(VV) {
                            if (wp ??= document.createElement("canvas").getContext("2d"), !wp) return "#000000";
                            wp.fillStyle = "#000000", wp.fillStyle = VV;
                            const XV = wp.fillStyle;
                            return XV.startsWith("#") ? XV : "#000000"
                          }

                          function ep(VV) {
                            let {
                              value: XV,
                              label: PV,
                              onChange: tV
                            } = VV;
                            return (0, LV.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, LV.jsx)("input", {
                                type: "color",
                                value: np(XV),
                                "aria-label": `${PV} picker`,
                                onChange: VV => {
                                  tV(VV.target.value)
                                }
                              }), (0, LV.jsx)("input", {
                                type: "text",
                                value: XV,
                                placeholder: "#ffb914 or gold",
                                "aria-label": PV,
                                spellCheck: !1,
                                onChange: VV => {
                                  tV(VV.target.value)
                                }
                              })]
                            })
                          }

                          function sp(VV) {
                            let {
                              value: XV,
                              fontAwesomeIcons: PV,
                              onChange: pV
                            } = VV;
                            const IV = st(),
                              [SV, gV] = (0, tV.useState)(QX(XV) ? "fontAwesome" : "bloxd"),
                              [jV, ZV] = (0, tV.useState)(""),
                              cV = jV.trim().toLowerCase(),
                              bV = "bloxd" === SV ? Zp.b : PV,
                              kV = cV ? bV.filter((VV => VV.toLowerCase().includes(cV))) : bV;
                            return (0, LV.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, LV.jsx)("input", {
                                type: "text",
                                value: XV,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: VV => {
                                  pV(VV.target.value)
                                }
                              }), (0, LV.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, LV.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((VV => (0, LV.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": SV === VV,
                                    className: fV()("DocsVariantChip", {
                                      Active: SV === VV
                                    }),
                                    onClick: () => {
                                      gV(VV)
                                    },
                                    children: "bloxd" === VV ? `Bloxd icons (${Zp.b.length})` : `Font Awesome (${PV.length})`
                                  }, VV))), (0, LV.jsx)("input", {
                                    type: "search",
                                    value: jV,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: VV => {
                                      ZV(VV.target.value)
                                    }
                                  })
                                ]
                              }), (0, LV.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [kV.map((VV => {
                                  const PV = "bloxd" === SV ? bp(IV, VV) : null;
                                  return (0, LV.jsx)("button", {
                                    type: "button",
                                    title: VV,
                                    "aria-label": VV,
                                    "aria-pressed": VV === XV,
                                    className: fV()("DocsIconPickerOption", {
                                      Active: VV === XV
                                    }),
                                    onClick: () => {
                                      pV(VV)
                                    },
                                    children: "fontAwesome" === SV ? (0, LV.jsx)(YP.e, {
                                      name: VV
                                    }) : PV ? (0, LV.jsx)("img", {
                                      src: PV,
                                      alt: ""
                                    }) : (0, LV.jsx)(wV, {
                                      name: "image"
                                    })
                                  }, VV)
                                })), 0 === kV.length && (0, LV.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", jV, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Yp(VV) {
                            let {
                              property: XV,
                              value: PV,
                              fontAwesomeIcons: tV,
                              onChange: pV
                            } = VV;
                            const {
                              field: fV,
                              label: IV
                            } = XV, SV = VV => "" !== VV || XV.isRequired ? VV : void 0;
                            switch (fV.kind) {
                              case "text":
                                return fV.multiline ? (0, LV.jsx)("textarea", {
                                  value: String(null !== PV && void 0 !== PV ? PV : ""),
                                  rows: 2,
                                  "aria-label": IV,
                                  onChange: VV => {
                                    pV(VV.target.value)
                                  }
                                }) : (0, LV.jsx)("input", {
                                  type: "text",
                                  value: String(null !== PV && void 0 !== PV ? PV : ""),
                                  "aria-label": IV,
                                  onChange: VV => {
                                    pV(SV(VV.target.value))
                                  }
                                });
                              case "size":
                                return (0, LV.jsx)("input", {
                                  type: "text",
                                  value: String(null !== PV && void 0 !== PV ? PV : ""),
                                  placeholder: XV.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": IV,
                                  spellCheck: !1,
                                  onChange: VV => {
                                    pV(SV(VV.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, LV.jsx)(ep, {
                                  value: String(null !== PV && void 0 !== PV ? PV : ""),
                                  label: IV,
                                  onChange: VV => {
                                    pV(SV(VV))
                                  }
                                });
                              case "colours": {
                                const VV = Array.isArray(PV) ? PV : [],
                                  XV = VV => {
                                    pV(VV.length > 0 ? VV : void 0)
                                  };
                                return (0, LV.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [VV.map(((PV, tV) => (0, LV.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, LV.jsx)(ep, {
                                      value: PV,
                                      label: `${IV} ${tV+1}`,
                                      onChange: PV => {
                                        XV(VV.map(((VV, XV) => XV === tV ? PV : VV)))
                                      }
                                    }), (0, LV.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${tV+1}`,
                                      onClick: () => {
                                        XV(VV.filter(((VV, XV) => XV !== tV)))
                                      },
                                      children: (0, LV.jsx)(wV, {
                                        name: "cross"
                                      })
                                    })]
                                  }, tV))), (0, LV.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var PV;
                                      XV([...VV, null !== (PV = VV.at(-1)) && void 0 !== PV ? PV : "#ffffff"])
                                    },
                                    children: [(0, LV.jsx)(wV, {
                                      name: "plus"
                                    }), 0 === VV.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var gV;
                                const VV = "number" === typeof PV ? PV : Number(null !== (gV = XV.defaultText) && void 0 !== gV ? gV : 0);
                                return (0, LV.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, LV.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: VV,
                                    "aria-label": IV,
                                    onChange: VV => {
                                      pV(Number(VV.target.value))
                                    }
                                  }), (0, LV.jsx)("output", {
                                    children: VV.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, LV.jsxs)("select", {
                                  value: String(null !== PV && void 0 !== PV ? PV : ""),
                                  "aria-label": IV,
                                  onChange: VV => {
                                    pV(SV(VV.target.value))
                                  },
                                  children: [!XV.isRequired && (0, LV.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", XV.defaultText, ")"]
                                  }), fV.options.map((VV => (0, LV.jsx)("option", {
                                    value: VV,
                                    children: VV
                                  }, VV)))]
                                });
                              case "icon":
                                return (0, LV.jsx)(sp, {
                                  value: String(null !== PV && void 0 !== PV ? PV : ""),
                                  fontAwesomeIcons: tV,
                                  onChange: pV
                                })
                            }
                          }

                          function Up(VV) {
                            let XV;
                            try {
                              XV = JSON.parse(VV)
                            } catch (PV) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${PV.message}`
                              }
                            }
                            return PP(XV) ? {
                              part: XV,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Cp(VV) {
                            let {
                              parts: XV,
                              index: PV,
                              fontAwesomeIcons: pV,
                              onChange: fV,
                              rG: IV,
                              onClose: SV
                            } = VV;
                            const gV = (0, tV.useContext)(TX),
                              ZV = (0, tV.useRef)(null),
                              cV = XV[PV],
                              bV = qX(cV),
                              [kV, TV] = (0, tV.useState)((() => JSON.stringify(cV, null, 2))),
                              nV = (0, tV.useMemo)((() => "other" === bV ? Up(kV).error : null), [bV, kV]);
                            (0, tV.useEffect)((() => {
                              var VV;
                              null === (VV = ZV.current) || void 0 === VV || VV.focus()
                            }), []);
                            const eV = (0, LV.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: VV => {
                                VV.target === VV.currentTarget && SV()
                              },
                              children: (0, LV.jsxs)("div", {
                                ref: ZV,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${PV+1}: ${oX[bV]}`,
                                tabIndex: -1,
                                onKeyDown: VV => {
                                  "Escape" === VV.key ? (VV.stopPropagation(), SV()) : "Tab" === VV.key && ZV.current && function(VV, XV) {
                                    const PV = Array.from(VV.querySelectorAll(kX.b)),
                                      tV = PV[0],
                                      pV = PV.at(-1);
                                    if (!tV || !pV) return;
                                    const fV = document.activeElement;
                                    !XV.shiftKey || fV !== tV && fV !== VV ? XV.shiftKey || fV !== pV || (XV.preventDefault(), tV.focus()) : (XV.preventDefault(), pV.focus())
                                  }(ZV.current, VV)
                                },
                                children: [(0, LV.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, LV.jsxs)("div", {
                                    children: [(0, LV.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", PV + 1]
                                    }), (0, LV.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: oX[bV]
                                    })]
                                  }), (0, LV.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: SV,
                                    children: (0, LV.jsx)(wV, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, LV.jsx)(Lp, {
                                  parts: XV,
                                  className: "DocsTextDialogPreview"
                                }), (0, LV.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === bV ? (0, LV.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, LV.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, LV.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: kV,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: VV => {
                                        TV(VV.target.value);
                                        const XV = Up(VV.target.value);
                                        null !== XV.part && fV(XV.part)
                                      }
                                    }), nV && (0, LV.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: nV
                                    })]
                                  }) : JX[bV].map((VV => {
                                    const XV = RX(cV, VV.path),
                                      PV = VV.isRequired ? JSON.stringify(AX(cV, VV.path)) === JSON.stringify(cV) : void 0 === XV;
                                    return (0, LV.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, LV.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, LV.jsx)("span", {
                                          children: VV.label
                                        }), (0, LV.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: PV,
                                          "aria-label": `Reset ${VV.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            fV(AX(cV, VV.path))
                                          },
                                          children: [(0, LV.jsx)(wV, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, LV.jsx)(Yp, {
                                        property: VV,
                                        value: XV,
                                        fontAwesomeIcons: pV,
                                        onChange: XV => {
                                          fV(MX(cV, VV.path, XV))
                                        }
                                      }), !VV.isRequired && (0, LV.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", VV.defaultText]
                                      })]
                                    }, VV.path.join("."))
                                  }))
                                }), (0, LV.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, LV.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: IV,
                                    children: [(0, LV.jsx)(wV, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, LV.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: SV,
                                    children: "Done"
                                  })]
                                }), (0, LV.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Tp.map((VV => (0, LV.jsx)("option", {
                                    value: VV
                                  }, VV)))
                                })]
                              })
                            });
                            return gV ? (0, jV.createPortal)(eV, gV) : eV
                          }
                          const lp = [{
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
                            Ep = Object.keys(hX);

                          function Op(VV) {
                            let {
                              fontAwesomeIcons: XV
                            } = VV;
                            const [PV, pV] = (0, tV.useState)(lp[0].parts), [IV, SV] = (0, tV.useState)((() => mX(lp[0].parts))), [gV, jV] = (0, tV.useState)(null), [ZV, cV] = (0, tV.useState)(!1), [bV, kV] = (0, tV.useState)(null), [TV, nV] = (0, tV.useState)(!1), [eV, sV] = (0, tV.useState)(null), YV = (0, tV.useRef)(null), UV = mX(PV);
                            (0, tV.useLayoutEffect)((() => {
                              var VV;
                              if (!eV) return;
                              const XV = VV => {
                                  var XV;
                                  return null === (XV = YV.current) || void 0 === XV ? void 0 : XV.querySelector(`[data-focus-key="${VV}"]`)
                                },
                                PV = XV(eV.key);
                              null === (VV = PV && !PV.disabled ? PV : XV(eV.fallback)) || void 0 === VV || VV.focus(), sV(null)
                            }), [eV]);
                            const CV = VV => {
                                pV(VV), SV(mX(VV)), jV(null)
                              },
                              EV = VV => {
                                CV(PV.filter(((XV, PV) => PV !== VV))), sV({
                                  key: `edit-${Math.min(VV,PV.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              OV = (VV, XV) => {
                                const tV = [...PV],
                                  [pV] = tV.splice(VV, 1);
                                tV.splice(VV + XV, 0, pV), CV(tV);
                                sV({
                                  key: `${XV<0?"up":"down"}-${VV+XV}`,
                                  fallback: `edit-${VV+XV}`
                                })
                              };
                            return (0, LV.jsxs)("section", {
                              ref: YV,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, LV.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, LV.jsxs)("div", {
                                  children: [(0, LV.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, LV.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, LV.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: lp.map((VV => (0, LV.jsx)("button", {
                                  type: "button",
                                  className: fV()("DocsVariantChip", {
                                    Active: UV === mX(VV.parts)
                                  }),
                                  onClick: () => {
                                    CV(VV.parts)
                                  },
                                  children: VV.label
                                }, VV.label)))
                              }), (0, LV.jsx)(Lp, {
                                parts: PV,
                                className: "DocsTextEditorPreview"
                              }), (0, LV.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, LV.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, LV.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, LV.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [PV.map(((VV, XV) => {
                                      const tV = qX(VV);
                                      return (0, LV.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, LV.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${XV}`,
                                          "aria-label": `Edit part ${XV+1}, ${oX[tV]}`,
                                          onClick: () => {
                                            kV(XV)
                                          },
                                          children: [(0, LV.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: oX[tV]
                                          }), (0, LV.jsx)(Lp, {
                                            parts: [VV],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== tV && (0, LV.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: yX(VV)
                                          })]
                                        }), (0, LV.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, LV.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${XV+1} up`,
                                            "data-focus-key": `up-${XV}`,
                                            disabled: 0 === XV,
                                            onClick: () => {
                                              OV(XV, -1)
                                            },
                                            children: (0, LV.jsx)(wV, {
                                              name: "chevron-up"
                                            })
                                          }), (0, LV.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${XV+1} down`,
                                            "data-focus-key": `down-${XV}`,
                                            disabled: XV === PV.length - 1,
                                            onClick: () => {
                                              OV(XV, 1)
                                            },
                                            children: (0, LV.jsx)(wV, {
                                              name: "chevron-down"
                                            })
                                          }), (0, LV.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${XV+1}`,
                                            onClick: () => {
                                              EV(XV)
                                            },
                                            children: (0, LV.jsx)(wV, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, XV)
                                    })), 0 === PV.length && (0, LV.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, LV.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: VV => {
                                      "Escape" === VV.key && TV && (VV.stopPropagation(), nV(!1), sV({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, LV.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": TV,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        nV(!TV)
                                      },
                                      children: [(0, LV.jsx)(wV, {
                                        name: "plus"
                                      }), "Add a part", (0, LV.jsx)(wV, {
                                        name: TV ? "chevron-up" : "chevron-down"
                                      })]
                                    }), TV && (0, LV.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Ep.map((VV => (0, LV.jsx)("li", {
                                        children: (0, LV.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (VV => {
                                              CV([...PV, hX[VV]]), nV(!1), kV(PV.length)
                                            })(VV)
                                          },
                                          children: oX[VV]
                                        })
                                      }, VV)))
                                    })]
                                  })]
                                }), (0, LV.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, LV.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, LV.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": ZV,
                                      onClick: () => {
                                        cV(!ZV)
                                      },
                                      children: [(0, LV.jsx)(wV, {
                                        name: ZV ? "check" : "pencil"
                                      }), ZV ? "Done" : "Edit"]
                                    })]
                                  }), ZV ? (0, LV.jsxs)(LV.Fragment, {
                                    children: [(0, LV.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: IV,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: VV => {
                                        SV(VV.target.value);
                                        const XV = tP(VV.target.value);
                                        jV(XV.error), XV.parts && pV(XV.parts)
                                      }
                                    }), gV && (0, LV.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: gV
                                    })]
                                  }) : (0, LV.jsx)(lV, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${UV})`
                                  })]
                                })]
                              }), null !== bV && bV < PV.length && (0, LV.jsx)(Cp, {
                                parts: PV,
                                index: bV,
                                fontAwesomeIcons: XV,
                                onChange: VV => {
                                  ((VV, XV) => {
                                    CV(PV.map(((PV, tV) => tV === VV ? XV : PV)))
                                  })(bV, VV)
                                },
                                rG: () => {
                                  EV(bV), kV(null)
                                },
                                onClose: () => {
                                  kV(null), sV({
                                    key: `edit-${bV}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Fp = PV(6297),
                            Kp = PV(6279),
                            rp = PV(6290),
                            Wp = PV(6299);
                          const dp = 40,
                            ap = 800,
                            ip = 150,
                            zp = 8e3,
                            vp = 2e3;

                          function Dp(VV, XV) {
                            return 12 * Math.log2(XV / VV)
                          }

                          function Bp(VV, XV) {
                            return Math.round(VV * 2 ** (XV / 12) * 10) / 10
                          }

                          function Qp(VV) {
                            return `${VV} ms`
                          }

                          function op(VV) {
                            return `${VV} st`
                          }
                          const hp = [{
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

                          function qp(VV) {
                            let {
                              synth: XV,
                              onChange: PV
                            } = VV;
                            const tV = (0, Fp.n)(XV);
                            return (0, LV.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, LV.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, LV.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, LV.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, LV.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, LV.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, LV.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Fp.g.map((VV => (0, LV.jsx)("button", {
                                      type: "button",
                                      className: fV()("DocsVariantChip", {
                                        Active: XV.waveform === VV
                                      }),
                                      "aria-pressed": XV.waveform === VV,
                                      onClick: () => {
                                        PV({
                                          waveform: VV
                                        })
                                      },
                                      children: VV
                                    }, VV)))
                                  })]
                                }), (0, LV.jsx)(Vp, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Dp(dp, ap),
                                  step: .1,
                                  value: Dp(dp, XV.pitchHz),
                                  format: () => `${XV.pitchHz} Hz`,
                                  onChange: VV => {
                                    PV({
                                      pitchHz: Bp(dp, VV)
                                    })
                                  }
                                }), (0, LV.jsx)(Vp, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: XV.syllableMs,
                                  format: Qp,
                                  onChange: VV => {
                                    PV({
                                      syllableMs: VV
                                    })
                                  }
                                }), (0, LV.jsx)(Vp, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: XV.volume,
                                  onChange: VV => {
                                    PV({
                                      volume: VV
                                    })
                                  }
                                })]
                              }), (0, LV.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, LV.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, LV.jsx)(Vp, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: XV.durationMs,
                                  format: Qp,
                                  onChange: VV => {
                                    PV({
                                      durationMs: VV
                                    })
                                  }
                                }), (0, LV.jsx)(Vp, {
                                  label: "Fade in",
                                  min: 0,
                                  max: tV.durationMs,
                                  step: 1,
                                  value: tV.attackMs,
                                  format: Qp,
                                  onChange: VV => {
                                    PV({
                                      attackMs: VV
                                    })
                                  }
                                }), (0, LV.jsx)(Vp, {
                                  label: "Fade out",
                                  min: 0,
                                  max: tV.durationMs - tV.attackMs,
                                  step: 1,
                                  value: tV.releaseMs,
                                  format: Qp,
                                  onChange: VV => {
                                    PV({
                                      releaseMs: VV
                                    })
                                  }
                                }), (0, LV.jsx)(Vp, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: XV.glideSemitones,
                                  format: op,
                                  onChange: VV => {
                                    PV({
                                      glideSemitones: VV
                                    })
                                  }
                                }), (0, LV.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, LV.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== XV.lowpassHz,
                                    onChange: VV => {
                                      PV({
                                        lowpassHz: VV.target.checked ? vp : null
                                      })
                                    }
                                  }), (0, LV.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== XV.lowpassHz && (0, LV.jsx)(Vp, {
                                  label: "Filter",
                                  min: 0,
                                  max: Dp(ip, zp),
                                  step: .1,
                                  value: Dp(ip, XV.lowpassHz),
                                  format: () => `${XV.lowpassHz} Hz`,
                                  onChange: VV => {
                                    PV({
                                      lowpassHz: Bp(ip, VV)
                                    })
                                  }
                                })]
                              }), (0, LV.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, LV.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), hp.map((VV => {
                                  let {
                                    key: tV,
                                    label: pV,
                                    max: fV
                                  } = VV;
                                  return (0, LV.jsx)(Vp, {
                                    label: pV,
                                    min: 0,
                                    max: fV,
                                    step: .1,
                                    value: XV.intonation[tV],
                                    format: op,
                                    onChange: VV => {
                                      PV({
                                        intonation: {
                                          ...XV.intonation,
                                          [tV]: VV
                                        }
                                      })
                                    }
                                  }, tV)
                                }))]
                              })]
                            })
                          }
                          const Gp = Object.keys(Fp.k),
                            Jp = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Np(VV) {
                            var XV;
                            const PV = JSON.stringify((0, Fp.n)(VV));
                            return null !== (XV = Gp.find((VV => JSON.stringify((0, Fp.n)(Fp.k[VV])) === PV))) && void 0 !== XV ? XV : null
                          }

                          function Rp(VV) {
                            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof VV || null === VV) return JSON.stringify(VV);
                            return `{\n${Object.entries(VV).map((VV=>{let[PV,tV]=VV;return`${XV}    ${PV}: ${Rp(tV,`${XV}    `)},`})).join("\n")}\n${XV}}`
                          }

                          function Mp(VV, XV, PV) {
                            const tV = Np(VV),
                              pV = [`    line: ${JSON.stringify(XV)},`];
                            return PV && pV.push(`    speakerName: ${JSON.stringify(PV)},`), pV.push("    voice,"), `const voice = ${tV?JSON.stringify(tV):Rp((0,Fp.n)(VV))}\n\napi.setClientOption(playerId, "dialogue", {\n${pV.join("\n")}\n})`
                          }
                          const Ap = 400,
                            yp = 90;
                          let xp = null;

                          function Hp(VV, XV, PV) {
                            return xp ??= new AudioContext, xp.resume(), (0, Wp.e)(xp, xp.destination, VV, XV, PV, (() => {}))
                          }

                          function mp() {
                            const [VV, XV] = (0, tV.useState)(Fp.k.regular), [PV, pV] = (0, tV.useState)(Jp[0]), [IV, SV] = (0, tV.useState)("Innkeeper"), [gV, jV] = (0, tV.useState)(0), ZV = Zt((VV => VV.volume)), cV = (0, tV.useRef)(null), bV = (0, tV.useRef)(0), kV = (0, tV.useRef)(0), TV = () => {
                              var VV;
                              null === (VV = cV.current) || void 0 === VV || VV.call(cV), cV.current = null
                            };
                            (0, tV.useEffect)((() => () => {
                              var VV;
                              null === (VV = cV.current) || void 0 === VV || VV.call(cV), window.clearTimeout(bV.current)
                            }), []);
                            const nV = (0, tV.useMemo)((() => ({
                                line: PV,
                                speakerName: IV || void 0,
                                voice: VV
                              })), [PV, IV, VV]),
                              eV = (0, tV.useRef)(nV);
                            eV.current = nV;
                            const YV = Np(VV),
                              UV = VV => {
                                window.clearTimeout(bV.current), TV();
                                const {
                                  plan: XV,
                                  synth: PV
                                } = (0, rp.f)(VV);
                                PV && (cV.current = Hp(PV, XV.blips, ZV)), jV((VV => VV + 1))
                              },
                              CV = Mp(VV, PV, IV);
                            return (0, LV.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, LV.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, LV.jsxs)("div", {
                                  children: [(0, LV.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, LV.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, LV.jsx)(sV, {
                                  text: CV,
                                  label: "Copy code"
                                })]
                              }), (0, LV.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Gp.map((VV => (0, LV.jsx)("button", {
                                  type: "button",
                                  className: fV()("DocsVariantChip", {
                                    Active: YV === VV
                                  }),
                                  "aria-pressed": YV === VV,
                                  onClick: () => {
                                    (VV => {
                                      const PV = Fp.k[VV];
                                      XV(PV), UV({
                                        ...nV,
                                        voice: PV
                                      })
                                    })(VV)
                                  },
                                  children: VV
                                }, VV))), !YV && (0, LV.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, LV.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, LV.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, LV.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, LV.jsx)(Kp.c, {
                                      display: nV
                                    }, gV)
                                  }), (0, LV.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: VV => {
                                      VV.preventDefault(), UV(nV)
                                    },
                                    children: [(0, LV.jsx)("input", {
                                      value: PV,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: VV => {
                                        pV(VV.target.value)
                                      }
                                    }), (0, LV.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, LV.jsx)(wV, {
                                        name: "play"
                                      }), (0, LV.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, LV.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Jp.map((VV => (0, LV.jsx)("button", {
                                      type: "button",
                                      className: fV()("DocsVariantChip", {
                                        Active: PV === VV
                                      }),
                                      onClick: () => {
                                        var XV;
                                        pV(XV = VV), UV({
                                          ...nV,
                                          line: XV
                                        })
                                      },
                                      children: VV
                                    }, VV)))
                                  }), (0, LV.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, LV.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, LV.jsx)("input", {
                                      value: IV,
                                      placeholder: "No name",
                                      onChange: VV => {
                                        SV(VV.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, LV.jsx)(qp, {
                                  synth: VV,
                                  onChange: PV => {
                                    const tV = {
                                      ...VV,
                                      ...PV
                                    };
                                    XV(tV);
                                    const pV = {
                                        ...nV,
                                        voice: tV
                                      },
                                      fV = performance.now();
                                    if (fV - kV.current >= yp) {
                                      kV.current = fV, TV();
                                      const VV = (0, rp.f)(pV).plan.blips[0];
                                      VV && (cV.current = Hp((0, Fp.n)(tV), [{
                                        ...VV,
                                        atMs: 0
                                      }], ZV))
                                    }
                                    window.clearTimeout(bV.current), bV.current = window.setTimeout((() => {
                                      UV(eV.current)
                                    }), Ap)
                                  }
                                })]
                              }), (0, LV.jsx)(lV, {
                                code: CV,
                                lang: "ts"
                              })]
                            })
                          }
                          var Vf = PV(6321);
                          const Xf = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Pf = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            tf = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Pf}`, "g"), Vf.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Vf.n]
                            ];

                          function pf(VV) {
                            return `${VV.pageId}#${VV.anchor}`
                          }
                          let ff, If, Sf;

                          function gf(VV) {
                            const XV = (0, EV.h)(VV),
                              PV = new Set;
                            for (const [, , tV] of XV.matchAll(EV.e)) {
                              const VV = tV.startsWith("#") ? qV(tV) : null,
                                XV = VV ? pf({
                                  pageId: VV.page.id,
                                  anchor: VV.anchor
                                }) : null;
                              null !== XV && (ff || (ff = new Set(vV.flatMap((VV => rV(VV.layout) ? oV(VV).sections.map((XV => pf({
                                pageId: VV.id,
                                anchor: XV.heading.anchor
                              }))) : [])))), ff).has(XV) && PV.add(XV)
                            }
                            for (const [, , tV] of XV.matchAll(Xf)) {
                              const VV = bX(tV);
                              VV && PV.add(pf(VV))
                            }
                            return PV
                          }

                          function jf(VV, XV) {
                            const PV = new Set,
                              tV = function(VV) {
                                return VV.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(VV);
                            for (const [, pV] of tV.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) PV.add(pV);
                            for (const [pV, fV] of tf)
                              for (const [, VV] of(0, Vf.f)(tV, pV, fV)) XV.has(VV) && PV.add(VV);
                            return PV
                          }

                          function Zf(VV, XV, PV, tV) {
                            const pV = VV.get(XV);
                            pV ? !tV && pV.some((VV => VV.pageId === PV.pageId)) || pV.push(PV) : VV.set(XV, [PV])
                          }
                          const bf = /^[A-Za-z_$][\w$]*$/;

                          function kf(VV) {
                            return bf.test(VV.name) ? VV.name : "options"
                          }

                          function Lf(VV, XV) {
                            const PV = VV.params.map(kf).join(", ");
                            return XV ? `${VV.name} = (${PV}) => {\n\t\n}` : `api.${VV.name}(${PV})`
                          }

                          function Tf(VV) {
                            let {
                              method: XV,
                              isCallback: PV
                            } = VV;
                            return (0, LV.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, LV.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [PV ? (0, LV.jsxs)(LV.Fragment, {
                                  children: [(0, LV.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: XV.name
                                  }), (0, LV.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, LV.jsxs)(LV.Fragment, {
                                  children: [(0, LV.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, LV.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: XV.name
                                  }), (0, LV.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), XV.params.map(((VV, PV) => (0, LV.jsxs)(tV.Fragment, {
                                  children: [PV > 0 && (0, LV.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, LV.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${XV.name}-${kf(VV)}`,
                                    children: VV.name
                                  })]
                                }, VV.name))), (0, LV.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: PV ? ") => " : ")"
                                }), PV && !XV.returns && (0, LV.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), XV.returns && XV.returns.type && (0, LV.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!PV && (0, LV.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, LV.jsx)(FX, {
                                  type: XV.returns.type
                                })]
                              })]
                            })
                          }

                          function wf(VV) {
                            let {
                              title: XV,
                              references: PV
                            } = VV;
                            const pV = (0, tV.useContext)(LX);
                            return (0, LV.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, LV.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: XV
                              }), PV.map((VV => (0, LV.jsx)(IV.c, {
                                to: JV(pV, BV(VV.pageId), VV.anchor),
                                children: VV.label
                              }, `${VV.pageId}#${VV.anchor}`)))]
                            })
                          }

                          function nf(VV) {
                            var XV, PV;
                            let {
                              pageId: tV,
                              anchor: pV
                            } = VV;
                            const fV = pf({
                                pageId: tV,
                                anchor: pV
                              }),
                              IV = null !== (XV = function() {
                                if (!Sf) {
                                  Sf = new Map;
                                  const tV = new Set(vV.filter((VV => "callbacks" === VV.layout)).flatMap((VV => oV(VV).sections.map((VV => VV.heading.text)))));
                                  for (const pV of vV)
                                    if ("article" === pV.layout || "snippets" === pV.layout)
                                      for (const fV of (0, EV.t)(oV(pV)))
                                        for (const {
                                            code: IV
                                          }
                                          of(0, EV.k)(fV.blocks))
                                          for (const SV of jf(IV, tV)) {
                                            const tV = cX().get(SV);
                                            if (tV) {
                                              var VV, XV, PV;
                                              const IV = {
                                                pageId: pV.id,
                                                anchor: null !== (VV = null === (XV = fV.heading) || void 0 === XV ? void 0 : XV.anchor) && void 0 !== VV ? VV : "",
                                                label: null !== (PV = pV.navTitle) && void 0 !== PV ? PV : pV.title
                                              };
                                              Zf(Sf, pf(tV), IV, !1)
                                            }
                                          }
                                }
                                return Sf
                              }().get(fV)) && void 0 !== XV ? XV : [],
                              SV = null !== (PV = function() {
                                if (!If) {
                                  If = new Map;
                                  const VV = BV("changelog");
                                  for (const XV of oV(VV).sections) {
                                    const PV = new Set(XV.blocks.flatMap((VV => [...gf(VV)])));
                                    for (const tV of PV) {
                                      const PV = {
                                        pageId: VV.id,
                                        anchor: XV.heading.anchor,
                                        label: XV.heading.text
                                      };
                                      Zf(If, tV, PV, !0)
                                    }
                                  }
                                }
                                return If
                              }().get(fV)) && void 0 !== PV ? PV : [];
                            return 0 === IV.length && 0 === SV.length ? null : (0, LV.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [IV.length > 0 && (0, LV.jsx)(wf, {
                                title: "Used in",
                                references: IV
                              }), SV.length > 0 && (0, LV.jsx)(wf, {
                                title: "Changelog",
                                references: SV
                              })]
                            })
                          }

                          function ef(VV) {
                            let {
                              method: XV,
                              pageId: PV,
                              anchor: tV,
                              isCallback: pV
                            } = VV;
                            const fV = pV ? void 0 : SX().get(XV.name),
                              IV = XV.description.length > 0 || null === fV || void 0 === fV || !fV.description ? XV.description : (0, EV.B)(fV.description);
                            return (0, LV.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, LV.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, LV.jsx)(jP, {
                                  level: 2,
                                  text: XV.name,
                                  anchor: tV,
                                  className: "DocsCardTitle"
                                }), (0, LV.jsx)(sV, {
                                  text: Lf(XV, pV),
                                  label: pV ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, LV.jsx)(Tf, {
                                method: XV,
                                isCallback: pV
                              }), fV && null !== fV.deprecation && (0, LV.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, LV.jsx)("strong", {
                                  children: "Deprecated"
                                }), fV.deprecation && (0, LV.jsxs)(LV.Fragment, {
                                  children: [": ", (0, LV.jsx)(lX, {
                                    text: (SV = fV.deprecation, (0, Vf.t)(SV, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Vf.m)("`\\w"), (VV => {
                                      let [XV] = VV;
                                      return cX().has(XV) ? `\`${XV}\`` : XV
                                    })))
                                  })]
                                })]
                              }), IV.length > 0 && (0, LV.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, LV.jsx)(kP, {
                                  blocks: IV
                                })
                              }), XV.params.length > 0 && (0, LV.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, LV.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, LV.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: XV.params.map((VV => (0, LV.jsxs)("div", {
                                    id: `${XV.name}-${kf(VV)}`,
                                    className: "DocsParam",
                                    children: [(0, LV.jsxs)("dt", {
                                      children: [(0, LV.jsx)("code", {
                                        className: "DocsParamName",
                                        children: VV.name
                                      }), (0, LV.jsx)(FX, {
                                        type: VV.type
                                      })]
                                    }), VV.description && (0, LV.jsx)("dd", {
                                      children: (0, LV.jsx)(lX, {
                                        text: VV.description
                                      })
                                    })]
                                  }, VV.name)))
                                })]
                              }), XV.returns && (XV.returns.type || XV.returns.description.length > 0) && (0, LV.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, LV.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, LV.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [XV.returns.type && (0, LV.jsx)(FX, {
                                    type: XV.returns.type
                                  }), XV.returns.description.length > 0 && (0, LV.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, LV.jsx)(kP, {
                                      blocks: XV.returns.description
                                    })
                                  })]
                                })]
                              }), (0, LV.jsx)(nf, {
                                pageId: PV,
                                anchor: tV
                              })]
                            });
                            var SV
                          }

                          function sf(VV) {
                            var XV;
                            return null !== VV.defaultValue && "undefined" !== VV.defaultValue ? VV.defaultValue : null !== (XV = VV.example) && void 0 !== XV ? XV : "value"
                          }

                          function Yf(VV) {
                            let {
                              setting: XV,
                              pageId: PV,
                              anchor: tV,
                              setterSnippet: pV
                            } = VV;
                            const fV = null === XV.defaultValue ? null : eX(XV.defaultValue);
                            return (0, LV.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, LV.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, LV.jsx)(jP, {
                                  level: 2,
                                  text: XV.name,
                                  anchor: tV,
                                  className: "DocsCardTitle"
                                }), (0, LV.jsx)(sV, {
                                  text: pV(XV.name, sf(XV)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, LV.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, LV.jsxs)("div", {
                                  children: [(0, LV.jsx)("dt", {
                                    children: "Type"
                                  }), (0, LV.jsx)("dd", {
                                    children: (0, LV.jsx)(FX, {
                                      type: XV.type
                                    })
                                  })]
                                }), null !== XV.defaultValue && (0, LV.jsxs)("div", {
                                  children: [(0, LV.jsx)("dt", {
                                    children: "Default"
                                  }), (0, LV.jsx)("dd", {
                                    children: (0, LV.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [fV && (0, LV.jsx)(sX, {
                                        colour: fV
                                      }), XV.defaultValue]
                                    })
                                  })]
                                }), null !== XV.example && (0, LV.jsxs)("div", {
                                  children: [(0, LV.jsx)("dt", {
                                    children: "Example"
                                  }), (0, LV.jsx)("dd", {
                                    children: (0, LV.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: XV.example
                                    })
                                  })]
                                })]
                              }), XV.description.length > 0 && (0, LV.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, LV.jsx)(kP, {
                                  blocks: XV.description
                                })
                              }), (0, LV.jsx)(nf, {
                                pageId: PV,
                                anchor: tV
                              })]
                            })
                          }

                          function Uf(VV) {
                            let {
                              section: XV
                            } = VV;
                            return (0, LV.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, LV.jsx)(jP, {
                                level: 2,
                                text: XV.heading.text,
                                anchor: XV.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, LV.jsx)("div", {
                                className: "DocsProse",
                                children: (0, LV.jsx)(kP, {
                                  blocks: XV.blocks
                                })
                              })]
                            })
                          }

                          function Cf(VV) {
                            let {
                              section: XV
                            } = VV;
                            return (0, LV.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, LV.jsx)(jP, {
                                level: XV.heading.level,
                                text: XV.heading.text,
                                anchor: XV.heading.anchor
                              }), (0, LV.jsx)(kP, {
                                blocks: XV.blocks
                              })]
                            })
                          }
                          const lf = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function Ef(VV) {
                            let {
                              page: XV,
                              section: PV
                            } = VV;
                            if ("methods" === XV.layout || "callbacks" === XV.layout) return (0, LV.jsx)(ef, {
                              method: lP(PV),
                              pageId: XV.id,
                              anchor: PV.heading.anchor,
                              isCallback: "callbacks" === XV.layout
                            });
                            if ("settings" === XV.layout) {
                              const VV = function(VV) {
                                const XV = {
                                  name: VV.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const tV of VV.blocks) {
                                  var PV;
                                  if (CP(tV)) continue;
                                  const VV = "paragraph" === tV.kind ? tV.text.match(EP) : null;
                                  if (!VV) {
                                    XV.description.push(tV);
                                    continue
                                  }
                                  const pV = null !== (PV = UP(VV[2])) && void 0 !== PV ? PV : VV[2];
                                  "Type" === VV[1] ? XV.type = pV : "Default" === VV[1] ? XV.defaultValue = pV : "" !== pV && (XV.example = pV)
                                }
                                return XV.type ? XV : null
                              }(PV);
                              if (VV) return (0, LV.jsx)(Yf, {
                                setting: VV,
                                pageId: XV.id,
                                anchor: PV.heading.anchor,
                                setterSnippet: XV.setterSnippet
                              })
                            }
                            return "snippets" === XV.layout ? (0, LV.jsx)(Uf, {
                              section: PV
                            }) : "changelog" === XV.layout ? (0, LV.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, LV.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, LV.jsx)(jP, {
                                  level: 2,
                                  text: PV.heading.text,
                                  anchor: PV.heading.anchor
                                })
                              }), (0, LV.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, LV.jsx)(kP, {
                                  blocks: OP(PV.blocks)
                                })
                              })]
                            }) : XV.gallery ? (0, LV.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, LV.jsx)(jP, {
                                level: PV.heading.level,
                                text: PV.heading.text,
                                anchor: PV.heading.anchor
                              }), (0, LV.jsx)(Ft, {
                                kind: XV.gallery,
                                content: oV(XV),
                                blocks: PV.blocks
                              })]
                            }) : (0, LV.jsx)(Cf, {
                              section: PV
                            })
                          }

                          function Of(VV) {
                            let {
                              page: XV,
                              onTocChange: PV
                            } = VV;
                            const pV = oV(XV),
                              [fV, IV] = (0, tV.useState)(""),
                              SV = "article" !== XV.layout,
                              gV = wP(XV.gallery) ? XV.gallery : null,
                              jV = null !== gV,
                              ZV = fV.trim().toLowerCase(),
                              cV = (0, tV.useRef)(null),
                              bV = (0, tV.useCallback)((VV => {
                                var XV;
                                null === (XV = cV.current) || void 0 === XV || XV.preview(VV)
                              }), []),
                              kV = (0, tV.useMemo)((() => {
                                if (!XV.hasParticlePlayground) return [];
                                const VV = WP(pV.intro).find((VV => "names" === VV.kind && !VV.names.some((VV => null !== QP(VV.name)))));
                                return "names" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.names.map((VV => VV.name)) : []
                              }), [XV, pV]),
                              TV = (0, tV.useMemo)((() => {
                                if (!XV.hasTextPlayground) return [];
                                const VV = pV.sections.flatMap((VV => VV.blocks.flatMap((VV => {
                                  var XV;
                                  return (null !== (XV = rP(VV)) && void 0 !== XV ? XV : []).flatMap((VV => QX(VV.name) ? [VV.name] : []))
                                }))));
                                return [...new Set(VV)]
                              }), [XV, pV]),
                              wV = (0, tV.useMemo)((() => ZV ? pV.sections.filter((VV => function(VV, XV) {
                                return !!VV.heading.text.toLowerCase().includes(XV) || VV.blocks.some((VV => (0, EV.h)(VV).toLowerCase().includes(XV)))
                              }(VV, ZV))) : pV.sections), [pV, ZV]),
                              nV = (0, tV.useMemo)((() => function(VV, XV) {
                                return "article" !== VV.layout ? XV.map((VV => ({
                                  anchor: VV.heading.anchor,
                                  text: VV.heading.text,
                                  level: 2
                                }))) : XV.flatMap((VV => {
                                  const XV = VV.blocks.flatMap((VV => "heading" === VV.kind && 3 === VV.level ? [{
                                    anchor: VV.anchor,
                                    text: VV.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: VV.heading.anchor,
                                    text: VV.heading.text,
                                    level: 2
                                  }, ...XV]
                                }))
                              }(XV, wV)), [XV, wV]);
                            return (0, tV.useEffect)((() => {
                              PV(nV)
                            }), [nV, PV]), (0, LV.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, LV.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, LV.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: pV.title || XV.title
                                }), (0, LV.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: XV.summary
                                }), (0, LV.jsx)(yt, {
                                  page: XV
                                }), SV && (0, LV.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, LV.jsxs)("span", {
                                    children: [(0, LV.jsx)("strong", {
                                      children: pV.sections.length
                                    }), " ", lf[XV.layout]]
                                  })
                                })]
                              }), "" === XV.slug && (0, LV.jsx)(rt, {}), gV && (0, LV.jsx)(zt, {
                                kind: gV
                              }, gV), XV.hasParticlePlayground && (0, LV.jsx)(jp, {
                                ref: cV,
                                textures: kV
                              }), !jV && pV.intro.length > 0 && (0, LV.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: XV.gallery ? (0, LV.jsx)(nt.Provider, {
                                  value: XV.hasParticlePlayground ? bV : null,
                                  children: (0, LV.jsx)(Ft, {
                                    kind: XV.gallery,
                                    content: pV,
                                    blocks: pV.intro
                                  })
                                }) : (0, LV.jsx)(kP, {
                                  blocks: OP(pV.intro)
                                })
                              }), XV.hasTextPlayground && (0, LV.jsx)(Op, {
                                fontAwesomeIcons: TV
                              }), XV.hasVoicePlayground && (0, LV.jsx)(mp, {}), XV.childPageIds && (0, LV.jsx)(rt, {
                                cards: XV.childPageIds.map((VV => ({
                                  pageId: VV
                                }))),
                                label: XV.title
                              }), SV && (0, LV.jsx)(sP, {
                                className: "DocsFilterBar",
                                value: fV,
                                placeholder: `Filter ${pV.sections.length} ${lf[XV.layout]}\u2026`,
                                label: `Filter ${lf[XV.layout]}`,
                                onChange: IV,
                                count: ZV ? {
                                  visible: wV.length,
                                  total: pV.sections.length
                                } : null
                              }), !jV && (0, LV.jsxs)("div", {
                                className: `DocsSections Layout-${XV.layout}`,
                                children: [wV.map((VV => (0, LV.jsx)(Ef, {
                                  page: XV,
                                  section: VV
                                }, VV.heading.anchor))), 0 === wV.length && (0, LV.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", lf[XV.layout], " match \u201c", fV, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Ff = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Kf(VV) {
                            let {
                              entry: XV,
                              isActive: PV,
                              onNavigate: tV,
                              label: pV,
                              children: IV
                            } = VV;
                            return (0, LV.jsx)("a", {
                              href: `#${XV.anchor}`,
                              "aria-label": pV,
                              className: fV()(`Level${XV.level}`, {
                                Active: PV
                              }),
                              "aria-current": PV ? "location" : void 0,
                              onClick: VV => {
                                VV.preventDefault(), tV(XV.anchor)
                              },
                              children: IV
                            })
                          }

                          function rf(VV) {
                            let {
                              toc: XV,
                              activeAnchor: PV,
                              onNavigate: pV
                            } = VV;
                            const IV = Math.max(0, XV.findIndex((VV => VV.anchor === PV))),
                              SV = (0, tV.useRef)(null),
                              gV = (0, tV.useRef)(!1);
                            (0, tV.useEffect)((() => {
                              var VV, PV;
                              const tV = null === (VV = SV.current) || void 0 === VV ? void 0 : VV.closest(".DocsToc"),
                                pV = null === (PV = SV.current) || void 0 === PV ? void 0 : PV.querySelector(".DocsTimelineNotch.Active");
                              if (!tV || !pV) return;
                              let fV = 0;
                              if (IV === XV.length - 1) fV = tV.scrollHeight;
                              else if (IV > 0) {
                                const VV = tV.getBoundingClientRect(),
                                  XV = pV.getBoundingClientRect();
                                fV = tV.scrollTop + XV.top + XV.height / 2 - (VV.top + tV.clientHeight / 2)
                              }
                              tV.scrollTo({
                                top: fV,
                                behavior: gV.current ? "smooth" : "auto"
                              }), gV.current = !0
                            }), [IV, XV.length]);
                            const jV = [];
                            return XV.forEach(((VV, XV) => {
                              var PV, tV, pV;
                              const fV = function(VV) {
                                  const XV = VV.trim().match(Ff);
                                  return XV ? {
                                    day: XV[1],
                                    month: `${XV[2]} ${XV[3]}`
                                  } : null
                                }(VV.text),
                                IV = null !== (PV = null === fV || void 0 === fV ? void 0 : fV.month) && void 0 !== PV ? PV : null;
                              null !== IV && (null === (tV = jV.at(-1)) || void 0 === tV ? void 0 : tV.month) === IV || jV.push({
                                month: IV,
                                entries: []
                              }), jV.at(-1).entries.push({
                                entry: VV,
                                day: null !== (pV = null === fV || void 0 === fV ? void 0 : fV.day) && void 0 !== pV ? pV : null,
                                index: XV
                              })
                            })), (0, LV.jsx)("ol", {
                              ref: SV,
                              className: "DocsTimeline",
                              children: jV.map((VV => {
                                let {
                                  month: XV,
                                  entries: PV
                                } = VV;
                                return (0, LV.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [XV && (0, LV.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: XV
                                  }), (0, LV.jsx)("ol", {
                                    children: PV.map((VV => {
                                      let {
                                        entry: XV,
                                        day: PV,
                                        index: tV
                                      } = VV;
                                      return (0, LV.jsx)("li", {
                                        className: fV()("DocsTimelineNotch", {
                                          Passed: tV < IV,
                                          Active: tV === IV
                                        }),
                                        children: (0, LV.jsx)(Kf, {
                                          entry: XV,
                                          isActive: tV === IV,
                                          onNavigate: pV,
                                          label: XV.text,
                                          children: (0, LV.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== PV && void 0 !== PV ? PV : XV.text
                                          })
                                        })
                                      }, XV.anchor)
                                    }))
                                  })]
                                }, PV[0].entry.anchor)
                              }))
                            })
                          }

                          function Wf(VV) {
                            let {
                              isChangelog: XV,
                              toc: PV,
                              activeAnchor: tV,
                              onNavigate: pV
                            } = VV;
                            return 0 === PV.length ? null : (0, LV.jsxs)(LV.Fragment, {
                              children: [(0, LV.jsx)("div", {
                                className: "DocsTocTitle",
                                children: XV ? "Updates" : "On this page"
                              }), XV ? (0, LV.jsx)(rf, {
                                toc: PV,
                                activeAnchor: tV,
                                onNavigate: pV
                              }) : (0, LV.jsx)("ul", {
                                children: PV.map((VV => (0, LV.jsx)("li", {
                                  children: (0, LV.jsx)(Kf, {
                                    entry: VV,
                                    isActive: VV.anchor === tV,
                                    onNavigate: pV,
                                    children: VV.text.replace(/`/g, "")
                                  })
                                }, VV.anchor)))
                              })]
                            })
                          }
                          const df = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            af = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            zf = 20,
                            uf = 10,
                            vf = 40,
                            Df = 120;
                          let Bf;

                          function Qf(VV) {
                            const XV = VV.gallery;
                            if (!XV) return [];
                            if (wP(XV)) return function(VV) {
                              return eP(VV).entries.map((VV => VV.name))
                            }(XV).map((PV => ({
                              page: VV,
                              anchor: aP(XV, PV),
                              title: PV,
                              kind: af[XV],
                              text: "",
                              listedUnder: VV.title
                            })));
                            const PV = oV(VV);
                            return (0, EV.t)(PV).flatMap((tV => {
                              const pV = tV.heading ? `${VV.title} \u203a ${tV.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : VV.title;
                              return zP(XV, PV, tV.blocks).flatMap((PV => "names" !== PV.kind ? [] : PV.names.map((tV => {
                                const fV = PV.isSongs ? "Song" : af[XV];
                                return {
                                  page: VV,
                                  anchor: tV.anchor,
                                  title: tV.name,
                                  kind: fV,
                                  text: "",
                                  listedUnder: pV
                                }
                              }))))
                            }))
                          }

                          function of(VV, XV, PV) {
                            const tV = VV.title.toLowerCase();
                            let pV = 0;
                            if (tV === XV) pV = 100;
                            else if (tV.startsWith(XV)) pV = 80;
                            else if (tV.includes(XV)) pV = 60;
                            else if (PV.every((VV => tV.includes(VV)))) pV = 45;
                            else {
                              if (!VV.text.toLowerCase().includes(XV)) return 0;
                              pV = 20
                            }
                            return pV - Math.min(tV.length / 10, 9) + ("Page" === VV.kind ? 8 : "Method" === VV.kind ? 3 : 0) - (VV.listedUnder ? zf : 0)
                          }

                          function hf(VV, XV) {
                            const PV = VV.toLowerCase().indexOf(XV),
                              tV = Math.max(0, PV - Df / 3);
                            return `${tV>0?"\u2026":""}${VV.slice(tV,tV+Df)}${tV+Df<VV.length?"\u2026":""}`
                          }

                          function qf(VV) {
                            let {
                              text: XV,
                              query: PV
                            } = VV;
                            const tV = PV ? XV.toLowerCase().indexOf(PV) : -1;
                            return -1 === tV ? (0, LV.jsx)(LV.Fragment, {
                              children: XV
                            }) : (0, LV.jsxs)(LV.Fragment, {
                              children: [XV.slice(0, tV), (0, LV.jsx)("mark", {
                                children: XV.slice(tV, tV + PV.length)
                              }), XV.slice(tV + PV.length)]
                            })
                          }

                          function Gf(VV) {
                            let {
                              basePath: XV,
                              onClose: PV
                            } = VV;
                            const pV = (0, SV.t)(),
                              [IV, gV] = (0, tV.useState)(""),
                              [jV, ZV] = (0, tV.useState)(0),
                              cV = (0, tV.useRef)(null),
                              bV = (0, tV.useRef)(null),
                              kV = IV.trim().toLowerCase(),
                              TV = (0, tV.useMemo)((() => {
                                const VV = (Bf || (Bf = vV.flatMap((VV => {
                                  const XV = oV(VV);
                                  return [{
                                    page: VV,
                                    anchor: "",
                                    title: VV.title,
                                    kind: "Page",
                                    text: VV.summary
                                  }, ...XV.sections.flatMap((XV => {
                                    const PV = XV.blocks.filter((VV => "paragraph" === VV.kind)).map(EV.h).join(" ").replace(/[`*]/g, ""),
                                      tV = {
                                        page: VV,
                                        anchor: XV.heading.anchor,
                                        title: XV.heading.text.replace(/`/g, ""),
                                        kind: df[VV.layout],
                                        text: PV
                                      },
                                      pV = XV.blocks.flatMap((XV => "article" === VV.layout && "heading" === XV.kind && 3 === XV.level ? [{
                                        page: VV,
                                        anchor: XV.anchor,
                                        title: XV.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: tV.title
                                      }] : []));
                                    return [tV, ...pV]
                                  })), ...Qf(VV)]
                                }))), Bf);
                                if (!kV) return VV.filter((VV => "Page" === VV.kind));
                                const XV = kV.split(/\s+/);
                                let PV = 0;
                                return VV.map((VV => ({
                                  entry: VV,
                                  score: of(VV, kV, XV)
                                }))).filter((VV => VV.score > 0)).sort(((VV, XV) => XV.score - VV.score)).filter((VV => !VV.entry.listedUnder || (PV++, PV <= uf))).slice(0, vf).map((VV => VV.entry))
                              }), [kV]);
                            (0, tV.useEffect)((() => {
                              ZV(0)
                            }), [kV]), (0, tV.useEffect)((() => {
                              const VV = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === VV || void 0 === VV || VV.focus()
                              }
                            }), []), (0, tV.useEffect)((() => {
                              var VV, XV;
                              null === (VV = cV.current) || void 0 === VV || null === (XV = VV.querySelector(".Active")) || void 0 === XV || XV.scrollIntoView({
                                block: "nearest"
                              })
                            }), [jV]);
                            const nV = VV => {
                              pV(JV(XV, VV.page, VV.anchor)), PV()
                            };
                            return (0, LV.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: VV => {
                                VV.target === VV.currentTarget && PV()
                              },
                              children: (0, LV.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: VV => {
                                  VV.target !== bV.current && VV.preventDefault()
                                },
                                onKeyDown: VV => {
                                  if ("Escape" === VV.key) PV();
                                  else if ("Tab" === VV.key) {
                                    var XV;
                                    VV.preventDefault(), null === (XV = bV.current) || void 0 === XV || XV.focus()
                                  }
                                },
                                children: [(0, LV.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, LV.jsx)(wV, {
                                    name: "magnifying-glass"
                                  }), (0, LV.jsx)("input", {
                                    ref: bV,
                                    autoFocus: !0,
                                    value: IV,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": TV.length > 0 ? `DocsSearchResult-${jV}` : void 0,
                                    onChange: VV => {
                                      gV(VV.target.value)
                                    },
                                    onKeyDown: VV => {
                                      if ("ArrowDown" === VV.key || "ArrowUp" === VV.key) {
                                        VV.preventDefault();
                                        const XV = "ArrowDown" === VV.key ? 1 : -1;
                                        ZV((jV + XV + TV.length) % Math.max(TV.length, 1))
                                      } else "Enter" === VV.key && TV[jV] && nV(TV[jV])
                                    }
                                  }), (0, LV.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, LV.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: cV,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!kV && (0, LV.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), TV.map(((VV, XV) => {
                                    var PV;
                                    return (0, LV.jsxs)("li", {
                                      id: `DocsSearchResult-${XV}`,
                                      role: "option",
                                      "aria-selected": XV === jV,
                                      className: fV()("DocsSearchResult", {
                                        Active: XV === jV
                                      }),
                                      onMouseMove: () => {
                                        ZV(XV)
                                      },
                                      onClick: () => {
                                        nV(VV)
                                      },
                                      children: [(0, LV.jsx)(wV, {
                                        name: VV.page.icon
                                      }), (0, LV.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, LV.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, LV.jsx)(qf, {
                                            text: VV.title,
                                            query: kV
                                          })
                                        }), VV.text && (0, LV.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, LV.jsx)(qf, {
                                            text: hf(VV.text, kV),
                                            query: kV
                                          })
                                        })]
                                      }), (0, LV.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === VV.kind ? "Page" : null !== (PV = VV.listedUnder) && void 0 !== PV ? PV : `${VV.kind} \xb7 ${VV.page.title}`
                                      })]
                                    }, `${VV.page.id}#${VV.anchor}`)
                                  })), kV && 0 === TV.length && (0, LV.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", IV, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Jf(VV, XV) {
                            if (XV < 10) return `${VV.toFixed(1)}s`;
                            const PV = Math.floor(VV);
                            return `${Math.floor(PV/60)}:${String(PV%60).padStart(2,"0")}`
                          }

                          function Nf() {
                            const VV = Zt((VV => VV.track)),
                              XV = Zt((VV => VV.volume)),
                              [PV, pV] = (0, tV.useState)(0),
                              IV = (0, tV.useRef)(Xt);
                            if ((0, tV.useEffect)((() => {
                                if (!VV) return;
                                if (pV(Lt()), "playing" !== VV.status) return;
                                let XV = 0;
                                const PV = () => {
                                  pV(Lt()), XV = requestAnimationFrame(PV)
                                };
                                return XV = requestAnimationFrame(PV), () => {
                                  cancelAnimationFrame(XV)
                                }
                              }), [VV]), !VV) return null;
                            const SV = "paused" !== VV.status,
                              gV = Math.min(PV, VV.duration);
                            return (0, LV.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, LV.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, LV.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": SV ? `Pause ${VV.name}` : `Play ${VV.name}`,
                                  onClick: kt,
                                  children: (0, LV.jsx)(wV, {
                                    name: SV ? "pause" : "play"
                                  })
                                }), (0, LV.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, LV.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, LV.jsx)("code", {
                                      children: VV.name
                                    }), (0, LV.jsx)("span", {
                                      children: VV.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, LV.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, LV.jsx)("span", {
                                      children: Jf(gV, VV.duration)
                                    }), (0, LV.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: VV.duration || 1,
                                      step: .01,
                                      value: gV,
                                      disabled: 0 === VV.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Jf(gV,VV.duration)} of ${Jf(VV.duration,VV.duration)}`,
                                      onChange: VV => {
                                        const XV = Number(VV.target.value);
                                        ! function(VV) {
                                          var XV;
                                          It = VV, null === (XV = pt) || void 0 === XV || XV.seek(VV)
                                        }(XV), pV(XV)
                                      }
                                    }), (0, LV.jsx)("span", {
                                      children: VV.duration > 0 ? Jf(VV.duration, VV.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, LV.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, LV.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === XV ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === XV ? Tt(IV.current) : (IV.current = XV, Tt(0))
                                    },
                                    children: (0, LV.jsx)(wV, {
                                      name: "volume",
                                      className: fV()({
                                        Muted: 0 === XV
                                      })
                                    })
                                  }), (0, LV.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: XV,
                                    "aria-label": "Volume",
                                    onChange: VV => {
                                      Tt(Number(VV.target.value))
                                    }
                                  })]
                                }), (0, LV.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var XV;
                                    null === (XV = document.querySelector(`[data-docs-track="${CSS.escape(Pt(VV.name,VV.isSong))}"]`)) || void 0 === XV || XV.focus(), wt()
                                  },
                                  children: (0, LV.jsx)(wV, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Rf = PV(42);
                          const Mf = "docsTheme",
                            Af = window.matchMedia("(prefers-color-scheme: light)");

                          function yf(VV) {
                            let {
                              theme: XV,
                              onChange: PV
                            } = VV;
                            const tV = "dark" === XV ? "light" : "dark";
                            return (0, LV.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${tV} theme`,
                              title: `Switch to ${tV} theme`,
                              onClick: () => {
                                PV(tV)
                              },
                              children: (0, LV.jsx)(wV, {
                                name: "dark" === XV ? "moon" : "sun"
                              })
                            })
                          }
                          const xf = "https://github.com/Bloxdy/code-api",
                            Hf = "https://discord.gg/playbloxd",
                            mf = 180,
                            VI = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function XI(VV) {
                            let {
                              basePath: XV,
                              activePageId: PV,
                              onNavigate: tV
                            } = VV;
                            return (0, LV.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: DV.map((VV => (0, LV.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, LV.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: VV.title
                                }), VV.pageIds.map((VV => {
                                  var pV;
                                  const SV = BV(VV);
                                  return (0, LV.jsxs)(IV.c, {
                                    to: JV(XV, SV),
                                    className: fV()("DocsNavLink", {
                                      Active: SV.id === PV
                                    }),
                                    "aria-current": SV.id === PV ? "page" : void 0,
                                    onClick: tV,
                                    children: [(0, LV.jsx)(wV, {
                                      name: SV.icon
                                    }), (0, LV.jsx)("span", {
                                      children: null !== (pV = SV.navTitle) && void 0 !== pV ? pV : SV.title
                                    })]
                                  }, SV.id)
                                }))]
                              }, VV.title)))
                            })
                          }

                          function PI(VV) {
                            let {
                              basePath: XV,
                              pageId: PV
                            } = VV;
                            const tV = DV.flatMap((VV => VV.pageIds)),
                              pV = tV.indexOf(PV),
                              fV = pV > 0 ? BV(tV[pV - 1]) : null,
                              SV = pV < tV.length - 1 ? BV(tV[pV + 1]) : null;
                            return (0, LV.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [fV ? (0, LV.jsxs)(IV.c, {
                                className: "DocsPagerLink Previous",
                                to: JV(XV, fV),
                                children: [(0, LV.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, LV.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: fV.title
                                })]
                              }) : (0, LV.jsx)("span", {}), SV && (0, LV.jsxs)(IV.c, {
                                className: "DocsPagerLink Next",
                                to: JV(XV, SV),
                                children: [(0, LV.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, LV.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: SV.title
                                })]
                              })]
                            })
                          }

                          function tI(VV) {
                            let {
                              basePath: XV,
                              embedded: PV = !1
                            } = VV;
                            const {
                              pageSlug: pV = ""
                            } = (0, SV.x)(), jV = (0, SV.s)(), ZV = (0, SV.t)(), cV = (bV = pV, vV.find((VV => VV.slug === bV)));
                            var bV;
                            const [kV, TV] = function() {
                              const [VV, XV] = (0, tV.useState)((() => {
                                const VV = Rf.l.getItem(Mf);
                                return "dark" === VV || "light" === VV ? VV : null
                              })), [PV, pV] = (0, tV.useState)(Af.matches ? "light" : "dark");
                              return (0, tV.useEffect)((() => {
                                const VV = () => {
                                  pV(Af.matches ? "light" : "dark")
                                };
                                return Af.addEventListener("change", VV), () => {
                                  Af.removeEventListener("change", VV)
                                }
                              }), []), [null !== VV && void 0 !== VV ? VV : PV, VV => {
                                Rf.l.setItem(Mf, VV), XV(VV)
                              }]
                            }(), [nV, eV] = (0, tV.useState)(null), [sV, YV] = (0, tV.useState)(!1), [UV, CV] = (0, tV.useState)(!1), [lV, OV] = (0, tV.useState)([]), FV = function(VV, XV) {
                              const [PV, pV] = (0, tV.useState)("");
                              return (0, tV.useEffect)((() => {
                                if (!XV) return;
                                let PV = 0;
                                const tV = () => {
                                    var tV, fV;
                                    PV = 0;
                                    const IV = XV.getBoundingClientRect().top + mf;
                                    let SV = null !== (tV = null === (fV = VV[0]) || void 0 === fV ? void 0 : fV.anchor) && void 0 !== tV ? tV : "";
                                    for (const XV of VV) {
                                      const VV = document.getElementById(XV.anchor);
                                      VV && VV.getBoundingClientRect().top <= IV && (SV = XV.anchor)
                                    }
                                    XV.scrollTop + XV.clientHeight >= XV.scrollHeight - 2 && XV.scrollTop > 0 && VV.length > 0 && (SV = VV[VV.length - 1].anchor), pV(SV)
                                  },
                                  fV = () => {
                                    PV || (PV = requestAnimationFrame(tV))
                                  };
                                return tV(), XV.addEventListener("scroll", fV, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(PV), XV.removeEventListener("scroll", fV)
                                }
                              }), [VV, XV]), PV
                            }(lV, nV), KV = "" === pV && jV.hash ? function(VV) {
                              const XV = (0, EV.m)(VV);
                              if (hV(BV("welcome"), XV)) return null;
                              const PV = Object.hasOwn(GV, XV) ? GV[XV] : null;
                              if (PV) return {
                                page: BV(PV.pageId),
                                anchor: PV.anchor
                              };
                              const tV = BV("readme");
                              return hV(tV, XV) ? {
                                page: tV,
                                anchor: XV
                              } : qV(`#${XV}`)
                            }(jV.hash) : null;
                            (0, tV.useEffect)((() => (gV.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              gV.b.set({
                                musicOnFromPage: !0
                              }), wt()
                            })), []), (0, tV.useEffect)((() => {
                              const VV = VV => {
                                const XV = VV.target;
                                if (XV.closest(".DocsTextDialog")) return;
                                const PV = XV.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(XV.tagName);
                                "k" === VV.key && (VV.metaKey || VV.ctrlKey) || "/" === VV.key && !PV ? (VV.preventDefault(), CV(!0)) : "Escape" === VV.key && YV(!1)
                              };
                              return window.addEventListener("keydown", VV), () => {
                                window.removeEventListener("keydown", VV)
                              }
                            }), []);
                            const rV = (0, tV.useRef)(null);
                            (0, tV.useLayoutEffect)((() => {
                              var VV, XV;
                              if (!nV) return;
                              const PV = rV.current === jV.pathname;
                              rV.current = jV.pathname;
                              const tV = (0, EV.m)(jV.hash),
                                pV = tV ? document.getElementById(tV) : null;
                              if (null === (VV = nV.querySelector(".DocsTargeted")) || void 0 === VV || VV.classList.remove("DocsTargeted"), null === pV || void 0 === pV || null === (XV = pV.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === XV || XV.classList.add("DocsTargeted"), pV) {
                                var fV;
                                const VV = pV.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (fV = pV.closest(".DocsChangelogEntry")) && void 0 !== fV ? fV : pV).scrollIntoView({
                                  block: VV ? "center" : "start",
                                  behavior: PV ? "smooth" : "auto"
                                })
                              } else PV || nV.scrollTo({
                                top: 0
                              })
                            }), [nV, jV.pathname, jV.hash, jV.key]);
                            const WV = (0, tV.useCallback)((() => {
                                YV(!1)
                              }), []),
                              dV = (0, tV.useCallback)((VV => {
                                ZV({
                                  hash: VV
                                })
                              }), [ZV]);
                            if (KV) return (0, LV.jsx)(SV.c, {
                              replace: !0,
                              to: JV(XV, KV.page, KV.anchor)
                            });
                            if (!cV) return (0, LV.jsx)(SV.c, {
                              replace: !0,
                              to: XV
                            });
                            const aV = PV ? "div" : "main";
                            return (0, LV.jsx)(LX.Provider, {
                              value: XV,
                              children: (0, LV.jsx)(TX.Provider, {
                                value: nV,
                                children: (0, LV.jsxs)("div", {
                                  ref: eV,
                                  className: fV()("DocsSite", {
                                    Embedded: PV,
                                    NavOpen: sV
                                  }),
                                  "data-theme": kV,
                                  children: [(0, LV.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, LV.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": sV ? "Close menu" : "Open menu",
                                      "aria-expanded": sV,
                                      onClick: () => {
                                        YV(!sV)
                                      },
                                      children: (0, LV.jsx)(wV, {
                                        name: sV ? "cross" : "menu"
                                      })
                                    }), (0, LV.jsxs)(IV.c, {
                                      to: XV,
                                      className: "DocsBrand",
                                      children: [(0, LV.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, LV.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, LV.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, LV.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        CV(!0)
                                      },
                                      children: [(0, LV.jsx)(wV, {
                                        name: "magnifying-glass"
                                      }), (0, LV.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, LV.jsxs)("kbd", {
                                        children: [VI ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, LV.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, LV.jsxs)("a", {
                                        href: Hf,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, LV.jsx)(wV, {
                                          name: "discord"
                                        }), (0, LV.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, LV.jsxs)("a", {
                                        href: xf,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, LV.jsx)(wV, {
                                          name: "external-link"
                                        }), (0, LV.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !PV && (0, LV.jsxs)(IV.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, LV.jsx)(wV, {
                                          name: "play"
                                        }), (0, LV.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, LV.jsx)(yf, {
                                        theme: kV,
                                        onChange: TV
                                      })]
                                    })]
                                  }), (0, LV.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, LV.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, LV.jsx)(XI, {
                                        basePath: XV,
                                        activePageId: cV.id,
                                        onNavigate: WV
                                      })
                                    }), (0, LV.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: WV
                                    }), (0, LV.jsxs)(aV, {
                                      className: "DocsMain",
                                      children: [(0, LV.jsx)(Of, {
                                        page: cV,
                                        onTocChange: OV
                                      }, cV.id), (0, LV.jsx)(PI, {
                                        basePath: XV,
                                        pageId: cV.id
                                      })]
                                    }), (0, LV.jsx)("aside", {
                                      className: fV()("DocsToc", {
                                        Timeline: "changelog" === cV.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, LV.jsx)(Wf, {
                                        isChangelog: "changelog" === cV.layout,
                                        toc: lV,
                                        activeAnchor: FV,
                                        onNavigate: dV
                                      })
                                    })]
                                  }), (0, LV.jsx)(Nf, {}), UV && (0, LV.jsx)(Gf, {
                                    basePath: XV,
                                    onClose: () => {
                                      CV(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6285: (VV, XV, PV) => {
                          PV.d(XV, {
                            e: () => SV
                          });
                          var tV = PV(70),
                            pV = PV(396),
                            fV = PV(2288),
                            IV = PV(1452);

                          function SV(VV) {
                            let {
                              text: XV
                            } = VV;
                            const PV = [];
                            let SV = "";
                            return (0, pV.cc)(XV).forEach(((VV, XV) => {
                              if ("string" === typeof VV || !(0, fV.i)(VV.icon)) return void(SV += "string" === typeof VV ? VV : VV.icon);
                              const pV = Math.max(0, SV.trimEnd().search(/\S{1,12}$/));
                              PV.push((0, IV.jsxs)(tV.Fragment, {
                                children: [SV.slice(0, pV), (0, IV.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [SV.slice(pV), (0, IV.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": VV.icon,
                                    children: (0, IV.jsx)(fV.e, {
                                      itemName: VV.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, XV)), SV = ""
                            })), PV.push(SV), (0, IV.jsx)(IV.Fragment, {
                              children: PV
                            })
                          }
                        }, 6194: (VV, XV, PV) => {
                          PV.d(XV, {
                            d: () => eV,
                            c: () => nV
                          });
                          var tV = PV(70),
                            pV = PV(1728),
                            fV = PV(2271),
                            IV = PV(6201),
                            SV = PV(1452);
                          const gV = (0, tV.memo)((function(VV) {
                            let {
                              initialParameters: XV
                            } = VV;
                            const PV = (0, tV.useRef)(null),
                              pV = (0, tV.useRef)(null),
                              gV = (0, tV.useRef)(0),
                              jV = (0, tV.useRef)(null),
                              ZV = XV.description,
                              cV = XV.Yt,
                              {
                                scale: bV,
                                rotation: kV
                              } = null !== XV && void 0 !== XV ? XV : {},
                              LV = (0, IV.d)();
                            return (0, tV.useEffect)((() => {
                              const VV = LV.onFrame((() => {
                                const VV = LV.getState();
                                if (!VV.isActive || !PV.current || !pV.current) return;
                                const XV = VV.state;
                                if (PV.current.value = XV.progress, XV.clickCount > gV.current) {
                                  gV.current = XV.clickCount;
                                  const VV = pV.current;
                                  VV.classList.add("pulse"), jV.current = setTimeout((() => {
                                    VV.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(jV.current), VV()
                              }
                            }), [LV]), (0, SV.jsx)(SV.Fragment, {
                              children: (0, SV.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== bV && {
                                    "--scale": bV
                                  },
                                  ...null !== kV && {
                                    "--rotation": `${kV}deg`
                                  }
                                },
                                children: [(0, SV.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: PV
                                }), (0, SV.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: pV,
                                  children: (0, SV.jsx)(fV.b, {
                                    text: [{
                                      icon: cV
                                    }]
                                  })
                                }), (0, SV.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, SV.jsx)(fV.b, {
                                    text: ZV
                                  })
                                })]
                              })
                            })
                          }));
                          var jV = PV(1250),
                            ZV = PV.n(jV);
                          const cV = 2 * Math.PI * 90,
                            bV = (0, tV.memo)((function(VV) {
                              let {
                                initialParameters: XV
                              } = VV;
                              const PV = (0, tV.useRef)(null),
                                pV = (0, tV.useRef)(null),
                                gV = (0, tV.useRef)(null),
                                jV = XV.label,
                                bV = XV.icon,
                                kV = XV.lt,
                                {
                                  scale: LV,
                                  rotation: TV,
                                  Et: wV
                                } = null !== XV && void 0 !== XV ? XV : {},
                                nV = (0, IV.d)();
                              return (0, tV.useEffect)((() => {
                                const VV = nV.onFrame((() => {
                                  var VV, XV;
                                  const tV = nV.getState();
                                  if (!tV.isActive || !pV.current) return;
                                  const fV = tV.state,
                                    IV = null !== (VV = fV.timeRemaining) && void 0 !== VV ? VV : 0,
                                    SV = null !== (XV = fV.Ct) && void 0 !== XV ? XV : 1,
                                    jV = cV * (1 - IV / SV);
                                  pV.current.style.strokeDashoffset = `${jV}`, PV.current && (PV.current.style.opacity = IV > 0 ? "1" : "0"), gV.current && kV && (gV.current.textContent = `${(IV/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  VV()
                                }
                              }), [nV, kV]), (0, SV.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: PV,
                                style: {
                                  ...null !== LV && {
                                    "--scale": LV
                                  },
                                  ...null !== TV && {
                                    "--rotation": `${TV}deg`
                                  }
                                },
                                children: [(0, SV.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, SV.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, SV.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, SV.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: cV,
                                      ref: pV
                                    })]
                                  }), (0, SV.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, SV.jsx)(fV.b, {
                                      text: [{
                                        icon: bV
                                      }],
                                      className: ZV()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: wV
                                      })
                                    })
                                  })]
                                }), (0, SV.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, SV.jsx)(fV.b, {
                                    text: jV,
                                    className: "QTETimedClickLabelText"
                                  }), kV && (0, SV.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: gV
                                  })]
                                })]
                              })
                            })),
                            kV = (0, tV.memo)((function(VV) {
                              let {
                                initialParameters: XV
                              } = VV;
                              const PV = (0, tV.useRef)(null),
                                pV = (0, tV.useRef)(null),
                                gV = (0, tV.useRef)(null),
                                jV = (0, tV.useRef)(!1),
                                ZV = XV.description,
                                cV = null === XV || void 0 === XV ? void 0 : XV.icon,
                                bV = (0, IV.d)();
                              return (0, tV.useEffect)((() => {
                                const VV = bV.onFrame((() => {
                                  const VV = bV.getState();
                                  if (!VV.isActive) return;
                                  const XV = VV.state;
                                  if (PV.current) {
                                    const VV = 100 * (XV.catchZonePosition - XV.Ft / 2);
                                    PV.current.style.left = `${VV}%`, PV.current.style.width = 100 * XV.Ft + "%", XV.isCatching !== jV.current && (jV.current = XV.isCatching, XV.isCatching ? PV.current.classList.add("catching") : PV.current.classList.remove("catching"))
                                  }
                                  pV.current && (pV.current.style.left = 100 * XV.moverPosition + "%"), gV.current && (gV.current.value = XV.progress)
                                }));
                                return () => {
                                  VV()
                                }
                              }), [bV]), (0, SV.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, SV.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, SV.jsx)(fV.b, {
                                    text: ZV
                                  })
                                }), (0, SV.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: gV
                                }), (0, SV.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, SV.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: PV
                                  }), (0, SV.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: pV,
                                    children: (0, SV.jsx)("span", {
                                      children: cV && (0, SV.jsx)(fV.b, {
                                        text: [{
                                          icon: cV,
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
                          var LV = PV(674);
                          const TV = (0, tV.memo)((function(VV) {
                              let {
                                initialParameters: XV
                              } = VV;
                              const PV = (0, tV.useRef)(null),
                                pV = XV.label,
                                gV = XV.vt,
                                {
                                  icon: jV,
                                  scale: ZV,
                                  rotation: cV
                                } = null !== XV && void 0 !== XV ? XV : {},
                                bV = 100 * (.5 - gV / 2),
                                kV = 100 * gV,
                                TV = (0, IV.d)();
                              return (0, tV.useEffect)((() => {
                                const VV = TV.onFrame((() => {
                                  const VV = TV.getState();
                                  if (!VV.isActive || !PV.current) return;
                                  const XV = VV.state;
                                  PV.current.style.left = 100 * XV.markerPosition + "%"
                                }));
                                return () => {
                                  VV()
                                }
                              }), [TV]), (0, SV.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, LV.K)(ZV) && {
                                    "--scale": ZV
                                  },
                                  ...!(0, LV.K)(cV) && {
                                    "--rotation": `${cV}deg`
                                  }
                                },
                                children: [jV && (0, SV.jsx)(fV.b, {
                                  text: [{
                                    icon: jV
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, SV.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, SV.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${bV}%`,
                                      width: `${kV}%`
                                    }
                                  }), (0, SV.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: PV
                                  })]
                                }), (0, SV.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, SV.jsx)(fV.b, {
                                    text: pV
                                  })
                                })]
                              })
                            })),
                            wV = (0, tV.memo)((function(VV) {
                              let {
                                initialParameters: XV
                              } = VV;
                              const PV = (0, tV.useRef)(null),
                                [pV, gV] = (0, tV.useState)((() => new Array(XV.Bt).fill("pending"))),
                                [jV, ZV] = (0, tV.useState)((() => {
                                  const VV = XV.ht;
                                  return (0, LV.K)(VV) || VV <= 0 ? [] : new Array(VV).fill("pending")
                                })),
                                cV = XV.label,
                                {
                                  icon: bV
                                } = XV,
                                kV = (0, tV.useRef)(0),
                                TV = (0, tV.useRef)(0),
                                wV = (0, tV.useRef)([]),
                                nV = (0, IV.d)();
                              return (0, tV.useEffect)((() => {
                                const VV = nV.onFrame((() => {
                                  const VV = nV.getState();
                                  if (!VV.isActive || !PV.current) return;
                                  const XV = VV.state,
                                    tV = 30 + 60 * XV.outerCircleProgress;
                                  if (PV.current.setAttribute("r", String(tV)), !0 === XV.lastClickResult && XV.successes > kV.current) {
                                    PV.current.classList.remove("QTERhythmClickOuterCircle--miss"), PV.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const VV = setTimeout((() => {
                                      var VV;
                                      null === (VV = PV.current) || void 0 === VV || VV.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    wV.current.push(VV)
                                  } else if (!1 === XV.lastClickResult && XV.misses > TV.current) {
                                    PV.current.classList.remove("QTERhythmClickOuterCircle--hit"), PV.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const VV = setTimeout((() => {
                                      var VV;
                                      null === (VV = PV.current) || void 0 === VV || VV.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    wV.current.push(VV)
                                  }
                                  XV.successes === kV.current && XV.misses === TV.current || (kV.current = XV.successes, TV.current = XV.misses, gV((VV => {
                                    const PV = [...VV];
                                    for (let tV = 0; tV < XV.Bt; tV++) PV[tV] = tV < XV.successes ? "success" : "pending";
                                    return PV
                                  })), ZV((VV => {
                                    if (0 === VV.length) return VV;
                                    const PV = [...VV];
                                    for (let tV = 0; tV < PV.length; tV++) PV[tV] = tV < XV.misses ? "miss" : "pending";
                                    return PV
                                  })))
                                }));
                                return () => {
                                  VV();
                                  for (const VV of wV.current) clearTimeout(VV);
                                  wV.current = []
                                }
                              }), [nV]), (0, SV.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, SV.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: pV.map(((VV, XV) => (0, SV.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === VV ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, XV)))
                                }), (0, SV.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, SV.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, SV.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, SV.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: PV
                                    })]
                                  }), bV && (0, SV.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, SV.jsx)(fV.b, {
                                      text: [{
                                        icon: bV
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), jV.length > 0 && (0, SV.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: jV.map(((VV, XV) => (0, SV.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === VV ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, XV)))
                                }), (0, SV.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, SV.jsx)(fV.b, {
                                    text: cV
                                  })
                                })]
                              })
                            }));

                          function nV(VV) {
                            let {
                              qte: XV
                            } = VV;
                            switch (XV.type) {
                              case "progressBar":
                                return (0, SV.jsx)(gV, {
                                  initialParameters: XV.parameters
                                });
                              case "timedClick":
                                return (0, SV.jsx)(bV, {
                                  initialParameters: XV.parameters
                                });
                              case "gravityBar":
                                return (0, SV.jsx)(kV, {
                                  initialParameters: XV.parameters
                                });
                              case "precisionBar":
                                return (0, SV.jsx)(TV, {
                                  initialParameters: XV.parameters
                                });
                              case "rhythmClick":
                                return (0, SV.jsx)(wV, {
                                  initialParameters: XV.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const eV = (0, tV.memo)((function() {
                            const [VV, XV] = (0, tV.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, pV.f)("qteStateUpdated", (VV => {
                              XV(VV)
                            })), VV.isActive && VV.type ? (0, SV.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, SV.jsx)(nV, {
                                qte: VV
                              })
                            }) : null
                          }))
                        }, 6201: (VV, XV, PV) => {
                          PV.d(XV, {
                            b: () => SV,
                            d: () => gV
                          });
                          var tV = PV(70),
                            pV = PV(1470),
                            fV = PV(6210);
                          const IV = {
                              getState: () => fV.d.getCurrentState(),
                              onFrame: pV.E
                            },
                            SV = (0, tV.createContext)(IV);

                          function gV() {
                            return (0, tV.useContext)(SV)
                          }
                        }, 6290: (VV, XV, PV) => {
                          PV.d(XV, {
                            e: () => zV,
                            f: () => iV
                          });
                          var tV = PV(6297),
                            pV = PV(396);
                          const fV = 120,
                            IV = 260,
                            SV = 1.15,
                            gV = 1.2,
                            jV = 2,
                            ZV = 1.08,
                            cV = .8,
                            bV = .95,
                            kV = 8,
                            LV = "[\"')\\]\u300d\u300f\uff09]*",
                            TV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${LV}$`),
                            wV = new RegExp(`[?\uff1f]${LV}$`),
                            nV = new RegExp(`[!\uff01]${LV}$`),
                            eV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            sV = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            YV = new RegExp(`[${sV}]`),
                            UV = new RegExp(`[${sV}]|[^${sV}]+`, "g"),
                            CV = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function lV(VV) {
                            let XV = 2166136261;
                            for (let PV = 0; PV < VV.length; PV++) XV ^= VV.charCodeAt(PV), XV = Math.imul(XV, 16777619);
                            return (XV >>> 0) / 4294967295 * 2 - 1
                          }

                          function EV(VV) {
                            var XV;
                            if (YV.test(VV)) return 1;
                            const PV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              tV = PV.replace(/[^0-9]/g, "");
                            if (tV.length > 0 && !/\p{L}/u.test(PV)) return Math.min(tV.length, 4);
                            const pV = null !== (XV = PV.match(CV)) && void 0 !== XV ? XV : [];
                            if (0 === pV.length) {
                              var fV, IV;
                              const VV = null !== (fV = null === (IV = PV.match(/\p{L}/gu)) || void 0 === IV ? void 0 : IV.length) && void 0 !== fV ? fV : 0;
                              return 0 === VV ? 0 : Math.min(Math.max(1, Math.round(VV / 2.5)), kV)
                            }
                            const SV = PV.replace(/[^\p{L}]/gu, ""),
                              gV = pV.length > 1 && "e" === pV.at(-1) && SV.endsWith("e") && !SV.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(VV.replace(/[^\p{L}]/gu, ""));
                            return Math.min(pV.length - (gV ? 1 : 0), kV)
                          }

                          function OV(VV) {
                            return VV.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function FV(VV) {
                            const XV = VV.replace(/[^\p{L}]/gu, "");
                            return XV.length >= 2 && XV === XV.toUpperCase() && XV !== XV.toLowerCase()
                          }

                          function KV(VV, XV) {
                            var PV;
                            const kV = XV && (0, tV.n)(XV),
                              LV = null !== (PV = null === kV || void 0 === kV ? void 0 : kV.syllableMs) && void 0 !== PV ? PV : tV.c,
                              sV = function(VV) {
                                const XV = [];
                                for (const tV of (0, pV.cc)(VV))
                                  if ("string" === typeof tV)
                                    for (const VV of tV.split(/(\s+)/)) {
                                      if ("" === VV) continue;
                                      if (/^\s+$/.test(VV)) {
                                        XV.push({
                                          kind: "space",
                                          text: VV
                                        });
                                        continue
                                      }
                                      if (!YV.test(VV)) {
                                        XV.push({
                                          kind: "word",
                                          text: VV,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let tV = !0;
                                      for (const pV of null !== (PV = VV.match(UV)) && void 0 !== PV ? PV : []) {
                                        var PV;
                                        const VV = XV.at(-1);
                                        tV || "word" !== (null === VV || void 0 === VV ? void 0 : VV.kind) || YV.test(pV) || /[\p{L}\p{N}]/u.test(pV) ? (tV || XV.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), XV.push({
                                          kind: "word",
                                          text: pV,
                                          delayMs: 0
                                        }), tV = !1) : VV.text += pV
                                      }
                                    } else XV.push({
                                      kind: "icon",
                                      text: tV.icon,
                                      delayMs: 0
                                    });
                                return XV
                              }(VV),
                              CV = [];
                            let KV = [];
                            for (const tV of sV) "space" !== tV.kind && (KV.push(tV), TV.test(tV.text) && (CV.push(KV), KV = []));
                            CV.push(KV);
                            const rV = [];
                            let WV = 0;
                            for (const tV of CV) {
                              var dV, aV;
                              const VV = null !== (dV = null === (aV = tV.at(-1)) || void 0 === aV ? void 0 : aV.text) && void 0 !== dV ? dV : "",
                                XV = wV.test(VV),
                                PV = nV.test(VV),
                                pV = tV.map((VV => "word" === VV.kind ? EV(VV.text) : 1)),
                                sV = pV.findLastIndex((VV => VV > 0));
                              for (const [wV, nV] of tV.entries()) {
                                const VV = "word" === nV.kind,
                                  tV = pV[wV];
                                nV.delayMs = WV;
                                for (let pV = 0; kV && pV < tV; pV++) {
                                  const {
                                    intonation: fV
                                  } = kV;
                                  let IV = sV > 0 ? -fV.declineSemitones * (wV / sV) : 0;
                                  IV += lV(`${OV(nV.text)}|${pV}`) * fV.variationSemitones;
                                  const TV = Math.min(1, fV.variationSemitones);
                                  let eV = kV.glideSemitones,
                                    YV = 1;
                                  PV && (IV += fV.exclaimLiftSemitones, YV *= SV), XV && wV === sV && (IV += fV.questionRiseSemitones * (tV > 1 ? .5 + .5 * pV / (tV - 1) : 1), pV === tV - 1 && (eV = Math.abs(eV) + fV.questionRiseSemitones / 2)), VV && FV(nV.text) && (IV += jV * TV, YV *= gV), tV > 1 && 0 === pV && (IV += cV * TV, YV *= ZV), rV.push({
                                    atMs: WV + pV * LV,
                                    semitones: IV,
                                    glideSemitones: eV,
                                    durationMs: pV < tV - 1 ? Math.min(kV.durationMs, LV * bV) : kV.durationMs,
                                    level: YV
                                  })
                                }
                                WV += tV * LV + (TV.test(nV.text) ? IV : eV.test(nV.text) ? fV : 0)
                              }
                            }
                            return {
                              pieces: sV.map((VV => "space" === VV.kind ? VV : "icon" === VV.kind ? {
                                kind: "icon",
                                icon: VV.text,
                                delayMs: VV.delayMs
                              } : {
                                kind: "word",
                                text: VV.text,
                                delayMs: VV.delayMs
                              })),
                              blips: rV
                            }
                          }
                          var rV = PV(1338),
                            WV = PV(1406),
                            dV = PV(2305);

                          function aV(VV) {
                            if ("string" === typeof VV) return VV;
                            const XV = WV.h.get().getCurrentLanguageCode();
                            return (0, rV.w)(XV, VV.translationKey, (0, rV.v)(VV.params, dV.d.shown))
                          }

                          function iV(VV) {
                            const XV = void 0 === VV.voice ? null : (0, tV.q)(VV.voice),
                              PV = XV && (0, tV.n)(XV);
                            return {
                              plan: KV(aV(VV.line), PV),
                              synth: PV
                            }
                          }

                          function zV(VV) {
                            const XV = [];
                            let PV = [];
                            for (const [pV, fV] of VV.entries()) {
                              var tV;
                              "space" === fV.kind && (" " !== fV.text || "icon" !== (null === (tV = VV[pV + 1]) || void 0 === tV ? void 0 : tV.kind)) ? (PV.length > 0 && XV.push(PV), XV.push([fV]), PV = []) : PV.push(fV)
                            }
                            return PV.length > 0 && XV.push(PV), XV
                          }
                        }, 6299: (VV, XV, PV) => {
                          PV.d(XV, {
                            e: () => ZV,
                            g: () => cV
                          });
                          var tV = PV(6303),
                            pV = PV(24);
                          const fV = .25,
                            IV = .85,
                            SV = .02,
                            gV = .01;

                          function jV(VV, XV, PV, tV, pV, fV, SV) {
                            const {
                              waveform: gV,
                              pitchHz: jV,
                              attackMs: ZV,
                              releaseMs: cV,
                              lowpassHz: bV
                            } = PV, kV = pV + tV.durationMs / 1e3, LV = jV * 2 ** (tV.semitones / 12), TV = VV.createOscillator();
                            TV.type = gV, TV.frequency.setValueAtTime(LV, pV), TV.frequency.exponentialRampToValueAtTime(LV * 2 ** (tV.glideSemitones / 12), kV);
                            const wV = pV + Math.min(ZV, tV.durationMs) / 1e3,
                              nV = VV.createGain();
                            nV.gain.setValueAtTime(0, pV), nV.gain.linearRampToValueAtTime(fV, wV), nV.gain.linearRampToValueAtTime(fV * IV, Math.max(wV, kV - cV / 1e3)), nV.gain.linearRampToValueAtTime(0, kV);
                            const eV = [TV];
                            if (null !== bV) {
                              const XV = VV.createBiquadFilter();
                              XV.type = "lowpass", XV.frequency.value = bV, eV.push(XV)
                            }
                            eV.push(nV, XV);
                            for (let IV = 1; IV < eV.length; IV++) eV[IV - 1].connect(eV[IV]);
                            return TV.onended = () => {
                              for (const VV of eV.slice(0, -1)) VV.disconnect();
                              SV()
                            }, TV.start(pV), TV.stop(kV), TV
                          }

                          function ZV(VV, XV, PV, tV, pV, IV) {
                            if (0 === tV.length) return IV(), () => {};
                            const ZV = fV * PV.volume * pV,
                              cV = VV.createGain();
                            cV.connect(XV);
                            const bV = VV.currentTime + SV,
                              kV = new Set;
                            for (const fV of tV) {
                              const XV = jV(VV, cV, PV, fV, bV + fV.atMs / 1e3, ZV * fV.level, (() => {
                                kV.delete(XV), 0 === kV.size && (cV.disconnect(), IV())
                              }));
                              kV.add(XV)
                            }
                            return () => {
                              const XV = VV.currentTime;
                              cV.gain.setTargetAtTime(0, XV, gV);
                              for (const VV of kV) try {
                                VV.stop(XV + 5 * gV)
                              } catch {}
                            }
                          }

                          function cV(VV, XV) {
                            var PV;
                            const fV = tV.Howler.ctx,
                              IV = tV.Howler.masterGain;
                            if (!fV || !IV || !pV.b.get("soundOnFromAd")) return () => {};
                            const SV = tV.Howler;
                            return null === (PV = SV._autoResume) || void 0 === PV || PV.call(SV), ZV(fV, IV, VV, XV, pV.b.get("soundVolume"), (() => {
                              var VV;
                              null === (VV = SV._autoSuspend) || void 0 === VV || VV.call(SV)
                            }))
                          }
                        }, 6271: (VV, XV, PV) => {
                          PV.d(XV, {
                            c: () => SV,
                            d: () => pV,
                            f: () => gV,
                            h: () => IV,
                            k: () => fV
                          });
                          var tV = PV(6264);
                          const pV = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            fV = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            IV = `${tV.h} lists every page of the Bloxd Code API docs.`;

                          function SV(VV, XV) {
                            return `${VV.url}${encodeURIComponent(XV.toWellFormed())}`
                          }

                          function gV(VV) {
                            const XV = SV(pV, VV);
                            return XV.length <= 3e4 ? {
                              url: XV,
                              sendsPrompt: !0
                            } : {
                              url: new URL(pV.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6303: (VV, XV, PV) => {
                          PV.r(XV), PV.d(XV, {
                            Howl: () => pV.Howl,
                            Howler: () => pV.Howler,
                            musicOutput: () => sV,
                            readyAudioContext: () => YV,
                            whenAudioOutput: () => TV
                          });
                          var tV, pV = PV(6312),
                            fV = PV(5249),
                            IV = PV(5990);
                          const SV = pV.Howler;

                          function gV() {
                            var VV, XV;
                            if (SV.ctx || !SV.usingWebAudio || "undefined" === typeof AudioContext || !(0, IV.j)()) return;
                            const PV = navigator.audioSession;
                            let tV;
                            "auto" === (null === PV || void 0 === PV ? void 0 : PV.type) && (PV.type = "ambient");
                            try {
                              tV = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const pV = tV.createGain();
                            pV.gain.setValueAtTime(SV._muted ? 0 : null !== (VV = SV._volume) && void 0 !== VV ? VV : 1, tV.currentTime), pV.connect(tV.destination), SV.ctx = tV, SV.masterGain = pV, null === (XV = SV._setup) || void 0 === XV || XV.call(SV)
                          }
                          SV._mobileUnloaded = !0;
                          const jV = SV.volume.bind(pV.Howler);
                          SV.volume = function() {
                            return gV(), jV(...arguments)
                          };
                          const ZV = SV.mute.bind(pV.Howler);
                          SV.mute = VV => (gV(), ZV(VV));
                          const cV = pV.Howl.prototype,
                            bV = cV.init;
                          cV.init = function(VV) {
                            return gV(), bV.call(this, VV)
                          };
                          let kV = [];
                          const LV = SV._setup;

                          function TV(VV) {
                            SV.ctx && SV.masterGain ? VV() : kV.push(VV)
                          }

                          function wV() {
                            for (; SV._html5AudioPool.length < SV.html5PoolSize;) {
                              const VV = new Audio;
                              VV._unlocked = !0, SV._releaseHtml5Audio(VV)
                            }
                            for (const XV of SV._howls)
                              if (!XV._webAudio)
                                for (const PV of XV._getSoundIds()) {
                                  var VV;
                                  const tV = null === (VV = XV._soundById(PV)) || void 0 === VV ? void 0 : VV._node;
                                  tV && !tV._unlocked && (tV._unlocked = !0, tV.load())
                                }
                          }
                          SV._setup = function() {
                            if (null === LV || void 0 === LV || LV.call(this), SV.ctx && SV.masterGain && kV.length > 0) {
                              const XV = kV;
                              kV = [];
                              for (const PV of XV) try {
                                PV()
                              } catch (VV) {
                                console.error("Audio output waiter failed", VV)
                              }
                            }
                          }, (0, IV.j)() && (SV._unlockAudio = () => {
                            const VV = SV.ctx;
                            if (SV._audioUnlocked || !VV) return;
                            SV.autoUnlock = !1;
                            const XV = VV.createBuffer(1, 1, 22050);
                            SV._scratchBuffer = XV;
                            const PV = new AbortController;
                            let tV = "afterPaint";
                            const pV = () => {
                                var tV;
                                if (SV._audioUnlocked) return;
                                null === (tV = SV._autoResume) || void 0 === tV || tV.call(SV);
                                const pV = VV.createBufferSource();
                                pV.buffer = XV, pV.connect(VV.destination), pV.start(0), VV.resume().catch((() => {})), pV.onended = () => {
                                  pV.disconnect(0), SV._audioUnlocked = !0, PV.abort();
                                  for (const VV of SV._howls) VV._emit("unlock")
                                }
                              },
                              gV = () => {
                                wV(), pV()
                              },
                              jV = XV => {
                                if (wV(), "inTap" === tV) {
                                  if ("running" === VV.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), pV()
                                } else "afterPaint" === tV && (tV = "queued", (0, fV.b)(XV.timeStamp, (() => {
                                  tV = "inTap", pV()
                                })))
                              };
                            for (const fV of ["touchstart", "touchend"]) document.addEventListener(fV, gV, {
                              capture: !0,
                              signal: PV.signal
                            });
                            for (const fV of IV.d) document.addEventListener(fV, jV, {
                              capture: !0,
                              signal: PV.signal
                            })
                          });
                          let nV = 0;
                          const eV = null === (tV = SV._autoSuspend) || void 0 === tV ? void 0 : tV.bind(pV.Howler);

                          function sV() {
                            YV();
                            const {
                              ctx: VV,
                              masterGain: XV
                            } = SV;
                            return VV && XV ? {
                              ctx: VV,
                              destination: XV,
                              holdAwake: VV => {
                                var XV, PV;
                                (nV += VV ? 1 : -1, VV) ? null === (XV = SV._autoResume) || void 0 === XV || XV.call(SV): null === (PV = SV._autoSuspend) || void 0 === PV || PV.call(SV)
                              },
                              wake: () => {
                                var XV;
                                "running" !== VV.state && (null === (XV = SV._autoResume) || void 0 === XV || XV.call(SV), VV.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function YV() {
                            var VV;
                            (SV.volume(), SV.ctx && SV.autoUnlock) && (null === (VV = SV._unlockAudio) || void 0 === VV || VV.call(SV))
                          }
                          eV && (SV._autoSuspend = () => nV > 0 ? pV.Howler : eV())
                        }, 6178: (VV, XV, PV) => {
                          PV.d(XV, {
                            B: () => bV,
                            e: () => tV,
                            f: () => IV,
                            h: () => wV,
                            k: () => TV,
                            l: () => SV,
                            m: () => pV,
                            p: () => fV,
                            t: () => LV,
                            x: () => kV
                          });
                          const tV = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function pV(VV) {
                            try {
                              return decodeURIComponent(VV.slice(1))
                            } catch {
                              return VV.slice(1)
                            }
                          }

                          function fV(VV) {
                            return VV.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const IV = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${tV.source}`, "g");

                          function SV(VV, XV) {
                            return 2 === VV.length ? XV.replace(/^ (.*) $/, "$1") : XV
                          }

                          function gV(VV) {
                            return "" === VV.trim()
                          }

                          function jV(VV) {
                            const XV = [];
                            for (const PV of VV.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) XV.length > 0 && XV[XV.length - 1].endsWith("\\") ? XV[XV.length - 1] += `|${PV}` : XV.push(PV);
                            return XV.map((VV => VV.trim().replaceAll("\\|", "|")))
                          }
                          const ZV = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function cV(VV) {
                            const XV = [],
                              PV = [{
                                indent: -1,
                                items: XV
                              }];
                            let tV = null;
                            for (const pV of VV) {
                              const VV = pV.match(ZV);
                              if (!VV) {
                                tV && (tV.text += ` ${pV.trim()}`);
                                continue
                              }
                              const XV = VV[1].replace(/\t/g, "  ").length;
                              for (; XV <= PV[PV.length - 1].indent;) PV.pop();
                              tV = {
                                text: VV[3].trim(),
                                children: []
                              }, PV[PV.length - 1].items.push(tV), PV.push({
                                indent: XV,
                                items: tV.children
                              })
                            }
                            return XV
                          }

                          function bV(VV) {
                            const XV = VV.replace(/\r\n/g, "\n").split("\n"),
                              PV = [];
                            let tV = 0;
                            for (; tV < XV.length;) {
                              const VV = XV[tV];
                              if (gV(VV)) {
                                tV++;
                                continue
                              }
                              const pV = VV.match(/^\s*```\s*(\w*)\s*$/);
                              if (pV) {
                                const VV = [];
                                for (tV++; tV < XV.length && !/^\s*```\s*$/.test(XV[tV]);) VV.push(XV[tV]), tV++;
                                tV++, PV.push({
                                  kind: "code",
                                  lang: pV[1] || "text",
                                  code: VV.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const IV = VV.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (IV) {
                                const VV = IV[2].trim();
                                PV.push({
                                  kind: "heading",
                                  level: IV[1].length,
                                  text: VV,
                                  anchor: fV(VV)
                                }), tV++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(VV)) {
                                PV.push({
                                  kind: "rule"
                                }), tV++;
                                continue
                              }
                              if (VV.trim().startsWith("|") && tV + 1 < XV.length && /^\s*\|[\s:|-]+\|\s*$/.test(XV[tV + 1])) {
                                const pV = jV(VV),
                                  fV = [];
                                for (tV += 2; tV < XV.length && XV[tV].trim().startsWith("|");) fV.push(jV(XV[tV])), tV++;
                                PV.push({
                                  kind: "table",
                                  header: pV,
                                  rows: fV
                                });
                                continue
                              }
                              if (VV.startsWith(">")) {
                                const VV = [];
                                for (; tV < XV.length && XV[tV].startsWith(">");) VV.push(XV[tV].replace(/^>\s?/, "")), tV++;
                                PV.push({
                                  kind: "quote",
                                  blocks: bV(VV.join("\n"))
                                });
                                continue
                              }
                              if (ZV.test(VV)) {
                                const pV = [],
                                  fV = /^\s*\d+\./.test(VV);
                                for (; tV < XV.length && !gV(XV[tV]) && (ZV.test(XV[tV]) || /^\s+\S/.test(XV[tV]));) pV.push(XV[tV]), tV++;
                                PV.push({
                                  kind: "list",
                                  ordered: fV,
                                  items: cV(pV)
                                });
                                continue
                              }
                              const SV = [];
                              for (; tV < XV.length && !gV(XV[tV]) && !/^\s*```/.test(XV[tV]) && !/^#{1,6}\s/.test(XV[tV]) && !XV[tV].startsWith(">") && !ZV.test(XV[tV]) && (!XV[tV].trim().startsWith("|") || 0 !== SV.length);) SV.push(XV[tV].trim()), tV++;
                              0 === SV.length && (SV.push(XV[tV].trim()), tV++), PV.push({
                                kind: "paragraph",
                                text: SV.join(" ")
                              })
                            }
                            return PV
                          }

                          function kV(VV) {
                            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const PV = bV(VV);
                            let tV = "";
                            const pV = [],
                              fV = [],
                              IV = new Map;
                            for (const jV of PV) {
                              if ("heading" === jV.kind) {
                                var SV;
                                const VV = (null !== (SV = IV.get(jV.anchor)) && void 0 !== SV ? SV : 0) + 1;
                                IV.set(jV.anchor, VV), VV > 1 && (jV.anchor = `${jV.anchor}-${VV}`)
                              }
                              if ("heading" === jV.kind && 1 === jV.level && !tV) {
                                tV = jV.text;
                                continue
                              }
                              if ("heading" === jV.kind && jV.level <= XV) {
                                fV.push({
                                  heading: jV,
                                  blocks: []
                                });
                                continue
                              }
                              const VV = fV.at(-1);
                              VV ? VV.blocks.push(jV) : pV.push(jV)
                            }
                            const gV = VV => {
                              for (;
                                "rule" === (null === (XV = VV.at(-1)) || void 0 === XV ? void 0 : XV.kind);) {
                                var XV;
                                VV.pop()
                              }
                            };
                            gV(pV);
                            for (const jV of fV) gV(jV.blocks);
                            return {
                              title: tV,
                              intro: pV,
                              sections: fV
                            }
                          }

                          function LV(VV) {
                            return [{
                              heading: null,
                              blocks: VV.intro
                            }, ...VV.sections.map((VV => ({
                              heading: VV.heading,
                              blocks: VV.blocks
                            })))]
                          }

                          function TV(VV) {
                            return VV.flatMap((VV => "code" === VV.kind ? [VV] : "quote" === VV.kind ? TV(VV.blocks) : []))
                          }

                          function wV(VV) {
                            switch (VV.kind) {
                              case "heading":
                              case "paragraph":
                                return VV.text;
                              case "code":
                                return VV.code;
                              case "table":
                                return [VV.header, ...VV.rows].map((VV => VV.join(" "))).join(" ");
                              case "list": {
                                const XV = VV => VV.map((VV => `${VV.text} ${XV(VV.children)}`)).join(" ");
                                return XV(VV.items)
                              }
                              case "quote":
                                return VV.blocks.map(wV).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6264: (VV, XV, PV) => {
                          PV.d(XV, {
                            b: () => pV,
                            e: () => gV,
                            g: () => fV,
                            h: () => IV,
                            l: () => SV,
                            p: () => wV,
                            q: () => ZV,
                            u: () => cV,
                            x: () => TV,
                            z: () => kV
                          });
                          var tV = PV(1900);
                          const pV = 24e3,
                            fV = "/docs/llms.txt",
                            IV = `${tV.d}${fV}`,
                            SV = "/llms.txt",
                            gV = "/docs/llms-full.txt";

                          function jV(VV) {
                            return VV || "index"
                          }

                          function ZV(VV) {
                            return `/docs/${jV(VV)}.md`
                          }

                          function cV(VV, XV) {
                            return `/docs/${jV(VV)}/${XV+1}.md`
                          }
                          const bV = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function kV(VV) {
                            const XV = bV.exec(VV);
                            return null === XV ? null : {
                              name: XV[1],
                              part: void 0 === XV[2] ? null : Number(XV[2])
                            }
                          }
                          const LV = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function TV(VV) {
                            const XV = LV.exec(VV);
                            if (null === XV) return null;
                            const [, PV = "", tV] = XV;
                            return void 0 === tV ? ZV(PV) : cV(PV, Number(tV) - 1)
                          }

                          function wV(VV) {
                            return `/docsHtml/${jV(VV)}.html`
                          }
                        }, 6321: (VV, XV, PV) => {
                          function tV(VV) {
                            return {
                              notAfter: VV
                            }
                          }
                          PV.d(XV, {
                            b: () => gV,
                            f: () => jV,
                            j: () => SV,
                            m: () => tV,
                            n: () => pV,
                            p: () => fV,
                            s: () => IV,
                            t: () => ZV,
                            v: () => cV
                          });
                          const pV = tV("\\w$."),
                            fV = tV("\\w.,");

                          function IV(VV) {
                            return XV => gV(XV, VV)
                          }

                          function SV(VV) {
                            return XV => !VV.test(XV.input.slice(0, XV.index))
                          }

                          function gV(VV, XV) {
                            return VV.index > 0 && new RegExp(`[${XV}]`).test(VV.input[VV.index - 1])
                          }

                          function jV(VV, XV, PV) {
                            return function(VV) {
                              return void 0 !== VV && "function" !== typeof VV
                            }(PV) ? function(VV, XV, PV) {
                              const tV = XV.flags.replace(/[gy]/g, ""),
                                pV = new RegExp(`[^${PV}](?:${XV.source})`, `${tV}g`),
                                fV = [],
                                IV = PV => {
                                  const tV = PV.index + PV[0].length;
                                  return ("" === PV[0] ? bV(VV, XV, tV) : tV) - 1
                                },
                                SV = new RegExp(`(?:${XV.source})`, `${tV}y`).exec(VV);
                              if (SV) {
                                if (fV.push(SV), !XV.global) return fV;
                                pV.lastIndex = IV(SV)
                              }
                              for (let gV = pV.exec(VV); gV; gV = pV.exec(VV)) {
                                const PV = bV(VV, XV, gV.index) - gV.index;
                                if (gV[0] = gV[0].slice(PV), gV.index += PV, fV.push(gV), !XV.global) break;
                                pV.lastIndex = IV(gV)
                              }
                              return fV
                            }(VV, XV, PV.notAfter) : function(VV, XV, PV) {
                              const tV = new RegExp(XV.source, `${XV.flags.replace(/[gy]/g,"")}g`),
                                pV = [];
                              for (let fV = tV.exec(VV); fV; fV = tV.exec(VV))
                                if (!PV || PV(fV)) {
                                  if (pV.push(fV), !XV.global) break;
                                  "" === fV[0] && (tV.lastIndex = bV(VV, XV, tV.lastIndex))
                                } else tV.lastIndex = bV(VV, XV, fV.index);
                              return pV
                            }(VV, XV, PV)
                          }

                          function ZV(VV, XV, PV, tV) {
                            let pV = "",
                              fV = 0;
                            for (const IV of jV(VV, XV, PV)) pV += VV.slice(fV, IV.index) + tV(IV), fV = IV.index + IV[0].length;
                            return pV + VV.slice(fV)
                          }

                          function cV(VV, XV, PV) {
                            const tV = [];
                            let pV = 0;
                            for (const fV of jV(VV, XV, PV)) tV.push(VV.slice(pV, fV.index)), pV = fV.index + fV[0].length;
                            return [...tV, VV.slice(pV)]
                          }

                          function bV(VV, XV, PV) {
                            var tV;
                            return PV + (XV.unicode && (null !== (tV = VV.codePointAt(PV)) && void 0 !== tV ? tV : 0) > 65535 ? 2 : 1)
                          }
                        }, 6297: (VV, XV, PV) => {
                          PV.d(XV, {
                            c: () => pV,
                            g: () => tV,
                            k: () => fV,
                            n: () => gV,
                            q: () => IV
                          });
                          const tV = ["sine", "triangle", "square", "sawtooth"],
                            pV = 55,
                            fV = {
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

                          function IV(VV) {
                            return "string" !== typeof VV ? VV : Object.hasOwn(fV, VV) ? fV[VV] : null
                          }

                          function SV(VV, XV, PV) {
                            return Math.min(PV, Math.max(XV, VV))
                          }

                          function gV(VV) {
                            const XV = SV(VV.durationMs, 10, 500),
                              PV = SV(VV.attackMs, 0, XV),
                              {
                                intonation: pV
                              } = VV;
                            return {
                              waveform: tV.includes(VV.waveform) ? VV.waveform : "sine",
                              pitchHz: SV(VV.pitchHz, 20, 4e3),
                              glideSemitones: SV(VV.glideSemitones, -24, 24),
                              durationMs: XV,
                              attackMs: PV,
                              releaseMs: SV(VV.releaseMs, 0, XV - PV),
                              lowpassHz: null === VV.lowpassHz ? null : SV(VV.lowpassHz, 20, 2e4),
                              volume: SV(VV.volume, 0, 2),
                              intonation: {
                                variationSemitones: SV(pV.variationSemitones, 0, 6),
                                declineSemitones: SV(pV.declineSemitones, 0, 12),
                                questionRiseSemitones: SV(pV.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: SV(pV.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: SV(VV.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const VV in modules) Object.freeze(modules[VV]);