export const id = 94;
export const ids = [94, 110];
export const modules = {
    5709: (JJ, ZJ, cJ) => {
      cJ.d(ZJ, {
        b: () => gJ,
        e: () => pJ
      });
      var eJ = cJ(1116),
        sJ = cJ.n(eJ),
        nJ = cJ(45),
        WJ = cJ(1201),
        PJ = cJ(5711),
        xJ = cJ(2046),
        FJ = cJ(3482),
        iJ = cJ(5717),
        hJ = cJ(1317);
      const SJ = new WeakMap;
      let RJ = 0;

      function CJ(JJ) {
        let ZJ = SJ.get(JJ);
        return void 0 === ZJ && (ZJ = RJ++, SJ.set(JJ, ZJ)), ZJ
      }

      function tJ(JJ) {
        let {
          piece: ZJ
        } = JJ;
        return "space" === ZJ.kind ? (0, hJ.jsx)(hJ.Fragment, {
          children: ZJ.text
        }) : (0, hJ.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${ZJ.delayMs}ms`
          },
          children: (0, hJ.jsx)(PJ.c, {
            text: "icon" === ZJ.kind ? `[[${ZJ.icon}]]` : ZJ.text
          })
        })
      }

      function gJ(JJ) {
        let {
          display: ZJ
        } = JJ;
        const {
          selectedLanguage: cJ
        } = (0, WJ.y)(), eJ = (0, nJ.useMemo)((() => (0, iJ.c)((0, iJ.e)(ZJ).plan.pieces)), [ZJ, cJ.code]);
        return (0, hJ.jsxs)("div", {
          className: sJ()("Dialogue", {
            DialogueAnimateIn: !1 !== ZJ.animateIn
          }),
          children: [ZJ.speakerName && (0, hJ.jsx)(xJ.b, {
            text: ZJ.speakerName,
            className: "DialogueSpeaker"
          }), (0, hJ.jsx)("p", {
            className: "DialogueLine",
            children: eJ.map(((JJ, ZJ) => 1 === JJ.length && "space" === JJ[0].kind ? JJ[0].text : (0, hJ.jsx)("span", {
              className: "DialogueGlue",
              children: JJ.map(((JJ, ZJ) => (0, hJ.jsx)(tJ, {
                piece: JJ
              }, ZJ)))
            }, ZJ)))
          })]
        })
      }
      const pJ = (0, nJ.memo)((function() {
        const JJ = (0, FJ.h)("dialogue");
        return (0, hJ.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: JJ && (0, hJ.jsx)(gJ, {
            display: JJ
          }, CJ(JJ))
        })
      }))
    },
    5594: (JJ, ZJ, cJ) => {
        cJ.r(ZJ), cJ.d(ZJ, {
          default: () => sW
        });
        var eJ = cJ(45),
          sJ = cJ(1116),
          nJ = cJ.n(sJ),
          WJ = cJ(1615),
          PJ = cJ(1623),
          xJ = cJ(16),
          FJ = cJ(56),
          iJ = cJ(5597),
          hJ = cJ(5609),
          SJ = cJ(5614),
          RJ = cJ(5122),
          CJ = cJ(1317);
        const tJ = "/textures/docs/icons";

        function gJ(JJ) {
          let {
            name: ZJ,
            isTinted: cJ,
            className: eJ,
            style: sJ
          } = JJ;
          const WJ = `${tJ}/${ZJ}.png`;
          return cJ ? (0, CJ.jsxs)("span", {
            className: nJ()("DocsPixelIcon", "Tinted", eJ),
            "aria-hidden": "true",
            style: sJ,
            children: [(0, CJ.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${WJ}")`,
                WebkitMaskImage: `url("${WJ}")`
              }
            }), (0, CJ.jsx)("img", {
              src: WJ,
              alt: ""
            })]
          }) : (0, CJ.jsx)("img", {
            className: nJ()("DocsPixelIcon", eJ),
            src: WJ,
            alt: "",
            "aria-hidden": "true",
            style: sJ
          })
        }
        const pJ = 1500;

        function qJ() {
          const [JJ, ZJ] = (0, eJ.useState)(null);
          (0, eJ.useEffect)((() => {
            if (null === JJ) return;
            const cJ = setTimeout((() => {
              ZJ(null)
            }), pJ);
            return () => {
              clearTimeout(cJ)
            }
          }), [JJ]);
          return [JJ, JJ => {
            (0, RJ.e)(JJ).then((() => {
              ZJ({
                text: JJ,
                failed: !1
              })
            }), (cJ => {
              console.error("Could not copy to the clipboard", cJ), ZJ({
                text: JJ,
                failed: !0
              })
            }))
          }]
        }

        function jJ(JJ) {
          let {
            text: ZJ,
            label: cJ,
            className: eJ
          } = JJ;
          const [sJ, WJ] = qJ(), PJ = !1 === (null === sJ || void 0 === sJ ? void 0 : sJ.failed);
          return (0, CJ.jsxs)("button", {
            type: "button",
            className: nJ()("DocsCopyButton", eJ, {
              Copied: PJ
            }),
            title: "Copy to clipboard",
            "aria-label": cJ ? void 0 : `Copy ${ZJ}`,
            onClick: JJ => {
              JJ.stopPropagation(), WJ(ZJ)
            },
            children: [(0, CJ.jsx)(gJ, {
              name: PJ ? "check" : "copy"
            }), cJ && (0, CJ.jsx)("span", {
              children: PJ ? "Copied" : null !== sJ && void 0 !== sJ && sJ.failed ? "Copy failed" : cJ
            })]
          })
        }
        iJ.d.registerLanguage("javascript", hJ.e), iJ.d.registerLanguage("typescript", SJ.d);
        const IJ = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          wJ = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          LJ = 24;

        function AJ(JJ) {
          let {
            code: ZJ,
            lang: cJ,
            compact: sJ = !1
          } = JJ;
          const WJ = (0, eJ.useMemo)((() => function(JJ, ZJ) {
              const cJ = IJ[ZJ];
              return cJ ? iJ.d.highlight(JJ, {
                language: cJ
              }).value : JJ.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(ZJ, cJ)), [ZJ, cJ]),
            PJ = ZJ.split("\n").length,
            xJ = !sJ && PJ > LJ + 6,
            [FJ, hJ] = (0, eJ.useState)(!1),
            SJ = IJ[cJ];
          return (0, CJ.jsxs)("div", {
            className: nJ()("DocsCodeBlock", {
              Compact: sJ,
              Collapsed: xJ && !FJ
            }),
            children: [!sJ && (0, CJ.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, CJ.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: SJ ? wJ[SJ] : "Text"
              }), (0, CJ.jsx)(jJ, {
                text: ZJ,
                label: "Copy"
              })]
            }), (0, CJ.jsx)("pre", {
              children: (0, CJ.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: WJ
                }
              })
            }), xJ && (0, CJ.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": FJ,
              onClick: () => {
                hJ(!FJ)
              },
              children: [(0, CJ.jsx)(gJ, {
                name: FJ ? "chevron-up" : "chevron-down"
              }), FJ ? "Show less" : `Show all ${PJ} lines`]
            })]
          })
        }
        var bJ = cJ(5621);
        var EJ = cJ(5630);
        const HJ = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function aJ(JJ) {
          const ZJ = new Map;
          let cJ, eJ = [],
            sJ = !1;
          const nJ = () => {
            cJ && ZJ.set(cJ.name, cJ.lines.join("\n").trimEnd())
          };
          for (const WJ of JJ.split("\n")) {
            const JJ = WJ.match(HJ);
            sJ || WJ.startsWith("/*") ? (sJ || (nJ(), cJ = void 0), eJ.push(WJ), sJ = !WJ.includes("*/")) : JJ ? (nJ(), cJ = {
              name: JJ[1],
              lines: [...eJ, WJ]
            }, eJ = []) : cJ && (WJ.startsWith(" ") || WJ.startsWith("\t") || /^[}\])|]/.test(WJ)) ? cJ.lines.push(WJ) : cJ && "" !== WJ.trim() && (nJ(), cJ = void 0)
          }
          return nJ(), ZJ
        }

        function vJ(JJ) {
          return "methods" === JJ || "callbacks" === JJ || "settings" === JJ
        }
        const zJ = {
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
              setterSnippet: (JJ, ZJ) => `api.setClientOption(playerId, "${JJ}", ${ZJ})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (JJ, ZJ) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${JJ}", ${ZJ})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (JJ, ZJ) => `api.setMobSetting(mobId, "${JJ}", ${ZJ})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (JJ, ZJ) => `api.setVehicleSetting(vehicleId, "${JJ}", ${ZJ})`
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
          QJ = {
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

        function VJ(JJ) {
          return JJ.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function GJ(JJ) {
          let ZJ = !1;
          return JJ.split("\n").map((JJ => (JJ.startsWith("```") && (ZJ = !ZJ), !ZJ && /^#{3,} /.test(JJ) ? JJ.slice(1) : JJ))).join("\n")
        }

        function kJ(JJ) {
          return "readme" === JJ ? "getting-started" : VJ(JJ)
        }
        const dJ = "## Glossary of Referenced Types";
        const MJ = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...EJ.c.flatMap((JJ => {
            const ZJ = {
              id: JJ.id,
              slug: kJ(JJ.id),
              title: JJ.title,
              markdown: JJ.content,
              ...zJ[JJ.id]
            };
            if ("readme" === JJ.id) return function(JJ) {
              const ZJ = JJ.markdown.indexOf(dJ),
                cJ = JJ.markdown.indexOf("\n```", ZJ),
                eJ = JJ.markdown.indexOf("\n```", cJ + 1);
              if (-1 === ZJ || -1 === cJ || -1 === eJ) throw new Error(`Getting started has no "${dJ}" section with a code block`);
              const sJ = JJ.markdown.slice(ZJ + 31, cJ).trim(),
                nJ = [...aJ(JJ.markdown.slice(JJ.markdown.indexOf("\n", cJ + 1) + 1, eJ))].map((JJ => {
                  let [ZJ, cJ] = JJ;
                  return `## ${ZJ}\n\n\`\`\`ts\n${cJ}\n\`\`\`\n`
                })),
                WJ = JJ.markdown.slice(JJ.markdown.indexOf("\n", eJ + 1) + 1);
              return [{
                ...JJ,
                markdown: `${JJ.markdown.slice(0,ZJ)}${WJ}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${sJ}\n\n${nJ.join("\n")}`
              }]
            }(ZJ);
            if ("howTo" === JJ.id) {
              const {
                parent: JJ,
                guides: cJ
              } = function(JJ) {
                const [ZJ, ...cJ] = JJ.markdown.split(/^(?=## )/m), eJ = [ZJ], sJ = [];
                for (const WJ of cJ) {
                  var nJ;
                  const ZJ = WJ.indexOf("\n"),
                    cJ = WJ.slice(3, ZJ).trim(),
                    PJ = WJ.slice(ZJ + 1);
                  if (!PJ.includes("```")) {
                    eJ.push(WJ);
                    continue
                  }
                  const xJ = null !== (nJ = QJ[cJ]) && void 0 !== nJ ? nJ : {
                    icon: "lightbulb",
                    summary: `How to use ${cJ.toLowerCase()} in World Code.`
                  };
                  sJ.push({
                    id: `${JJ.id}${cJ.split(/[^A-Za-z0-9]+/).map((JJ=>JJ.charAt(0).toUpperCase()+JJ.slice(1))).join("")}`,
                    slug: `${JJ.slug}-${VJ(cJ)}`,
                    title: cJ,
                    layout: "article",
                    sourceAnchor: (0, bJ.w)(cJ),
                    markdown: `# ${cJ}\n\n${GJ(PJ)}`,
                    ...xJ
                  })
                }
                return {
                  parent: {
                    ...JJ,
                    markdown: eJ.join(""),
                    childPageIds: sJ.map((JJ => JJ.id))
                  },
                  guides: sJ
                }
              }(ZJ);
              return [JJ, ...cJ]
            }
            return [ZJ]
          }))],
          YJ = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...MJ.filter((JJ => void 0 !== JJ.sourceAnchor)).map((JJ => JJ.id))]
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

        function uJ(JJ) {
          return MJ.find((ZJ => ZJ.id === JJ))
        }
        const OJ = new Map;

        function KJ(JJ) {
          let ZJ = OJ.get(JJ.id);
          return ZJ || (ZJ = (0, bJ.B)(JJ.markdown, "changelog" === JJ.layout ? 3 : 2), OJ.set(JJ.id, ZJ)), ZJ
        }

        function lJ(JJ, ZJ) {
          return KJ(JJ).sections.some((JJ => JJ.heading.anchor === ZJ || JJ.blocks.some((JJ => "heading" === JJ.kind && JJ.anchor === ZJ))))
        }

        function NJ(JJ) {
          const [ZJ, ...cJ] = JJ.replace(/^#/, "").split("-"), eJ = MJ.find((JJ => JJ.id === ZJ));
          if (!eJ) return null;
          const sJ = cJ.length > 0 ? (0, bJ.w)(cJ.join("-")) : "";
          for (const WJ of null !== (nJ = eJ.childPageIds) && void 0 !== nJ ? nJ : []) {
            var nJ;
            const JJ = uJ(WJ);
            if (JJ.sourceAnchor === sJ) return {
              page: JJ,
              anchor: ""
            };
            if (lJ(JJ, sJ)) return {
              page: JJ,
              anchor: sJ
            }
          }
          return {
            page: eJ,
            anchor: sJ
          }
        }
        const yJ = {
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

        function DJ(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const eJ = ZJ.slug ? `${JJ}/${ZJ.slug}` : JJ;
          return cJ ? `${eJ}#${cJ}` : eJ
        }
        var BJ = cJ(5652);
        const rJ = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          mJ = new Set(["GameApi", "Console", "_TypeOf"]),
          fJ = 4;

        function XJ(JJ) {
          let ZJ = JJ.length;
          for (; ZJ > 0 && "" === JJ[ZJ - 1].trim();) ZJ--;
          return JJ.slice(0, ZJ)
        }

        function UJ(JJ) {
          var ZJ;
          const cJ = XJ(JJ);
          if (null === (ZJ = cJ.at(-1)) || void 0 === ZJ || !ZJ.trimEnd().endsWith("*/")) return {
            lines: cJ,
            doc: ""
          };
          const eJ = cJ.findLastIndex((JJ => JJ.startsWith("/**")));
          return -1 === eJ ? {
            lines: cJ,
            doc: ""
          } : {
            lines: XJ(cJ.slice(0, eJ)),
            doc: cJ.slice(eJ).join("\n")
          }
        }

        function TJ(JJ) {
          var ZJ;
          const cJ = JJ.split("\n"),
            eJ = cJ.flatMap(((JJ, ZJ) => rJ.test(JJ) ? [ZJ] : []));
          let sJ = UJ(cJ.slice(0, null !== (ZJ = eJ[0]) && void 0 !== ZJ ? ZJ : cJ.length)).doc;
          return eJ.map(((JJ, ZJ) => {
            var nJ;
            const WJ = UJ(cJ.slice(JJ, null !== (nJ = eJ[ZJ + 1]) && void 0 !== nJ ? nJ : cJ.length)),
              PJ = {
                name: cJ[JJ].match(rJ)[1],
                doc: sJ,
                lines: WJ.lines
              };
            return sJ = WJ.doc, PJ
          }))
        }

        function oJ(JJ) {
          var ZJ;
          const cJ = JJ.match(/^readonly \[([\s\S]*)\]$/);
          return cJ ? null !== (ZJ = cJ[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== ZJ ? ZJ : [] : null
        }

        function JZ(JJ) {
          if (!JJ.startsWith("{") || !JJ.endsWith("}")) return null;
          const ZJ = {
              keys: [],
              values: []
            },
            cJ = JJ => {
              const cJ = JJ.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              cJ && (ZJ.keys.push(cJ[1].startsWith('"') ? cJ[1] : `"${cJ[1]}"`), ZJ.values.push(cJ[2].trim()))
            };
          let eJ = 0,
            sJ = "";
          for (const nJ of JJ.slice(1, -1)) "{[(".includes(nJ) ? eJ++ : "}])".includes(nJ) && eJ--, ";" === nJ && 0 === eJ ? (cJ(sJ), sJ = "") : sJ += nJ;
          return cJ(sJ), ZJ
        }

        function ZZ(JJ) {
          return JJ.length > fJ ? `\n\t| ${JJ.join("\n\t| ")}` : JJ.join(" | ")
        }

        function cZ(JJ, ZJ) {
          const cJ = function(JJ, ZJ) {
            return JJ.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((JJ, cJ) => {
              var eJ;
              const sJ = null === (eJ = ZJ.get(cJ)) || void 0 === eJ ? void 0 : eJ.object;
              return sJ ? ZZ(sJ.values) : JJ
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((JJ, cJ) => {
              var eJ, sJ;
              const nJ = null === (eJ = ZJ.get(cJ)) || void 0 === eJ || null === (sJ = eJ.object) || void 0 === sJ ? void 0 : sJ.values.map(oJ);
              return null !== nJ && void 0 !== nJ && nJ.every((JJ => null !== JJ)) ? ZZ([...new Set(nJ.flat())]) : JJ
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((JJ, cJ) => {
              var eJ;
              const sJ = null === (eJ = ZJ.get(cJ)) || void 0 === eJ ? void 0 : eJ.members;
              return sJ ? ZZ(sJ) : JJ
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((JJ, cJ) => {
              var eJ;
              const sJ = null === (eJ = ZJ.get(cJ)) || void 0 === eJ ? void 0 : eJ.object;
              return sJ ? ZZ(sJ.keys) : JJ
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((JJ, cJ) => {
              var eJ, sJ;
              return null !== (eJ = null === (sJ = ZJ.get(cJ)) || void 0 === sJ ? void 0 : sJ.text) && void 0 !== eJ ? eJ : JJ
            }))
          }(JJ.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), ZJ);
          return [JJ.doc, cJ].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function eZ(JJ) {
          const ZJ = TJ(JJ),
            cJ = function(JJ) {
              const ZJ = new Map,
                cJ = JJ.find((JJ => "_TypeOf" === JJ.name));
              let eJ = null;
              const sJ = () => {
                if (eJ) {
                  const JJ = eJ.lines.join("\n");
                  ZJ.set(eJ.name, {
                    text: JJ,
                    members: oJ(JJ),
                    object: JZ(JJ)
                  })
                }
              };
              for (const nJ of cJ.lines.slice(1, -1)) {
                const JJ = nJ.match(/^\t([\w$]+): (.+)$/);
                JJ ? (sJ(), eJ = {
                  name: JJ[1],
                  lines: [JJ[2]]
                }) : eJ && eJ.lines.push(nJ.replace(/^\t/, ""))
              }
              return sJ(), ZJ
            }(ZJ),
            eJ = new Map;
          for (const sJ of ZJ) mJ.has(sJ.name) || eJ.has(sJ.name) || eJ.set(sJ.name, cZ(sJ, cJ));
          return eJ
        }
        let sZ, nZ, WZ;

        function PZ() {
          return nZ ??= function(JJ) {
            const ZJ = TJ(JJ).find((JJ => "GameApi" === JJ.name)),
              cJ = new Map,
              eJ = ZJ.lines;
            for (let nJ = 0; nJ < eJ.length; nJ++) {
              var sJ;
              if (!eJ[nJ].trimStart().startsWith("/**")) continue;
              const JJ = nJ;
              for (; nJ < eJ.length && !eJ[nJ].includes("*/");) nJ++;
              const ZJ = null === (sJ = eJ[nJ + 1]) || void 0 === sJ ? void 0 : sJ.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!ZJ) continue;
              let WJ = null;
              const PJ = [];
              let xJ = "description",
                FJ = !1;
              for (const cJ of eJ.slice(JJ, nJ + 1).join("\n").split("\n").map((JJ => JJ.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const JJ = cJ.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                JJ ? (WJ = JJ[1].trim(), xJ = "deprecation") : cJ.startsWith("@") ? (xJ = "otherTag", FJ = !0) : "" === cJ.trim() ? FJ || (xJ = "description", PJ.push(cJ)) : "deprecation" !== xJ || /^[A-Z]/.test(cJ.trim()) ? "otherTag" !== xJ && (xJ = "description", PJ.push(cJ)) : WJ = `${WJ} ${cJ.trim()}`.trim()
              }
              cJ.set(ZJ[1], {
                deprecation: WJ,
                description: PJ.join("\n").trim()
              })
            }
            return cJ
          }(BJ.default), nZ
        }

        function xZ() {
          if (!WZ) {
            WZ = new Map;
            for (const JJ of MJ) {
              const ZJ = (0, bJ.x)(KJ(JJ)).flatMap((JJ => JJ.blocks));
              for (const JJ of (0, bJ.m)(ZJ))
                if ("ts" === JJ.lang || "typescript" === JJ.lang)
                  for (const [ZJ, cJ] of aJ(JJ.code)) WZ.set(ZJ, cJ)
            }
            for (const [JJ, ZJ] of(sZ ??= eZ(BJ.default), sZ)) WZ.has(JJ) || WZ.set(JJ, ZJ)
          }
          return WZ
        }
        const FZ = {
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
        let iZ;

        function hZ() {
          if (!iZ) {
            iZ = new Map;
            for (const JJ of MJ)
              if (vJ(JJ.layout))
                for (const ZJ of KJ(JJ).sections) iZ.has(ZJ.heading.text) || iZ.set(ZJ.heading.text, {
                  pageId: JJ.id,
                  anchor: ZJ.heading.anchor
                })
          }
          return iZ
        }

        function SZ(JJ) {
          const ZJ = JJ.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return ZJ ? hZ().get(ZJ[1]) : void 0
        }
        const RZ = (0, eJ.createContext)("/docs"),
          CZ = (0, eJ.createContext)(null),
          tZ = (0, eJ.createContext)(!1),
          gZ = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function pZ(JJ) {
          const ZJ = JJ.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return ZJ ? ZJ[1] : null
        }

        function qZ(JJ) {
          let {
            colour: ZJ
          } = JJ;
          return (0, CJ.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: ZJ
            },
            "aria-hidden": "true"
          })
        }

        function jZ(JJ) {
          const ZJ = [];
          let cJ = 0;
          for (const eJ of JJ.matchAll(gZ)) ZJ.push(JJ.slice(cJ, eJ.index), (0, CJ.jsx)(qZ, {
            colour: eJ[0]
          }), eJ[0]), cJ = eJ.index + eJ[0].length;
          return ZJ.push(JJ.slice(cJ)), ZJ
        }

        function IZ(JJ) {
          let {
            href: ZJ,
            children: cJ
          } = JJ;
          const sJ = (0, eJ.useContext)(RZ);
          if (ZJ.startsWith("#")) {
            const JJ = NJ(ZJ);
            if (JJ) return (0, CJ.jsx)(WJ.c, {
              to: DJ(sJ, JJ.page, JJ.anchor),
              children: (0, CJ.jsx)(tZ.Provider, {
                value: !0,
                children: cJ
              })
            })
          }
          return (0, CJ.jsx)("a", {
            href: ZJ,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, CJ.jsx)(tZ.Provider, {
              value: !0,
              children: cJ
            })
          })
        }

        function wZ(JJ) {
          let {
            code: ZJ
          } = JJ;
          const cJ = (0, eJ.useContext)(RZ);
          if ((0, eJ.useContext)(tZ)) return (0, CJ.jsx)("code", {
            className: "DocsInlineCode",
            children: ZJ
          });
          if (xZ().has(ZJ)) return (0, CJ.jsx)(EZ, {
            type: ZJ
          });
          const sJ = SZ(ZJ);
          if (sJ) return (0, CJ.jsx)(WJ.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: DJ(cJ, uJ(sJ.pageId), sJ.anchor),
            children: ZJ
          });
          const nJ = pZ(ZJ);
          return (0, CJ.jsxs)("code", {
            className: "DocsInlineCode",
            children: [nJ && (0, CJ.jsx)(qZ, {
              colour: nJ
            }), ZJ]
          })
        }

        function LZ(JJ) {
          let {
            text: ZJ
          } = JJ;
          const cJ = [];
          let sJ = 0;
          for (const eJ of ZJ.matchAll(bJ.h)) {
            eJ.index > sJ && cJ.push(...jZ(ZJ.slice(sJ, eJ.index)));
            const [, JJ, nJ, WJ, PJ, xJ] = eJ;
            JJ ? cJ.push((0, CJ.jsx)(wZ, {
              code: (0, bJ.q)(JJ, nJ)
            })) : WJ ? cJ.push((0, CJ.jsx)("strong", {
              children: (0, CJ.jsx)(LZ, {
                text: WJ
              })
            })) : cJ.push((0, CJ.jsx)(IZ, {
              href: xJ,
              children: (0, CJ.jsx)(LZ, {
                text: PJ
              })
            })), sJ = eJ.index + eJ[0].length
          }
          return sJ < ZJ.length && cJ.push(...jZ(ZJ.slice(sJ))), (0, CJ.jsx)(CJ.Fragment, {
            children: cJ.map(((JJ, ZJ) => (0, CJ.jsx)(eJ.Fragment, {
              children: JJ
            }, ZJ)))
          })
        }
        const AZ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          bZ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function EZ(JJ) {
          let {
            type: ZJ
          } = JJ;
          const cJ = xZ(),
            sJ = [];
          for (const eJ of ZJ.trim().matchAll(AZ)) {
            const [JJ, ZJ, nJ, WJ, PJ] = eJ;
            ZJ ? sJ.push((0, CJ.jsx)("span", {
              className: "DocsTypeString",
              children: JJ
            })) : nJ && cJ.has(nJ) ? sJ.push((0, CJ.jsx)(QZ, {
              name: nJ,
              definition: cJ.get(nJ)
            })) : nJ ? sJ.push((0, CJ.jsx)("span", {
              className: bZ.has(nJ) ? "DocsTypeKeyword" : "DocsTypeName",
              children: JJ
            })) : WJ ? sJ.push((0, CJ.jsx)("span", {
              className: "DocsTypeNumber",
              children: JJ
            })) : PJ ? sJ.push(" ") : sJ.push((0, CJ.jsx)("span", {
              className: "DocsTypePunctuation",
              children: JJ
            }))
          }
          return (0, CJ.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: sJ.map(((JJ, ZJ) => (0, CJ.jsx)(eJ.Fragment, {
              children: JJ
            }, ZJ)))
          })
        }
        const HZ = 480,
          aZ = 6,
          vZ = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";
        let zZ = 0;

        function QZ(JJ) {
          let {
            name: ZJ,
            definition: cJ
          } = JJ;
          const sJ = (0, eJ.useContext)(RZ),
            nJ = FZ[ZJ],
            PJ = (0, eJ.useRef)(null),
            xJ = (0, eJ.useRef)(null),
            iJ = (0, eJ.useRef)(null),
            [hJ, SJ] = (0, eJ.useState)(!1),
            [RJ, tJ] = (0, eJ.useState)(null),
            pJ = (0, eJ.useRef)(),
            qJ = (0, eJ.useContext)(CZ),
            [jJ] = (0, eJ.useState)((() => "DocsTypePopover-" + zZ++)),
            IJ = () => {
              clearTimeout(pJ.current), SJ(!0)
            },
            wJ = () => {
              clearTimeout(pJ.current), pJ.current = setTimeout((() => {
                SJ(!1)
              }), 120)
            };
          return (0, eJ.useEffect)((() => {
            if (!hJ) return;
            const JJ = JJ => {
              if ("Escape" === JJ.key) {
                var ZJ, cJ;
                if (null !== (ZJ = xJ.current) && void 0 !== ZJ && ZJ.contains(document.activeElement)) null === (cJ = PJ.current) || void 0 === cJ || cJ.focus();
                SJ(!1)
              }
            };
            return document.addEventListener("keydown", JJ), () => {
              document.removeEventListener("keydown", JJ)
            }
          }), [hJ]), (0, eJ.useEffect)((() => () => {
            clearTimeout(pJ.current)
          }), []), (0, eJ.useLayoutEffect)((() => {
            if (!hJ || !PJ.current || !xJ.current) return void tJ(null);
            const JJ = PJ.current.getBoundingClientRect(),
              ZJ = xJ.current.offsetHeight,
              cJ = Math.min(HZ, window.innerWidth - 32),
              eJ = Math.min(Math.max(16, JJ.left), window.innerWidth - cJ - 16),
              sJ = JJ.bottom + aZ + ZJ < window.innerHeight;
            tJ({
              left: eJ,
              top: sJ ? JJ.bottom + aZ : Math.max(16, JJ.top - aZ - ZJ)
            })
          }), [hJ]), (0, CJ.jsxs)(CJ.Fragment, {
            children: [(0, CJ.jsx)("button", {
              type: "button",
              ref: PJ,
              className: "DocsTypeLink",
              "aria-expanded": hJ,
              "aria-describedby": hJ ? jJ : void 0,
              onMouseEnter: IJ,
              onMouseLeave: wJ,
              onFocus: IJ,
              onBlur: wJ,
              onKeyDown: JJ => {
                "Tab" === JJ.key && !JJ.shiftKey && iJ.current && (JJ.preventDefault(), iJ.current.focus())
              },
              onClick: IJ,
              children: ZJ
            }), hJ && (0, FJ.createPortal)((0, CJ.jsxs)("span", {
              ref: xJ,
              id: jJ,
              className: "DocsTypePopover",
              role: "tooltip",
              style: RJ ? {
                left: RJ.left,
                top: RJ.top,
                maxWidth: HZ
              } : {
                visibility: "hidden"
              },
              onMouseEnter: IJ,
              onMouseLeave: wJ,
              onFocus: IJ,
              onBlur: wJ,
              children: [(0, CJ.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, CJ.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: ZJ
                }), nJ && (0, CJ.jsxs)(WJ.c, {
                  ref: iJ,
                  className: "DocsTypePopoverLink",
                  to: DJ(sJ, uJ(nJ)),
                  onClick: () => {
                    SJ(!1)
                  },
                  onKeyDown: JJ => {
                    if ("Tab" === JJ.key) {
                      var ZJ;
                      if (JJ.preventDefault(), JJ.shiftKey || !PJ.current || ! function(JJ, ZJ) {
                          const cJ = [...document.querySelectorAll(vZ)],
                            eJ = cJ.slice(cJ.indexOf(JJ) + 1).find((JJ => JJ.getClientRects().length > 0 && !(null !== ZJ && void 0 !== ZJ && ZJ.contains(JJ))));
                          return null === eJ || void 0 === eJ || eJ.focus(), void 0 !== eJ
                        }(PJ.current, xJ.current)) null === (ZJ = PJ.current) || void 0 === ZJ || ZJ.focus();
                      JJ.shiftKey || SJ(!1)
                    }
                  },
                  children: [uJ(nJ).title, (0, CJ.jsx)(gJ, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, CJ.jsx)(AJ, {
                lang: "ts",
                code: cJ,
                compact: !0
              })]
            }), null !== qJ && void 0 !== qJ ? qJ : document.body)]
          })
        }
        var VZ = cJ(186),
          GZ = cJ(5654),
          kZ = cJ(5659),
          dZ = cJ(5664);
        const MZ = {
          progressBar: {
            kn: 30,
            dn: .075,
            Mn: 5,
            Yn: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            un: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Nn: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            yn: !0,
            scale: 3,
            rotation: 15,
            Dn: !1
          },
          gravityBar: {
            kn: 30,
            rn: .25,
            mn: 3,
            fn: .8,
            gravity: 1,
            Xn: 1.5,
            Un: 8,
            Tn: 4,
            Yn: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            ZW: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            eW: 5,
            sW: 1200,
            nW: .15,
            WW: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var YZ = cJ(365),
          uZ = cJ(2161);

        function OZ(JJ) {
          return JJ.startsWith("fa-")
        }
        const KZ = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          lZ = {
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

        function NZ(JJ) {
          return "string" === typeof JJ ? "text" : "entityName" in JJ || "translationKey" in JJ ? "other" : (0, YZ.xb)(JJ) ? "progressBar" : (0, YZ.vb)(JJ) ? "keyBinding" : "icon" in JJ ? "icon" : "str" in JJ && "string" === typeof JJ.str ? "text" : "other"
        }
        const yZ = [{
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
          DZ = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...yZ],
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
                options: uZ.l
              },
              isRequired: !0
            }, ...yZ],
            other: []
          };

        function BZ(JJ) {
          return "string" === typeof JJ ? {
            str: JJ
          } : JJ
        }

        function rZ(JJ, ZJ) {
          let cJ = BZ(JJ);
          for (const eJ of ZJ) cJ = cJ && "object" === typeof cJ ? cJ[eJ] : void 0;
          return cJ
        }

        function mZ(JJ, ZJ, cJ) {
          const eJ = (JJ, sJ) => {
            var nJ;
            const WJ = ZJ[sJ],
              PJ = {
                ...JJ
              };
            if (sJ === ZJ.length - 1) return void 0 === cJ ? delete PJ[WJ] : PJ[WJ] = cJ, PJ;
            const xJ = eJ(null !== (nJ = JJ[WJ]) && void 0 !== nJ ? nJ : {}, sJ + 1);
            return 0 === Object.keys(xJ).length ? delete PJ[WJ] : PJ[WJ] = xJ, PJ
          };
          return function(JJ) {
            const ZJ = Object.keys(JJ);
            return "string" === typeof JJ.str && 1 === ZJ.length ? JJ.str : JJ
          }(eJ(BZ(JJ), 0))
        }

        function fZ(JJ, ZJ) {
          const cJ = NZ(JJ),
            eJ = DZ[cJ].find((JJ => JJ.path.join(".") === ZJ.join("."))),
            sJ = null !== eJ && void 0 !== eJ && eJ.isRequired && "other" !== cJ ? rZ(lZ[cJ], ZJ) : void 0;
          return mZ(JJ, ZJ, sJ)
        }

        function XZ(JJ) {
          switch (NZ(JJ)) {
            case "text":
              return String(rZ(JJ, ["str"]));
            case "icon":
              return String(rZ(JJ, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(rZ(JJ,["progress"])))}%`;
            case "keyBinding":
              return String(rZ(JJ, ["action"]));
            case "other":
              return JSON.stringify(JJ)
          }
        }
        const UZ = /^[A-Za-z_$][\w$]*$/;

        function TZ(JJ) {
          if (Array.isArray(JJ)) return `[${JJ.map(TZ).join(", ")}]`;
          if (JJ && "object" === typeof JJ) {
            const ZJ = Object.entries(JJ).map((JJ => {
              let [ZJ, cJ] = JJ;
              return `${UZ.test(ZJ)?ZJ:JSON.stringify(ZJ)}: ${TZ(cJ)}`
            }));
            return 0 === ZJ.length ? "{}" : `{ ${ZJ.join(", ")} }`
          }
          return JSON.stringify(JJ)
        }

        function oZ(JJ) {
          const ZJ = JJ.map(TZ),
            cJ = `[${ZJ.join(", ")}]`;
          return cJ.length <= 60 ? cJ : `[\n${ZJ.map((JJ=>`    ${JJ},`)).join("\n")}\n]`
        }
        const Jc = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Zc(JJ) {
          let ZJ = "";
          for (let sJ = 0; sJ < JJ.length; sJ++) {
            const nJ = JJ[sJ];
            if ("\\" === nJ) {
              var cJ;
              const eJ = null !== (cJ = JJ[sJ + 1]) && void 0 !== cJ ? cJ : "";
              ZJ += "'" === eJ ? "'" : nJ + eJ, sJ++
            } else if ('"' === nJ) ZJ += '\\"';
            else {
              var eJ;
              ZJ += null !== (eJ = Jc[nJ]) && void 0 !== eJ ? eJ : nJ
            }
          }
          return `"${ZJ}"`
        }

        function cc(JJ) {
          if ("string" === typeof JJ) return !0;
          if (!JJ || "object" !== typeof JJ || Array.isArray(JJ)) return !1;
          const ZJ = JJ;
          return "ProgressBar" === ZJ.type ? "number" === typeof ZJ.progress : "StyledKeyBinding" === ZJ.type ? uZ.l.includes(ZJ.action) : "string" === typeof ZJ.icon || "string" === typeof ZJ.str || "string" === typeof ZJ.entityName || "string" === typeof ZJ.translationKey
        }

        function ec(JJ) {
          let ZJ;
          try {
            ZJ = function(JJ) {
              let ZJ = "",
                cJ = "",
                eJ = 0;
              const sJ = () => {
                ZJ += cJ.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), cJ = ""
              };
              for (; eJ < JJ.length;) {
                const nJ = JJ.slice(eJ).search(/["'`]|\/\//);
                if (-1 === nJ) {
                  cJ += JJ.slice(eJ);
                  break
                }
                cJ += JJ.slice(eJ, eJ + nJ);
                const WJ = eJ + nJ,
                  PJ = JJ[WJ];
                if ("/" === PJ) {
                  const ZJ = JJ.indexOf("\n", WJ);
                  eJ = -1 === ZJ ? JJ.length : ZJ;
                  continue
                }
                if (sJ(), "`" === PJ) throw new Error("Use quotes rather than template strings.");
                let xJ = WJ + 1;
                for (; xJ < JJ.length && JJ[xJ] !== PJ;) xJ += "\\" === JJ[xJ] ? 2 : 1;
                if (xJ >= JJ.length) throw new Error("A string is missing its closing quote.");
                const FJ = JJ.slice(WJ + 1, xJ);
                ZJ += Zc(FJ), eJ = xJ + 1
              }
              return sJ(), JSON.parse(ZJ)
            }(JJ.trim())
          } catch (eJ) {
            return {
              parts: null,
              error: eJ instanceof SyntaxError ? "This isn't a valid array yet." : eJ.message
            }
          }
          if (!Array.isArray(ZJ)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const cJ = ZJ.findIndex((JJ => !cc(JJ)));
          return -1 !== cJ ? {
            parts: null,
            error: `Part ${cJ+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: ZJ,
            error: null
          }
        }
        const sc = 1 / VZ.h.clientTicksPerSecond,
          nc = 700,
          Wc = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Pc = {
            progressBar: MZ.progressBar.un,
            timedClick: MZ.timedClick.icon,
            gravityBar: MZ.gravityBar.icon,
            precisionBar: MZ.precisionBar.icon,
            rhythmClick: MZ.rhythmClick.icon
          };

        function xc(JJ) {
          let {
            type: ZJ
          } = JJ;
          const [cJ, sJ] = (0, eJ.useState)("ready"), [WJ, PJ] = (0, eJ.useState)(1), [xJ, FJ] = (0, eJ.useState)(!0), iJ = (0, eJ.useRef)(null), hJ = (0, eJ.useRef)(null), SJ = (0, eJ.useRef)(null), RJ = (0, eJ.useRef)(new Set), tJ = (0, eJ.useRef)(!1), pJ = Pc[ZJ], qJ = (0, eJ.useMemo)((() => ({
            getState: () => {
              var JJ, ZJ;
              return null !== (JJ = null === (ZJ = SJ.current) || void 0 === ZJ ? void 0 : ZJ.getState()) && void 0 !== JJ ? JJ : Wc
            },
            onFrame: JJ => (RJ.current.add(JJ), () => {
              RJ.current.delete(JJ)
            })
          })), []);
          (0, eJ.useEffect)((() => {
            const JJ = iJ.current,
              ZJ = hJ.current;
            if (!JJ || !ZJ) return;
            const cJ = new ResizeObserver((() => {
              PJ(JJ.clientWidth / Math.max(1, ZJ.offsetWidth))
            }));
            return cJ.observe(JJ), () => {
              cJ.disconnect()
            }
          }), []), (0, eJ.useEffect)((() => {
            var JJ;
            if ("playing" !== cJ) return;
            let eJ = !1;
            const nJ = new dZ.c[ZJ](MZ[ZJ], (JJ => {
              eJ = !0, FJ(!1), sJ(JJ ? "succeeded" : "failed")
            }), (() => {}));
            SJ.current = nJ;
            let WJ = 0,
              PJ = performance.now(),
              xJ = requestAnimationFrame((function JJ(ZJ) {
                for (WJ += Math.min(.25, (ZJ - PJ) / 1e3), PJ = ZJ; WJ >= sc && !eJ;) WJ -= sc, nJ.handleTick(sc);
                for (const cJ of RJ.current) cJ();
                eJ || (xJ = requestAnimationFrame(JJ))
              }));
            return null === (JJ = iJ.current) || void 0 === JJ || JJ.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(xJ), nJ.tearDown(), SJ.current = null, tJ.current = !1
            }
          }), [cJ, ZJ]), (0, eJ.useEffect)((() => {
            if (xJ) return;
            const JJ = setTimeout((() => {
              FJ(!0)
            }), nc);
            return () => {
              clearTimeout(JJ)
            }
          }), [xJ]);
          const jJ = JJ => {
            var ZJ;
            "playing" === cJ && tJ.current !== JJ && (tJ.current = JJ, null === (ZJ = SJ.current) || void 0 === ZJ || ZJ.handleMouseInput(JJ))
          };
          return (0, CJ.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, CJ.jsxs)("div", {
              ref: iJ,
              className: nJ()("DocsQteStage", {
                Playing: "playing" === cJ
              }),
              tabIndex: "playing" === cJ ? 0 : -1,
              role: "playing" === cJ ? "button" : void 0,
              "aria-label": "playing" === cJ ? `${ZJ} quick time event: click or press Space` : void 0,
              onPointerDown: JJ => {
                0 === JJ.button && jJ(!0)
              },
              onPointerUp: () => {
                jJ(!1)
              },
              onPointerLeave: () => {
                jJ(!1)
              },
              onPointerCancel: () => {
                jJ(!1)
              },
              onKeyDown: JJ => {
                "playing" !== cJ || " " !== JJ.key && "Enter" !== JJ.key || (JJ.preventDefault(), jJ(!0))
              },
              onKeyUp: JJ => {
                "playing" !== cJ || " " !== JJ.key && "Enter" !== JJ.key || jJ(!1)
              },
              children: [(0, CJ.jsx)("div", {
                ref: hJ,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${WJ})`
                },
                children: "playing" === cJ && (0, CJ.jsx)(kZ.c.Provider, {
                  value: qJ,
                  children: (0, CJ.jsx)(GZ.e, {
                    qte: {
                      type: ZJ,
                      parameters: MZ[ZJ]
                    }
                  })
                })
              }), "playing" !== cJ && (0, CJ.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== cJ && (0, CJ.jsxs)("div", {
                  className: nJ()("DocsQteResult", "succeeded" === cJ ? "Succeeded" : "Failed"),
                  children: [(0, CJ.jsx)(gJ, {
                    name: "succeeded" === cJ ? "check" : "cross",
                    isTinted: !0
                  }), (0, CJ.jsx)("span", {
                    children: "succeeded" === cJ ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, CJ.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !xJ,
                  onClick: () => {
                    sJ("playing")
                  },
                  children: [(0, CJ.jsx)(gJ, {
                    name: "ready" === cJ ? "play" : "replay"
                  }), (0, CJ.jsx)("span", {
                    children: "ready" === cJ ? `Try ${ZJ}` : "Play again"
                  })]
                })]
              })]
            }), pJ && !OZ(pJ) && (0, CJ.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, CJ.jsx)("code", {
                children: pJ
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Fc(JJ) {
          let {
            level: ZJ,
            text: cJ,
            anchor: eJ,
            className: sJ
          } = JJ;
          const WJ = `h${Math.min(ZJ,6)}`;
          return (0, CJ.jsxs)(WJ, {
                id: eJ,
                className: nJ()("DocsHeading", sJ),
                children: [(0, CJ.jsx)(LZ, {
                      text: cJ
                    }), (0, CJ.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${eJ}`,
                        "aria-label": `Link to ${cJ.replace(/`/g,"")}`,children:"#"})]})}function ic(JJ){let{items:ZJ,ordered:cJ}=JJ;const eJ=cJ?"ol":"ul";return(0,CJ.jsx)(eJ,{className:"DocsList",children:ZJ.map(((JJ,ZJ)=>(0,CJ.jsxs)("li",{children:[(0,CJ.jsx)(LZ,{text:JJ.text}),JJ.children.length>0&&(0,CJ.jsx)(ic,{items:JJ.children,ordered:cJ})]},ZJ)))})}function hc(JJ){const ZJ=JJ[0],cJ="paragraph"===(null===ZJ||void 0===ZJ?void 0:ZJ.kind)?ZJ.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(cJ)?"warning":/^\*\*(tip|prefer)/.test(cJ)?"tip":"note"}function Sc(JJ){let{block:ZJ}=JJ;switch(ZJ.kind){case"heading":return(0,CJ.jsx)(Fc,{level:ZJ.level,text:ZJ.text,anchor:ZJ.anchor});case"paragraph":return(0,CJ.jsx)("p",{children:(0,CJ.jsx)(LZ,{text:ZJ.text})});case"code":{const JJ="ts"===ZJ.lang?function(JJ){const ZJ=JJ.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return ZJ&&Object.hasOwn(MZ,ZJ[1])?ZJ[1]:null}(ZJ.code):null;return(0,CJ.jsxs)(CJ.Fragment,{children:[(0,CJ.jsx)(AJ,{code:ZJ.code,lang:ZJ.lang}),JJ&&(0,CJ.jsx)(xc,{type:JJ})]})}case"table":return(0,CJ.jsx)("div",{className:"DocsTableScroll",children:(0,CJ.jsxs)("table",{className:"DocsTable",children:[(0,CJ.jsx)("thead",{children:(0,CJ.jsx)("tr",{children:ZJ.header.map(((JJ,ZJ)=>(0,CJ.jsx)("th",{children:(0,CJ.jsx)(LZ,{text:JJ})},ZJ)))})}),(0,CJ.jsx)("tbody",{children:ZJ.rows.map(((JJ,ZJ)=>(0,CJ.jsx)("tr",{children:JJ.map(((JJ,ZJ)=>(0,CJ.jsx)("td",{children:(0,CJ.jsx)(LZ,{text:JJ})},ZJ)))},ZJ)))})]})});case"list":return(0,CJ.jsx)(ic,{items:ZJ.items,ordered:ZJ.ordered});case"quote":return(0,CJ.jsx)("aside",{className:nJ()("DocsCallout",hc(ZJ.blocks)),children:(0,CJ.jsx)(Rc,{blocks:ZJ.blocks})});case"rule":return(0,CJ.jsx)("hr",{className:"DocsRule"})}}function Rc(JJ){let{blocks:ZJ}=JJ;return(0,CJ.jsx)(CJ.Fragment,{children:ZJ.map(((JJ,ZJ)=>(0,CJ.jsx)(Sc,{block:JJ},ZJ)))})}var Cc=cJ(5636),tc=cJ(5644);function gc(JJ){return"blocks"===JJ||"items"===JJ}const pc=new Map;function qc(JJ){let ZJ=pc.get(JJ);return ZJ||(ZJ=function(JJ){const ZJ={entries:[],legend:[],notes:[],examples:[]};let cJ=!1;for(const nJ of JJ.split(/\r?\n/).slice(1)){if(nJ.startsWith("#")){const JJ=nJ.replace(/^# ?/,""),eJ=JJ.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);eJ?ZJ.legend.push({code:eJ[1],meaning:eJ[2],usage:eJ[3].trim()}):/^Examples:/.test(JJ.trim())?cJ=!0:cJ&&JJ.trim()?ZJ.examples.push(JJ.trim()):JJ.trim()&&!/^\s/.test(JJ)&&ZJ.notes.push(JJ.trim());continue}const JJ=nJ.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var eJ,sJ;JJ&&ZJ.entries.push({name:JJ[1],variants:null!==(eJ=null===(sJ=JJ[2])||void 0===sJ?void 0:sJ.split(","))&&void 0!==eJ?eJ:[]})}return ZJ}("blocks"===JJ?Cc:tc),pc.set(JJ,ZJ)),ZJ}function jc(JJ){let{className:ZJ,value:cJ,placeholder:eJ,label:sJ,onChange:nJ,count:WJ,children:PJ}=JJ;return(0,CJ.jsxs)("div",{className:ZJ,children:[(0,CJ.jsx)(gJ,{name:"magnifying-glass"}),(0,CJ.jsx)("input",{type:"search",value:cJ,placeholder:eJ,"aria-label":sJ,onChange:JJ=>{nJ(JJ.target.value)}}),PJ,WJ&&(0,CJ.jsxs)("span",{className:"DocsFilterCount",children:[WJ.visible," of ",WJ.total]})]})}var Ic=cJ(1409);function wc(JJ){const ZJ=JJ.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return ZJ?ZJ[2]:null}function Lc(JJ){return"paragraph"===JJ.kind&&""===JJ.text.trim()}function Ac(JJ){const ZJ={name:JJ.heading.text,description:[],params:[],returns:null};let cJ="description";for(const sJ of JJ.blocks)if(!Lc(sJ))if("heading"===sJ.kind&&/^Parameters:?$/.test(sJ.text))cJ="params";else if("heading"===sJ.kind&&/^Returns:?$/.test(sJ.text))cJ="returns",ZJ.returns={type:"",description:[]};else if("params"!==cJ||"table"!==sJ.kind){if("returns"===cJ&&"paragraph"===sJ.kind&&""===ZJ.returns.type){const JJ=wc(sJ.text);if(null!==JJ){ZJ.returns.type=JJ.replaceAll("\\|","|");continue}}"returns"===cJ?ZJ.returns.description.push(sJ):ZJ.description.push(sJ)}else for(const[JJ,cJ,nJ]of sJ.rows){var eJ;ZJ.params.push({name:JJ,type:null!==(eJ=wc(cJ))&&void 0!==eJ?eJ:cJ,description:null!==nJ&&void 0!==nJ?nJ:""})}return ZJ}const bc=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Ec(JJ){return JJ.filter((JJ=>!Lc(JJ)))}const Hc=/^[\w][\w .'&!:()-]*$/,ac=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function vc(JJ){var ZJ;if("code"===JJ.kind&&"text"===JJ.lang){const ZJ=JJ.code.split("\n").map((JJ=>JJ.trim())).filter(Boolean);return ZJ.length>0&&ZJ.every((JJ=>Hc.test(JJ)))?ZJ.map((JJ=>({name:JJ}))):null}return"paragraph"===JJ.kind&&ac.test(JJ.text.trim())?[...JJ.text.matchAll(/`([ ^ `]+)` / g)].flatMap((JJ => JJ[1].split(/,\s*/).map((JJ => ({
                              name: JJ.trim()
                            }))))): "table" === JJ.kind && null !== (ZJ = JJ.header[0]) && void 0 !== ZJ && ZJ.startsWith("Song") ? JJ.rows.map((JJ => {
                              let [ZJ, cJ] = JJ;
                              return {
                                name: ZJ.replace(/`/g, ""),
                                caption: cJ
                              }
                            })) : null
                          }

                          function zc(JJ) {
                            const ZJ = [];
                            for (const cJ of JJ) {
                              const JJ = vc(cJ),
                                eJ = ZJ.at(-1),
                                sJ = "table" === cJ.kind;
                              JJ ? "names" === (null === eJ || void 0 === eJ ? void 0 : eJ.kind) && eJ.isSongs === sJ ? eJ.names.push(...JJ) : ZJ.push({
                                kind: "names",
                                names: JJ,
                                isSongs: sJ
                              }) : ZJ.push({
                                kind: "block",
                                block: cJ
                              })
                            }
                            return ZJ
                          }
                          const Qc = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Vc(JJ, ZJ) {
                            return `${Qc[JJ]}-${(0,bJ.w)(ZJ)}`
                          }
                          const Gc = new WeakMap;

                          function kc(JJ, ZJ, cJ) {
                            let eJ = Gc.get(ZJ);
                            if (!eJ) {
                              eJ = new Map;
                              const cJ = new Set;
                              for (const sJ of (0, bJ.x)(ZJ)) {
                                const ZJ = zc(Ec(sJ.blocks)).map((ZJ => {
                                  if ("block" === ZJ.kind) return ZJ;
                                  return {
                                    kind: "names",
                                    names: ZJ.names.map((ZJ => {
                                      var eJ, nJ;
                                      const WJ = Vc(JJ, ZJ.name);
                                      let PJ = WJ;
                                      for (let JJ = 2; cJ.has(PJ); JJ++) PJ = `${WJ}-${JJ}`;
                                      return cJ.add(PJ), {
                                        ...ZJ,
                                        anchor: PJ,
                                        heading: null !== (eJ = null === (nJ = sJ.heading) || void 0 === nJ ? void 0 : nJ.text) && void 0 !== eJ ? eJ : ""
                                      }
                                    })),
                                    isSongs: ZJ.isSongs
                                  }
                                }));
                                eJ.set(sJ.blocks, ZJ)
                              }
                              Gc.set(ZJ, eJ)
                            }
                            const sJ = eJ.get(cJ);
                            if (!sJ) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return sJ
                          }
                          const dc = "/textures/docs/skinPreviews",
                            Mc = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Yc = cJ(3013),
                            uc = cJ(3034);

                          function Oc(JJ) {
                            return Object.hasOwn(Yc.d, JJ) ? Yc.d[JJ] : null
                          }
                          const Kc = {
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
                            blendMode: uc.g.Standard
                          };

                          function lc(JJ, ZJ, cJ) {
                            return ZJ + (cJ - ZJ) * JJ()
                          }

                          function Nc(JJ, ZJ, cJ) {
                            return JJ + (ZJ - JJ) * cJ
                          }

                          function yc(JJ) {
                            return JJ.length > 0 && "timeFraction" in JJ[0]
                          }

                          function Dc(JJ, ZJ) {
                            if (0 === JJ.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!yc(JJ.colorGradients)) {
                              const cJ = JJ.colorGradients,
                                {
                                  color: eJ
                                } = cJ[Math.floor(ZJ() * cJ.length) % cJ.length];
                              return [{
                                at: 0,
                                colour: [eJ[0] / 255, eJ[1] / 255, eJ[2] / 255, 1]
                              }]
                            }
                            return [...JJ.colorGradients].sort(((JJ, ZJ) => JJ.timeFraction - ZJ.timeFraction)).map((JJ => {
                              var cJ, eJ, sJ;
                              const nJ = JJ.minColor,
                                WJ = null !== (cJ = JJ.maxColor) && void 0 !== cJ ? cJ : nJ,
                                PJ = ZJ(),
                                xJ = [Nc(nJ[0], WJ[0], PJ) / 255, Nc(nJ[1], WJ[1], PJ) / 255, Nc(nJ[2], WJ[2], PJ) / 255, Nc(null !== (eJ = nJ[3]) && void 0 !== eJ ? eJ : 1, null !== (sJ = WJ[3]) && void 0 !== sJ ? sJ : 1, PJ)];
                              return {
                                at: JJ.timeFraction,
                                colour: xJ
                              }
                            }))
                          }

                          function Bc(JJ, ZJ, cJ, eJ) {
                            const sJ = lc(eJ, JJ.minEmitPower, JJ.maxEmitPower),
                              nJ = ZJ => lc(eJ, Math.min(JJ.dir1[ZJ], JJ.dir2[ZJ]), Math.max(JJ.dir1[ZJ], JJ.dir2[ZJ])) * sJ,
                              WJ = [...JJ.velocityGradients].sort(((JJ, ZJ) => JJ.timeFraction - ZJ.timeFraction)).map((JJ => ({
                                at: JJ.timeFraction,
                                factor: lc(eJ, JJ.factor, JJ.factor2)
                              })));
                            return {
                              pos: [lc(eJ, ZJ[0], cJ[0]), lc(eJ, ZJ[1], cJ[1]), lc(eJ, ZJ[2], cJ[2])],
                              dir: [nJ(0), nJ(1), nJ(2)],
                              age: 0,
                              life: lc(eJ, JJ.minLifeTime, JJ.maxLifeTime),
                              size: lc(eJ, JJ.minSize, JJ.maxSize),
                              colours: Dc(JJ, eJ),
                              velocityFactors: WJ
                            }
                          }

                          function rc(JJ, ZJ, cJ, eJ) {
                            if (ZJ < JJ[0].at) return cJ(Math.min(1, JJ.length - 1));
                            for (let sJ = 0; sJ < JJ.length - 1; sJ++)
                              if (ZJ <= JJ[sJ + 1].at) {
                                const nJ = JJ[sJ + 1].at - JJ[sJ].at;
                                return eJ(cJ(sJ), cJ(sJ + 1), nJ > 0 ? (ZJ - JJ[sJ].at) / nJ : 1)
                              } return cJ(JJ.length - 1)
                          }

                          function mc(JJ) {
                            return rc(JJ.colours, JJ.age / JJ.life, (ZJ => JJ.colours[ZJ].colour), ((JJ, ZJ, cJ) => [Nc(JJ[0], ZJ[0], cJ), Nc(JJ[1], ZJ[1], cJ), Nc(JJ[2], ZJ[2], cJ), Nc(JJ[3], ZJ[3], cJ)]))
                          }

                          function fc(JJ, ZJ, cJ) {
                            if (JJ.age += cJ, JJ.age >= JJ.life) return !1;
                            const eJ = function(JJ) {
                              return 0 === JJ.velocityFactors.length ? 1 : rc(JJ.velocityFactors, JJ.age / JJ.life, (ZJ => JJ.velocityFactors[ZJ].factor), Nc)
                            }(JJ) * cJ;
                            for (let nJ = 0; nJ < 3; nJ++) {
                              var sJ;
                              JJ.pos[nJ] += JJ.dir[nJ] * eJ, JJ.dir[nJ] += (null !== (sJ = ZJ[nJ]) && void 0 !== sJ ? sJ : 0) * cJ
                            }
                            return !0
                          }

                          function Xc(JJ) {
                            return String(Math.round(1e6 * JJ) / 1e6)
                          }

                          function Uc(JJ) {
                            return `[${JJ.map(Xc).join(", ")}]`
                          }

                          function Tc(JJ, ZJ) {
                            const cJ = `${ZJ}    `;
                            return `[\n${(yc(JJ)?JJ.map((JJ=>{const ZJ=[`${cJ}    timeFraction: ${Xc(JJ.timeFraction)},`,`${cJ}    minColor: ${Uc(JJ.minColor)},`];return JJ.maxColor&&ZJ.push(`${cJ}    maxColor: ${Uc(JJ.maxColor)},`),`${cJ}{\n${ZJ.join("\n")}\n${cJ}},`})):JJ.map((JJ=>`
                            $ {
                              cJ
                            } {
                              color: $ {
                                Uc(JJ.color)
                              }
                            }, `))).join("\n")}\n${ZJ}]`
                          }
                          const oc = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Je = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Ze = .6;

                          function ce(JJ, ZJ) {
                            return `${ZJ?"song":"sound"}:${JJ}`
                          }
                          let ee = {
                              track: null,
                              volume: Ze
                            },
                            se = null,
                            ne = 0,
                            We = 0;
                          const Pe = new Set;

                          function xe(JJ) {
                            ee = {
                              ...ee,
                              ...JJ
                            }, Pe.forEach((JJ => {
                              JJ()
                            }))
                          }

                          function Fe(JJ) {
                            ee.track && xe({
                              track: {
                                ...ee.track,
                                ...JJ
                              }
                            })
                          }

                          function ie(JJ) {
                            const [ZJ, cJ] = (0, eJ.useState)((() => JJ(ee))), sJ = (0, eJ.useRef)(JJ);
                            return sJ.current = JJ, (0, eJ.useEffect)((() => {
                              const JJ = () => {
                                cJ((() => sJ.current(ee)))
                              };
                              return Pe.add(JJ), JJ(), () => {
                                Pe.delete(JJ)
                              }
                            }), []), ZJ
                          }

                          function he() {
                            ne++;
                            const JJ = se;
                            se = null, null === JJ || void 0 === JJ || JJ.stop()
                          }

                          function Se(JJ, ZJ) {
                            let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            he();
                            const sJ = ne,
                              {
                                track: nJ
                              } = ee,
                              WJ = nJ && nJ.name === JJ && nJ.isSong === ZJ ? nJ.duration : 0;
                            We = eJ, xe({
                              track: {
                                name: JJ,
                                isSong: ZJ,
                                status: "loading",
                                duration: WJ
                              }
                            }), Promise.all([cJ.e(253), cJ.e(285)]).then((() => cJ(41774))).then((cJ => {
                              let {
                                playDocsSound: nJ
                              } = cJ;
                              sJ === ne && (se = nJ(JJ, ZJ, ee.volume, eJ, {
                                onPlay: JJ => {
                                  sJ === ne && Fe({
                                    status: "playing",
                                    duration: JJ
                                  })
                                },
                                onEnd: JJ => {
                                  var ZJ, cJ;
                                  sJ === ne && (se = null, JJ ? xe({
                                    track: null
                                  }) : (We = null !== (ZJ = null === (cJ = ee.track) || void 0 === cJ ? void 0 : cJ.duration) && void 0 !== ZJ ? ZJ : 0, Fe({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((ZJ => {
                              console.error(`Could not play docs sound ${JJ}`, ZJ), sJ === ne && xe({
                                track: null
                              })
                            }))
                          }

                          function Re() {
                            const {
                              track: JJ
                            } = ee;
                            if (!JJ) return;
                            if ("playing" === JJ.status && se) return We = se.vI(), se.pause(), void Fe({
                              status: "paused"
                            });
                            if ("loading" === JJ.status) return he(), void Fe({
                              status: "paused"
                            });
                            if (se) return void se.resume();
                            const ZJ = JJ.duration > 0 && We >= JJ.duration - .05;
                            Se(JJ.name, JJ.isSong, ZJ ? 0 : We)
                          }

                          function Ce() {
                            var JJ;
                            return se && "playing" === (null === (JJ = ee.track) || void 0 === JJ ? void 0 : JJ.status) ? se.vI() : We
                          }

                          function te(JJ) {
                            var ZJ;
                            null === (ZJ = se) || void 0 === ZJ || ZJ.setVolume(JJ), xe({
                              volume: JJ
                            })
                          }

                          function ge() {
                            he(), We = 0, xe({
                              track: null
                            })
                          }
                          const pe = (0, eJ.createContext)(null);
                          let qe = null;

                          function je() {
                            const [JJ, ZJ] = (0, eJ.useState)(null);
                            return (0, eJ.useEffect)((() => {
                              let JJ = !1;
                              return qe ??= Promise.all([cJ.e(85), cJ.e(89), cJ.e(86), cJ.e(87), cJ.e(88), cJ.e(124), cJ.e(36), cJ.e(259)]).then((() => cJ(41770))), qe.then((cJ => {
                                JJ || ZJ(cJ)
                              }), (JJ => {
                                console.error("Could not load the docs gallery's textures", JJ), qe = null
                              })), () => {
                                JJ = !0
                              }
                            }), []), JJ
                          }
                          const Ie = 24,
                            we = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Le(JJ, ZJ) {
                            const cJ = "skins" === JJ ? function(JJ, ZJ) {
                              const cJ = Mc.find((ZJ => JJ.startsWith(ZJ.heading)));
                              return cJ ? function(JJ, ZJ) {
                                return `${JJ}-${ZJ}`
                              }(cJ.prefix, ZJ) : null
                            }(ZJ.heading, ZJ.name) : null;
                            return null === cJ ? null : `${dc}/${cJ}.webp`
                          }

                          function Ae(JJ) {
                            let {
                              kind: ZJ,
                              entry: cJ,
                              assets: sJ,
                              renderedUrl: WJ
                            } = JJ;
                            const {
                              name: PJ
                            } = cJ, [xJ, FJ] = (0, eJ.useState)(!1);
                            if ("icons" === ZJ && OZ(PJ)) return (0, CJ.jsx)(Ic.e, {
                              className: "DocsTileIcon",
                              name: PJ
                            });
                            let iJ = null;
                            var hJ;
                            if ("icons" === ZJ) iJ = null !== (hJ = null === sJ || void 0 === sJ ? void 0 : sJ.getIngameIconUrl(PJ)) && void 0 !== hJ ? hJ : null;
                            else if ("particles" === ZJ) {
                              var SJ, RJ, tJ;
                              iJ = null !== (SJ = null === sJ || void 0 === sJ ? void 0 : sJ.getParticleTextureUrl(null !== (RJ = null === (tJ = Oc(PJ)) || void 0 === tJ ? void 0 : tJ.texture) && void 0 !== RJ ? RJ : PJ)) && void 0 !== SJ ? SJ : null
                            } else "skins" === ZJ && (iJ = null !== WJ && void 0 !== WJ ? WJ : we.test(PJ) ? `/textures/charSkins/previews/${PJ}_preview.png` : null);
                            return !iJ || xJ ? (0, CJ.jsx)(gJ, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === ZJ ? "person" : "image"
                            }) : (0, CJ.jsx)("img", {
                              className: nJ()("DocsTileImage", {
                                Pixelated: "skins" !== ZJ
                              }),
                              src: iJ,
                              srcSet: iJ === WJ ? `${iJ} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${iJ}`), FJ(!0)
                              }
                            })
                          }

                          function be(JJ) {
                            let {
                              entry: ZJ,
                              isSong: cJ
                            } = JJ;
                            const eJ = ie((JJ => {
                                let {
                                  track: eJ
                                } = JJ;
                                return (null === eJ || void 0 === eJ ? void 0 : eJ.name) === ZJ.name && eJ.isSong === cJ ? eJ.status : null
                              })),
                              sJ = null !== eJ && "paused" !== eJ;
                            return (0, CJ.jsxs)("button", {
                              type: "button",
                              id: ZJ.anchor,
                              className: nJ()("DocsSoundTile", {
                                Playing: sJ
                              }),
                              "data-docs-track": ce(ZJ.name, cJ),
                              "aria-label": sJ ? `Pause ${ZJ.name}` : `Play ${ZJ.name}`,
                              onClick: () => {
                                null !== eJ ? Re() : Se(ZJ.name, cJ)
                              },
                              children: [(0, CJ.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, CJ.jsx)(gJ, {
                                  name: sJ ? "pause" : "play"
                                })
                              }), (0, CJ.jsx)("code", {
                                className: "DocsSoundName",
                                children: ZJ.name
                              }), ZJ.caption && (0, CJ.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: ZJ.caption
                              })]
                            })
                          }

                          function Ee(JJ) {
                            let {
                              kind: ZJ,
                              names: cJ,
                              isSongs: sJ
                            } = JJ;
                            const WJ = je(),
                              [PJ, xJ] = qJ(),
                              FJ = !1 === (null === PJ || void 0 === PJ ? void 0 : PJ.failed) ? PJ.text : null,
                              iJ = (0, eJ.useContext)(pe),
                              [hJ, SJ] = (0, eJ.useState)(""),
                              RJ = hJ.trim().toLowerCase(),
                              tJ = RJ ? cJ.filter((JJ => JJ.name.toLowerCase().includes(RJ))) : cJ;
                            return (0, CJ.jsxs)("div", {
                              className: "DocsGallery",
                              children: [cJ.length > Ie && (0, CJ.jsx)(jc, {
                                className: "DocsGalleryFilter",
                                value: hJ,
                                placeholder: `Filter ${cJ.length} names\u2026`,
                                label: "Filter names",
                                onChange: SJ,
                                count: RJ ? {
                                  visible: tJ.length,
                                  total: cJ.length
                                } : null
                              }), (0, CJ.jsx)("div", {
                                className: nJ()("DocsGalleryGrid", `Kind-${ZJ}`, {
                                  Songs: sJ
                                }),
                                children: tJ.map((JJ => {
                                  if ("sounds" === ZJ) return (0, CJ.jsx)(be, {
                                    entry: JJ,
                                    isSong: sJ
                                  }, JJ.anchor);
                                  if (iJ && "particles" === ZJ && Oc(JJ.name)) return (0, CJ.jsxs)("button", {
                                    type: "button",
                                    id: JJ.anchor,
                                    className: nJ()("DocsTile Previewable", {
                                      Copied: FJ === JJ.name
                                    }),
                                    title: `Play "${JJ.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      iJ(JJ.name), xJ(JJ.name)
                                    },
                                    children: [(0, CJ.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, CJ.jsx)(Ae, {
                                        kind: ZJ,
                                        entry: JJ,
                                        assets: WJ,
                                        renderedUrl: null
                                      }), (0, CJ.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, CJ.jsx)(gJ, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, CJ.jsx)("span", {
                                      className: "DocsTileName",
                                      children: FJ === JJ.name ? "Copied!" : JJ.name
                                    })]
                                  }, JJ.anchor);
                                  const cJ = Le(ZJ, JJ);
                                  return (0, CJ.jsxs)("button", {
                                    type: "button",
                                    id: JJ.anchor,
                                    className: nJ()("DocsTile", {
                                      Copied: FJ === JJ.name
                                    }),
                                    title: `Copy "${JJ.name}"`,
                                    onClick: () => {
                                      xJ(JJ.name)
                                    },
                                    children: [(0, CJ.jsx)("span", {
                                      className: nJ()("DocsTilePreview", {
                                        Rendered: null !== cJ
                                      }),
                                      children: (0, CJ.jsx)(Ae, {
                                        kind: ZJ,
                                        entry: JJ,
                                        assets: WJ,
                                        renderedUrl: cJ
                                      })
                                    }), (0, CJ.jsx)("span", {
                                      className: "DocsTileName",
                                      children: FJ === JJ.name ? "Copied!" : JJ.name
                                    })]
                                  }, JJ.anchor)
                                }))
                              })]
                            })
                          }

                          function He(JJ) {
                            let {
                              kind: ZJ,
                              content: cJ,
                              blocks: eJ
                            } = JJ;
                            return (0, CJ.jsx)(CJ.Fragment, {
                              children: kc(ZJ, cJ, eJ).map(((JJ, cJ) => "block" === JJ.kind ? (0, CJ.jsx)(Sc, {
                                block: JJ.block
                              }, cJ) : (0, CJ.jsx)(Ee, {
                                kind: ZJ,
                                names: JJ.names,
                                isSongs: JJ.isSongs
                              }, cJ)))
                            })
                          }
                          const ae = [{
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

                          function ve(JJ) {
                            let {
                              cards: ZJ = ae,
                              label: cJ = "Start here"
                            } = JJ;
                            const sJ = (0, eJ.useContext)(RZ);
                            return (0, CJ.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": cJ,
                              children: ZJ.map((JJ => {
                                let {
                                  pageId: ZJ,
                                  countNoun: cJ
                                } = JJ;
                                const eJ = uJ(ZJ);
                                return (0, CJ.jsxs)(WJ.c, {
                                  to: DJ(sJ, eJ),
                                  className: "DocsLandingCard",
                                  children: [(0, CJ.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, CJ.jsx)(gJ, {
                                      name: eJ.icon
                                    })
                                  }), (0, CJ.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: eJ.title
                                  }), (0, CJ.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: eJ.summary
                                  }), cJ && (0, CJ.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [KJ(eJ).sections.length, " ", cJ]
                                  })]
                                }, ZJ)
                              }))
                            })
                          }
                          const ze = 240;

                          function Qe(JJ) {
                            let {
                              faces: ZJ
                            } = JJ;
                            return (0, CJ.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, CJ.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${ZJ.top}")`
                                }
                              }), (0, CJ.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${ZJ.left}")`
                                }
                              }), (0, CJ.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${ZJ.right}")`
                                }
                              })]
                            })
                          }

                          function Ve(JJ) {
                            let {
                              src: ZJ
                            } = JJ;
                            const [cJ, sJ] = (0, eJ.useState)(!1);
                            return cJ ? null : (0, CJ.jsx)("img", {
                              src: ZJ,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${ZJ}`), sJ(!0)
                              }
                            })
                          }

                          function Ge(JJ) {
                            let {
                              kind: ZJ
                            } = JJ;
                            const cJ = qc(ZJ),
                              sJ = je(),
                              WJ = (0, PJ.q)(),
                              [xJ, FJ] = (0, eJ.useState)(""),
                              [iJ, hJ] = (0, eJ.useState)(null),
                              [SJ, RJ] = (0, eJ.useState)(ze),
                              [tJ, pJ] = (0, eJ.useState)(null),
                              qJ = (0, eJ.useRef)(null),
                              IJ = xJ.trim().toLowerCase();
                            (0, eJ.useEffect)((() => {
                              const JJ = (0, bJ.u)(WJ.hash),
                                eJ = cJ.entries.find((cJ => Vc(ZJ, cJ.name) === JJ));
                              if (eJ) qJ.current = eJ.name, FJ(eJ.name), hJ(null), pJ(eJ.name);
                              else if (null !== qJ.current) {
                                const JJ = qJ.current;
                                qJ.current = null, FJ((ZJ => ZJ === JJ ? "" : ZJ)), pJ(null)
                              }
                            }), [cJ, ZJ, WJ.hash, WJ.key]), (0, eJ.useEffect)((() => {
                              var JJ;
                              null !== tJ && (null === (JJ = document.getElementById(Vc(ZJ, tJ))) || void 0 === JJ || JJ.scrollIntoView({
                                block: "center"
                              }))
                            }), [ZJ, tJ]);
                            const wJ = cJ.entries.filter((JJ => (!IJ || JJ.name.toLowerCase().includes(IJ)) && (!iJ || JJ.variants.includes(iJ))));
                            return (0, CJ.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [cJ.notes.length > 0 && (0, CJ.jsx)("div", {
                                className: "DocsProse",
                                children: cJ.notes.map((JJ => (0, CJ.jsx)("p", {
                                  children: JJ
                                }, JJ)))
                              }), cJ.legend.length > 0 && (0, CJ.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, CJ.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, CJ.jsx)("thead", {
                                    children: (0, CJ.jsxs)("tr", {
                                      children: [(0, CJ.jsx)("th", {
                                        children: "Code"
                                      }), (0, CJ.jsx)("th", {
                                        children: "Variant"
                                      }), (0, CJ.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, CJ.jsx)("tbody", {
                                    children: cJ.legend.map((JJ => (0, CJ.jsxs)("tr", {
                                      children: [(0, CJ.jsx)("td", {
                                        children: (0, CJ.jsx)("button", {
                                          type: "button",
                                          className: nJ()("DocsVariantChip", {
                                            Active: iJ === JJ.code
                                          }),
                                          "aria-pressed": iJ === JJ.code,
                                          title: `Show only ${ZJ} with ${JJ.meaning} variants`,
                                          onClick: () => {
                                            hJ(iJ === JJ.code ? null : JJ.code)
                                          },
                                          children: JJ.code
                                        })
                                      }), (0, CJ.jsx)("td", {
                                        children: JJ.meaning
                                      }), (0, CJ.jsx)("td", {
                                        children: (0, CJ.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: JJ.usage
                                        })
                                      })]
                                    }, JJ.code)))
                                  })]
                                })
                              }), cJ.examples.length > 0 && (0, CJ.jsx)(AJ, {
                                lang: "text",
                                code: cJ.examples.join("\n")
                              }), (0, CJ.jsx)(jc, {
                                className: "DocsFilterBar",
                                value: xJ,
                                placeholder: `Search ${cJ.entries.length} ${ZJ}\u2026`,
                                label: `Search ${ZJ}`,
                                onChange: JJ => {
                                  FJ(JJ), RJ(ze)
                                },
                                count: IJ || iJ ? {
                                  visible: wJ.length,
                                  total: cJ.entries.length
                                } : null,
                                children: iJ && (0, CJ.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    hJ(null)
                                  },
                                  children: [iJ, " ", (0, CJ.jsx)(gJ, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, CJ.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: wJ.slice(0, SJ).map((JJ => {
                                  const cJ = "blocks" === ZJ ? null === sJ || void 0 === sJ ? void 0 : sJ.getBlockFaces(JJ.name) : null,
                                    eJ = sJ && !cJ ? sJ.getItemTextureUrl(JJ.name) : null;
                                  return (0, CJ.jsxs)("div", {
                                    id: Vc(ZJ, JJ.name),
                                    className: nJ()("DocsCatalogueTile", {
                                      Linked: JJ.name === tJ
                                    }),
                                    children: [(0, CJ.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [cJ && (0, CJ.jsx)(Qe, {
                                        faces: cJ
                                      }), eJ && (0, CJ.jsx)(Ve, {
                                        src: eJ
                                      })]
                                    }), (0, CJ.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: JJ.name
                                    }), JJ.variants.length > 0 && (0, CJ.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: JJ.variants.map((JJ => (0, CJ.jsx)("span", {
                                        children: JJ
                                      }, JJ)))
                                    }), (0, CJ.jsx)(jJ, {
                                      text: JJ.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, JJ.name)
                                }))
                              }), wJ.length > SJ && (0, CJ.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  RJ(wJ.length)
                                },
                                children: ["Show all ", wJ.length]
                              }), 0 === wJ.length && (0, CJ.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", ZJ, " match."]
                              })]
                            })
                          }
                          var ke = cJ(5699),
                            de = cJ(1693);
                          const Me = .95 * ke.c;

                          function Ye(JJ) {
                            return /^\s*```/.test(JJ)
                          }

                          function ue(JJ, ZJ) {
                            const cJ = [
                              []
                            ];
                            let eJ = !1;
                            for (const sJ of JJ.split("\n")) !eJ && ZJ(sJ) && cJ.at(-1).length > 0 && cJ.push([]), Ye(sJ) && (eJ = !eJ), cJ.at(-1).push(sJ);
                            return cJ.map((JJ => JJ.join("\n").trim())).filter(Boolean)
                          }

                          function Oe(JJ, ZJ) {
                            const cJ = `${"#".repeat(ZJ)} `,
                              eJ = [];
                            let sJ = !1;
                            for (const nJ of JJ.split("\n")) Ye(nJ) ? sJ = !sJ : !sJ && nJ.startsWith(cJ) && eJ.push(nJ.slice(cJ.length).trim());
                            return eJ
                          }

                          function Ke(JJ) {
                            return JJ.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class le {
                            constructor(JJ, ZJ) {
                              this.origin = ZJ, this.pages = void 0, this.partPaths = new Map;
                              const cJ = JJ.map((JJ => {
                                const ZJ = ZJ => this.resolveLinks(JJ, ZJ).length,
                                  cJ = function(JJ, ZJ) {
                                    const cJ = JJ.map((JJ => ZJ(JJ.markdown) + 2)),
                                      eJ = cJ.reduce(((JJ, ZJ) => JJ + ZJ), 0),
                                      sJ = eJ / Math.ceil(eJ / Me),
                                      nJ = [];
                                    let WJ = 0;
                                    return JJ.forEach(((JJ, ZJ) => {
                                      const eJ = cJ[ZJ];
                                      (0 === nJ.length || WJ + eJ > Me || WJ + eJ / 2 > sJ) && (nJ.push([]), WJ = 0), nJ.at(-1).push(JJ), WJ += eJ
                                    })), nJ
                                  }(function(JJ, ZJ) {
                                    return ue(JJ, (JJ => JJ.startsWith("## "))).flatMap((JJ => {
                                      var cJ;
                                      const eJ = null !== (cJ = Oe(JJ, 2)[0]) && void 0 !== cJ ? cJ : "";
                                      if (ZJ(JJ) <= Me) return [{
                                        markdown: JJ,
                                        section: eJ
                                      }];
                                      let sJ = !1,
                                        nJ = "";
                                      return ue(JJ, (JJ => {
                                        const ZJ = sJ && "" !== JJ.trim();
                                        return sJ = "" === JJ.trim(), ZJ
                                      })).map((JJ => {
                                        var ZJ;
                                        const cJ = Oe(JJ, 3),
                                          sJ = JJ.startsWith("### ") ? cJ[0] : nJ;
                                        return nJ = null !== (ZJ = cJ.at(-1)) && void 0 !== ZJ ? ZJ : nJ, {
                                          markdown: JJ,
                                          section: eJ || sJ
                                        }
                                      }))
                                    }))
                                  }(Ke(JJ), ZJ), ZJ);
                                return {
                                  page: JJ,
                                  groups: cJ.length > 1 ? cJ : []
                                }
                              }));
                              for (const {
                                  page: eJ,
                                  groups: sJ
                                }
                                of cJ) sJ.forEach(((JJ, ZJ) => {
                                const cJ = (0, ke.q)(eJ.slug, ZJ);
                                for (const sJ of JJ.flatMap((JJ => [...Oe(JJ.markdown, 2), ...Oe(JJ.markdown, 3)]))) {
                                  const JJ = `${eJ.id}#${(0,bJ.w)(sJ)}`;
                                  this.partPaths.has(JJ) || this.partPaths.set(JJ, cJ)
                                }
                              }));
                              this.pages = cJ.map((JJ => {
                                let {
                                  page: ZJ,
                                  groups: cJ
                                } = JJ;
                                return {
                                  page: ZJ,
                                  path: (0, ke.p)(ZJ.slug),
                                  markdown: `# ${ZJ.title}\n\n${this.resolveLinks(ZJ,Ke(ZJ))}\n`,
                                  parts: cJ.map(((JJ, eJ) => this.renderPart(ZJ, JJ, eJ, cJ.length)))
                                }
                              }))
                            }
                            url(JJ) {
                              return `${this.origin}${JJ}`
                            }
                            getPage(JJ) {
                              return this.pages.find((ZJ => ZJ.page.id === JJ))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((JJ => (JJ.parts.length > 0 ? JJ.parts : [{
                                path: JJ.path,
                                label: "",
                                markdown: JJ.markdown
                              }]).filter((JJ => JJ.markdown.length > ke.c))))
                            }
                            markdownUrl(JJ, ZJ) {
                              const cJ = ZJ && this.partPaths.get(`${JJ.id}#${ZJ}`) || (0, ke.p)(JJ.slug);
                              return this.url(ZJ ? `${cJ}#${ZJ}` : cJ)
                            }
                            resolveLinks(JJ, ZJ) {
                              return ZJ.replace(/\]\((#[^)]+)\)/g, ((ZJ, cJ) => {
                                var eJ;
                                const sJ = null !== (eJ = NJ(cJ)) && void 0 !== eJ ? eJ : this.samePageTarget(JJ, cJ);
                                return sJ ? `](${this.markdownUrl(sJ.page,sJ.anchor)})` : ZJ
                              }))
                            }
                            samePageTarget(JJ, ZJ) {
                              const cJ = (0, bJ.w)(ZJ.slice(1));
                              return lJ(JJ, cJ) ? {
                                page: JJ,
                                anchor: cJ
                              } : null
                            }
                            renderPart(JJ, ZJ, cJ, eJ) {
                              const sJ = function(JJ) {
                                  const ZJ = JJ.map((JJ => JJ.section)).filter(Boolean);
                                  if (0 === ZJ.length) return "";
                                  const cJ = ZJ[0],
                                    eJ = ZJ.at(-1);
                                  return cJ === eJ ? cJ : `${cJ} to ${eJ}`
                                }(ZJ),
                                nJ = ZJ.map((JJ => JJ.markdown)).join("\n\n"),
                                WJ = sJ ? `It covers ${sJ}. ` : "",
                                PJ = `Part ${cJ+1} of ${eJ} of [${JJ.title}](${this.url((0,ke.p)(JJ.slug))}). ${WJ}[llms.txt](${this.url(ke.g)}) lists every part.`;
                              return {
                                path: (0, ke.q)(JJ.slug, cJ),
                                label: sJ,
                                markdown: `# ${JJ.title}, part ${cJ+1} of ${eJ}\n\n${PJ}\n\n${this.resolveLinks(JJ,nJ)}\n`
                              }
                            }
                            llmsTxt(JJ) {
                              const ZJ = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Ne(ke.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const cJ of YJ) {
                                ZJ.push("", `## ${cJ.title}`, "");
                                for (const JJ of cJ.pageIds) {
                                  const cJ = this.getPage(JJ),
                                    {
                                      page: eJ,
                                      parts: sJ
                                    } = cJ,
                                    nJ = `About ${Ne(cJ.markdown.length)} tokens${sJ.length>0?`, in ${sJ.length} parts:`:"."}`;
                                  ZJ.push(`- [${eJ.title}](${this.url(cJ.path)}): ${eJ.summary} ${nJ}`), sJ.forEach(((JJ, cJ) => {
                                    ZJ.push(`  - [Part ${cJ+1}${JJ.label?`: ${JJ.label}`:""}](${this.url(JJ.path)})`)
                                  }))
                                }
                              }
                              return ZJ.push("", "## Optional", "", `- [Every page in one file](${this.url(ke.f)}): About ${Ne(JJ.length)} tokens, for a model with a large context window.`, ""), ZJ.join("\n")
                            }
                            llmsFullTxt() {
                              return YJ.flatMap((JJ => JJ.pageIds.map((JJ => this.getPage(JJ).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const JJ = this.llmsFullTxt(),
                                ZJ = this.llmsTxt(JJ),
                                cJ = new Map([
                                  [ke.l, ZJ],
                                  [ke.g, ZJ],
                                  [ke.f, JJ]
                                ]);
                              for (const eJ of this.pages) {
                                cJ.set(eJ.path, eJ.markdown);
                                for (const JJ of eJ.parts) cJ.set(JJ.path, JJ.markdown)
                              }
                              return cJ
                            }
                          }

                          function Ne(JJ) {
                            return `${Math.max(1,Math.round(JJ/4e3))}K`
                          }
                          let ye = null;

                          function De() {
                            return ye ??= new le(MJ, de.e), ye
                          }
                          var Be = cJ(5705);
                          const re = [Be.f, Be.n];

                          function me(JJ) {
                            return De().getPage(JJ.id).parts.length > 0 ? `Read ${ke.k}, then the parts of the Bloxd Code API's ${JJ.title} page it lists, so I can ask questions about it.` : `Read ${de.e}${(0,ke.p)(JJ.slug)} so I can ask questions about it. ${Be.l}`
                          }

                          function fe(JJ) {
                            let {
                              page: ZJ
                            } = JJ;
                            const [cJ, eJ] = qJ();
                            return (0, CJ.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, CJ.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  eJ(De().getPage(ZJ.id).markdown)
                                },
                                children: [(0, CJ.jsx)(gJ, {
                                  name: !1 === (null === cJ || void 0 === cJ ? void 0 : cJ.failed) ? "check" : "copy"
                                }), (0, CJ.jsx)("span", {
                                  children: cJ ? cJ.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), re.map((JJ => (0, CJ.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Be.d)(JJ, me(ZJ)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, CJ.jsx)(gJ, {
                                  name: "external-link"
                                }), (0, CJ.jsxs)("span", {
                                  children: ["Open in ", JJ.name]
                                })]
                              }, JJ.name)))]
                            })
                          }

                          function Xe(JJ) {
                            return `#${[0,1,2].map((ZJ=>Math.round(Math.min(255,Math.max(0,JJ[ZJ]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Ue(JJ) {
                            return [parseInt(JJ.slice(1, 3), 16), parseInt(JJ.slice(3, 5), 16), parseInt(JJ.slice(5, 7), 16)]
                          }

                          function Te(JJ) {
                            let {
                              label: ZJ,
                              min: cJ,
                              max: eJ,
                              step: sJ,
                              low: nJ,
                              high: WJ,
                              onChange: PJ
                            } = JJ;
                            return (0, CJ.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, CJ.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, CJ.jsx)("span", {
                                  children: ZJ
                                }), (0, CJ.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: nJ === WJ ? nJ : `${nJ}\u2013${WJ}`
                                })]
                              }), (0, CJ.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, CJ.jsx)("input", {
                                  type: "range",
                                  min: cJ,
                                  max: eJ,
                                  step: sJ,
                                  value: Math.min(eJ, nJ),
                                  "aria-label": `Minimum ${ZJ.toLowerCase()}`,
                                  onChange: JJ => {
                                    const ZJ = Number(JJ.target.value);
                                    PJ(ZJ, Math.max(ZJ, WJ))
                                  }
                                }), (0, CJ.jsx)("input", {
                                  type: "range",
                                  min: cJ,
                                  max: eJ,
                                  step: sJ,
                                  value: Math.min(eJ, WJ),
                                  "aria-label": `Maximum ${ZJ.toLowerCase()}`,
                                  onChange: JJ => {
                                    const ZJ = Number(JJ.target.value);
                                    PJ(Math.min(ZJ, nJ), ZJ)
                                  }
                                })]
                              })]
                            })
                          }

                          function oe(JJ) {
                            let {
                              label: ZJ,
                              min: cJ,
                              max: eJ,
                              step: sJ,
                              value: nJ,
                              onChange: WJ,
                              format: PJ = String
                            } = JJ;
                            return (0, CJ.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, CJ.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, CJ.jsx)("span", {
                                  children: ZJ
                                }), (0, CJ.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: PJ(nJ)
                                })]
                              }), (0, CJ.jsx)("input", {
                                type: "range",
                                min: cJ,
                                max: eJ,
                                step: sJ,
                                value: Math.min(eJ, Math.max(cJ, nJ)),
                                "aria-label": ZJ,
                                onChange: JJ => {
                                  WJ(Number(JJ.target.value))
                                }
                              })]
                            })
                          }

                          function Zs(JJ) {
                            let {
                              opts: ZJ,
                              onChange: cJ
                            } = JJ;
                            const eJ = ZJ.colorGradients;
                            if (!yc(eJ)) return (0, CJ.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, CJ.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, CJ.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, CJ.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: eJ.map(((JJ, ZJ) => (0, CJ.jsx)("input", {
                                  type: "color",
                                  value: Xe(JJ.color),
                                  "aria-label": `Colour ${ZJ+1}`,
                                  onChange: JJ => {
                                    const sJ = [...eJ];
                                    sJ[ZJ] = {
                                      color: Ue(JJ.target.value)
                                    }, cJ(sJ)
                                  }
                                }, ZJ)))
                              })]
                            });
                            const sJ = (JJ, ZJ) => {
                              const sJ = [...eJ];
                              sJ[JJ] = ZJ, cJ(sJ)
                            };
                            return (0, CJ.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, CJ.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, CJ.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, CJ.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), eJ.map(((JJ, ZJ) => {
                                var cJ;
                                const eJ = null !== (cJ = JJ.maxColor) && void 0 !== cJ ? cJ : JJ.minColor;
                                return (0, CJ.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, CJ.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * JJ.timeFraction), "%"]
                                  }), (0, CJ.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${Xe(JJ.minColor)}, ${Xe(eJ)})`
                                    }
                                  }), (0, CJ.jsx)("input", {
                                    type: "color",
                                    value: Xe(JJ.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*JJ.timeFraction)}%`,
                                    onChange: cJ => {
                                      sJ(ZJ, {
                                        ...JJ,
                                        minColor: [...Ue(cJ.target.value), JJ.minColor[3]]
                                      })
                                    }
                                  }), (0, CJ.jsx)("input", {
                                    type: "color",
                                    value: Xe(eJ),
                                    "aria-label": `Maximum colour at ${Math.round(100*JJ.timeFraction)}%`,
                                    onChange: cJ => {
                                      sJ(ZJ, {
                                        ...JJ,
                                        maxColor: [...Ue(cJ.target.value), eJ[3]]
                                      })
                                    }
                                  })]
                                }, ZJ)
                              }))]
                            })
                          }
                          const cs = [-.5, -.5, -.5],
                            es = [.5, .5, .5],
                            ss = [0, 1, 2, 3, 4, 5, 6, 7].map((JJ => [1 & JJ ? es[0] : cs[0], 2 & JJ ? es[1] : cs[1], 4 & JJ ? es[2] : cs[2]]));class ns {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(JJ, ZJ, cJ, eJ) {
                              const sJ = Math.round(31 * ZJ),
                                nJ = Math.round(31 * cJ),
                                WJ = Math.round(31 * eJ),
                                PJ = `${sJ}|${nJ}|${WJ}`;
                              let xJ = this.tints.get(JJ);
                              (!xJ || xJ.size > 2e3) && (xJ = new Map, this.tints.set(JJ, xJ));
                              let FJ = xJ.get(PJ);
                              if (FJ) return FJ;
                              FJ = document.createElement("canvas"), FJ.width = JJ.naturalWidth || 16, FJ.height = JJ.naturalHeight || 16;
                              const iJ = FJ.getContext("2d");
                              return iJ ? (iJ.imageSmoothingEnabled = !1, iJ.drawImage(JJ, 0, 0, FJ.width, FJ.height), iJ.globalCompositeOperation = "multiply", iJ.fillStyle = `rgb(${sJ/31*255}, ${nJ/31*255}, ${WJ/31*255})`, iJ.fillRect(0, 0, FJ.width, FJ.height), iJ.globalCompositeOperation = "destination-in", iJ.drawImage(JJ, 0, 0, FJ.width, FJ.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), xJ.set(PJ, FJ), FJ
                            }
                          }

                          function Ws(JJ) {
                            let {
                              opts: ZJ,
                              textureUrl: cJ,
                              burst: sJ,
                              paused: nJ
                            } = JJ;
                            const WJ = (0, eJ.useRef)(null),
                              PJ = (0, eJ.useRef)(ZJ);
                            PJ.current = ZJ;
                            const xJ = (0, eJ.useRef)(nJ);
                            xJ.current = nJ;
                            const FJ = (0, eJ.useRef)(null),
                              iJ = (0, eJ.useRef)(null),
                              hJ = (0, eJ.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(JJ) {
                                let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const cJ = [-.5, -.5, -.5],
                                  eJ = [.5, .5, .5];
                                let sJ = .5;
                                for (let nJ = 0; nJ < 40; nJ++) {
                                  const nJ = Bc(JJ, cJ, eJ, ZJ),
                                    WJ = Math.max(nJ.life / 30, .001);
                                  for (; fc(nJ, JJ.gravity, WJ);) sJ = Math.max(sJ, Math.hypot(nJ.pos[0], nJ.pos[1], nJ.pos[2]) + nJ.size / 2)
                                }
                                return sJ
                              }(ZJ)))), [ZJ]),
                              SJ = (0, eJ.useRef)(hJ);
                            return SJ.current = hJ, (0, eJ.useEffect)((() => {
                              if (FJ.current = null, !cJ) return;
                              const JJ = new Image;
                              let ZJ = !1;
                              return JJ.onload = () => {
                                ZJ || (FJ.current = JJ)
                              }, JJ.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${cJ}`)
                              }, JJ.src = cJ, () => {
                                ZJ = !0
                              }
                            }), [cJ]), (0, eJ.useEffect)((() => {
                              var JJ;
                              null === (JJ = iJ.current) || void 0 === JJ || JJ.call(iJ)
                            }), [ZJ, sJ]), (0, eJ.useEffect)((() => {
                              const JJ = WJ.current,
                                ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.getContext("2d");
                              if (!JJ || !ZJ) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const cJ = new ns;
                              let eJ = [],
                                sJ = 0,
                                nJ = -.7,
                                hJ = SJ.current,
                                RJ = performance.now(),
                                CJ = 0,
                                tJ = !0,
                                gJ = null;
                              const pJ = () => {
                                const JJ = PJ.current,
                                  ZJ = Math.min(400, Math.max(0, Math.ceil(JJ.manualEmitCount)));
                                eJ = [];
                                for (let cJ = 0; cJ < ZJ; cJ++) eJ.push(Bc(JJ, cs, es, Math.random));
                                sJ = 0
                              };
                              iJ.current = pJ, pJ();
                              const qJ = WJ => {
                                CJ = requestAnimationFrame(qJ);
                                const iJ = Math.min(.05, (WJ - RJ) / 1e3);
                                if (RJ = WJ, !tJ) return;
                                const jJ = window.devicePixelRatio || 1,
                                  IJ = Math.round(JJ.clientWidth * jJ),
                                  wJ = Math.round(JJ.clientHeight * jJ);
                                if (0 === IJ || 0 === wJ) return;
                                JJ.width === IJ && JJ.height === wJ || (JJ.width = IJ, JJ.height = wJ);
                                const LJ = PJ.current;
                                null === gJ && (nJ += .18 * iJ), hJ += (SJ.current - hJ) * Math.min(1, 4 * iJ);
                                const AJ = .6 * iJ;
                                eJ = eJ.filter((JJ => fc(JJ, LJ.gravity, AJ))), 0 !== eJ.length || xJ.current || (sJ += iJ, sJ > .6 && pJ());
                                const bJ = function(JJ, ZJ, cJ, eJ) {
                                  const sJ = 3.2 * eJ,
                                    nJ = .44 * Math.min(JJ, ZJ) * sJ / eJ,
                                    WJ = Math.cos(cJ),
                                    PJ = Math.sin(cJ),
                                    xJ = Math.cos(.42),
                                    FJ = Math.sin(.42);
                                  return (cJ, eJ, iJ) => {
                                    const hJ = cJ * PJ + iJ * WJ,
                                      SJ = sJ - (eJ * FJ + hJ * xJ);
                                    if (SJ < .05) return null;
                                    const RJ = nJ / SJ;
                                    return {
                                      x: JJ / 2 + (cJ * WJ - iJ * PJ) * RJ,
                                      y: ZJ / 2 - (eJ * xJ - hJ * FJ) * RJ,
                                      scale: RJ,
                                      depth: SJ
                                    }
                                  }
                                }(IJ, wJ, nJ, hJ);
                                ! function(JJ, ZJ, cJ, eJ, sJ) {
                                  const nJ = JJ.createLinearGradient(0, 0, 0, cJ);
                                  nJ.addColorStop(0, "#23262d"), nJ.addColorStop(1, "#16181c"), JJ.globalCompositeOperation = "source-over", JJ.globalAlpha = 1, JJ.fillStyle = nJ, JJ.fillRect(0, 0, ZJ, cJ);
                                  const WJ = (ZJ, cJ) => {
                                      const sJ = eJ(ZJ[0], ZJ[1], ZJ[2]),
                                        nJ = eJ(cJ[0], cJ[1], cJ[2]);
                                      sJ && nJ && (JJ.beginPath(), JJ.moveTo(sJ.x, sJ.y), JJ.lineTo(nJ.x, nJ.y), JJ.stroke())
                                    },
                                    PJ = Math.ceil(sJ) + 1,
                                    xJ = cs[1];
                                  JJ.lineWidth = 1, JJ.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let FJ = -PJ; FJ <= PJ; FJ++) WJ([FJ + .5, xJ, .5 - PJ], [FJ + .5, xJ, PJ + .5]), WJ([.5 - PJ, xJ, FJ + .5], [PJ + .5, xJ, FJ + .5]);
                                  JJ.strokeStyle = "rgba(255, 255, 255, 0.28)", JJ.setLineDash([4, 4]);
                                  for (const FJ of ss)
                                    for (const JJ of ss) {
                                      const ZJ = [0, 1, 2].filter((ZJ => FJ[ZJ] !== JJ[ZJ]));
                                      1 === ZJ.length && FJ[ZJ[0]] < JJ[ZJ[0]] && WJ(FJ, JJ)
                                    }
                                  JJ.setLineDash([])
                                }(ZJ, IJ, wJ, bJ, hJ);
                                const EJ = FJ.current,
                                  HJ = eJ.map((JJ => ({
                                    particle: JJ,
                                    at: bJ(JJ.pos[0], JJ.pos[1], JJ.pos[2])
                                  }))).filter((JJ => null !== JJ.at)).sort(((JJ, ZJ) => ZJ.at.depth - JJ.at.depth));
                                ZJ.imageSmoothingEnabled = !1;
                                for (const JJ of function(JJ) {
                                    switch (JJ) {
                                      case uc.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case uc.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case uc.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case uc.g.MultiplyAdd:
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
                                  }(LJ.blendMode)) {
                                  ZJ.globalCompositeOperation = JJ.operation;
                                  for (const {
                                      particle: eJ,
                                      at: sJ
                                    }
                                    of HJ) {
                                    const [nJ, WJ, PJ, xJ] = mc(eJ), FJ = Math.max(1, eJ.size * sJ.scale);
                                    ZJ.globalAlpha = JJ.usesAlpha ? Math.min(1, Math.max(0, xJ)) : 1, EJ ? ZJ.drawImage(cJ.get(EJ, nJ, WJ, PJ), sJ.x - FJ / 2, sJ.y - FJ / 2, FJ, FJ) : (ZJ.fillStyle = `rgb(${255*nJ}, ${255*WJ}, ${255*PJ})`, ZJ.fillRect(sJ.x - FJ / 2, sJ.y - FJ / 2, FJ, FJ))
                                  }
                                }
                                ZJ.globalCompositeOperation = "source-over", ZJ.globalAlpha = 1
                              };
                              CJ = requestAnimationFrame(qJ);
                              const jJ = new IntersectionObserver((JJ => {
                                let [ZJ] = JJ;
                                tJ = ZJ.isIntersecting
                              }));
                              jJ.observe(JJ);
                              const IJ = ZJ => {
                                  gJ = ZJ.clientX, JJ.setPointerCapture(ZJ.pointerId)
                                },
                                wJ = JJ => {
                                  null !== gJ && (nJ += .01 * (JJ.clientX - gJ), gJ = JJ.clientX)
                                },
                                LJ = () => {
                                  gJ = null
                                };
                              return JJ.addEventListener("pointerdown", IJ), JJ.addEventListener("pointermove", wJ), JJ.addEventListener("pointerup", LJ), JJ.addEventListener("pointercancel", LJ), () => {
                                cancelAnimationFrame(CJ), jJ.disconnect(), iJ.current = null, JJ.removeEventListener("pointerdown", IJ), JJ.removeEventListener("pointermove", wJ), JJ.removeEventListener("pointerup", LJ), JJ.removeEventListener("pointercancel", LJ)
                              }
                            }), []), (0, CJ.jsx)("canvas", {
                              ref: WJ,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${ZJ.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Ps = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            xs = [{
                              mode: uc.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: uc.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: uc.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: uc.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: uc.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Fs = (0, eJ.forwardRef)((function(JJ, ZJ) {
                              var cJ, sJ;
                              let {
                                textures: WJ
                              } = JJ;
                              const PJ = je(),
                                xJ = (0, eJ.useRef)(null),
                                [FJ, iJ] = (0, eJ.useState)(Kc),
                                [hJ, SJ] = (0, eJ.useState)("example"),
                                [RJ, tJ] = (0, eJ.useState)(0),
                                [pJ, qJ] = (0, eJ.useState)(!1),
                                IJ = JJ => {
                                  const ZJ = "example" === JJ ? Kc : Oc(JJ);
                                  ZJ && (iJ(ZJ), SJ(JJ))
                                };
                              (0, eJ.useImperativeHandle)(ZJ, (() => ({
                                preview: JJ => {
                                  var ZJ;
                                  IJ(JJ), null === (ZJ = xJ.current) || void 0 === ZJ || ZJ.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const wJ = JJ => {
                                  iJ({
                                    ...FJ,
                                    ...JJ
                                  }), SJ(null)
                                },
                                LJ = function(JJ, ZJ) {
                                  if (null !== ZJ) return `${oc}    presetId: "${ZJ}",\n${Je}\n})`;
                                  const cJ = JJ.velocityGradients.map((JJ => `        {\n            timeFraction: ${Xc(JJ.timeFraction)},\n            factor: ${Xc(JJ.factor)},\n            factor2: ${Xc(JJ.factor2)},\n        },`)),
                                    eJ = [`    dir1: ${Uc(JJ.dir1)},`, `    dir2: ${Uc(JJ.dir2)},`, Je, `    texture: "${JJ.texture}",`, `    minLifeTime: ${Xc(JJ.minLifeTime)},`, `    maxLifeTime: ${Xc(JJ.maxLifeTime)},`, `    minEmitPower: ${Xc(JJ.minEmitPower)},`, `    maxEmitPower: ${Xc(JJ.maxEmitPower)},`, `    minSize: ${Xc(JJ.minSize)},`, `    maxSize: ${Xc(JJ.maxSize)},`, `    manualEmitCount: ${Xc(JJ.manualEmitCount)},`, `    gravity: ${Uc(JJ.gravity)},`, `    colorGradients: ${Tc(JJ.colorGradients,"    ")},`, `    velocityGradients: ${cJ.length>0?`[\n${cJ.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Xc(JJ.blendMode)},`];
                                  return void 0 !== JJ.hideDist && eJ.push(`    hideDist: ${Xc(JJ.hideDist)},`), `${oc}${eJ.join("\n")}\n})`
                                }(FJ, null === hJ || "example" === hJ ? null : hJ),
                                bJ = WJ.includes(FJ.texture) ? WJ : [...WJ, FJ.texture];
                              return (0, CJ.jsxs)("section", {
                                ref: xJ,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, CJ.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, CJ.jsxs)("div", {
                                    children: [(0, CJ.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, CJ.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, CJ.jsx)(jJ, {
                                    text: LJ,
                                    label: "Copy code"
                                  })]
                                }), (0, CJ.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, CJ.jsx)("button", {
                                    type: "button",
                                    className: nJ()("DocsVariantChip", {
                                      Active: "example" === hJ
                                    }),
                                    onClick: () => {
                                      IJ("example")
                                    },
                                    children: "Example"
                                  }), Ps.filter((JJ => null !== Oc(JJ))).map((JJ => (0, CJ.jsx)("button", {
                                    type: "button",
                                    className: nJ()("DocsVariantChip", {
                                      Active: hJ === JJ
                                    }),
                                    onClick: () => {
                                      IJ(JJ)
                                    },
                                    children: JJ
                                  }, JJ))), (0, CJ.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== hJ && void 0 !== hJ ? hJ : "custom",
                                    "aria-label": "Preset",
                                    onChange: JJ => {
                                      IJ(JJ.target.value)
                                    },
                                    children: [(0, CJ.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === hJ && (0, CJ.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Yc.c.map((JJ => (0, CJ.jsx)("option", {
                                      value: JJ,
                                      children: JJ
                                    }, JJ)))]
                                  })]
                                }), (0, CJ.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, CJ.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, CJ.jsx)(Ws, {
                                      opts: FJ,
                                      textureUrl: null !== (cJ = null === PJ || void 0 === PJ ? void 0 : PJ.getParticleTextureUrl(FJ.texture)) && void 0 !== cJ ? cJ : null,
                                      burst: RJ,
                                      paused: pJ
                                    }), (0, CJ.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, CJ.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          tJ(RJ + 1)
                                        },
                                        children: [(0, CJ.jsx)(gJ, {
                                          name: "replay"
                                        }), (0, CJ.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, CJ.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": pJ,
                                        onClick: () => {
                                          qJ(!pJ)
                                        },
                                        children: [(0, CJ.jsx)(gJ, {
                                          name: pJ ? "play" : "pause"
                                        }), (0, CJ.jsx)("span", {
                                          children: pJ ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, CJ.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, CJ.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, CJ.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, CJ.jsx)("span", {
                                          children: "Texture"
                                        }), (0, CJ.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: FJ.texture
                                        })]
                                      }), (0, CJ.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: bJ.map((JJ => {
                                          var ZJ;
                                          const cJ = null !== (ZJ = null === PJ || void 0 === PJ ? void 0 : PJ.getParticleTextureUrl(JJ)) && void 0 !== ZJ ? ZJ : null;
                                          return (0, CJ.jsx)("button", {
                                            type: "button",
                                            className: nJ()("DocsParticleTexture", {
                                              Active: FJ.texture === JJ
                                            }),
                                            title: JJ,
                                            "aria-label": JJ,
                                            "aria-pressed": FJ.texture === JJ,
                                            onClick: () => {
                                              wJ({
                                                texture: JJ
                                              })
                                            },
                                            children: cJ ? (0, CJ.jsx)("img", {
                                              src: cJ,
                                              alt: ""
                                            }) : (0, CJ.jsx)(gJ, {
                                              name: "image"
                                            })
                                          }, JJ)
                                        }))
                                      })]
                                    }), (0, CJ.jsx)(oe, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: FJ.manualEmitCount,
                                      onChange: JJ => {
                                        wJ({
                                          manualEmitCount: JJ
                                        })
                                      }
                                    }), (0, CJ.jsx)(Te, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: FJ.minLifeTime,
                                      high: FJ.maxLifeTime,
                                      onChange: (JJ, ZJ) => {
                                        wJ({
                                          minLifeTime: JJ,
                                          maxLifeTime: ZJ
                                        })
                                      }
                                    }), (0, CJ.jsx)(Te, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: FJ.minEmitPower,
                                      high: FJ.maxEmitPower,
                                      onChange: (JJ, ZJ) => {
                                        wJ({
                                          minEmitPower: JJ,
                                          maxEmitPower: ZJ
                                        })
                                      }
                                    }), (0, CJ.jsx)(Te, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: FJ.minSize,
                                      high: FJ.maxSize,
                                      onChange: (JJ, ZJ) => {
                                        wJ({
                                          minSize: JJ,
                                          maxSize: ZJ
                                        })
                                      }
                                    }), (0, CJ.jsx)(oe, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (sJ = FJ.gravity[1]) && void 0 !== sJ ? sJ : 0,
                                      onChange: JJ => {
                                        var ZJ, cJ;
                                        wJ({
                                          gravity: [null !== (ZJ = FJ.gravity[0]) && void 0 !== ZJ ? ZJ : 0, JJ, null !== (cJ = FJ.gravity[2]) && void 0 !== cJ ? cJ : 0]
                                        })
                                      }
                                    }), (0, CJ.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, CJ.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, CJ.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, CJ.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: FJ.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: JJ => {
                                          wJ({
                                            blendMode: Number(JJ.target.value)
                                          })
                                        },
                                        children: xs.map((JJ => {
                                          let {
                                            mode: ZJ,
                                            label: cJ
                                          } = JJ;
                                          return (0, CJ.jsx)("option", {
                                            value: ZJ,
                                            children: cJ
                                          }, ZJ)
                                        }))
                                      })]
                                    }), (0, CJ.jsx)(Zs, {
                                      opts: FJ,
                                      onChange: JJ => {
                                        wJ({
                                          colorGradients: JJ
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, CJ.jsx)(AJ, {
                                  code: LJ,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var is = cJ(5274),
                            hs = cJ(2046);

                          function Ss(JJ, ZJ) {
                            return JJ ? is.c.includes(ZJ) ? JJ.getIngameIconUrl(ZJ) : JJ.getItemIconUrl(ZJ) : null
                          }

                          function Rs(JJ) {
                            var ZJ, cJ, eJ;
                            let {
                              part: sJ,
                              assets: WJ
                            } = JJ;
                            const PJ = Ss(WJ, sJ.icon),
                              xJ = null !== (ZJ = null === (cJ = sJ.style) || void 0 === cJ ? void 0 : cJ.fontSize) && void 0 !== ZJ ? ZJ : "1.8em",
                              FJ = (0, YZ.$b)(sJ.style);
                            return (0, CJ.jsxs)("span", {
                              className: nJ()("DocsBloxdTextIcon", {
                                Missing: !PJ
                              }),
                              style: {
                                width: xJ,
                                height: xJ,
                                opacity: null === (eJ = sJ.style) || void 0 === eJ ? void 0 : eJ.opacity
                              },
                              title: PJ ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [PJ && FJ && (0, CJ.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: FJ,
                                  maskImage: `url("${PJ}")`,
                                  WebkitMaskImage: `url("${PJ}")`
                                }
                              }), PJ ? (0, CJ.jsx)("img", {
                                src: PJ,
                                alt: "",
                                className: nJ()({
                                  Tinted: FJ
                                })
                              }) : (0, CJ.jsx)(gJ, {
                                name: "image"
                              })]
                            })
                          }

                          function Cs(JJ) {
                            let {
                              parts: ZJ,
                              className: cJ
                            } = JJ;
                            const eJ = je(),
                              sJ = [];
                            let WJ = [];
                            const PJ = JJ => {
                              WJ.length > 0 && (sJ.push((0, CJ.jsx)(hs.b, {
                                text: WJ
                              }, `run-${JJ}`)), WJ = [])
                            };
                            return ZJ.forEach(((JJ, ZJ) => {
                              "icon" !== NZ(JJ) || OZ(JJ.icon) ? WJ.push(JJ) : (PJ(ZJ), sJ.push((0, CJ.jsx)(Rs, {
                                part: JJ,
                                assets: eJ
                              }, `icon-${ZJ}`)))
                            })), PJ(ZJ.length), (0, CJ.jsx)("div", {
                              className: nJ()("DocsStyledTextPreview", cJ),
                              children: sJ
                            })
                          }
                          const ts = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let gs = null;

                          function ps(JJ) {
                            if (gs ??= document.createElement("canvas").getContext("2d"), !gs) return "#000000";
                            gs.fillStyle = "#000000", gs.fillStyle = JJ;
                            const ZJ = gs.fillStyle;
                            return ZJ.startsWith("#") ? ZJ : "#000000"
                          }

                          function qs(JJ) {
                            let {
                              value: ZJ,
                              label: cJ,
                              onChange: eJ
                            } = JJ;
                            return (0, CJ.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, CJ.jsx)("input", {
                                type: "color",
                                value: ps(ZJ),
                                "aria-label": `${cJ} picker`,
                                onChange: JJ => {
                                  eJ(JJ.target.value)
                                }
                              }), (0, CJ.jsx)("input", {
                                type: "text",
                                value: ZJ,
                                placeholder: "#ffb914 or gold",
                                "aria-label": cJ,
                                spellCheck: !1,
                                onChange: JJ => {
                                  eJ(JJ.target.value)
                                }
                              })]
                            })
                          }

                          function Is(JJ) {
                            let {
                              value: ZJ,
                              fontAwesomeIcons: cJ,
                              onChange: sJ
                            } = JJ;
                            const WJ = je(),
                              [PJ, xJ] = (0, eJ.useState)(OZ(ZJ) ? "fontAwesome" : "bloxd"),
                              [FJ, iJ] = (0, eJ.useState)(""),
                              hJ = FJ.trim().toLowerCase(),
                              SJ = "bloxd" === PJ ? is.c : cJ,
                              RJ = hJ ? SJ.filter((JJ => JJ.toLowerCase().includes(hJ))) : SJ;
                            return (0, CJ.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, CJ.jsx)("input", {
                                type: "text",
                                value: ZJ,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: JJ => {
                                  sJ(JJ.target.value)
                                }
                              }), (0, CJ.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, CJ.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((JJ => (0, CJ.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": PJ === JJ,
                                    className: nJ()("DocsVariantChip", {
                                      Active: PJ === JJ
                                    }),
                                    onClick: () => {
                                      xJ(JJ)
                                    },
                                    children: "bloxd" === JJ ? `Bloxd icons (${is.c.length})` : `Font Awesome (${cJ.length})`
                                  }, JJ))), (0, CJ.jsx)("input", {
                                    type: "search",
                                    value: FJ,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: JJ => {
                                      iJ(JJ.target.value)
                                    }
                                  })
                                ]
                              }), (0, CJ.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [RJ.map((JJ => {
                                  const cJ = "bloxd" === PJ ? Ss(WJ, JJ) : null;
                                  return (0, CJ.jsx)("button", {
                                    type: "button",
                                    title: JJ,
                                    "aria-label": JJ,
                                    "aria-pressed": JJ === ZJ,
                                    className: nJ()("DocsIconPickerOption", {
                                      Active: JJ === ZJ
                                    }),
                                    onClick: () => {
                                      sJ(JJ)
                                    },
                                    children: "fontAwesome" === PJ ? (0, CJ.jsx)(Ic.e, {
                                      name: JJ
                                    }) : cJ ? (0, CJ.jsx)("img", {
                                      src: cJ,
                                      alt: ""
                                    }) : (0, CJ.jsx)(gJ, {
                                      name: "image"
                                    })
                                  }, JJ)
                                })), 0 === RJ.length && (0, CJ.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", FJ, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function ws(JJ) {
                            let {
                              property: ZJ,
                              value: cJ,
                              fontAwesomeIcons: eJ,
                              onChange: sJ
                            } = JJ;
                            const {
                              field: nJ,
                              label: WJ
                            } = ZJ, PJ = JJ => "" !== JJ || ZJ.isRequired ? JJ : void 0;
                            switch (nJ.kind) {
                              case "text":
                                return nJ.multiline ? (0, CJ.jsx)("textarea", {
                                  value: String(null !== cJ && void 0 !== cJ ? cJ : ""),
                                  rows: 2,
                                  "aria-label": WJ,
                                  onChange: JJ => {
                                    sJ(JJ.target.value)
                                  }
                                }) : (0, CJ.jsx)("input", {
                                  type: "text",
                                  value: String(null !== cJ && void 0 !== cJ ? cJ : ""),
                                  "aria-label": WJ,
                                  onChange: JJ => {
                                    sJ(PJ(JJ.target.value))
                                  }
                                });
                              case "size":
                                return (0, CJ.jsx)("input", {
                                  type: "text",
                                  value: String(null !== cJ && void 0 !== cJ ? cJ : ""),
                                  placeholder: ZJ.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": WJ,
                                  spellCheck: !1,
                                  onChange: JJ => {
                                    sJ(PJ(JJ.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, CJ.jsx)(qs, {
                                  value: String(null !== cJ && void 0 !== cJ ? cJ : ""),
                                  label: WJ,
                                  onChange: JJ => {
                                    sJ(PJ(JJ))
                                  }
                                });
                              case "colours": {
                                const JJ = Array.isArray(cJ) ? cJ : [],
                                  ZJ = JJ => {
                                    sJ(JJ.length > 0 ? JJ : void 0)
                                  };
                                return (0, CJ.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [JJ.map(((cJ, eJ) => (0, CJ.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, CJ.jsx)(qs, {
                                      value: cJ,
                                      label: `${WJ} ${eJ+1}`,
                                      onChange: cJ => {
                                        ZJ(JJ.map(((JJ, ZJ) => ZJ === eJ ? cJ : JJ)))
                                      }
                                    }), (0, CJ.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${eJ+1}`,
                                      onClick: () => {
                                        ZJ(JJ.filter(((JJ, ZJ) => ZJ !== eJ)))
                                      },
                                      children: (0, CJ.jsx)(gJ, {
                                        name: "cross"
                                      })
                                    })]
                                  }, eJ))), (0, CJ.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var cJ;
                                      ZJ([...JJ, null !== (cJ = JJ.at(-1)) && void 0 !== cJ ? cJ : "#ffffff"])
                                    },
                                    children: [(0, CJ.jsx)(gJ, {
                                      name: "plus"
                                    }), 0 === JJ.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var xJ;
                                const JJ = "number" === typeof cJ ? cJ : Number(null !== (xJ = ZJ.defaultText) && void 0 !== xJ ? xJ : 0);
                                return (0, CJ.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, CJ.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: JJ,
                                    "aria-label": WJ,
                                    onChange: JJ => {
                                      sJ(Number(JJ.target.value))
                                    }
                                  }), (0, CJ.jsx)("output", {
                                    children: JJ.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, CJ.jsxs)("select", {
                                  value: String(null !== cJ && void 0 !== cJ ? cJ : ""),
                                  "aria-label": WJ,
                                  onChange: JJ => {
                                    sJ(PJ(JJ.target.value))
                                  },
                                  children: [!ZJ.isRequired && (0, CJ.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", ZJ.defaultText, ")"]
                                  }), nJ.options.map((JJ => (0, CJ.jsx)("option", {
                                    value: JJ,
                                    children: JJ
                                  }, JJ)))]
                                });
                              case "icon":
                                return (0, CJ.jsx)(Is, {
                                  value: String(null !== cJ && void 0 !== cJ ? cJ : ""),
                                  fontAwesomeIcons: eJ,
                                  onChange: sJ
                                })
                            }
                          }

                          function Ls(JJ) {
                            let ZJ;
                            try {
                              ZJ = JSON.parse(JJ)
                            } catch (cJ) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${cJ.message}`
                              }
                            }
                            return cc(ZJ) ? {
                              part: ZJ,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function As(JJ) {
                            let {
                              parts: ZJ,
                              index: cJ,
                              fontAwesomeIcons: sJ,
                              onChange: nJ,
                              wG: WJ,
                              onClose: PJ
                            } = JJ;
                            const xJ = (0, eJ.useContext)(CZ),
                              iJ = (0, eJ.useRef)(null),
                              hJ = ZJ[cJ],
                              SJ = NZ(hJ),
                              [RJ, tJ] = (0, eJ.useState)((() => JSON.stringify(hJ, null, 2))),
                              pJ = (0, eJ.useMemo)((() => "other" === SJ ? Ls(RJ).error : null), [SJ, RJ]);
                            (0, eJ.useEffect)((() => {
                              var JJ;
                              null === (JJ = iJ.current) || void 0 === JJ || JJ.focus()
                            }), []);
                            const qJ = (0, CJ.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: JJ => {
                                JJ.target === JJ.currentTarget && PJ()
                              },
                              children: (0, CJ.jsxs)("div", {
                                ref: iJ,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${cJ+1}: ${KZ[SJ]}`,
                                tabIndex: -1,
                                onKeyDown: JJ => {
                                  "Escape" === JJ.key ? (JJ.stopPropagation(), PJ()) : "Tab" === JJ.key && iJ.current && function(JJ, ZJ) {
                                    const cJ = Array.from(JJ.querySelectorAll(vZ)),
                                      eJ = cJ[0],
                                      sJ = cJ.at(-1);
                                    if (!eJ || !sJ) return;
                                    const nJ = document.activeElement;
                                    !ZJ.shiftKey || nJ !== eJ && nJ !== JJ ? ZJ.shiftKey || nJ !== sJ || (ZJ.preventDefault(), eJ.focus()) : (ZJ.preventDefault(), sJ.focus())
                                  }(iJ.current, JJ)
                                },
                                children: [(0, CJ.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, CJ.jsxs)("div", {
                                    children: [(0, CJ.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", cJ + 1]
                                    }), (0, CJ.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: KZ[SJ]
                                    })]
                                  }), (0, CJ.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: PJ,
                                    children: (0, CJ.jsx)(gJ, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, CJ.jsx)(Cs, {
                                  parts: ZJ,
                                  className: "DocsTextDialogPreview"
                                }), (0, CJ.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === SJ ? (0, CJ.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, CJ.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, CJ.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: RJ,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: JJ => {
                                        tJ(JJ.target.value);
                                        const ZJ = Ls(JJ.target.value);
                                        null !== ZJ.part && nJ(ZJ.part)
                                      }
                                    }), pJ && (0, CJ.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: pJ
                                    })]
                                  }) : DZ[SJ].map((JJ => {
                                    const ZJ = rZ(hJ, JJ.path),
                                      cJ = JJ.isRequired ? JSON.stringify(fZ(hJ, JJ.path)) === JSON.stringify(hJ) : void 0 === ZJ;
                                    return (0, CJ.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, CJ.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, CJ.jsx)("span", {
                                          children: JJ.label
                                        }), (0, CJ.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: cJ,
                                          "aria-label": `Reset ${JJ.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            nJ(fZ(hJ, JJ.path))
                                          },
                                          children: [(0, CJ.jsx)(gJ, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, CJ.jsx)(ws, {
                                        property: JJ,
                                        value: ZJ,
                                        fontAwesomeIcons: sJ,
                                        onChange: ZJ => {
                                          nJ(mZ(hJ, JJ.path, ZJ))
                                        }
                                      }), !JJ.isRequired && (0, CJ.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", JJ.defaultText]
                                      })]
                                    }, JJ.path.join("."))
                                  }))
                                }), (0, CJ.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, CJ.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: WJ,
                                    children: [(0, CJ.jsx)(gJ, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, CJ.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: PJ,
                                    children: "Done"
                                  })]
                                }), (0, CJ.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: ts.map((JJ => (0, CJ.jsx)("option", {
                                    value: JJ
                                  }, JJ)))
                                })]
                              })
                            });
                            return xJ ? (0, FJ.createPortal)(qJ, xJ) : qJ
                          }
                          const bs = [{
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
                            Es = Object.keys(lZ);

                          function Hs(JJ) {
                            let {
                              fontAwesomeIcons: ZJ
                            } = JJ;
                            const [cJ, sJ] = (0, eJ.useState)(bs[0].parts), [WJ, PJ] = (0, eJ.useState)((() => oZ(bs[0].parts))), [xJ, FJ] = (0, eJ.useState)(null), [iJ, hJ] = (0, eJ.useState)(!1), [SJ, RJ] = (0, eJ.useState)(null), [tJ, pJ] = (0, eJ.useState)(!1), [qJ, jJ] = (0, eJ.useState)(null), IJ = (0, eJ.useRef)(null), wJ = oZ(cJ);
                            (0, eJ.useLayoutEffect)((() => {
                              var JJ;
                              if (!qJ) return;
                              const ZJ = JJ => {
                                  var ZJ;
                                  return null === (ZJ = IJ.current) || void 0 === ZJ ? void 0 : ZJ.querySelector(`[data-focus-key="${JJ}"]`)
                                },
                                cJ = ZJ(qJ.key);
                              null === (JJ = cJ && !cJ.disabled ? cJ : ZJ(qJ.fallback)) || void 0 === JJ || JJ.focus(), jJ(null)
                            }), [qJ]);
                            const LJ = JJ => {
                                sJ(JJ), PJ(oZ(JJ)), FJ(null)
                              },
                              bJ = JJ => {
                                LJ(cJ.filter(((ZJ, cJ) => cJ !== JJ))), jJ({
                                  key: `edit-${Math.min(JJ,cJ.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              EJ = (JJ, ZJ) => {
                                const eJ = [...cJ],
                                  [sJ] = eJ.splice(JJ, 1);
                                eJ.splice(JJ + ZJ, 0, sJ), LJ(eJ);
                                jJ({
                                  key: `${ZJ<0?"up":"down"}-${JJ+ZJ}`,
                                  fallback: `edit-${JJ+ZJ}`
                                })
                              };
                            return (0, CJ.jsxs)("section", {
                              ref: IJ,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, CJ.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, CJ.jsxs)("div", {
                                  children: [(0, CJ.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, CJ.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, CJ.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: bs.map((JJ => (0, CJ.jsx)("button", {
                                  type: "button",
                                  className: nJ()("DocsVariantChip", {
                                    Active: wJ === oZ(JJ.parts)
                                  }),
                                  onClick: () => {
                                    LJ(JJ.parts)
                                  },
                                  children: JJ.label
                                }, JJ.label)))
                              }), (0, CJ.jsx)(Cs, {
                                parts: cJ,
                                className: "DocsTextEditorPreview"
                              }), (0, CJ.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, CJ.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, CJ.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, CJ.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [cJ.map(((JJ, ZJ) => {
                                      const eJ = NZ(JJ);
                                      return (0, CJ.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, CJ.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${ZJ}`,
                                          "aria-label": `Edit part ${ZJ+1}, ${KZ[eJ]}`,
                                          onClick: () => {
                                            RJ(ZJ)
                                          },
                                          children: [(0, CJ.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: KZ[eJ]
                                          }), (0, CJ.jsx)(Cs, {
                                            parts: [JJ],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== eJ && (0, CJ.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: XZ(JJ)
                                          })]
                                        }), (0, CJ.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, CJ.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ZJ+1} up`,
                                            "data-focus-key": `up-${ZJ}`,
                                            disabled: 0 === ZJ,
                                            onClick: () => {
                                              EJ(ZJ, -1)
                                            },
                                            children: (0, CJ.jsx)(gJ, {
                                              name: "chevron-up"
                                            })
                                          }), (0, CJ.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ZJ+1} down`,
                                            "data-focus-key": `down-${ZJ}`,
                                            disabled: ZJ === cJ.length - 1,
                                            onClick: () => {
                                              EJ(ZJ, 1)
                                            },
                                            children: (0, CJ.jsx)(gJ, {
                                              name: "chevron-down"
                                            })
                                          }), (0, CJ.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${ZJ+1}`,
                                            onClick: () => {
                                              bJ(ZJ)
                                            },
                                            children: (0, CJ.jsx)(gJ, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, ZJ)
                                    })), 0 === cJ.length && (0, CJ.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, CJ.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: JJ => {
                                      "Escape" === JJ.key && tJ && (JJ.stopPropagation(), pJ(!1), jJ({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, CJ.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": tJ,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        pJ(!tJ)
                                      },
                                      children: [(0, CJ.jsx)(gJ, {
                                        name: "plus"
                                      }), "Add a part", (0, CJ.jsx)(gJ, {
                                        name: tJ ? "chevron-up" : "chevron-down"
                                      })]
                                    }), tJ && (0, CJ.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Es.map((JJ => (0, CJ.jsx)("li", {
                                        children: (0, CJ.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (JJ => {
                                              LJ([...cJ, lZ[JJ]]), pJ(!1), RJ(cJ.length)
                                            })(JJ)
                                          },
                                          children: KZ[JJ]
                                        })
                                      }, JJ)))
                                    })]
                                  })]
                                }), (0, CJ.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, CJ.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, CJ.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": iJ,
                                      onClick: () => {
                                        hJ(!iJ)
                                      },
                                      children: [(0, CJ.jsx)(gJ, {
                                        name: iJ ? "check" : "pencil"
                                      }), iJ ? "Done" : "Edit"]
                                    })]
                                  }), iJ ? (0, CJ.jsxs)(CJ.Fragment, {
                                    children: [(0, CJ.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: WJ,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: JJ => {
                                        PJ(JJ.target.value);
                                        const ZJ = ec(JJ.target.value);
                                        FJ(ZJ.error), ZJ.parts && sJ(ZJ.parts)
                                      }
                                    }), xJ && (0, CJ.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: xJ
                                    })]
                                  }) : (0, CJ.jsx)(AJ, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${wJ})`
                                  })]
                                })]
                              }), null !== SJ && SJ < cJ.length && (0, CJ.jsx)(As, {
                                parts: cJ,
                                index: SJ,
                                fontAwesomeIcons: ZJ,
                                onChange: JJ => {
                                  ((JJ, ZJ) => {
                                    LJ(cJ.map(((cJ, eJ) => eJ === JJ ? ZJ : cJ)))
                                  })(SJ, JJ)
                                },
                                wG: () => {
                                  bJ(SJ), RJ(null)
                                },
                                onClose: () => {
                                  RJ(null), jJ({
                                    key: `edit-${SJ}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var as = cJ(5719),
                            vs = cJ(5709),
                            zs = cJ(5717),
                            Qs = cJ(5726);
                          const Vs = 40,
                            Gs = 800,
                            ks = 150,
                            ds = 8e3,
                            Ms = 2e3;

                          function Ys(JJ, ZJ) {
                            return 12 * Math.log2(ZJ / JJ)
                          }

                          function us(JJ, ZJ) {
                            return Math.round(JJ * 2 ** (ZJ / 12) * 10) / 10
                          }

                          function Os(JJ) {
                            return `${JJ} ms`
                          }

                          function Ks(JJ) {
                            return `${JJ} st`
                          }
                          const ls = [{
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

                          function Ns(JJ) {
                            let {
                              synth: ZJ,
                              onChange: cJ
                            } = JJ;
                            const eJ = (0, as.k)(ZJ);
                            return (0, CJ.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, CJ.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, CJ.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, CJ.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, CJ.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, CJ.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, CJ.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: as.e.map((JJ => (0, CJ.jsx)("button", {
                                      type: "button",
                                      className: nJ()("DocsVariantChip", {
                                        Active: ZJ.waveform === JJ
                                      }),
                                      "aria-pressed": ZJ.waveform === JJ,
                                      onClick: () => {
                                        cJ({
                                          waveform: JJ
                                        })
                                      },
                                      children: JJ
                                    }, JJ)))
                                  })]
                                }), (0, CJ.jsx)(oe, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Ys(Vs, Gs),
                                  step: .1,
                                  value: Ys(Vs, ZJ.pitchHz),
                                  format: () => `${ZJ.pitchHz} Hz`,
                                  onChange: JJ => {
                                    cJ({
                                      pitchHz: us(Vs, JJ)
                                    })
                                  }
                                }), (0, CJ.jsx)(oe, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: ZJ.syllableMs,
                                  format: Os,
                                  onChange: JJ => {
                                    cJ({
                                      syllableMs: JJ
                                    })
                                  }
                                }), (0, CJ.jsx)(oe, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: ZJ.volume,
                                  onChange: JJ => {
                                    cJ({
                                      volume: JJ
                                    })
                                  }
                                })]
                              }), (0, CJ.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, CJ.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, CJ.jsx)(oe, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: ZJ.durationMs,
                                  format: Os,
                                  onChange: JJ => {
                                    cJ({
                                      durationMs: JJ
                                    })
                                  }
                                }), (0, CJ.jsx)(oe, {
                                  label: "Fade in",
                                  min: 0,
                                  max: eJ.durationMs,
                                  step: 1,
                                  value: eJ.attackMs,
                                  format: Os,
                                  onChange: JJ => {
                                    cJ({
                                      attackMs: JJ
                                    })
                                  }
                                }), (0, CJ.jsx)(oe, {
                                  label: "Fade out",
                                  min: 0,
                                  max: eJ.durationMs - eJ.attackMs,
                                  step: 1,
                                  value: eJ.releaseMs,
                                  format: Os,
                                  onChange: JJ => {
                                    cJ({
                                      releaseMs: JJ
                                    })
                                  }
                                }), (0, CJ.jsx)(oe, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: ZJ.glideSemitones,
                                  format: Ks,
                                  onChange: JJ => {
                                    cJ({
                                      glideSemitones: JJ
                                    })
                                  }
                                }), (0, CJ.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, CJ.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== ZJ.lowpassHz,
                                    onChange: JJ => {
                                      cJ({
                                        lowpassHz: JJ.target.checked ? Ms : null
                                      })
                                    }
                                  }), (0, CJ.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== ZJ.lowpassHz && (0, CJ.jsx)(oe, {
                                  label: "Filter",
                                  min: 0,
                                  max: Ys(ks, ds),
                                  step: .1,
                                  value: Ys(ks, ZJ.lowpassHz),
                                  format: () => `${ZJ.lowpassHz} Hz`,
                                  onChange: JJ => {
                                    cJ({
                                      lowpassHz: us(ks, JJ)
                                    })
                                  }
                                })]
                              }), (0, CJ.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, CJ.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), ls.map((JJ => {
                                  let {
                                    key: eJ,
                                    label: sJ,
                                    max: nJ
                                  } = JJ;
                                  return (0, CJ.jsx)(oe, {
                                    label: sJ,
                                    min: 0,
                                    max: nJ,
                                    step: .1,
                                    value: ZJ.intonation[eJ],
                                    format: Ks,
                                    onChange: JJ => {
                                      cJ({
                                        intonation: {
                                          ...ZJ.intonation,
                                          [eJ]: JJ
                                        }
                                      })
                                    }
                                  }, eJ)
                                }))]
                              })]
                            })
                          }
                          const ys = Object.keys(as.g),
                            Ds = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Bs(JJ) {
                            var ZJ;
                            const cJ = JSON.stringify((0, as.k)(JJ));
                            return null !== (ZJ = ys.find((JJ => JSON.stringify((0, as.k)(as.g[JJ])) === cJ))) && void 0 !== ZJ ? ZJ : null
                          }

                          function rs(JJ) {
                            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof JJ || null === JJ) return JSON.stringify(JJ);
                            return `{\n${Object.entries(JJ).map((JJ=>{let[cJ,eJ]=JJ;return`${ZJ}    ${cJ}: ${rs(eJ,`${ZJ}    `)},`})).join("\n")}\n${ZJ}}`
                          }

                          function ms(JJ, ZJ, cJ) {
                            const eJ = Bs(JJ),
                              sJ = [`    line: ${JSON.stringify(ZJ)},`];
                            return cJ && sJ.push(`    speakerName: ${JSON.stringify(cJ)},`), sJ.push("    voice,"), `const voice = ${eJ?JSON.stringify(eJ):rs((0,as.k)(JJ))}\n\napi.setClientOption(playerId, "dialogue", {\n${sJ.join("\n")}\n})`
                          }
                          const fs = 400,
                            Xs = 90;
                          let Us = null;

                          function Ts(JJ, ZJ, cJ) {
                            return Us ??= new AudioContext, Us.resume(), (0, Qs.c)(Us, Us.destination, JJ, ZJ, cJ, (() => {}))
                          }

                          function os() {
                            const [JJ, ZJ] = (0, eJ.useState)(as.g.regular), [cJ, sJ] = (0, eJ.useState)(Ds[0]), [WJ, PJ] = (0, eJ.useState)("Innkeeper"), [xJ, FJ] = (0, eJ.useState)(0), iJ = ie((JJ => JJ.volume)), hJ = (0, eJ.useRef)(null), SJ = (0, eJ.useRef)(0), RJ = (0, eJ.useRef)(0), tJ = () => {
                              var JJ;
                              null === (JJ = hJ.current) || void 0 === JJ || JJ.call(hJ), hJ.current = null
                            };
                            (0, eJ.useEffect)((() => () => {
                              var JJ;
                              null === (JJ = hJ.current) || void 0 === JJ || JJ.call(hJ), window.clearTimeout(SJ.current)
                            }), []);
                            const pJ = (0, eJ.useMemo)((() => ({
                                line: cJ,
                                speakerName: WJ || void 0,
                                voice: JJ
                              })), [cJ, WJ, JJ]),
                              qJ = (0, eJ.useRef)(pJ);
                            qJ.current = pJ;
                            const IJ = Bs(JJ),
                              wJ = JJ => {
                                window.clearTimeout(SJ.current), tJ();
                                const {
                                  plan: ZJ,
                                  synth: cJ
                                } = (0, zs.e)(JJ);
                                cJ && (hJ.current = Ts(cJ, ZJ.blips, iJ)), FJ((JJ => JJ + 1))
                              },
                              LJ = ms(JJ, cJ, WJ);
                            return (0, CJ.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, CJ.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, CJ.jsxs)("div", {
                                  children: [(0, CJ.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, CJ.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, CJ.jsx)(jJ, {
                                  text: LJ,
                                  label: "Copy code"
                                })]
                              }), (0, CJ.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [ys.map((JJ => (0, CJ.jsx)("button", {
                                  type: "button",
                                  className: nJ()("DocsVariantChip", {
                                    Active: IJ === JJ
                                  }),
                                  "aria-pressed": IJ === JJ,
                                  onClick: () => {
                                    (JJ => {
                                      const cJ = as.g[JJ];
                                      ZJ(cJ), wJ({
                                        ...pJ,
                                        voice: cJ
                                      })
                                    })(JJ)
                                  },
                                  children: JJ
                                }, JJ))), !IJ && (0, CJ.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, CJ.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, CJ.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, CJ.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, CJ.jsx)(vs.b, {
                                      display: pJ
                                    }, xJ)
                                  }), (0, CJ.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: JJ => {
                                      JJ.preventDefault(), wJ(pJ)
                                    },
                                    children: [(0, CJ.jsx)("input", {
                                      value: cJ,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: JJ => {
                                        sJ(JJ.target.value)
                                      }
                                    }), (0, CJ.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, CJ.jsx)(gJ, {
                                        name: "play"
                                      }), (0, CJ.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, CJ.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Ds.map((JJ => (0, CJ.jsx)("button", {
                                      type: "button",
                                      className: nJ()("DocsVariantChip", {
                                        Active: cJ === JJ
                                      }),
                                      onClick: () => {
                                        var ZJ;
                                        sJ(ZJ = JJ), wJ({
                                          ...pJ,
                                          line: ZJ
                                        })
                                      },
                                      children: JJ
                                    }, JJ)))
                                  }), (0, CJ.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, CJ.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, CJ.jsx)("input", {
                                      value: WJ,
                                      placeholder: "No name",
                                      onChange: JJ => {
                                        PJ(JJ.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, CJ.jsx)(Ns, {
                                  synth: JJ,
                                  onChange: cJ => {
                                    const eJ = {
                                      ...JJ,
                                      ...cJ
                                    };
                                    ZJ(eJ);
                                    const sJ = {
                                        ...pJ,
                                        voice: eJ
                                      },
                                      nJ = performance.now();
                                    if (nJ - RJ.current >= Xs) {
                                      RJ.current = nJ, tJ();
                                      const JJ = (0, zs.e)(sJ).plan.blips[0];
                                      JJ && (hJ.current = Ts((0, as.k)(eJ), [{
                                        ...JJ,
                                        atMs: 0
                                      }], iJ))
                                    }
                                    window.clearTimeout(SJ.current), SJ.current = window.setTimeout((() => {
                                      wJ(qJ.current)
                                    }), fs)
                                  }
                                })]
                              }), (0, CJ.jsx)(AJ, {
                                code: LJ,
                                lang: "ts"
                              })]
                            })
                          }
                          var Jn = cJ(5742);
                          const Zn = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            cn = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            en = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${cn}`, "g"), Jn.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Jn.l]
                            ];

                          function sn(JJ) {
                            return `${JJ.pageId}#${JJ.anchor}`
                          }
                          let nn, Wn, Pn;

                          function xn(JJ) {
                            const ZJ = (0, bJ.j)(JJ),
                              cJ = new Set;
                            for (const [, , eJ] of ZJ.matchAll(bJ.e)) {
                              const JJ = eJ.startsWith("#") ? NJ(eJ) : null,
                                ZJ = JJ ? sn({
                                  pageId: JJ.page.id,
                                  anchor: JJ.anchor
                                }) : null;
                              null !== ZJ && (nn || (nn = new Set(MJ.flatMap((JJ => vJ(JJ.layout) ? KJ(JJ).sections.map((ZJ => sn({
                                pageId: JJ.id,
                                anchor: ZJ.heading.anchor
                              }))) : [])))), nn).has(ZJ) && cJ.add(ZJ)
                            }
                            for (const [, , eJ] of ZJ.matchAll(Zn)) {
                              const JJ = SZ(eJ);
                              JJ && cJ.add(sn(JJ))
                            }
                            return cJ
                          }

                          function Fn(JJ, ZJ) {
                            const cJ = new Set,
                              eJ = function(JJ) {
                                return JJ.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(JJ);
                            for (const [, sJ] of eJ.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) cJ.add(sJ);
                            for (const [sJ, nJ] of en)
                              for (const [, JJ] of(0, Jn.f)(eJ, sJ, nJ)) ZJ.has(JJ) && cJ.add(JJ);
                            return cJ
                          }

                          function hn(JJ, ZJ, cJ, eJ) {
                            const sJ = JJ.get(ZJ);
                            sJ ? !eJ && sJ.some((JJ => JJ.pageId === cJ.pageId)) || sJ.push(cJ) : JJ.set(ZJ, [cJ])
                          }
                          const Sn = /^[A-Za-z_$][\w$]*$/;

                          function Rn(JJ) {
                            return Sn.test(JJ.name) ? JJ.name : "options"
                          }

                          function Cn(JJ, ZJ) {
                            const cJ = JJ.params.map(Rn).join(", ");
                            return ZJ ? `${JJ.name} = (${cJ}) => {\n\t\n}` : `api.${JJ.name}(${cJ})`
                          }

                          function tn(JJ) {
                            let {
                              method: ZJ,
                              isCallback: cJ
                            } = JJ;
                            return (0, CJ.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, CJ.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [cJ ? (0, CJ.jsxs)(CJ.Fragment, {
                                  children: [(0, CJ.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ZJ.name
                                  }), (0, CJ.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, CJ.jsxs)(CJ.Fragment, {
                                  children: [(0, CJ.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, CJ.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ZJ.name
                                  }), (0, CJ.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), ZJ.params.map(((JJ, cJ) => (0, CJ.jsxs)(eJ.Fragment, {
                                  children: [cJ > 0 && (0, CJ.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, CJ.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${ZJ.name}-${Rn(JJ)}`,
                                    children: JJ.name
                                  })]
                                }, JJ.name))), (0, CJ.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: cJ ? ") => " : ")"
                                }), cJ && !ZJ.returns && (0, CJ.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), ZJ.returns && ZJ.returns.type && (0, CJ.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!cJ && (0, CJ.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, CJ.jsx)(EZ, {
                                  type: ZJ.returns.type
                                })]
                              })]
                            })
                          }

                          function gn(JJ) {
                            let {
                              title: ZJ,
                              references: cJ
                            } = JJ;
                            const sJ = (0, eJ.useContext)(RZ);
                            return (0, CJ.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, CJ.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: ZJ
                              }), cJ.map((JJ => (0, CJ.jsx)(WJ.c, {
                                to: DJ(sJ, uJ(JJ.pageId), JJ.anchor),
                                children: JJ.label
                              }, `${JJ.pageId}#${JJ.anchor}`)))]
                            })
                          }

                          function pn(JJ) {
                            var ZJ, cJ;
                            let {
                              pageId: eJ,
                              anchor: sJ
                            } = JJ;
                            const nJ = sn({
                                pageId: eJ,
                                anchor: sJ
                              }),
                              WJ = null !== (ZJ = function() {
                                if (!Pn) {
                                  Pn = new Map;
                                  const eJ = new Set(MJ.filter((JJ => "callbacks" === JJ.layout)).flatMap((JJ => KJ(JJ).sections.map((JJ => JJ.heading.text)))));
                                  for (const sJ of MJ)
                                    if ("article" === sJ.layout || "snippets" === sJ.layout)
                                      for (const nJ of (0, bJ.x)(KJ(sJ)))
                                        for (const {
                                            code: WJ
                                          }
                                          of(0, bJ.m)(nJ.blocks))
                                          for (const PJ of Fn(WJ, eJ)) {
                                            const eJ = hZ().get(PJ);
                                            if (eJ) {
                                              var JJ, ZJ, cJ;
                                              const WJ = {
                                                pageId: sJ.id,
                                                anchor: null !== (JJ = null === (ZJ = nJ.heading) || void 0 === ZJ ? void 0 : ZJ.anchor) && void 0 !== JJ ? JJ : "",
                                                label: null !== (cJ = sJ.navTitle) && void 0 !== cJ ? cJ : sJ.title
                                              };
                                              hn(Pn, sn(eJ), WJ, !1)
                                            }
                                          }
                                }
                                return Pn
                              }().get(nJ)) && void 0 !== ZJ ? ZJ : [],
                              PJ = null !== (cJ = function() {
                                if (!Wn) {
                                  Wn = new Map;
                                  const JJ = uJ("changelog");
                                  for (const ZJ of KJ(JJ).sections) {
                                    const cJ = new Set(ZJ.blocks.flatMap((JJ => [...xn(JJ)])));
                                    for (const eJ of cJ) {
                                      const cJ = {
                                        pageId: JJ.id,
                                        anchor: ZJ.heading.anchor,
                                        label: ZJ.heading.text
                                      };
                                      hn(Wn, eJ, cJ, !0)
                                    }
                                  }
                                }
                                return Wn
                              }().get(nJ)) && void 0 !== cJ ? cJ : [];
                            return 0 === WJ.length && 0 === PJ.length ? null : (0, CJ.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [WJ.length > 0 && (0, CJ.jsx)(gn, {
                                title: "Used in",
                                references: WJ
                              }), PJ.length > 0 && (0, CJ.jsx)(gn, {
                                title: "Changelog",
                                references: PJ
                              })]
                            })
                          }

                          function qn(JJ) {
                            let {
                              method: ZJ,
                              pageId: cJ,
                              anchor: eJ,
                              isCallback: sJ
                            } = JJ;
                            const nJ = sJ ? void 0 : PZ().get(ZJ.name),
                              WJ = ZJ.description.length > 0 || null === nJ || void 0 === nJ || !nJ.description ? ZJ.description : (0, bJ.C)(nJ.description);
                            return (0, CJ.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, CJ.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, CJ.jsx)(Fc, {
                                  level: 2,
                                  text: ZJ.name,
                                  anchor: eJ,
                                  className: "DocsCardTitle"
                                }), (0, CJ.jsx)(jJ, {
                                  text: Cn(ZJ, sJ),
                                  label: sJ ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, CJ.jsx)(tn, {
                                method: ZJ,
                                isCallback: sJ
                              }), nJ && null !== nJ.deprecation && (0, CJ.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, CJ.jsx)("strong", {
                                  children: "Deprecated"
                                }), nJ.deprecation && (0, CJ.jsxs)(CJ.Fragment, {
                                  children: [": ", (0, CJ.jsx)(LZ, {
                                    text: (PJ = nJ.deprecation, (0, Jn.t)(PJ, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Jn.k)("`\\w"), (JJ => {
                                      let [ZJ] = JJ;
                                      return hZ().has(ZJ) ? `\`${ZJ}\`` : ZJ
                                    })))
                                  })]
                                })]
                              }), WJ.length > 0 && (0, CJ.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, CJ.jsx)(Rc, {
                                  blocks: WJ
                                })
                              }), ZJ.params.length > 0 && (0, CJ.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, CJ.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, CJ.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: ZJ.params.map((JJ => (0, CJ.jsxs)("div", {
                                    id: `${ZJ.name}-${Rn(JJ)}`,
                                    className: "DocsParam",
                                    children: [(0, CJ.jsxs)("dt", {
                                      children: [(0, CJ.jsx)("code", {
                                        className: "DocsParamName",
                                        children: JJ.name
                                      }), (0, CJ.jsx)(EZ, {
                                        type: JJ.type
                                      })]
                                    }), JJ.description && (0, CJ.jsx)("dd", {
                                      children: (0, CJ.jsx)(LZ, {
                                        text: JJ.description
                                      })
                                    })]
                                  }, JJ.name)))
                                })]
                              }), ZJ.returns && (ZJ.returns.type || ZJ.returns.description.length > 0) && (0, CJ.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, CJ.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, CJ.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [ZJ.returns.type && (0, CJ.jsx)(EZ, {
                                    type: ZJ.returns.type
                                  }), ZJ.returns.description.length > 0 && (0, CJ.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, CJ.jsx)(Rc, {
                                      blocks: ZJ.returns.description
                                    })
                                  })]
                                })]
                              }), (0, CJ.jsx)(pn, {
                                pageId: cJ,
                                anchor: eJ
                              })]
                            });
                            var PJ
                          }

                          function jn(JJ) {
                            var ZJ;
                            return null !== JJ.defaultValue && "undefined" !== JJ.defaultValue ? JJ.defaultValue : null !== (ZJ = JJ.example) && void 0 !== ZJ ? ZJ : "value"
                          }

                          function In(JJ) {
                            let {
                              setting: ZJ,
                              pageId: cJ,
                              anchor: eJ,
                              setterSnippet: sJ
                            } = JJ;
                            const nJ = null === ZJ.defaultValue ? null : pZ(ZJ.defaultValue);
                            return (0, CJ.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, CJ.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, CJ.jsx)(Fc, {
                                  level: 2,
                                  text: ZJ.name,
                                  anchor: eJ,
                                  className: "DocsCardTitle"
                                }), (0, CJ.jsx)(jJ, {
                                  text: sJ(ZJ.name, jn(ZJ)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, CJ.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, CJ.jsxs)("div", {
                                  children: [(0, CJ.jsx)("dt", {
                                    children: "Type"
                                  }), (0, CJ.jsx)("dd", {
                                    children: (0, CJ.jsx)(EZ, {
                                      type: ZJ.type
                                    })
                                  })]
                                }), null !== ZJ.defaultValue && (0, CJ.jsxs)("div", {
                                  children: [(0, CJ.jsx)("dt", {
                                    children: "Default"
                                  }), (0, CJ.jsx)("dd", {
                                    children: (0, CJ.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [nJ && (0, CJ.jsx)(qZ, {
                                        colour: nJ
                                      }), ZJ.defaultValue]
                                    })
                                  })]
                                }), null !== ZJ.example && (0, CJ.jsxs)("div", {
                                  children: [(0, CJ.jsx)("dt", {
                                    children: "Example"
                                  }), (0, CJ.jsx)("dd", {
                                    children: (0, CJ.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: ZJ.example
                                    })
                                  })]
                                })]
                              }), ZJ.description.length > 0 && (0, CJ.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, CJ.jsx)(Rc, {
                                  blocks: ZJ.description
                                })
                              }), (0, CJ.jsx)(pn, {
                                pageId: cJ,
                                anchor: eJ
                              })]
                            })
                          }

                          function wn(JJ) {
                            let {
                              section: ZJ
                            } = JJ;
                            return (0, CJ.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, CJ.jsx)(Fc, {
                                level: 2,
                                text: ZJ.heading.text,
                                anchor: ZJ.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, CJ.jsx)("div", {
                                className: "DocsProse",
                                children: (0, CJ.jsx)(Rc, {
                                  blocks: ZJ.blocks
                                })
                              })]
                            })
                          }

                          function Ln(JJ) {
                            let {
                              section: ZJ
                            } = JJ;
                            return (0, CJ.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, CJ.jsx)(Fc, {
                                level: ZJ.heading.level,
                                text: ZJ.heading.text,
                                anchor: ZJ.heading.anchor
                              }), (0, CJ.jsx)(Rc, {
                                blocks: ZJ.blocks
                              })]
                            })
                          }
                          const An = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function bn(JJ) {
                            let {
                              page: ZJ,
                              section: cJ
                            } = JJ;
                            if ("methods" === ZJ.layout || "callbacks" === ZJ.layout) return (0, CJ.jsx)(qn, {
                              method: Ac(cJ),
                              pageId: ZJ.id,
                              anchor: cJ.heading.anchor,
                              isCallback: "callbacks" === ZJ.layout
                            });
                            if ("settings" === ZJ.layout) {
                              const JJ = function(JJ) {
                                const ZJ = {
                                  name: JJ.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const eJ of JJ.blocks) {
                                  var cJ;
                                  if (Lc(eJ)) continue;
                                  const JJ = "paragraph" === eJ.kind ? eJ.text.match(bc) : null;
                                  if (!JJ) {
                                    ZJ.description.push(eJ);
                                    continue
                                  }
                                  const sJ = null !== (cJ = wc(JJ[2])) && void 0 !== cJ ? cJ : JJ[2];
                                  "Type" === JJ[1] ? ZJ.type = sJ : "Default" === JJ[1] ? ZJ.defaultValue = sJ : "" !== sJ && (ZJ.example = sJ)
                                }
                                return ZJ.type ? ZJ : null
                              }(cJ);
                              if (JJ) return (0, CJ.jsx)(In, {
                                setting: JJ,
                                pageId: ZJ.id,
                                anchor: cJ.heading.anchor,
                                setterSnippet: ZJ.setterSnippet
                              })
                            }
                            return "snippets" === ZJ.layout ? (0, CJ.jsx)(wn, {
                              section: cJ
                            }) : "changelog" === ZJ.layout ? (0, CJ.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, CJ.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, CJ.jsx)(Fc, {
                                  level: 2,
                                  text: cJ.heading.text,
                                  anchor: cJ.heading.anchor
                                })
                              }), (0, CJ.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, CJ.jsx)(Rc, {
                                  blocks: Ec(cJ.blocks)
                                })
                              })]
                            }) : ZJ.gallery ? (0, CJ.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, CJ.jsx)(Fc, {
                                level: cJ.heading.level,
                                text: cJ.heading.text,
                                anchor: cJ.heading.anchor
                              }), (0, CJ.jsx)(He, {
                                kind: ZJ.gallery,
                                content: KJ(ZJ),
                                blocks: cJ.blocks
                              })]
                            }) : (0, CJ.jsx)(Ln, {
                              section: cJ
                            })
                          }

                          function En(JJ) {
                            let {
                              page: ZJ,
                              onTocChange: cJ
                            } = JJ;
                            const sJ = KJ(ZJ),
                              [nJ, WJ] = (0, eJ.useState)(""),
                              PJ = "article" !== ZJ.layout,
                              xJ = gc(ZJ.gallery) ? ZJ.gallery : null,
                              FJ = null !== xJ,
                              iJ = nJ.trim().toLowerCase(),
                              hJ = (0, eJ.useRef)(null),
                              SJ = (0, eJ.useCallback)((JJ => {
                                var ZJ;
                                null === (ZJ = hJ.current) || void 0 === ZJ || ZJ.preview(JJ)
                              }), []),
                              RJ = (0, eJ.useMemo)((() => {
                                if (!ZJ.hasParticlePlayground) return [];
                                const JJ = zc(sJ.intro).find((JJ => "names" === JJ.kind && !JJ.names.some((JJ => null !== Oc(JJ.name)))));
                                return "names" === (null === JJ || void 0 === JJ ? void 0 : JJ.kind) ? JJ.names.map((JJ => JJ.name)) : []
                              }), [ZJ, sJ]),
                              tJ = (0, eJ.useMemo)((() => {
                                if (!ZJ.hasTextPlayground) return [];
                                const JJ = sJ.sections.flatMap((JJ => JJ.blocks.flatMap((JJ => {
                                  var ZJ;
                                  return (null !== (ZJ = vc(JJ)) && void 0 !== ZJ ? ZJ : []).flatMap((JJ => OZ(JJ.name) ? [JJ.name] : []))
                                }))));
                                return [...new Set(JJ)]
                              }), [ZJ, sJ]),
                              gJ = (0, eJ.useMemo)((() => iJ ? sJ.sections.filter((JJ => function(JJ, ZJ) {
                                return !!JJ.heading.text.toLowerCase().includes(ZJ) || JJ.blocks.some((JJ => (0, bJ.j)(JJ).toLowerCase().includes(ZJ)))
                              }(JJ, iJ))) : sJ.sections), [sJ, iJ]),
                              pJ = (0, eJ.useMemo)((() => function(JJ, ZJ) {
                                return "article" !== JJ.layout ? ZJ.map((JJ => ({
                                  anchor: JJ.heading.anchor,
                                  text: JJ.heading.text,
                                  level: 2
                                }))) : ZJ.flatMap((JJ => {
                                  const ZJ = JJ.blocks.flatMap((JJ => "heading" === JJ.kind && 3 === JJ.level ? [{
                                    anchor: JJ.anchor,
                                    text: JJ.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: JJ.heading.anchor,
                                    text: JJ.heading.text,
                                    level: 2
                                  }, ...ZJ]
                                }))
                              }(ZJ, gJ)), [ZJ, gJ]);
                            return (0, eJ.useEffect)((() => {
                              cJ(pJ)
                            }), [pJ, cJ]), (0, CJ.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, CJ.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, CJ.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: sJ.title || ZJ.title
                                }), (0, CJ.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: ZJ.summary
                                }), (0, CJ.jsx)(fe, {
                                  page: ZJ
                                }), PJ && (0, CJ.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, CJ.jsxs)("span", {
                                    children: [(0, CJ.jsx)("strong", {
                                      children: sJ.sections.length
                                    }), " ", An[ZJ.layout]]
                                  })
                                })]
                              }), "" === ZJ.slug && (0, CJ.jsx)(ve, {}), xJ && (0, CJ.jsx)(Ge, {
                                kind: xJ
                              }, xJ), ZJ.hasParticlePlayground && (0, CJ.jsx)(Fs, {
                                ref: hJ,
                                textures: RJ
                              }), !FJ && sJ.intro.length > 0 && (0, CJ.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: ZJ.gallery ? (0, CJ.jsx)(pe.Provider, {
                                  value: ZJ.hasParticlePlayground ? SJ : null,
                                  children: (0, CJ.jsx)(He, {
                                    kind: ZJ.gallery,
                                    content: sJ,
                                    blocks: sJ.intro
                                  })
                                }) : (0, CJ.jsx)(Rc, {
                                  blocks: Ec(sJ.intro)
                                })
                              }), ZJ.hasTextPlayground && (0, CJ.jsx)(Hs, {
                                fontAwesomeIcons: tJ
                              }), ZJ.hasVoicePlayground && (0, CJ.jsx)(os, {}), ZJ.childPageIds && (0, CJ.jsx)(ve, {
                                cards: ZJ.childPageIds.map((JJ => ({
                                  pageId: JJ
                                }))),
                                label: ZJ.title
                              }), PJ && (0, CJ.jsx)(jc, {
                                className: "DocsFilterBar",
                                value: nJ,
                                placeholder: `Filter ${sJ.sections.length} ${An[ZJ.layout]}\u2026`,
                                label: `Filter ${An[ZJ.layout]}`,
                                onChange: WJ,
                                count: iJ ? {
                                  visible: gJ.length,
                                  total: sJ.sections.length
                                } : null
                              }), !FJ && (0, CJ.jsxs)("div", {
                                className: `DocsSections Layout-${ZJ.layout}`,
                                children: [gJ.map((JJ => (0, CJ.jsx)(bn, {
                                  page: ZJ,
                                  section: JJ
                                }, JJ.heading.anchor))), 0 === gJ.length && (0, CJ.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", An[ZJ.layout], " match \u201c", nJ, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Hn = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function an(JJ) {
                            let {
                              entry: ZJ,
                              isActive: cJ,
                              onNavigate: eJ,
                              label: sJ,
                              children: WJ
                            } = JJ;
                            return (0, CJ.jsx)("a", {
                              href: `#${ZJ.anchor}`,
                              "aria-label": sJ,
                              className: nJ()(`Level${ZJ.level}`, {
                                Active: cJ
                              }),
                              "aria-current": cJ ? "location" : void 0,
                              onClick: JJ => {
                                JJ.preventDefault(), eJ(ZJ.anchor)
                              },
                              children: WJ
                            })
                          }

                          function vn(JJ) {
                            let {
                              toc: ZJ,
                              activeAnchor: cJ,
                              onNavigate: sJ
                            } = JJ;
                            const WJ = Math.max(0, ZJ.findIndex((JJ => JJ.anchor === cJ))),
                              PJ = (0, eJ.useRef)(null),
                              xJ = (0, eJ.useRef)(!1);
                            (0, eJ.useEffect)((() => {
                              var JJ, cJ;
                              const eJ = null === (JJ = PJ.current) || void 0 === JJ ? void 0 : JJ.closest(".DocsToc"),
                                sJ = null === (cJ = PJ.current) || void 0 === cJ ? void 0 : cJ.querySelector(".DocsTimelineNotch.Active");
                              if (!eJ || !sJ) return;
                              let nJ = 0;
                              if (WJ === ZJ.length - 1) nJ = eJ.scrollHeight;
                              else if (WJ > 0) {
                                const JJ = eJ.getBoundingClientRect(),
                                  ZJ = sJ.getBoundingClientRect();
                                nJ = eJ.scrollTop + ZJ.top + ZJ.height / 2 - (JJ.top + eJ.clientHeight / 2)
                              }
                              eJ.scrollTo({
                                top: nJ,
                                behavior: xJ.current ? "smooth" : "auto"
                              }), xJ.current = !0
                            }), [WJ, ZJ.length]);
                            const FJ = [];
                            return ZJ.forEach(((JJ, ZJ) => {
                              var cJ, eJ, sJ;
                              const nJ = function(JJ) {
                                  const ZJ = JJ.trim().match(Hn);
                                  return ZJ ? {
                                    day: ZJ[1],
                                    month: `${ZJ[2]} ${ZJ[3]}`
                                  } : null
                                }(JJ.text),
                                WJ = null !== (cJ = null === nJ || void 0 === nJ ? void 0 : nJ.month) && void 0 !== cJ ? cJ : null;
                              null !== WJ && (null === (eJ = FJ.at(-1)) || void 0 === eJ ? void 0 : eJ.month) === WJ || FJ.push({
                                month: WJ,
                                entries: []
                              }), FJ.at(-1).entries.push({
                                entry: JJ,
                                day: null !== (sJ = null === nJ || void 0 === nJ ? void 0 : nJ.day) && void 0 !== sJ ? sJ : null,
                                index: ZJ
                              })
                            })), (0, CJ.jsx)("ol", {
                              ref: PJ,
                              className: "DocsTimeline",
                              children: FJ.map((JJ => {
                                let {
                                  month: ZJ,
                                  entries: cJ
                                } = JJ;
                                return (0, CJ.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [ZJ && (0, CJ.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: ZJ
                                  }), (0, CJ.jsx)("ol", {
                                    children: cJ.map((JJ => {
                                      let {
                                        entry: ZJ,
                                        day: cJ,
                                        index: eJ
                                      } = JJ;
                                      return (0, CJ.jsx)("li", {
                                        className: nJ()("DocsTimelineNotch", {
                                          Passed: eJ < WJ,
                                          Active: eJ === WJ
                                        }),
                                        children: (0, CJ.jsx)(an, {
                                          entry: ZJ,
                                          isActive: eJ === WJ,
                                          onNavigate: sJ,
                                          label: ZJ.text,
                                          children: (0, CJ.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== cJ && void 0 !== cJ ? cJ : ZJ.text
                                          })
                                        })
                                      }, ZJ.anchor)
                                    }))
                                  })]
                                }, cJ[0].entry.anchor)
                              }))
                            })
                          }

                          function zn(JJ) {
                            let {
                              isChangelog: ZJ,
                              toc: cJ,
                              activeAnchor: eJ,
                              onNavigate: sJ
                            } = JJ;
                            return 0 === cJ.length ? null : (0, CJ.jsxs)(CJ.Fragment, {
                              children: [(0, CJ.jsx)("div", {
                                className: "DocsTocTitle",
                                children: ZJ ? "Updates" : "On this page"
                              }), ZJ ? (0, CJ.jsx)(vn, {
                                toc: cJ,
                                activeAnchor: eJ,
                                onNavigate: sJ
                              }) : (0, CJ.jsx)("ul", {
                                children: cJ.map((JJ => (0, CJ.jsx)("li", {
                                  children: (0, CJ.jsx)(an, {
                                    entry: JJ,
                                    isActive: JJ.anchor === eJ,
                                    onNavigate: sJ,
                                    children: JJ.text.replace(/`/g, "")
                                  })
                                }, JJ.anchor)))
                              })]
                            })
                          }
                          const Qn = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            Vn = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Gn = 20,
                            kn = 10,
                            dn = 40,
                            Mn = 120;
                          let Yn;

                          function un(JJ) {
                            const ZJ = JJ.gallery;
                            if (!ZJ) return [];
                            if (gc(ZJ)) return function(JJ) {
                              return qc(JJ).entries.map((JJ => JJ.name))
                            }(ZJ).map((cJ => ({
                              page: JJ,
                              anchor: Vc(ZJ, cJ),
                              title: cJ,
                              kind: Vn[ZJ],
                              text: "",
                              listedUnder: JJ.title
                            })));
                            const cJ = KJ(JJ);
                            return (0, bJ.x)(cJ).flatMap((eJ => {
                              const sJ = eJ.heading ? `${JJ.title} \u203a ${eJ.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : JJ.title;
                              return kc(ZJ, cJ, eJ.blocks).flatMap((cJ => "names" !== cJ.kind ? [] : cJ.names.map((eJ => {
                                const nJ = cJ.isSongs ? "Song" : Vn[ZJ];
                                return {
                                  page: JJ,
                                  anchor: eJ.anchor,
                                  title: eJ.name,
                                  kind: nJ,
                                  text: "",
                                  listedUnder: sJ
                                }
                              }))))
                            }))
                          }

                          function On(JJ, ZJ, cJ) {
                            const eJ = JJ.title.toLowerCase();
                            let sJ = 0;
                            if (eJ === ZJ) sJ = 100;
                            else if (eJ.startsWith(ZJ)) sJ = 80;
                            else if (eJ.includes(ZJ)) sJ = 60;
                            else if (cJ.every((JJ => eJ.includes(JJ)))) sJ = 45;
                            else {
                              if (!JJ.text.toLowerCase().includes(ZJ)) return 0;
                              sJ = 20
                            }
                            return sJ - Math.min(eJ.length / 10, 9) + ("Page" === JJ.kind ? 8 : "Method" === JJ.kind ? 3 : 0) - (JJ.listedUnder ? Gn : 0)
                          }

                          function Kn(JJ, ZJ) {
                            const cJ = JJ.toLowerCase().indexOf(ZJ),
                              eJ = Math.max(0, cJ - Mn / 3);
                            return `${eJ>0?"\u2026":""}${JJ.slice(eJ,eJ+Mn)}${eJ+Mn<JJ.length?"\u2026":""}`
                          }

                          function Nn(JJ) {
                            let {
                              text: ZJ,
                              query: cJ
                            } = JJ;
                            const eJ = cJ ? ZJ.toLowerCase().indexOf(cJ) : -1;
                            return -1 === eJ ? (0, CJ.jsx)(CJ.Fragment, {
                              children: ZJ
                            }) : (0, CJ.jsxs)(CJ.Fragment, {
                              children: [ZJ.slice(0, eJ), (0, CJ.jsx)("mark", {
                                children: ZJ.slice(eJ, eJ + cJ.length)
                              }), ZJ.slice(eJ + cJ.length)]
                            })
                          }

                          function yn(JJ) {
                            let {
                              basePath: ZJ,
                              onClose: cJ
                            } = JJ;
                            const sJ = (0, PJ.u)(),
                              [WJ, xJ] = (0, eJ.useState)(""),
                              [FJ, iJ] = (0, eJ.useState)(0),
                              hJ = (0, eJ.useRef)(null),
                              SJ = (0, eJ.useRef)(null),
                              RJ = WJ.trim().toLowerCase(),
                              tJ = (0, eJ.useMemo)((() => {
                                const JJ = (Yn || (Yn = MJ.flatMap((JJ => {
                                  const ZJ = KJ(JJ);
                                  return [{
                                    page: JJ,
                                    anchor: "",
                                    title: JJ.title,
                                    kind: "Page",
                                    text: JJ.summary
                                  }, ...ZJ.sections.flatMap((ZJ => {
                                    const cJ = ZJ.blocks.filter((JJ => "paragraph" === JJ.kind)).map(bJ.j).join(" ").replace(/[`*]/g, ""),
                                      eJ = {
                                        page: JJ,
                                        anchor: ZJ.heading.anchor,
                                        title: ZJ.heading.text.replace(/`/g, ""),
                                        kind: Qn[JJ.layout],
                                        text: cJ
                                      },
                                      sJ = ZJ.blocks.flatMap((ZJ => "article" === JJ.layout && "heading" === ZJ.kind && 3 === ZJ.level ? [{
                                        page: JJ,
                                        anchor: ZJ.anchor,
                                        title: ZJ.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: eJ.title
                                      }] : []));
                                    return [eJ, ...sJ]
                                  })), ...un(JJ)]
                                }))), Yn);
                                if (!RJ) return JJ.filter((JJ => "Page" === JJ.kind));
                                const ZJ = RJ.split(/\s+/);
                                let cJ = 0;
                                return JJ.map((JJ => ({
                                  entry: JJ,
                                  score: On(JJ, RJ, ZJ)
                                }))).filter((JJ => JJ.score > 0)).sort(((JJ, ZJ) => ZJ.score - JJ.score)).filter((JJ => !JJ.entry.listedUnder || (cJ++, cJ <= kn))).slice(0, dn).map((JJ => JJ.entry))
                              }), [RJ]);
                            (0, eJ.useEffect)((() => {
                              iJ(0)
                            }), [RJ]), (0, eJ.useEffect)((() => {
                              const JJ = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === JJ || void 0 === JJ || JJ.focus()
                              }
                            }), []), (0, eJ.useEffect)((() => {
                              var JJ, ZJ;
                              null === (JJ = hJ.current) || void 0 === JJ || null === (ZJ = JJ.querySelector(".Active")) || void 0 === ZJ || ZJ.scrollIntoView({
                                block: "nearest"
                              })
                            }), [FJ]);
                            const pJ = JJ => {
                              sJ(DJ(ZJ, JJ.page, JJ.anchor)), cJ()
                            };
                            return (0, CJ.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: JJ => {
                                JJ.target === JJ.currentTarget && cJ()
                              },
                              children: (0, CJ.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: JJ => {
                                  JJ.target !== SJ.current && JJ.preventDefault()
                                },
                                onKeyDown: JJ => {
                                  if ("Escape" === JJ.key) cJ();
                                  else if ("Tab" === JJ.key) {
                                    var ZJ;
                                    JJ.preventDefault(), null === (ZJ = SJ.current) || void 0 === ZJ || ZJ.focus()
                                  }
                                },
                                children: [(0, CJ.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, CJ.jsx)(gJ, {
                                    name: "magnifying-glass"
                                  }), (0, CJ.jsx)("input", {
                                    ref: SJ,
                                    autoFocus: !0,
                                    value: WJ,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": tJ.length > 0 ? `DocsSearchResult-${FJ}` : void 0,
                                    onChange: JJ => {
                                      xJ(JJ.target.value)
                                    },
                                    onKeyDown: JJ => {
                                      if ("ArrowDown" === JJ.key || "ArrowUp" === JJ.key) {
                                        JJ.preventDefault();
                                        const ZJ = "ArrowDown" === JJ.key ? 1 : -1;
                                        iJ((FJ + ZJ + tJ.length) % Math.max(tJ.length, 1))
                                      } else "Enter" === JJ.key && tJ[FJ] && pJ(tJ[FJ])
                                    }
                                  }), (0, CJ.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, CJ.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: hJ,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!RJ && (0, CJ.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), tJ.map(((JJ, ZJ) => {
                                    var cJ;
                                    return (0, CJ.jsxs)("li", {
                                      id: `DocsSearchResult-${ZJ}`,
                                      role: "option",
                                      "aria-selected": ZJ === FJ,
                                      className: nJ()("DocsSearchResult", {
                                        Active: ZJ === FJ
                                      }),
                                      onMouseMove: () => {
                                        iJ(ZJ)
                                      },
                                      onClick: () => {
                                        pJ(JJ)
                                      },
                                      children: [(0, CJ.jsx)(gJ, {
                                        name: JJ.page.icon
                                      }), (0, CJ.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, CJ.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, CJ.jsx)(Nn, {
                                            text: JJ.title,
                                            query: RJ
                                          })
                                        }), JJ.text && (0, CJ.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, CJ.jsx)(Nn, {
                                            text: Kn(JJ.text, RJ),
                                            query: RJ
                                          })
                                        })]
                                      }), (0, CJ.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === JJ.kind ? "Page" : null !== (cJ = JJ.listedUnder) && void 0 !== cJ ? cJ : `${JJ.kind} \xb7 ${JJ.page.title}`
                                      })]
                                    }, `${JJ.page.id}#${JJ.anchor}`)
                                  })), RJ && 0 === tJ.length && (0, CJ.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", WJ, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Dn(JJ, ZJ) {
                            if (ZJ < 10) return `${JJ.toFixed(1)}s`;
                            const cJ = Math.floor(JJ);
                            return `${Math.floor(cJ/60)}:${String(cJ%60).padStart(2,"0")}`
                          }

                          function Bn() {
                            const JJ = ie((JJ => JJ.track)),
                              ZJ = ie((JJ => JJ.volume)),
                              [cJ, sJ] = (0, eJ.useState)(0),
                              WJ = (0, eJ.useRef)(Ze);
                            if ((0, eJ.useEffect)((() => {
                                if (!JJ) return;
                                if (sJ(Ce()), "playing" !== JJ.status) return;
                                let ZJ = 0;
                                const cJ = () => {
                                  sJ(Ce()), ZJ = requestAnimationFrame(cJ)
                                };
                                return ZJ = requestAnimationFrame(cJ), () => {
                                  cancelAnimationFrame(ZJ)
                                }
                              }), [JJ]), !JJ) return null;
                            const PJ = "paused" !== JJ.status,
                              xJ = Math.min(cJ, JJ.duration);
                            return (0, CJ.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, CJ.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, CJ.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": PJ ? `Pause ${JJ.name}` : `Play ${JJ.name}`,
                                  onClick: Re,
                                  children: (0, CJ.jsx)(gJ, {
                                    name: PJ ? "pause" : "play"
                                  })
                                }), (0, CJ.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, CJ.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, CJ.jsx)("code", {
                                      children: JJ.name
                                    }), (0, CJ.jsx)("span", {
                                      children: JJ.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, CJ.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, CJ.jsx)("span", {
                                      children: Dn(xJ, JJ.duration)
                                    }), (0, CJ.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: JJ.duration || 1,
                                      step: .01,
                                      value: xJ,
                                      disabled: 0 === JJ.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Dn(xJ,JJ.duration)} of ${Dn(JJ.duration,JJ.duration)}`,
                                      onChange: JJ => {
                                        const ZJ = Number(JJ.target.value);
                                        ! function(JJ) {
                                          var ZJ;
                                          We = JJ, null === (ZJ = se) || void 0 === ZJ || ZJ.seek(JJ)
                                        }(ZJ), sJ(ZJ)
                                      }
                                    }), (0, CJ.jsx)("span", {
                                      children: JJ.duration > 0 ? Dn(JJ.duration, JJ.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, CJ.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, CJ.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === ZJ ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === ZJ ? te(WJ.current) : (WJ.current = ZJ, te(0))
                                    },
                                    children: (0, CJ.jsx)(gJ, {
                                      name: "volume",
                                      className: nJ()({
                                        Muted: 0 === ZJ
                                      })
                                    })
                                  }), (0, CJ.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ZJ,
                                    "aria-label": "Volume",
                                    onChange: JJ => {
                                      te(Number(JJ.target.value))
                                    }
                                  })]
                                }), (0, CJ.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var ZJ;
                                    null === (ZJ = document.querySelector(`[data-docs-track="${CSS.escape(ce(JJ.name,JJ.isSong))}"]`)) || void 0 === ZJ || ZJ.focus(), ge()
                                  },
                                  children: (0, CJ.jsx)(gJ, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var rn = cJ(31);
                          const mn = "docsTheme",
                            fn = window.matchMedia("(prefers-color-scheme: light)");

                          function Xn(JJ) {
                            let {
                              theme: ZJ,
                              onChange: cJ
                            } = JJ;
                            const eJ = "dark" === ZJ ? "light" : "dark";
                            return (0, CJ.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${eJ} theme`,
                              title: `Switch to ${eJ} theme`,
                              onClick: () => {
                                cJ(eJ)
                              },
                              children: (0, CJ.jsx)(gJ, {
                                name: "dark" === ZJ ? "moon" : "sun"
                              })
                            })
                          }
                          const Un = "https://github.com/Bloxdy/code-api",
                            Tn = "https://discord.gg/playbloxd",
                            JW = 180,
                            ZW = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function cW(JJ) {
                            let {
                              basePath: ZJ,
                              activePageId: cJ,
                              onNavigate: eJ
                            } = JJ;
                            return (0, CJ.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: YJ.map((JJ => (0, CJ.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, CJ.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: JJ.title
                                }), JJ.pageIds.map((JJ => {
                                  var sJ;
                                  const PJ = uJ(JJ);
                                  return (0, CJ.jsxs)(WJ.c, {
                                    to: DJ(ZJ, PJ),
                                    className: nJ()("DocsNavLink", {
                                      Active: PJ.id === cJ
                                    }),
                                    "aria-current": PJ.id === cJ ? "page" : void 0,
                                    onClick: eJ,
                                    children: [(0, CJ.jsx)(gJ, {
                                      name: PJ.icon
                                    }), (0, CJ.jsx)("span", {
                                      children: null !== (sJ = PJ.navTitle) && void 0 !== sJ ? sJ : PJ.title
                                    })]
                                  }, PJ.id)
                                }))]
                              }, JJ.title)))
                            })
                          }

                          function eW(JJ) {
                            let {
                              basePath: ZJ,
                              pageId: cJ
                            } = JJ;
                            const eJ = YJ.flatMap((JJ => JJ.pageIds)),
                              sJ = eJ.indexOf(cJ),
                              nJ = sJ > 0 ? uJ(eJ[sJ - 1]) : null,
                              PJ = sJ < eJ.length - 1 ? uJ(eJ[sJ + 1]) : null;
                            return (0, CJ.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [nJ ? (0, CJ.jsxs)(WJ.c, {
                                className: "DocsPagerLink Previous",
                                to: DJ(ZJ, nJ),
                                children: [(0, CJ.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, CJ.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: nJ.title
                                })]
                              }) : (0, CJ.jsx)("span", {}), PJ && (0, CJ.jsxs)(WJ.c, {
                                className: "DocsPagerLink Next",
                                to: DJ(ZJ, PJ),
                                children: [(0, CJ.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, CJ.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: PJ.title
                                })]
                              })]
                            })
                          }

                          function sW(JJ) {
                            let {
                              basePath: ZJ,
                              embedded: cJ = !1
                            } = JJ;
                            const {
                              pageSlug: sJ = ""
                            } = (0, PJ.y)(), FJ = (0, PJ.q)(), iJ = (0, PJ.u)(), hJ = (SJ = sJ, MJ.find((JJ => JJ.slug === SJ)));
                            var SJ;
                            const [RJ, tJ] = function() {
                              const [JJ, ZJ] = (0, eJ.useState)((() => {
                                const JJ = rn.k.getItem(mn);
                                return "dark" === JJ || "light" === JJ ? JJ : null
                              })), [cJ, sJ] = (0, eJ.useState)(fn.matches ? "light" : "dark");
                              return (0, eJ.useEffect)((() => {
                                const JJ = () => {
                                  sJ(fn.matches ? "light" : "dark")
                                };
                                return fn.addEventListener("change", JJ), () => {
                                  fn.removeEventListener("change", JJ)
                                }
                              }), []), [null !== JJ && void 0 !== JJ ? JJ : cJ, JJ => {
                                rn.k.setItem(mn, JJ), ZJ(JJ)
                              }]
                            }(), [pJ, qJ] = (0, eJ.useState)(null), [jJ, IJ] = (0, eJ.useState)(!1), [wJ, LJ] = (0, eJ.useState)(!1), [AJ, EJ] = (0, eJ.useState)([]), HJ = function(JJ, ZJ) {
                              const [cJ, sJ] = (0, eJ.useState)("");
                              return (0, eJ.useEffect)((() => {
                                if (!ZJ) return;
                                let cJ = 0;
                                const eJ = () => {
                                    var eJ, nJ;
                                    cJ = 0;
                                    const WJ = ZJ.getBoundingClientRect().top + JW;
                                    let PJ = null !== (eJ = null === (nJ = JJ[0]) || void 0 === nJ ? void 0 : nJ.anchor) && void 0 !== eJ ? eJ : "";
                                    for (const ZJ of JJ) {
                                      const JJ = document.getElementById(ZJ.anchor);
                                      JJ && JJ.getBoundingClientRect().top <= WJ && (PJ = ZJ.anchor)
                                    }
                                    ZJ.scrollTop + ZJ.clientHeight >= ZJ.scrollHeight - 2 && ZJ.scrollTop > 0 && JJ.length > 0 && (PJ = JJ[JJ.length - 1].anchor), sJ(PJ)
                                  },
                                  nJ = () => {
                                    cJ || (cJ = requestAnimationFrame(eJ))
                                  };
                                return eJ(), ZJ.addEventListener("scroll", nJ, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(cJ), ZJ.removeEventListener("scroll", nJ)
                                }
                              }), [JJ, ZJ]), cJ
                            }(AJ, pJ), aJ = "" === sJ && FJ.hash ? function(JJ) {
                              const ZJ = (0, bJ.u)(JJ);
                              if (lJ(uJ("welcome"), ZJ)) return null;
                              const cJ = Object.hasOwn(yJ, ZJ) ? yJ[ZJ] : null;
                              if (cJ) return {
                                page: uJ(cJ.pageId),
                                anchor: cJ.anchor
                              };
                              const eJ = uJ("readme");
                              return lJ(eJ, ZJ) ? {
                                page: eJ,
                                anchor: ZJ
                              } : NJ(`#${ZJ}`)
                            }(FJ.hash) : null;
                            (0, eJ.useEffect)((() => (xJ.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              xJ.d.set({
                                musicOnFromPage: !0
                              }), ge()
                            })), []), (0, eJ.useEffect)((() => {
                              const JJ = JJ => {
                                const ZJ = JJ.target;
                                if (ZJ.closest(".DocsTextDialog")) return;
                                const cJ = ZJ.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(ZJ.tagName);
                                "k" === JJ.key && (JJ.metaKey || JJ.ctrlKey) || "/" === JJ.key && !cJ ? (JJ.preventDefault(), LJ(!0)) : "Escape" === JJ.key && IJ(!1)
                              };
                              return window.addEventListener("keydown", JJ), () => {
                                window.removeEventListener("keydown", JJ)
                              }
                            }), []);
                            const vJ = (0, eJ.useRef)(null);
                            (0, eJ.useLayoutEffect)((() => {
                              var JJ, ZJ;
                              if (!pJ) return;
                              const cJ = vJ.current === FJ.pathname;
                              vJ.current = FJ.pathname;
                              const eJ = (0, bJ.u)(FJ.hash),
                                sJ = eJ ? document.getElementById(eJ) : null;
                              if (null === (JJ = pJ.querySelector(".DocsTargeted")) || void 0 === JJ || JJ.classList.remove("DocsTargeted"), null === sJ || void 0 === sJ || null === (ZJ = sJ.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === ZJ || ZJ.classList.add("DocsTargeted"), sJ) {
                                var nJ;
                                const JJ = sJ.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (nJ = sJ.closest(".DocsChangelogEntry")) && void 0 !== nJ ? nJ : sJ).scrollIntoView({
                                  block: JJ ? "center" : "start",
                                  behavior: cJ ? "smooth" : "auto"
                                })
                              } else cJ || pJ.scrollTo({
                                top: 0
                              })
                            }), [pJ, FJ.pathname, FJ.hash, FJ.key]);
                            const zJ = (0, eJ.useCallback)((() => {
                                IJ(!1)
                              }), []),
                              QJ = (0, eJ.useCallback)((JJ => {
                                iJ({
                                  hash: JJ
                                })
                              }), [iJ]);
                            if (aJ) return (0, CJ.jsx)(PJ.d, {
                              replace: !0,
                              to: DJ(ZJ, aJ.page, aJ.anchor)
                            });
                            if (!hJ) return (0, CJ.jsx)(PJ.d, {
                              replace: !0,
                              to: ZJ
                            });
                            const VJ = cJ ? "div" : "main";
                            return (0, CJ.jsx)(RZ.Provider, {
                              value: ZJ,
                              children: (0, CJ.jsx)(CZ.Provider, {
                                value: pJ,
                                children: (0, CJ.jsxs)("div", {
                                  ref: qJ,
                                  className: nJ()("DocsSite", {
                                    Embedded: cJ,
                                    NavOpen: jJ
                                  }),
                                  "data-theme": RJ,
                                  children: [(0, CJ.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, CJ.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": jJ ? "Close menu" : "Open menu",
                                      "aria-expanded": jJ,
                                      onClick: () => {
                                        IJ(!jJ)
                                      },
                                      children: (0, CJ.jsx)(gJ, {
                                        name: jJ ? "cross" : "menu"
                                      })
                                    }), (0, CJ.jsxs)(WJ.c, {
                                      to: ZJ,
                                      className: "DocsBrand",
                                      children: [(0, CJ.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, CJ.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, CJ.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, CJ.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        LJ(!0)
                                      },
                                      children: [(0, CJ.jsx)(gJ, {
                                        name: "magnifying-glass"
                                      }), (0, CJ.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, CJ.jsxs)("kbd", {
                                        children: [ZW ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, CJ.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, CJ.jsxs)("a", {
                                        href: Tn,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, CJ.jsx)(gJ, {
                                          name: "discord"
                                        }), (0, CJ.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, CJ.jsxs)("a", {
                                        href: Un,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, CJ.jsx)(gJ, {
                                          name: "external-link"
                                        }), (0, CJ.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !cJ && (0, CJ.jsxs)(WJ.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, CJ.jsx)(gJ, {
                                          name: "play"
                                        }), (0, CJ.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, CJ.jsx)(Xn, {
                                        theme: RJ,
                                        onChange: tJ
                                      })]
                                    })]
                                  }), (0, CJ.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, CJ.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, CJ.jsx)(cW, {
                                        basePath: ZJ,
                                        activePageId: hJ.id,
                                        onNavigate: zJ
                                      })
                                    }), (0, CJ.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: zJ
                                    }), (0, CJ.jsxs)(VJ, {
                                      className: "DocsMain",
                                      children: [(0, CJ.jsx)(En, {
                                        page: hJ,
                                        onTocChange: EJ
                                      }, hJ.id), (0, CJ.jsx)(eW, {
                                        basePath: ZJ,
                                        pageId: hJ.id
                                      })]
                                    }), (0, CJ.jsx)("aside", {
                                      className: nJ()("DocsToc", {
                                        Timeline: "changelog" === hJ.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, CJ.jsx)(zn, {
                                        isChangelog: "changelog" === hJ.layout,
                                        toc: AJ,
                                        activeAnchor: HJ,
                                        onNavigate: QJ
                                      })
                                    })]
                                  }), (0, CJ.jsx)(Bn, {}), wJ && (0, CJ.jsx)(yn, {
                                    basePath: ZJ,
                                    onClose: () => {
                                      LJ(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 5621: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            B: () => RJ,
                            C: () => SJ,
                            e: () => eJ,
                            h: () => WJ,
                            j: () => gJ,
                            m: () => tJ,
                            q: () => PJ,
                            u: () => sJ,
                            w: () => nJ,
                            x: () => CJ
                          });
                          const eJ = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function sJ(JJ) {
                            try {
                              return decodeURIComponent(JJ.slice(1))
                            } catch {
                              return JJ.slice(1)
                            }
                          }

                          function nJ(JJ) {
                            return JJ.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const WJ = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${eJ.source}`, "g");

                          function PJ(JJ, ZJ) {
                            return 2 === JJ.length ? ZJ.replace(/^ (.*) $/, "$1") : ZJ
                          }

                          function xJ(JJ) {
                            return "" === JJ.trim()
                          }

                          function FJ(JJ) {
                            const ZJ = [];
                            for (const cJ of JJ.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) ZJ.length > 0 && ZJ[ZJ.length - 1].endsWith("\\") ? ZJ[ZJ.length - 1] += `|${cJ}` : ZJ.push(cJ);
                            return ZJ.map((JJ => JJ.trim().replaceAll("\\|", "|")))
                          }
                          const iJ = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function hJ(JJ) {
                            const ZJ = [],
                              cJ = [{
                                indent: -1,
                                items: ZJ
                              }];
                            let eJ = null;
                            for (const sJ of JJ) {
                              const JJ = sJ.match(iJ);
                              if (!JJ) {
                                eJ && (eJ.text += ` ${sJ.trim()}`);
                                continue
                              }
                              const ZJ = JJ[1].replace(/\t/g, "  ").length;
                              for (; ZJ <= cJ[cJ.length - 1].indent;) cJ.pop();
                              eJ = {
                                text: JJ[3].trim(),
                                children: []
                              }, cJ[cJ.length - 1].items.push(eJ), cJ.push({
                                indent: ZJ,
                                items: eJ.children
                              })
                            }
                            return ZJ
                          }

                          function SJ(JJ) {
                            const ZJ = JJ.replace(/\r\n/g, "\n").split("\n"),
                              cJ = [];
                            let eJ = 0;
                            for (; eJ < ZJ.length;) {
                              const JJ = ZJ[eJ];
                              if (xJ(JJ)) {
                                eJ++;
                                continue
                              }
                              const sJ = JJ.match(/^\s*```\s*(\w*)\s*$/);
                              if (sJ) {
                                const JJ = [];
                                for (eJ++; eJ < ZJ.length && !/^\s*```\s*$/.test(ZJ[eJ]);) JJ.push(ZJ[eJ]), eJ++;
                                eJ++, cJ.push({
                                  kind: "code",
                                  lang: sJ[1] || "text",
                                  code: JJ.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const WJ = JJ.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (WJ) {
                                const JJ = WJ[2].trim();
                                cJ.push({
                                  kind: "heading",
                                  level: WJ[1].length,
                                  text: JJ,
                                  anchor: nJ(JJ)
                                }), eJ++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(JJ)) {
                                cJ.push({
                                  kind: "rule"
                                }), eJ++;
                                continue
                              }
                              if (JJ.trim().startsWith("|") && eJ + 1 < ZJ.length && /^\s*\|[\s:|-]+\|\s*$/.test(ZJ[eJ + 1])) {
                                const sJ = FJ(JJ),
                                  nJ = [];
                                for (eJ += 2; eJ < ZJ.length && ZJ[eJ].trim().startsWith("|");) nJ.push(FJ(ZJ[eJ])), eJ++;
                                cJ.push({
                                  kind: "table",
                                  header: sJ,
                                  rows: nJ
                                });
                                continue
                              }
                              if (JJ.startsWith(">")) {
                                const JJ = [];
                                for (; eJ < ZJ.length && ZJ[eJ].startsWith(">");) JJ.push(ZJ[eJ].replace(/^>\s?/, "")), eJ++;
                                cJ.push({
                                  kind: "quote",
                                  blocks: SJ(JJ.join("\n"))
                                });
                                continue
                              }
                              if (iJ.test(JJ)) {
                                const sJ = [],
                                  nJ = /^\s*\d+\./.test(JJ);
                                for (; eJ < ZJ.length && !xJ(ZJ[eJ]) && (iJ.test(ZJ[eJ]) || /^\s+\S/.test(ZJ[eJ]));) sJ.push(ZJ[eJ]), eJ++;
                                cJ.push({
                                  kind: "list",
                                  ordered: nJ,
                                  items: hJ(sJ)
                                });
                                continue
                              }
                              const PJ = [];
                              for (; eJ < ZJ.length && !xJ(ZJ[eJ]) && !/^\s*```/.test(ZJ[eJ]) && !/^#{1,6}\s/.test(ZJ[eJ]) && !ZJ[eJ].startsWith(">") && !iJ.test(ZJ[eJ]) && (!ZJ[eJ].trim().startsWith("|") || 0 !== PJ.length);) PJ.push(ZJ[eJ].trim()), eJ++;
                              0 === PJ.length && (PJ.push(ZJ[eJ].trim()), eJ++), cJ.push({
                                kind: "paragraph",
                                text: PJ.join(" ")
                              })
                            }
                            return cJ
                          }

                          function RJ(JJ) {
                            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const cJ = SJ(JJ);
                            let eJ = "";
                            const sJ = [],
                              nJ = [],
                              WJ = new Map;
                            for (const FJ of cJ) {
                              if ("heading" === FJ.kind) {
                                var PJ;
                                const JJ = (null !== (PJ = WJ.get(FJ.anchor)) && void 0 !== PJ ? PJ : 0) + 1;
                                WJ.set(FJ.anchor, JJ), JJ > 1 && (FJ.anchor = `${FJ.anchor}-${JJ}`)
                              }
                              if ("heading" === FJ.kind && 1 === FJ.level && !eJ) {
                                eJ = FJ.text;
                                continue
                              }
                              if ("heading" === FJ.kind && FJ.level <= ZJ) {
                                nJ.push({
                                  heading: FJ,
                                  blocks: []
                                });
                                continue
                              }
                              const JJ = nJ.at(-1);
                              JJ ? JJ.blocks.push(FJ) : sJ.push(FJ)
                            }
                            const xJ = JJ => {
                              for (;
                                "rule" === (null === (ZJ = JJ.at(-1)) || void 0 === ZJ ? void 0 : ZJ.kind);) {
                                var ZJ;
                                JJ.pop()
                              }
                            };
                            xJ(sJ);
                            for (const FJ of nJ) xJ(FJ.blocks);
                            return {
                              title: eJ,
                              intro: sJ,
                              sections: nJ
                            }
                          }

                          function CJ(JJ) {
                            return [{
                              heading: null,
                              blocks: JJ.intro
                            }, ...JJ.sections.map((JJ => ({
                              heading: JJ.heading,
                              blocks: JJ.blocks
                            })))]
                          }

                          function tJ(JJ) {
                            return JJ.flatMap((JJ => "code" === JJ.kind ? [JJ] : "quote" === JJ.kind ? tJ(JJ.blocks) : []))
                          }

                          function gJ(JJ) {
                            switch (JJ.kind) {
                              case "heading":
                              case "paragraph":
                                return JJ.text;
                              case "code":
                                return JJ.code;
                              case "table":
                                return [JJ.header, ...JJ.rows].map((JJ => JJ.join(" "))).join(" ");
                              case "list": {
                                const ZJ = JJ => JJ.map((JJ => `${JJ.text} ${ZJ(JJ.children)}`)).join(" ");
                                return ZJ(JJ.items)
                              }
                              case "quote":
                                return JJ.blocks.map(gJ).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 5711: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            c: () => PJ
                          });
                          var eJ = cJ(45),
                            sJ = cJ(365),
                            nJ = cJ(2072),
                            WJ = cJ(1317);

                          function PJ(JJ) {
                            let {
                              text: ZJ
                            } = JJ;
                            const cJ = [];
                            let PJ = "";
                            return (0, sJ.ic)(ZJ).forEach(((JJ, ZJ) => {
                              if ("string" === typeof JJ || !(0, nJ.f)(JJ.icon)) return void(PJ += "string" === typeof JJ ? JJ : JJ.icon);
                              const sJ = Math.max(0, PJ.trimEnd().search(/\S{1,12}$/));
                              cJ.push((0, WJ.jsxs)(eJ.Fragment, {
                                children: [PJ.slice(0, sJ), (0, WJ.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [PJ.slice(sJ), (0, WJ.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": JJ.icon,
                                    children: (0, WJ.jsx)(nJ.b, {
                                      itemName: JJ.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, ZJ)), PJ = ""
                            })), cJ.push(PJ), (0, WJ.jsx)(WJ.Fragment, {
                              children: cJ
                            })
                          }
                        }, 5654: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            f: () => qJ,
                            e: () => pJ
                          });
                          var eJ = cJ(45),
                            sJ = cJ(1532),
                            nJ = cJ(2046),
                            WJ = cJ(5659),
                            PJ = cJ(1317);
                          const xJ = (0, eJ.memo)((function(JJ) {
                            let {
                              initialParameters: ZJ
                            } = JJ;
                            const cJ = (0, eJ.useRef)(null),
                              sJ = (0, eJ.useRef)(null),
                              xJ = (0, eJ.useRef)(0),
                              FJ = (0, eJ.useRef)(null),
                              iJ = ZJ.description,
                              hJ = ZJ.un,
                              {
                                scale: SJ,
                                rotation: RJ
                              } = null !== ZJ && void 0 !== ZJ ? ZJ : {},
                              CJ = (0, WJ.e)();
                            return (0, eJ.useEffect)((() => {
                              const JJ = CJ.onFrame((() => {
                                const JJ = CJ.getState();
                                if (!JJ.isActive || !cJ.current || !sJ.current) return;
                                const ZJ = JJ.state;
                                if (cJ.current.value = ZJ.progress, ZJ.clickCount > xJ.current) {
                                  xJ.current = ZJ.clickCount;
                                  const JJ = sJ.current;
                                  JJ.classList.add("pulse"), FJ.current = setTimeout((() => {
                                    JJ.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(FJ.current), JJ()
                              }
                            }), [CJ]), (0, PJ.jsx)(PJ.Fragment, {
                              children: (0, PJ.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== SJ && {
                                    "--scale": SJ
                                  },
                                  ...null !== RJ && {
                                    "--rotation": `${RJ}deg`
                                  }
                                },
                                children: [(0, PJ.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: cJ
                                }), (0, PJ.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: sJ,
                                  children: (0, PJ.jsx)(nJ.b, {
                                    text: [{
                                      icon: hJ
                                    }]
                                  })
                                }), (0, PJ.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, PJ.jsx)(nJ.b, {
                                    text: iJ
                                  })
                                })]
                              })
                            })
                          }));
                          var FJ = cJ(1116),
                            iJ = cJ.n(FJ);
                          const hJ = 2 * Math.PI * 90,
                            SJ = (0, eJ.memo)((function(JJ) {
                              let {
                                initialParameters: ZJ
                              } = JJ;
                              const cJ = (0, eJ.useRef)(null),
                                sJ = (0, eJ.useRef)(null),
                                xJ = (0, eJ.useRef)(null),
                                FJ = ZJ.label,
                                SJ = ZJ.icon,
                                RJ = ZJ.yn,
                                {
                                  scale: CJ,
                                  rotation: tJ,
                                  Dn: gJ
                                } = null !== ZJ && void 0 !== ZJ ? ZJ : {},
                                pJ = (0, WJ.e)();
                              return (0, eJ.useEffect)((() => {
                                const JJ = pJ.onFrame((() => {
                                  var JJ, ZJ;
                                  const eJ = pJ.getState();
                                  if (!eJ.isActive || !sJ.current) return;
                                  const nJ = eJ.state,
                                    WJ = null !== (JJ = nJ.timeRemaining) && void 0 !== JJ ? JJ : 0,
                                    PJ = null !== (ZJ = nJ.Nn) && void 0 !== ZJ ? ZJ : 1,
                                    FJ = hJ * (1 - WJ / PJ);
                                  sJ.current.style.strokeDashoffset = `${FJ}`, cJ.current && (cJ.current.style.opacity = WJ > 0 ? "1" : "0"), xJ.current && RJ && (xJ.current.textContent = `${(WJ/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  JJ()
                                }
                              }), [pJ, RJ]), (0, PJ.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: cJ,
                                style: {
                                  ...null !== CJ && {
                                    "--scale": CJ
                                  },
                                  ...null !== tJ && {
                                    "--rotation": `${tJ}deg`
                                  }
                                },
                                children: [(0, PJ.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, PJ.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, PJ.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, PJ.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: hJ,
                                      ref: sJ
                                    })]
                                  }), (0, PJ.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, PJ.jsx)(nJ.b, {
                                      text: [{
                                        icon: SJ
                                      }],
                                      className: iJ()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: gJ
                                      })
                                    })
                                  })]
                                }), (0, PJ.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, PJ.jsx)(nJ.b, {
                                    text: FJ,
                                    className: "QTETimedClickLabelText"
                                  }), RJ && (0, PJ.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: xJ
                                  })]
                                })]
                              })
                            })),
                            RJ = (0, eJ.memo)((function(JJ) {
                              let {
                                initialParameters: ZJ
                              } = JJ;
                              const cJ = (0, eJ.useRef)(null),
                                sJ = (0, eJ.useRef)(null),
                                xJ = (0, eJ.useRef)(null),
                                FJ = (0, eJ.useRef)(!1),
                                iJ = ZJ.description,
                                hJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.icon,
                                SJ = (0, WJ.e)();
                              return (0, eJ.useEffect)((() => {
                                const JJ = SJ.onFrame((() => {
                                  const JJ = SJ.getState();
                                  if (!JJ.isActive) return;
                                  const ZJ = JJ.state;
                                  if (cJ.current) {
                                    const JJ = 100 * (ZJ.catchZonePosition - ZJ.rn / 2);
                                    cJ.current.style.left = `${JJ}%`, cJ.current.style.width = 100 * ZJ.rn + "%", ZJ.isCatching !== FJ.current && (FJ.current = ZJ.isCatching, ZJ.isCatching ? cJ.current.classList.add("catching") : cJ.current.classList.remove("catching"))
                                  }
                                  sJ.current && (sJ.current.style.left = 100 * ZJ.moverPosition + "%"), xJ.current && (xJ.current.value = ZJ.progress)
                                }));
                                return () => {
                                  JJ()
                                }
                              }), [SJ]), (0, PJ.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, PJ.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, PJ.jsx)(nJ.b, {
                                    text: iJ
                                  })
                                }), (0, PJ.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: xJ
                                }), (0, PJ.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, PJ.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: cJ
                                  }), (0, PJ.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: sJ,
                                    children: (0, PJ.jsx)("span", {
                                      children: hJ && (0, PJ.jsx)(nJ.b, {
                                        text: [{
                                          icon: hJ,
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
                          var CJ = cJ(640);
                          const tJ = (0, eJ.memo)((function(JJ) {
                              let {
                                initialParameters: ZJ
                              } = JJ;
                              const cJ = (0, eJ.useRef)(null),
                                sJ = ZJ.label,
                                xJ = ZJ.ZW,
                                {
                                  icon: FJ,
                                  scale: iJ,
                                  rotation: hJ
                                } = null !== ZJ && void 0 !== ZJ ? ZJ : {},
                                SJ = 100 * (.5 - xJ / 2),
                                RJ = 100 * xJ,
                                tJ = (0, WJ.e)();
                              return (0, eJ.useEffect)((() => {
                                const JJ = tJ.onFrame((() => {
                                  const JJ = tJ.getState();
                                  if (!JJ.isActive || !cJ.current) return;
                                  const ZJ = JJ.state;
                                  cJ.current.style.left = 100 * ZJ.markerPosition + "%"
                                }));
                                return () => {
                                  JJ()
                                }
                              }), [tJ]), (0, PJ.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, CJ.G)(iJ) && {
                                    "--scale": iJ
                                  },
                                  ...!(0, CJ.G)(hJ) && {
                                    "--rotation": `${hJ}deg`
                                  }
                                },
                                children: [FJ && (0, PJ.jsx)(nJ.b, {
                                  text: [{
                                    icon: FJ
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, PJ.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, PJ.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${SJ}%`,
                                      width: `${RJ}%`
                                    }
                                  }), (0, PJ.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: cJ
                                  })]
                                }), (0, PJ.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, PJ.jsx)(nJ.b, {
                                    text: sJ
                                  })
                                })]
                              })
                            })),
                            gJ = (0, eJ.memo)((function(JJ) {
                              let {
                                initialParameters: ZJ
                              } = JJ;
                              const cJ = (0, eJ.useRef)(null),
                                [sJ, xJ] = (0, eJ.useState)((() => new Array(ZJ.eW).fill("pending"))),
                                [FJ, iJ] = (0, eJ.useState)((() => {
                                  const JJ = ZJ.WW;
                                  return (0, CJ.G)(JJ) || JJ <= 0 ? [] : new Array(JJ).fill("pending")
                                })),
                                hJ = ZJ.label,
                                {
                                  icon: SJ
                                } = ZJ,
                                RJ = (0, eJ.useRef)(0),
                                tJ = (0, eJ.useRef)(0),
                                gJ = (0, eJ.useRef)([]),
                                pJ = (0, WJ.e)();
                              return (0, eJ.useEffect)((() => {
                                const JJ = pJ.onFrame((() => {
                                  const JJ = pJ.getState();
                                  if (!JJ.isActive || !cJ.current) return;
                                  const ZJ = JJ.state,
                                    eJ = 30 + 60 * ZJ.outerCircleProgress;
                                  if (cJ.current.setAttribute("r", String(eJ)), !0 === ZJ.lastClickResult && ZJ.successes > RJ.current) {
                                    cJ.current.classList.remove("QTERhythmClickOuterCircle--miss"), cJ.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const JJ = setTimeout((() => {
                                      var JJ;
                                      null === (JJ = cJ.current) || void 0 === JJ || JJ.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    gJ.current.push(JJ)
                                  } else if (!1 === ZJ.lastClickResult && ZJ.misses > tJ.current) {
                                    cJ.current.classList.remove("QTERhythmClickOuterCircle--hit"), cJ.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const JJ = setTimeout((() => {
                                      var JJ;
                                      null === (JJ = cJ.current) || void 0 === JJ || JJ.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    gJ.current.push(JJ)
                                  }
                                  ZJ.successes === RJ.current && ZJ.misses === tJ.current || (RJ.current = ZJ.successes, tJ.current = ZJ.misses, xJ((JJ => {
                                    const cJ = [...JJ];
                                    for (let eJ = 0; eJ < ZJ.eW; eJ++) cJ[eJ] = eJ < ZJ.successes ? "success" : "pending";
                                    return cJ
                                  })), iJ((JJ => {
                                    if (0 === JJ.length) return JJ;
                                    const cJ = [...JJ];
                                    for (let eJ = 0; eJ < cJ.length; eJ++) cJ[eJ] = eJ < ZJ.misses ? "miss" : "pending";
                                    return cJ
                                  })))
                                }));
                                return () => {
                                  JJ();
                                  for (const JJ of gJ.current) clearTimeout(JJ);
                                  gJ.current = []
                                }
                              }), [pJ]), (0, PJ.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, PJ.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: sJ.map(((JJ, ZJ) => (0, PJ.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === JJ ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, ZJ)))
                                }), (0, PJ.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, PJ.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, PJ.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, PJ.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: cJ
                                    })]
                                  }), SJ && (0, PJ.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, PJ.jsx)(nJ.b, {
                                      text: [{
                                        icon: SJ
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), FJ.length > 0 && (0, PJ.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: FJ.map(((JJ, ZJ) => (0, PJ.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === JJ ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, ZJ)))
                                }), (0, PJ.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, PJ.jsx)(nJ.b, {
                                    text: hJ
                                  })
                                })]
                              })
                            }));

                          function pJ(JJ) {
                            let {
                              qte: ZJ
                            } = JJ;
                            switch (ZJ.type) {
                              case "progressBar":
                                return (0, PJ.jsx)(xJ, {
                                  initialParameters: ZJ.parameters
                                });
                              case "timedClick":
                                return (0, PJ.jsx)(SJ, {
                                  initialParameters: ZJ.parameters
                                });
                              case "gravityBar":
                                return (0, PJ.jsx)(RJ, {
                                  initialParameters: ZJ.parameters
                                });
                              case "precisionBar":
                                return (0, PJ.jsx)(tJ, {
                                  initialParameters: ZJ.parameters
                                });
                              case "rhythmClick":
                                return (0, PJ.jsx)(gJ, {
                                  initialParameters: ZJ.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const qJ = (0, eJ.memo)((function() {
                            const [JJ, ZJ] = (0, eJ.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, sJ.f)("qteStateUpdated", (JJ => {
                              ZJ(JJ)
                            })), JJ.isActive && JJ.type ? (0, PJ.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, PJ.jsx)(pJ, {
                                qte: JJ
                              })
                            }) : null
                          }))
                        }, 5659: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            c: () => PJ,
                            e: () => xJ
                          });
                          var eJ = cJ(45),
                            sJ = cJ(1332),
                            nJ = cJ(5664);
                          const WJ = {
                              getState: () => nJ.b.getCurrentState(),
                              onFrame: sJ.z
                            },
                            PJ = (0, eJ.createContext)(WJ);

                          function xJ() {
                            return (0, eJ.useContext)(PJ)
                          }
                        }, 5717: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            c: () => kJ,
                            e: () => GJ
                          });
                          var eJ = cJ(5719),
                            sJ = cJ(365);
                          const nJ = 120,
                            WJ = 260,
                            PJ = 1.15,
                            xJ = 1.2,
                            FJ = 2,
                            iJ = 1.08,
                            hJ = .8,
                            SJ = .95,
                            RJ = 8,
                            CJ = "[\"')\\]\u300d\u300f\uff09]*",
                            tJ = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${CJ}$`),
                            gJ = new RegExp(`[?\uff1f]${CJ}$`),
                            pJ = new RegExp(`[!\uff01]${CJ}$`),
                            qJ = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            jJ = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            IJ = new RegExp(`[${jJ}]`),
                            wJ = new RegExp(`[${jJ}]|[^${jJ}]+`, "g"),
                            LJ = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function AJ(JJ) {
                            let ZJ = 2166136261;
                            for (let cJ = 0; cJ < JJ.length; cJ++) ZJ ^= JJ.charCodeAt(cJ), ZJ = Math.imul(ZJ, 16777619);
                            return (ZJ >>> 0) / 4294967295 * 2 - 1
                          }

                          function bJ(JJ) {
                            var ZJ;
                            if (IJ.test(JJ)) return 1;
                            const cJ = JJ.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              eJ = cJ.replace(/[^0-9]/g, "");
                            if (eJ.length > 0 && !/\p{L}/u.test(cJ)) return Math.min(eJ.length, 4);
                            const sJ = null !== (ZJ = cJ.match(LJ)) && void 0 !== ZJ ? ZJ : [];
                            if (0 === sJ.length) {
                              var nJ, WJ;
                              const JJ = null !== (nJ = null === (WJ = cJ.match(/\p{L}/gu)) || void 0 === WJ ? void 0 : WJ.length) && void 0 !== nJ ? nJ : 0;
                              return 0 === JJ ? 0 : Math.min(Math.max(1, Math.round(JJ / 2.5)), RJ)
                            }
                            const PJ = cJ.replace(/[^\p{L}]/gu, ""),
                              xJ = sJ.length > 1 && "e" === sJ.at(-1) && PJ.endsWith("e") && !PJ.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(JJ.replace(/[^\p{L}]/gu, ""));
                            return Math.min(sJ.length - (xJ ? 1 : 0), RJ)
                          }

                          function EJ(JJ) {
                            return JJ.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function HJ(JJ) {
                            const ZJ = JJ.replace(/[^\p{L}]/gu, "");
                            return ZJ.length >= 2 && ZJ === ZJ.toUpperCase() && ZJ !== ZJ.toLowerCase()
                          }

                          function aJ(JJ, ZJ) {
                            var cJ;
                            const RJ = ZJ && (0, eJ.k)(ZJ),
                              CJ = null !== (cJ = null === RJ || void 0 === RJ ? void 0 : RJ.syllableMs) && void 0 !== cJ ? cJ : eJ.c,
                              jJ = function(JJ) {
                                const ZJ = [];
                                for (const eJ of (0, sJ.ic)(JJ))
                                  if ("string" === typeof eJ)
                                    for (const JJ of eJ.split(/(\s+)/)) {
                                      if ("" === JJ) continue;
                                      if (/^\s+$/.test(JJ)) {
                                        ZJ.push({
                                          kind: "space",
                                          text: JJ
                                        });
                                        continue
                                      }
                                      if (!IJ.test(JJ)) {
                                        ZJ.push({
                                          kind: "word",
                                          text: JJ,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let eJ = !0;
                                      for (const sJ of null !== (cJ = JJ.match(wJ)) && void 0 !== cJ ? cJ : []) {
                                        var cJ;
                                        const JJ = ZJ.at(-1);
                                        eJ || "word" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) || IJ.test(sJ) || /[\p{L}\p{N}]/u.test(sJ) ? (eJ || ZJ.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), ZJ.push({
                                          kind: "word",
                                          text: sJ,
                                          delayMs: 0
                                        }), eJ = !1) : JJ.text += sJ
                                      }
                                    } else ZJ.push({
                                      kind: "icon",
                                      text: eJ.icon,
                                      delayMs: 0
                                    });
                                return ZJ
                              }(JJ),
                              LJ = [];
                            let aJ = [];
                            for (const eJ of jJ) "space" !== eJ.kind && (aJ.push(eJ), tJ.test(eJ.text) && (LJ.push(aJ), aJ = []));
                            LJ.push(aJ);
                            const vJ = [];
                            let zJ = 0;
                            for (const eJ of LJ) {
                              var QJ, VJ;
                              const JJ = null !== (QJ = null === (VJ = eJ.at(-1)) || void 0 === VJ ? void 0 : VJ.text) && void 0 !== QJ ? QJ : "",
                                ZJ = gJ.test(JJ),
                                cJ = pJ.test(JJ),
                                sJ = eJ.map((JJ => "word" === JJ.kind ? bJ(JJ.text) : 1)),
                                jJ = sJ.findLastIndex((JJ => JJ > 0));
                              for (const [gJ, pJ] of eJ.entries()) {
                                const JJ = "word" === pJ.kind,
                                  eJ = sJ[gJ];
                                pJ.delayMs = zJ;
                                for (let sJ = 0; RJ && sJ < eJ; sJ++) {
                                  const {
                                    intonation: nJ
                                  } = RJ;
                                  let WJ = jJ > 0 ? -nJ.declineSemitones * (gJ / jJ) : 0;
                                  WJ += AJ(`${EJ(pJ.text)}|${sJ}`) * nJ.variationSemitones;
                                  const tJ = Math.min(1, nJ.variationSemitones);
                                  let qJ = RJ.glideSemitones,
                                    IJ = 1;
                                  cJ && (WJ += nJ.exclaimLiftSemitones, IJ *= PJ), ZJ && gJ === jJ && (WJ += nJ.questionRiseSemitones * (eJ > 1 ? .5 + .5 * sJ / (eJ - 1) : 1), sJ === eJ - 1 && (qJ = Math.abs(qJ) + nJ.questionRiseSemitones / 2)), JJ && HJ(pJ.text) && (WJ += FJ * tJ, IJ *= xJ), eJ > 1 && 0 === sJ && (WJ += hJ * tJ, IJ *= iJ), vJ.push({
                                    atMs: zJ + sJ * CJ,
                                    semitones: WJ,
                                    glideSemitones: qJ,
                                    durationMs: sJ < eJ - 1 ? Math.min(RJ.durationMs, CJ * SJ) : RJ.durationMs,
                                    level: IJ
                                  })
                                }
                                zJ += eJ * CJ + (tJ.test(pJ.text) ? WJ : qJ.test(pJ.text) ? nJ : 0)
                              }
                            }
                            return {
                              pieces: jJ.map((JJ => "space" === JJ.kind ? JJ : "icon" === JJ.kind ? {
                                kind: "icon",
                                icon: JJ.text,
                                delayMs: JJ.delayMs
                              } : {
                                kind: "word",
                                text: JJ.text,
                                delayMs: JJ.delayMs
                              })),
                              blips: vJ
                            }
                          }
                          var vJ = cJ(1201),
                            zJ = cJ(1278),
                            QJ = cJ(2092);

                          function VJ(JJ) {
                            if ("string" === typeof JJ) return JJ;
                            const ZJ = zJ.d.get().getCurrentLanguageCode();
                            return (0, vJ.q)(ZJ, JJ.translationKey, (0, vJ.p)(JJ.params, QJ.d.shown))
                          }

                          function GJ(JJ) {
                            const ZJ = void 0 === JJ.voice ? null : (0, eJ.o)(JJ.voice),
                              cJ = ZJ && (0, eJ.k)(ZJ);
                            return {
                              plan: aJ(VJ(JJ.line), cJ),
                              synth: cJ
                            }
                          }

                          function kJ(JJ) {
                            const ZJ = [];
                            let cJ = [];
                            for (const [sJ, nJ] of JJ.entries()) {
                              var eJ;
                              "space" === nJ.kind && (" " !== nJ.text || "icon" !== (null === (eJ = JJ[sJ + 1]) || void 0 === eJ ? void 0 : eJ.kind)) ? (cJ.length > 0 && ZJ.push(cJ), ZJ.push([nJ]), cJ = []) : cJ.push(nJ)
                            }
                            return cJ.length > 0 && ZJ.push(cJ), ZJ
                          }
                        }, 5726: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            c: () => iJ,
                            e: () => hJ
                          });
                          var eJ = cJ(5730),
                            sJ = cJ(16);
                          const nJ = .25,
                            WJ = .85,
                            PJ = .02,
                            xJ = .01;

                          function FJ(JJ, ZJ, cJ, eJ, sJ, nJ, PJ) {
                            const {
                              waveform: xJ,
                              pitchHz: FJ,
                              attackMs: iJ,
                              releaseMs: hJ,
                              lowpassHz: SJ
                            } = cJ, RJ = sJ + eJ.durationMs / 1e3, CJ = FJ * 2 ** (eJ.semitones / 12), tJ = JJ.createOscillator();
                            tJ.type = xJ, tJ.frequency.setValueAtTime(CJ, sJ), tJ.frequency.exponentialRampToValueAtTime(CJ * 2 ** (eJ.glideSemitones / 12), RJ);
                            const gJ = sJ + Math.min(iJ, eJ.durationMs) / 1e3,
                              pJ = JJ.createGain();
                            pJ.gain.setValueAtTime(0, sJ), pJ.gain.linearRampToValueAtTime(nJ, gJ), pJ.gain.linearRampToValueAtTime(nJ * WJ, Math.max(gJ, RJ - hJ / 1e3)), pJ.gain.linearRampToValueAtTime(0, RJ);
                            const qJ = [tJ];
                            if (null !== SJ) {
                              const ZJ = JJ.createBiquadFilter();
                              ZJ.type = "lowpass", ZJ.frequency.value = SJ, qJ.push(ZJ)
                            }
                            qJ.push(pJ, ZJ);
                            for (let WJ = 1; WJ < qJ.length; WJ++) qJ[WJ - 1].connect(qJ[WJ]);
                            return tJ.onended = () => {
                              for (const JJ of qJ.slice(0, -1)) JJ.disconnect();
                              PJ()
                            }, tJ.start(sJ), tJ.stop(RJ), tJ
                          }

                          function iJ(JJ, ZJ, cJ, eJ, sJ, WJ) {
                            if (0 === eJ.length) return WJ(), () => {};
                            const iJ = nJ * cJ.volume * sJ,
                              hJ = JJ.createGain();
                            hJ.connect(ZJ);
                            const SJ = JJ.currentTime + PJ,
                              RJ = new Set;
                            for (const nJ of eJ) {
                              const ZJ = FJ(JJ, hJ, cJ, nJ, SJ + nJ.atMs / 1e3, iJ * nJ.level, (() => {
                                RJ.delete(ZJ), 0 === RJ.size && (hJ.disconnect(), WJ())
                              }));
                              RJ.add(ZJ)
                            }
                            return () => {
                              const ZJ = JJ.currentTime;
                              hJ.gain.setTargetAtTime(0, ZJ, xJ);
                              for (const JJ of RJ) try {
                                JJ.stop(ZJ + 5 * xJ)
                              } catch {}
                            }
                          }

                          function hJ(JJ, ZJ) {
                            var cJ;
                            const nJ = eJ.Howler.ctx,
                              WJ = eJ.Howler.masterGain;
                            if (!nJ || !WJ || !sJ.d.get("soundOnFromAd")) return () => {};
                            const PJ = eJ.Howler;
                            return null === (cJ = PJ._autoResume) || void 0 === cJ || cJ.call(PJ), iJ(nJ, WJ, JJ, ZJ, sJ.d.get("soundVolume"), (() => {
                              var JJ;
                              null === (JJ = PJ._autoSuspend) || void 0 === JJ || JJ.call(PJ)
                            }))
                          }
                        }, 5705: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            d: () => PJ,
                            f: () => sJ,
                            j: () => xJ,
                            l: () => WJ,
                            n: () => nJ
                          });
                          var eJ = cJ(5699);
                          const sJ = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            nJ = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            WJ = `${eJ.k} lists every page of the Bloxd Code API docs.`;

                          function PJ(JJ, ZJ) {
                            return `${JJ.url}${encodeURIComponent(ZJ.toWellFormed())}`
                          }

                          function xJ(JJ) {
                            const ZJ = PJ(sJ, JJ);
                            return ZJ.length <= 3e4 ? {
                              url: ZJ,
                              sendsPrompt: !0
                            } : {
                              url: new URL(sJ.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 5730: (JJ, ZJ, cJ) => {
                          cJ.r(ZJ), cJ.d(ZJ, {
                            Howl: () => sJ.Howl,
                            Howler: () => sJ.Howler,
                            musicOutput: () => gJ,
                            readyAudioContext: () => pJ
                          });
                          var eJ, sJ = cJ(5734),
                            nJ = cJ(4764),
                            WJ = cJ(5477);
                          const PJ = sJ.Howler;

                          function xJ() {
                            var JJ, ZJ;
                            if (PJ.ctx || !PJ.usingWebAudio || "undefined" === typeof AudioContext || !(0, WJ.j)()) return;
                            const cJ = navigator.audioSession;
                            let eJ;
                            "auto" === (null === cJ || void 0 === cJ ? void 0 : cJ.type) && (cJ.type = "ambient");
                            try {
                              eJ = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const sJ = eJ.createGain();
                            sJ.gain.setValueAtTime(PJ._muted ? 0 : null !== (JJ = PJ._volume) && void 0 !== JJ ? JJ : 1, eJ.currentTime), sJ.connect(eJ.destination), PJ.ctx = eJ, PJ.masterGain = sJ, null === (ZJ = PJ._setup) || void 0 === ZJ || ZJ.call(PJ)
                          }
                          PJ._mobileUnloaded = !0;
                          const FJ = PJ.volume.bind(sJ.Howler);
                          PJ.volume = function() {
                            return xJ(), FJ(...arguments)
                          };
                          const iJ = PJ.mute.bind(sJ.Howler);
                          PJ.mute = JJ => (xJ(), iJ(JJ));
                          const hJ = sJ.Howl.prototype,
                            SJ = hJ.init;

                          function RJ() {
                            for (; PJ._html5AudioPool.length < PJ.html5PoolSize;) {
                              const JJ = new Audio;
                              JJ._unlocked = !0, PJ._releaseHtml5Audio(JJ)
                            }
                            for (const ZJ of PJ._howls)
                              if (!ZJ._webAudio)
                                for (const cJ of ZJ._getSoundIds()) {
                                  var JJ;
                                  const eJ = null === (JJ = ZJ._soundById(cJ)) || void 0 === JJ ? void 0 : JJ._node;
                                  eJ && !eJ._unlocked && (eJ._unlocked = !0, eJ.load())
                                }
                          }
                          hJ.init = function(JJ) {
                            return xJ(), SJ.call(this, JJ)
                          }, (0, WJ.j)() && (PJ._unlockAudio = () => {
                            const JJ = PJ.ctx;
                            if (PJ._audioUnlocked || !JJ) return;
                            PJ.autoUnlock = !1;
                            const ZJ = JJ.createBuffer(1, 1, 22050);
                            PJ._scratchBuffer = ZJ;
                            const cJ = new AbortController;
                            let eJ = "afterPaint";
                            const sJ = () => {
                                var eJ;
                                if (PJ._audioUnlocked) return;
                                null === (eJ = PJ._autoResume) || void 0 === eJ || eJ.call(PJ);
                                const sJ = JJ.createBufferSource();
                                sJ.buffer = ZJ, sJ.connect(JJ.destination), sJ.start(0), JJ.resume().catch((() => {})), sJ.onended = () => {
                                  sJ.disconnect(0), PJ._audioUnlocked = !0, cJ.abort();
                                  for (const JJ of PJ._howls) JJ._emit("unlock")
                                }
                              },
                              xJ = () => {
                                RJ(), sJ()
                              },
                              FJ = ZJ => {
                                if (RJ(), "inTap" === eJ) {
                                  if ("running" === JJ.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sJ()
                                } else "afterPaint" === eJ && (eJ = "queued", (0, nJ.b)(ZJ.timeStamp, (() => {
                                  eJ = "inTap", sJ()
                                })))
                              };
                            for (const nJ of ["touchstart", "touchend"]) document.addEventListener(nJ, xJ, {
                              capture: !0,
                              signal: cJ.signal
                            });
                            for (const nJ of WJ.d) document.addEventListener(nJ, FJ, {
                              capture: !0,
                              signal: cJ.signal
                            })
                          });
                          let CJ = 0;
                          const tJ = null === (eJ = PJ._autoSuspend) || void 0 === eJ ? void 0 : eJ.bind(sJ.Howler);

                          function gJ() {
                            pJ();
                            const {
                              ctx: JJ,
                              masterGain: ZJ
                            } = PJ;
                            return JJ && ZJ ? {
                              ctx: JJ,
                              destination: ZJ,
                              holdAwake: JJ => {
                                var ZJ, cJ;
                                (CJ += JJ ? 1 : -1, JJ) ? null === (ZJ = PJ._autoResume) || void 0 === ZJ || ZJ.call(PJ): null === (cJ = PJ._autoSuspend) || void 0 === cJ || cJ.call(PJ)
                              },
                              wake: () => {
                                var ZJ;
                                "running" !== JJ.state && (null === (ZJ = PJ._autoResume) || void 0 === ZJ || ZJ.call(PJ), JJ.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function pJ() {
                            var JJ;
                            (PJ.volume(), PJ.ctx && PJ.autoUnlock) && (null === (JJ = PJ._unlockAudio) || void 0 === JJ || JJ.call(PJ))
                          }
                          tJ && (PJ._autoSuspend = () => CJ > 0 ? sJ.Howler : tJ())
                        }, 5742: (JJ, ZJ, cJ) => {
                          function eJ(JJ) {
                            return {
                              notAfter: JJ
                            }
                          }
                          cJ.d(ZJ, {
                            e: () => xJ,
                            f: () => FJ,
                            h: () => PJ,
                            k: () => eJ,
                            l: () => sJ,
                            p: () => nJ,
                            r: () => WJ,
                            t: () => iJ,
                            u: () => hJ
                          });
                          const sJ = eJ("\\w$."),
                            nJ = eJ("\\w.,");

                          function WJ(JJ) {
                            return ZJ => xJ(ZJ, JJ)
                          }

                          function PJ(JJ) {
                            return ZJ => !JJ.test(ZJ.input.slice(0, ZJ.index))
                          }

                          function xJ(JJ, ZJ) {
                            return JJ.index > 0 && new RegExp(`[${ZJ}]`).test(JJ.input[JJ.index - 1])
                          }

                          function FJ(JJ, ZJ, cJ) {
                            return function(JJ) {
                              return void 0 !== JJ && "function" !== typeof JJ
                            }(cJ) ? function(JJ, ZJ, cJ) {
                              const eJ = ZJ.flags.replace(/[gy]/g, ""),
                                sJ = new RegExp(`[^${cJ}](?:${ZJ.source})`, `${eJ}g`),
                                nJ = [],
                                WJ = cJ => {
                                  const eJ = cJ.index + cJ[0].length;
                                  return ("" === cJ[0] ? SJ(JJ, ZJ, eJ) : eJ) - 1
                                },
                                PJ = new RegExp(`(?:${ZJ.source})`, `${eJ}y`).exec(JJ);
                              if (PJ) {
                                if (nJ.push(PJ), !ZJ.global) return nJ;
                                sJ.lastIndex = WJ(PJ)
                              }
                              for (let xJ = sJ.exec(JJ); xJ; xJ = sJ.exec(JJ)) {
                                const cJ = SJ(JJ, ZJ, xJ.index) - xJ.index;
                                if (xJ[0] = xJ[0].slice(cJ), xJ.index += cJ, nJ.push(xJ), !ZJ.global) break;
                                sJ.lastIndex = WJ(xJ)
                              }
                              return nJ
                            }(JJ, ZJ, cJ.notAfter) : function(JJ, ZJ, cJ) {
                              const eJ = new RegExp(ZJ.source, `${ZJ.flags.replace(/[gy]/g,"")}g`),
                                sJ = [];
                              for (let nJ = eJ.exec(JJ); nJ; nJ = eJ.exec(JJ))
                                if (!cJ || cJ(nJ)) {
                                  if (sJ.push(nJ), !ZJ.global) break;
                                  "" === nJ[0] && (eJ.lastIndex = SJ(JJ, ZJ, eJ.lastIndex))
                                } else eJ.lastIndex = SJ(JJ, ZJ, nJ.index);
                              return sJ
                            }(JJ, ZJ, cJ)
                          }

                          function iJ(JJ, ZJ, cJ, eJ) {
                            let sJ = "",
                              nJ = 0;
                            for (const WJ of FJ(JJ, ZJ, cJ)) sJ += JJ.slice(nJ, WJ.index) + eJ(WJ), nJ = WJ.index + WJ[0].length;
                            return sJ + JJ.slice(nJ)
                          }

                          function hJ(JJ, ZJ, cJ) {
                            const eJ = [];
                            let sJ = 0;
                            for (const nJ of FJ(JJ, ZJ, cJ)) eJ.push(JJ.slice(sJ, nJ.index)), sJ = nJ.index + nJ[0].length;
                            return [...eJ, JJ.slice(sJ)]
                          }

                          function SJ(JJ, ZJ, cJ) {
                            var eJ;
                            return cJ + (ZJ.unicode && (null !== (eJ = JJ.codePointAt(cJ)) && void 0 !== eJ ? eJ : 0) > 65535 ? 2 : 1)
                          }
                        }, 5699: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            c: () => sJ,
                            f: () => xJ,
                            g: () => nJ,
                            k: () => WJ,
                            l: () => PJ,
                            n: () => gJ,
                            p: () => iJ,
                            q: () => hJ,
                            s: () => tJ,
                            t: () => RJ
                          });
                          var eJ = cJ(1693);
                          const sJ = 24e3,
                            nJ = "/docs/llms.txt",
                            WJ = `${eJ.e}${nJ}`,
                            PJ = "/llms.txt",
                            xJ = "/docs/llms-full.txt";

                          function FJ(JJ) {
                            return JJ || "index"
                          }

                          function iJ(JJ) {
                            return `/docs/${FJ(JJ)}.md`
                          }

                          function hJ(JJ, ZJ) {
                            return `/docs/${FJ(JJ)}/${ZJ+1}.md`
                          }
                          const SJ = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function RJ(JJ) {
                            const ZJ = SJ.exec(JJ);
                            return null === ZJ ? null : {
                              name: ZJ[1],
                              part: void 0 === ZJ[2] ? null : Number(ZJ[2])
                            }
                          }
                          const CJ = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function tJ(JJ) {
                            const ZJ = CJ.exec(JJ);
                            if (null === ZJ) return null;
                            const [, cJ = "", eJ] = ZJ;
                            return void 0 === eJ ? iJ(cJ) : hJ(cJ, Number(eJ) - 1)
                          }

                          function gJ(JJ) {
                            return `/docsHtml/${FJ(JJ)}.html`
                          }
                        }, 5719: (JJ, ZJ, cJ) => {
                          cJ.d(ZJ, {
                            c: () => sJ,
                            e: () => eJ,
                            g: () => nJ,
                            k: () => xJ,
                            o: () => WJ
                          });
                          const eJ = ["sine", "triangle", "square", "sawtooth"],
                            sJ = 55,
                            nJ = {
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

                          function WJ(JJ) {
                            return "string" !== typeof JJ ? JJ : Object.hasOwn(nJ, JJ) ? nJ[JJ] : null
                          }

                          function PJ(JJ, ZJ, cJ) {
                            return Math.min(cJ, Math.max(ZJ, JJ))
                          }

                          function xJ(JJ) {
                            const ZJ = PJ(JJ.durationMs, 10, 500),
                              cJ = PJ(JJ.attackMs, 0, ZJ),
                              {
                                intonation: sJ
                              } = JJ;
                            return {
                              waveform: eJ.includes(JJ.waveform) ? JJ.waveform : "sine",
                              pitchHz: PJ(JJ.pitchHz, 20, 4e3),
                              glideSemitones: PJ(JJ.glideSemitones, -24, 24),
                              durationMs: ZJ,
                              attackMs: cJ,
                              releaseMs: PJ(JJ.releaseMs, 0, ZJ - cJ),
                              lowpassHz: null === JJ.lowpassHz ? null : PJ(JJ.lowpassHz, 20, 2e4),
                              volume: PJ(JJ.volume, 0, 2),
                              intonation: {
                                variationSemitones: PJ(sJ.variationSemitones, 0, 6),
                                declineSemitones: PJ(sJ.declineSemitones, 0, 12),
                                questionRiseSemitones: PJ(sJ.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: PJ(sJ.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: PJ(JJ.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const JJ in modules) Object.freeze(modules[JJ]);