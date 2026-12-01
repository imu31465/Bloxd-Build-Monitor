export const id = 100;
export const ids = [100, 116];
export const modules = {
    5987: (ee, Me, Pe) => {
      Pe.d(Me, {
        b: () => Oe,
        c: () => Re
      });
      var Be = Pe(1251),
        fe = Pe.n(Be),
        Ee = Pe(59),
        Ne = Pe(1355),
        Qe = Pe(5994),
        Fe = Pe(2242),
        ge = Pe(3529),
        Ue = Pe(6e3),
        Ke = Pe(1456);
      const ke = new WeakMap;
      let ie = 0;

      function de(ee) {
        let Me = ke.get(ee);
        return void 0 === Me && (Me = ie++, ke.set(ee, Me)), Me
      }

      function me(ee) {
        let {
          piece: Me
        } = ee;
        return "space" === Me.kind ? (0, Ke.jsx)(Ke.Fragment, {
          children: Me.text
        }) : (0, Ke.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${Me.delayMs}ms`
          },
          children: (0, Ke.jsx)(Qe.b, {
            text: "icon" === Me.kind ? `[[${Me.icon}]]` : Me.text
          })
        })
      }

      function Oe(ee) {
        let {
          display: Me
        } = ee;
        const {
          selectedLanguage: Pe
        } = (0, Ne.A)(), Be = (0, Ee.useMemo)((() => (0, Ue.b)((0, Ue.e)(Me).plan.pieces)), [Me, Pe.code]);
        return (0, Ke.jsxs)("div", {
          className: fe()("Dialogue", {
            DialogueAnimateIn: !1 !== Me.animateIn
          }),
          children: [Me.speakerName && (0, Ke.jsx)(Fe.e, {
            text: Me.speakerName,
            className: "DialogueSpeaker"
          }), (0, Ke.jsx)("p", {
            className: "DialogueLine",
            children: Be.map(((ee, Me) => 1 === ee.length && "space" === ee[0].kind ? ee[0].text : (0, Ke.jsx)("span", {
              className: "DialogueGlue",
              children: ee.map(((ee, Me) => (0, Ke.jsx)(me, {
                piece: ee
              }, Me)))
            }, Me)))
          })]
        })
      }
      const Re = (0, Ee.memo)((function() {
        const ee = (0, ge.k)("dialogue");
        return (0, Ke.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: ee && (0, Ke.jsx)(Oe, {
            display: ee
          }, de(ee))
        })
      }))
    },
    5843: (ee, Me, Pe) => {
        Pe.r(Me), Pe.d(Me, {
          default: () => MN
        });
        var Be = Pe(59),
          fe = Pe(1251),
          Ee = Pe.n(fe),
          Ne = Pe(1778),
          Qe = Pe(1780),
          Fe = Pe(24),
          ge = Pe(80),
          Ue = Pe(5847),
          Ke = Pe(5856),
          ke = Pe(5864),
          ie = Pe(5289),
          de = Pe(1456);
        const me = "/textures/docs/icons";

        function Oe(ee) {
          let {
            name: Me,
            isTinted: Pe,
            className: Be,
            style: fe
          } = ee;
          const Ne = `${me}/${Me}.png`;
          return Pe ? (0, de.jsxs)("span", {
            className: Ee()("DocsPixelIcon", "Tinted", Be),
            "aria-hidden": "true",
            style: fe,
            children: [(0, de.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Ne}")`,
                WebkitMaskImage: `url("${Ne}")`
              }
            }), (0, de.jsx)("img", {
              src: Ne,
              alt: ""
            })]
          }) : (0, de.jsx)("img", {
            className: Ee()("DocsPixelIcon", Be),
            src: Ne,
            alt: "",
            "aria-hidden": "true",
            style: fe
          })
        }
        const Re = 1500;

        function ue() {
          const [ee, Me] = (0, Be.useState)(null);
          (0, Be.useEffect)((() => {
            if (null === ee) return;
            const Pe = setTimeout((() => {
              Me(null)
            }), Re);
            return () => {
              clearTimeout(Pe)
            }
          }), [ee]);
          return [ee, ee => {
            (0, ie.d)(ee).then((() => {
              Me({
                text: ee,
                failed: !1
              })
            }), (Pe => {
              console.error("Could not copy to the clipboard", Pe), Me({
                text: ee,
                failed: !0
              })
            }))
          }]
        }

        function Ze(ee) {
          let {
            text: Me,
            label: Pe,
            className: Be
          } = ee;
          const [fe, Ne] = ue(), Qe = !1 === (null === fe || void 0 === fe ? void 0 : fe.failed);
          return (0, de.jsxs)("button", {
            type: "button",
            className: Ee()("DocsCopyButton", Be, {
              Copied: Qe
            }),
            title: "Copy to clipboard",
            "aria-label": Pe ? void 0 : `Copy ${Me}`,
            onClick: ee => {
              ee.stopPropagation(), Ne(Me)
            },
            children: [(0, de.jsx)(Oe, {
              name: Qe ? "check" : "copy"
            }), Pe && (0, de.jsx)("span", {
              children: Qe ? "Copied" : null !== fe && void 0 !== fe && fe.failed ? "Copy failed" : Pe
            })]
          })
        }
        Ue.d.registerLanguage("javascript", Ke.b), Ue.d.registerLanguage("typescript", ke.c);
        const Se = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          re = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Ie = 24;

        function De(ee) {
          let {
            code: Me,
            lang: Pe,
            compact: fe = !1
          } = ee;
          const Ne = (0, Be.useMemo)((() => function(ee, Me) {
              const Pe = Se[Me];
              return Pe ? Ue.d.highlight(ee, {
                language: Pe
              }).value : ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Me, Pe)), [Me, Pe]),
            Qe = Me.split("\n").length,
            Fe = !fe && Qe > Ie + 6,
            [ge, Ke] = (0, Be.useState)(!1),
            ke = Se[Pe];
          return (0, de.jsxs)("div", {
            className: Ee()("DocsCodeBlock", {
              Compact: fe,
              Collapsed: Fe && !ge
            }),
            children: [!fe && (0, de.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, de.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: ke ? re[ke] : "Text"
              }), (0, de.jsx)(Ze, {
                text: Me,
                label: "Copy"
              })]
            }), (0, de.jsx)("pre", {
              children: (0, de.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Ne
                }
              })
            }), Fe && (0, de.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": ge,
              onClick: () => {
                Ke(!ge)
              },
              children: [(0, de.jsx)(Oe, {
                name: ge ? "chevron-up" : "chevron-down"
              }), ge ? "Show less" : `Show all ${Qe} lines`]
            })]
          })
        }
        var be = Pe(5895);
        var ve = Pe(5871);
        const ne = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Ae(ee) {
          const Me = new Map;
          let Pe, Be = [],
            fe = !1;
          const Ee = () => {
            Pe && Me.set(Pe.name, Pe.lines.join("\n").trimEnd())
          };
          for (const Ne of ee.split("\n")) {
            const ee = Ne.match(ne);
            fe || Ne.startsWith("/*") ? (fe || (Ee(), Pe = void 0), Be.push(Ne), fe = !Ne.includes("*/")) : ee ? (Ee(), Pe = {
              name: ee[1],
              lines: [...Be, Ne]
            }, Be = []) : Pe && (Ne.startsWith(" ") || Ne.startsWith("\t") || /^[}\])|]/.test(Ne)) ? Pe.lines.push(Ne) : Pe && "" !== Ne.trim() && (Ee(), Pe = void 0)
          }
          return Ee(), Me
        }

        function ae(ee) {
          return "methods" === ee || "callbacks" === ee || "settings" === ee
        }
        const oe = {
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
              setterSnippet: (ee, Me) => `api.setClientOption(playerId, "${ee}", ${Me})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ee, Me) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ee}", ${Me})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ee, Me) => `api.setMobSetting(mobId, "${ee}", ${Me})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ee, Me) => `api.setVehicleSetting(vehicleId, "${ee}", ${Me})`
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
          we = {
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

        function Je(ee) {
          return ee.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Xe(ee) {
          let Me = !1;
          return ee.split("\n").map((ee => (ee.startsWith("```") && (Me = !Me), !Me && /^#{3,} /.test(ee) ? ee.slice(1) : ee))).join("\n")
        }

        function le(ee) {
          return "readme" === ee ? "getting-started" : Je(ee)
        }
        const Ge = "## Glossary of Referenced Types";
        const Ve = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...ve.b.flatMap((ee => {
            const Me = {
              id: ee.id,
              slug: le(ee.id),
              title: ee.title,
              markdown: ee.content,
              ...oe[ee.id]
            };
            if ("readme" === ee.id) return function(ee) {
              const Me = ee.markdown.indexOf(Ge),
                Pe = ee.markdown.indexOf("\n```", Me),
                Be = ee.markdown.indexOf("\n```", Pe + 1);
              if (-1 === Me || -1 === Pe || -1 === Be) throw new Error(`Getting started has no "${Ge}" section with a code block`);
              const fe = ee.markdown.slice(Me + 31, Pe).trim(),
                Ee = [...Ae(ee.markdown.slice(ee.markdown.indexOf("\n", Pe + 1) + 1, Be))].map((ee => {
                  let [Me, Pe] = ee;
                  return `## ${Me}\n\n\`\`\`ts\n${Pe}\n\`\`\`\n`
                })),
                Ne = ee.markdown.slice(ee.markdown.indexOf("\n", Be + 1) + 1);
              return [{
                ...ee,
                markdown: `${ee.markdown.slice(0,Me)}${Ne}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${fe}\n\n${Ee.join("\n")}`
              }]
            }(Me);
            if ("howTo" === ee.id) {
              const {
                parent: ee,
                guides: Pe
              } = function(ee) {
                const [Me, ...Pe] = ee.markdown.split(/^(?=## )/m), Be = [Me], fe = [];
                for (const Ne of Pe) {
                  var Ee;
                  const Me = Ne.indexOf("\n"),
                    Pe = Ne.slice(3, Me).trim(),
                    Qe = Ne.slice(Me + 1);
                  if (!Qe.includes("```")) {
                    Be.push(Ne);
                    continue
                  }
                  const Fe = null !== (Ee = we[Pe]) && void 0 !== Ee ? Ee : {
                    icon: "lightbulb",
                    summary: `How to use ${Pe.toLowerCase()} in World Code.`
                  };
                  fe.push({
                    id: `${ee.id}${Pe.split(/[^A-Za-z0-9]+/).map((ee=>ee.charAt(0).toUpperCase()+ee.slice(1))).join("")}`,
                    slug: `${ee.slug}-${Je(Pe)}`,
                    title: Pe,
                    layout: "article",
                    sourceAnchor: (0, be.r)(Pe),
                    markdown: `# ${Pe}\n\n${Xe(Qe)}`,
                    ...Fe
                  })
                }
                return {
                  parent: {
                    ...ee,
                    markdown: Be.join(""),
                    childPageIds: fe.map((ee => ee.id))
                  },
                  guides: fe
                }
              }(Me);
              return [ee, ...Pe]
            }
            return [Me]
          }))],
          ye = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Ve.filter((ee => void 0 !== ee.sourceAnchor)).map((ee => ee.id))]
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

        function Le(ee) {
          return Ve.find((Me => Me.id === ee))
        }
        const Ce = new Map;

        function We(ee) {
          let Me = Ce.get(ee.id);
          return Me || (Me = (0, be.w)(ee.markdown, "changelog" === ee.layout ? 3 : 2), Ce.set(ee.id, Me)), Me
        }

        function Ye(ee, Me) {
          return We(ee).sections.some((ee => ee.heading.anchor === Me || ee.blocks.some((ee => "heading" === ee.kind && ee.anchor === Me))))
        }

        function Te(ee) {
          const [Me, ...Pe] = ee.replace(/^#/, "").split("-"), Be = Ve.find((ee => ee.id === Me));
          if (!Be) return null;
          const fe = Pe.length > 0 ? (0, be.r)(Pe.join("-")) : "";
          for (const Ne of null !== (Ee = Be.childPageIds) && void 0 !== Ee ? Ee : []) {
            var Ee;
            const ee = Le(Ne);
            if (ee.sourceAnchor === fe) return {
              page: ee,
              anchor: ""
            };
            if (Ye(ee, fe)) return {
              page: ee,
              anchor: fe
            }
          }
          return {
            page: Be,
            anchor: fe
          }
        }
        const xe = {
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

        function He(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Be = Me.slug ? `${ee}/${Me.slug}` : ee;
          return Pe ? `${Be}#${Pe}` : Be
        }
        var qe = Pe(5899);
        const ze = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          pe = new Set(["GameApi", "Console", "_TypeOf"]),
          ce = 4;

        function je(ee) {
          let Me = ee.length;
          for (; Me > 0 && "" === ee[Me - 1].trim();) Me--;
          return ee.slice(0, Me)
        }

        function se(ee) {
          var Me;
          const Pe = je(ee);
          if (null === (Me = Pe.at(-1)) || void 0 === Me || !Me.trimEnd().endsWith("*/")) return {
            lines: Pe,
            doc: ""
          };
          const Be = Pe.findLastIndex((ee => ee.startsWith("/**")));
          return -1 === Be ? {
            lines: Pe,
            doc: ""
          } : {
            lines: je(Pe.slice(0, Be)),
            doc: Pe.slice(Be).join("\n")
          }
        }

        function he(ee) {
          var Me;
          const Pe = ee.split("\n"),
            Be = Pe.flatMap(((ee, Me) => ze.test(ee) ? [Me] : []));
          let fe = se(Pe.slice(0, null !== (Me = Be[0]) && void 0 !== Me ? Me : Pe.length)).doc;
          return Be.map(((ee, Me) => {
            var Ee;
            const Ne = se(Pe.slice(ee, null !== (Ee = Be[Me + 1]) && void 0 !== Ee ? Ee : Pe.length)),
              Qe = {
                name: Pe[ee].match(ze)[1],
                doc: fe,
                lines: Ne.lines
              };
            return fe = Ne.doc, Qe
          }))
        }

        function te(ee) {
          var Me;
          const Pe = ee.match(/^readonly \[([\s\S]*)\]$/);
          return Pe ? null !== (Me = Pe[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Me ? Me : [] : null
        }

        function eM(ee) {
          if (!ee.startsWith("{") || !ee.endsWith("}")) return null;
          const Me = {
              keys: [],
              values: []
            },
            Pe = ee => {
              const Pe = ee.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Pe && (Me.keys.push(Pe[1].startsWith('"') ? Pe[1] : `"${Pe[1]}"`), Me.values.push(Pe[2].trim()))
            };
          let Be = 0,
            fe = "";
          for (const Ee of ee.slice(1, -1)) "{[(".includes(Ee) ? Be++ : "}])".includes(Ee) && Be--, ";" === Ee && 0 === Be ? (Pe(fe), fe = "") : fe += Ee;
          return Pe(fe), Me
        }

        function MM(ee) {
          return ee.length > ce ? `\n\t| ${ee.join("\n\t| ")}` : ee.join(" | ")
        }

        function PM(ee, Me) {
          const Pe = function(ee, Me) {
            return ee.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ee, Pe) => {
              var Be;
              const fe = null === (Be = Me.get(Pe)) || void 0 === Be ? void 0 : Be.object;
              return fe ? MM(fe.values) : ee
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ee, Pe) => {
              var Be, fe;
              const Ee = null === (Be = Me.get(Pe)) || void 0 === Be || null === (fe = Be.object) || void 0 === fe ? void 0 : fe.values.map(te);
              return null !== Ee && void 0 !== Ee && Ee.every((ee => null !== ee)) ? MM([...new Set(Ee.flat())]) : ee
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ee, Pe) => {
              var Be;
              const fe = null === (Be = Me.get(Pe)) || void 0 === Be ? void 0 : Be.members;
              return fe ? MM(fe) : ee
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ee, Pe) => {
              var Be;
              const fe = null === (Be = Me.get(Pe)) || void 0 === Be ? void 0 : Be.object;
              return fe ? MM(fe.keys) : ee
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ee, Pe) => {
              var Be, fe;
              return null !== (Be = null === (fe = Me.get(Pe)) || void 0 === fe ? void 0 : fe.text) && void 0 !== Be ? Be : ee
            }))
          }(ee.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Me);
          return [ee.doc, Pe].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function BM(ee) {
          const Me = he(ee),
            Pe = function(ee) {
              const Me = new Map,
                Pe = ee.find((ee => "_TypeOf" === ee.name));
              let Be = null;
              const fe = () => {
                if (Be) {
                  const ee = Be.lines.join("\n");
                  Me.set(Be.name, {
                    text: ee,
                    members: te(ee),
                    object: eM(ee)
                  })
                }
              };
              for (const Ee of Pe.lines.slice(1, -1)) {
                const ee = Ee.match(/^\t([\w$]+): (.+)$/);
                ee ? (fe(), Be = {
                  name: ee[1],
                  lines: [ee[2]]
                }) : Be && Be.lines.push(Ee.replace(/^\t/, ""))
              }
              return fe(), Me
            }(Me),
            Be = new Map;
          for (const fe of Me) pe.has(fe.name) || Be.has(fe.name) || Be.set(fe.name, PM(fe, Pe));
          return Be
        }
        let fM, EM, NM;

        function QM() {
          return EM ??= function(ee) {
            const Me = he(ee).find((ee => "GameApi" === ee.name)),
              Pe = new Map,
              Be = Me.lines;
            for (let Ee = 0; Ee < Be.length; Ee++) {
              var fe;
              if (!Be[Ee].trimStart().startsWith("/**")) continue;
              const ee = Ee;
              for (; Ee < Be.length && !Be[Ee].includes("*/");) Ee++;
              const Me = null === (fe = Be[Ee + 1]) || void 0 === fe ? void 0 : fe.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Me) continue;
              let Ne = null;
              const Qe = [];
              let Fe = "description",
                ge = !1;
              for (const Pe of Be.slice(ee, Ee + 1).join("\n").split("\n").map((ee => ee.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ee = Pe.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ee ? (Ne = ee[1].trim(), Fe = "deprecation") : Pe.startsWith("@") ? (Fe = "otherTag", ge = !0) : "" === Pe.trim() ? ge || (Fe = "description", Qe.push(Pe)) : "deprecation" !== Fe || /^[A-Z]/.test(Pe.trim()) ? "otherTag" !== Fe && (Fe = "description", Qe.push(Pe)) : Ne = `${Ne} ${Pe.trim()}`.trim()
              }
              Pe.set(Me[1], {
                deprecation: Ne,
                description: Qe.join("\n").trim()
              })
            }
            return Pe
          }(qe.default), EM
        }

        function FM() {
          if (!NM) {
            NM = new Map;
            for (const ee of Ve) {
              const Me = (0, be.t)(We(ee)).flatMap((ee => ee.blocks));
              for (const ee of (0, be.j)(Me))
                if ("ts" === ee.lang || "typescript" === ee.lang)
                  for (const [Me, Pe] of Ae(ee.code)) NM.set(Me, Pe)
            }
            for (const [ee, Me] of(fM ??= BM(qe.default), fM)) NM.has(ee) || NM.set(ee, Me)
          }
          return NM
        }
        const gM = {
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
        let UM;

        function KM() {
          if (!UM) {
            UM = new Map;
            for (const ee of Ve)
              if (ae(ee.layout))
                for (const Me of We(ee).sections) UM.has(Me.heading.text) || UM.set(Me.heading.text, {
                  pageId: ee.id,
                  anchor: Me.heading.anchor
                })
          }
          return UM
        }

        function kM(ee) {
          const Me = ee.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Me ? KM().get(Me[1]) : void 0
        }
        var iM = Pe(1449);
        const dM = (0, Be.createContext)("/docs"),
          mM = (0, Be.createContext)(null),
          OM = (0, Be.createContext)(!1),
          RM = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function uM(ee) {
          const Me = ee.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Me ? Me[1] : null
        }

        function ZM(ee) {
          let {
            colour: Me
          } = ee;
          return (0, de.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Me
            },
            "aria-hidden": "true"
          })
        }

        function SM(ee) {
          const Me = [];
          let Pe = 0;
          for (const Be of ee.matchAll(RM)) Me.push(ee.slice(Pe, Be.index), (0, de.jsx)(ZM, {
            colour: Be[0]
          }), Be[0]), Pe = Be.index + Be[0].length;
          return Me.push(ee.slice(Pe)), Me
        }

        function rM(ee) {
          let {
            href: Me,
            children: Pe
          } = ee;
          const fe = (0, Be.useContext)(dM);
          if (Me.startsWith("#")) {
            const ee = Te(Me);
            if (ee) return (0, de.jsx)(Ne.d, {
              to: He(fe, ee.page, ee.anchor),
              children: (0, de.jsx)(OM.Provider, {
                value: !0,
                children: Pe
              })
            })
          }
          return (0, de.jsx)("a", {
            href: Me,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, de.jsx)(OM.Provider, {
              value: !0,
              children: Pe
            })
          })
        }

        function IM(ee) {
          let {
            code: Me
          } = ee;
          const Pe = (0, Be.useContext)(dM);
          if ((0, Be.useContext)(OM)) return (0, de.jsx)("code", {
            className: "DocsInlineCode",
            children: Me
          });
          if (FM().has(Me)) return (0, de.jsx)(nM, {
            type: Me
          });
          const fe = kM(Me);
          if (fe) return (0, de.jsx)(Ne.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: He(Pe, Le(fe.pageId), fe.anchor),
            children: Me
          });
          const Ee = uM(Me);
          return (0, de.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Ee && (0, de.jsx)(ZM, {
              colour: Ee
            }), Me]
          })
        }

        function DM(ee) {
          let {
            text: Me
          } = ee;
          const Pe = [];
          let fe = 0;
          for (const Be of Me.matchAll(be.e)) {
            Be.index > fe && Pe.push(...SM(Me.slice(fe, Be.index)));
            const [, ee, Ee, Ne, Qe, Fe] = Be;
            ee ? Pe.push((0, de.jsx)(IM, {
              code: (0, be.l)(ee, Ee)
            })) : Ne ? Pe.push((0, de.jsx)("strong", {
              children: (0, de.jsx)(DM, {
                text: Ne
              })
            })) : Pe.push((0, de.jsx)(rM, {
              href: Fe,
              children: (0, de.jsx)(DM, {
                text: Qe
              })
            })), fe = Be.index + Be[0].length
          }
          return fe < Me.length && Pe.push(...SM(Me.slice(fe))), (0, de.jsx)(de.Fragment, {
            children: Pe.map(((ee, Me) => (0, de.jsx)(Be.Fragment, {
              children: ee
            }, Me)))
          })
        }
        const bM = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          vM = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function nM(ee) {
          let {
            type: Me
          } = ee;
          const Pe = FM(),
            fe = [];
          for (const Be of Me.trim().matchAll(bM)) {
            const [ee, Me, Ee, Ne, Qe] = Be;
            Me ? fe.push((0, de.jsx)("span", {
              className: "DocsTypeString",
              children: ee
            })) : Ee && Pe.has(Ee) ? fe.push((0, de.jsx)(wM, {
              name: Ee,
              definition: Pe.get(Ee)
            })) : Ee ? fe.push((0, de.jsx)("span", {
              className: vM.has(Ee) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ee
            })) : Ne ? fe.push((0, de.jsx)("span", {
              className: "DocsTypeNumber",
              children: ee
            })) : Qe ? fe.push(" ") : fe.push((0, de.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ee
            }))
          }
          return (0, de.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: fe.map(((ee, Me) => (0, de.jsx)(Be.Fragment, {
              children: ee
            }, Me)))
          })
        }
        const AM = 480,
          aM = 6;
        let oM = 0;

        function wM(ee) {
          let {
            name: Me,
            definition: Pe
          } = ee;
          const fe = (0, Be.useContext)(dM),
            Ee = gM[Me],
            Qe = (0, Be.useRef)(null),
            Fe = (0, Be.useRef)(null),
            Ue = (0, Be.useRef)(null),
            [Ke, ke] = (0, Be.useState)(!1),
            [ie, me] = (0, Be.useState)(null),
            Re = (0, Be.useRef)(),
            ue = (0, Be.useContext)(mM),
            [Ze] = (0, Be.useState)((() => "DocsTypePopover-" + oM++)),
            Se = () => {
              clearTimeout(Re.current), ke(!0)
            },
            re = () => {
              clearTimeout(Re.current), Re.current = setTimeout((() => {
                ke(!1)
              }), 120)
            };
          return (0, Be.useEffect)((() => {
            if (!Ke) return;
            const ee = ee => {
              if ("Escape" === ee.key) {
                var Me, Pe;
                if (null !== (Me = Fe.current) && void 0 !== Me && Me.contains(document.activeElement)) null === (Pe = Qe.current) || void 0 === Pe || Pe.focus();
                ke(!1)
              }
            };
            return document.addEventListener("keydown", ee), () => {
              document.removeEventListener("keydown", ee)
            }
          }), [Ke]), (0, Be.useEffect)((() => () => {
            clearTimeout(Re.current)
          }), []), (0, Be.useLayoutEffect)((() => {
            if (!Ke || !Qe.current || !Fe.current) return void me(null);
            const ee = Qe.current.getBoundingClientRect(),
              Me = Fe.current.offsetHeight,
              Pe = Math.min(AM, window.innerWidth - 32),
              Be = Math.min(Math.max(16, ee.left), window.innerWidth - Pe - 16),
              fe = ee.bottom + aM + Me < window.innerHeight;
            me({
              left: Be,
              top: fe ? ee.bottom + aM : Math.max(16, ee.top - aM - Me)
            })
          }), [Ke]), (0, de.jsxs)(de.Fragment, {
            children: [(0, de.jsx)("button", {
              type: "button",
              ref: Qe,
              className: "DocsTypeLink",
              "aria-expanded": Ke,
              "aria-describedby": Ke ? Ze : void 0,
              onMouseEnter: Se,
              onMouseLeave: re,
              onFocus: Se,
              onBlur: re,
              onKeyDown: ee => {
                "Tab" === ee.key && !ee.shiftKey && Ue.current && (ee.preventDefault(), Ue.current.focus())
              },
              onClick: Se,
              children: Me
            }), Ke && (0, ge.createPortal)((0, de.jsxs)("span", {
              ref: Fe,
              id: Ze,
              className: "DocsTypePopover",
              role: "tooltip",
              style: ie ? {
                left: ie.left,
                top: ie.top,
                maxWidth: AM
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Se,
              onMouseLeave: re,
              onFocus: Se,
              onBlur: re,
              children: [(0, de.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, de.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Me
                }), Ee && (0, de.jsxs)(Ne.d, {
                  ref: Ue,
                  className: "DocsTypePopoverLink",
                  to: He(fe, Le(Ee)),
                  onClick: () => {
                    ke(!1)
                  },
                  onKeyDown: ee => {
                    if ("Tab" === ee.key) {
                      var Me;
                      if (ee.preventDefault(), ee.shiftKey || !Qe.current || ! function(ee, Me) {
                          const Pe = [...document.querySelectorAll(iM.c)],
                            Be = Pe.slice(Pe.indexOf(ee) + 1).find((ee => ee.getClientRects().length > 0 && !(null !== Me && void 0 !== Me && Me.contains(ee))));
                          return null === Be || void 0 === Be || Be.focus(), void 0 !== Be
                        }(Qe.current, Fe.current)) null === (Me = Qe.current) || void 0 === Me || Me.focus();
                      ee.shiftKey || ke(!1)
                    }
                  },
                  children: [Le(Ee).title, (0, de.jsx)(Oe, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, de.jsx)(De, {
                lang: "ts",
                code: Pe,
                compact: !0
              })]
            }), null !== ue && void 0 !== ue ? ue : document.body)]
          })
        }
        var JM = Pe(219),
          XM = Pe(5906),
          lM = Pe(5919),
          GM = Pe(5928);
        const VM = {
          progressBar: {
            IB: 30,
            DB: .075,
            bB: 5,
            vB: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            nB: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            aB: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            oB: !0,
            scale: 3,
            rotation: 15,
            wB: !1
          },
          gravityBar: {
            IB: 30,
            XB: .25,
            lB: 3,
            GB: .8,
            gravity: 1,
            VB: 1.5,
            yB: 8,
            LB: 4,
            vB: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            WB: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            TB: 5,
            xB: 1200,
            HB: .15,
            qB: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var yM = Pe(340),
          LM = Pe(2341);

        function CM(ee) {
          return ee.startsWith("fa-")
        }
        const WM = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          YM = {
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

        function TM(ee) {
          return "string" === typeof ee ? "text" : "entityName" in ee || "translationKey" in ee ? "other" : (0, yM.Qb)(ee) ? "progressBar" : (0, yM.Nb)(ee) ? "keyBinding" : "icon" in ee ? "icon" : "str" in ee && "string" === typeof ee.str ? "text" : "other"
        }
        const xM = [{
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
          HM = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...xM],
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
                options: LM.o
              },
              isRequired: !0
            }, ...xM],
            other: []
          };

        function qM(ee) {
          return "string" === typeof ee ? {
            str: ee
          } : ee
        }

        function zM(ee, Me) {
          let Pe = qM(ee);
          for (const Be of Me) Pe = Pe && "object" === typeof Pe ? Pe[Be] : void 0;
          return Pe
        }

        function pM(ee, Me, Pe) {
          const Be = (ee, fe) => {
            var Ee;
            const Ne = Me[fe],
              Qe = {
                ...ee
              };
            if (fe === Me.length - 1) return void 0 === Pe ? delete Qe[Ne] : Qe[Ne] = Pe, Qe;
            const Fe = Be(null !== (Ee = ee[Ne]) && void 0 !== Ee ? Ee : {}, fe + 1);
            return 0 === Object.keys(Fe).length ? delete Qe[Ne] : Qe[Ne] = Fe, Qe
          };
          return function(ee) {
            const Me = Object.keys(ee);
            return "string" === typeof ee.str && 1 === Me.length ? ee.str : ee
          }(Be(qM(ee), 0))
        }

        function cM(ee, Me) {
          const Pe = TM(ee),
            Be = HM[Pe].find((ee => ee.path.join(".") === Me.join("."))),
            fe = null !== Be && void 0 !== Be && Be.isRequired && "other" !== Pe ? zM(YM[Pe], Me) : void 0;
          return pM(ee, Me, fe)
        }

        function jM(ee) {
          switch (TM(ee)) {
            case "text":
              return String(zM(ee, ["str"]));
            case "icon":
              return String(zM(ee, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(zM(ee,["progress"])))}%`;
            case "keyBinding":
              return String(zM(ee, ["action"]));
            case "other":
              return JSON.stringify(ee)
          }
        }
        const sM = /^[A-Za-z_$][\w$]*$/;

        function hM(ee) {
          if (Array.isArray(ee)) return `[${ee.map(hM).join(", ")}]`;
          if (ee && "object" === typeof ee) {
            const Me = Object.entries(ee).map((ee => {
              let [Me, Pe] = ee;
              return `${sM.test(Me)?Me:JSON.stringify(Me)}: ${hM(Pe)}`
            }));
            return 0 === Me.length ? "{}" : `{ ${Me.join(", ")} }`
          }
          return JSON.stringify(ee)
        }

        function tM(ee) {
          const Me = ee.map(hM),
            Pe = `[${Me.join(", ")}]`;
          return Pe.length <= 60 ? Pe : `[\n${Me.map((ee=>`    ${ee},`)).join("\n")}\n]`
        }
        const eP = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function MP(ee) {
          let Me = "";
          for (let fe = 0; fe < ee.length; fe++) {
            const Ee = ee[fe];
            if ("\\" === Ee) {
              var Pe;
              const Be = null !== (Pe = ee[fe + 1]) && void 0 !== Pe ? Pe : "";
              Me += "'" === Be ? "'" : Ee + Be, fe++
            } else if ('"' === Ee) Me += '\\"';
            else {
              var Be;
              Me += null !== (Be = eP[Ee]) && void 0 !== Be ? Be : Ee
            }
          }
          return `"${Me}"`
        }

        function PP(ee) {
          if ("string" === typeof ee) return !0;
          if (!ee || "object" !== typeof ee || Array.isArray(ee)) return !1;
          const Me = ee;
          return "ProgressBar" === Me.type ? "number" === typeof Me.progress : "StyledKeyBinding" === Me.type ? LM.o.includes(Me.action) : "string" === typeof Me.icon || "string" === typeof Me.str || "string" === typeof Me.entityName || "string" === typeof Me.translationKey
        }

        function BP(ee) {
          let Me;
          try {
            Me = function(ee) {
              let Me = "",
                Pe = "",
                Be = 0;
              const fe = () => {
                Me += Pe.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Pe = ""
              };
              for (; Be < ee.length;) {
                const Ee = ee.slice(Be).search(/["'`]|\/\//);
                if (-1 === Ee) {
                  Pe += ee.slice(Be);
                  break
                }
                Pe += ee.slice(Be, Be + Ee);
                const Ne = Be + Ee,
                  Qe = ee[Ne];
                if ("/" === Qe) {
                  const Me = ee.indexOf("\n", Ne);
                  Be = -1 === Me ? ee.length : Me;
                  continue
                }
                if (fe(), "`" === Qe) throw new Error("Use quotes rather than template strings.");
                let Fe = Ne + 1;
                for (; Fe < ee.length && ee[Fe] !== Qe;) Fe += "\\" === ee[Fe] ? 2 : 1;
                if (Fe >= ee.length) throw new Error("A string is missing its closing quote.");
                const ge = ee.slice(Ne + 1, Fe);
                Me += MP(ge), Be = Fe + 1
              }
              return fe(), JSON.parse(Me)
            }(ee.trim())
          } catch (Be) {
            return {
              parts: null,
              error: Be instanceof SyntaxError ? "This isn't a valid array yet." : Be.message
            }
          }
          if (!Array.isArray(Me)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Pe = Me.findIndex((ee => !PP(ee)));
          return -1 !== Pe ? {
            parts: null,
            error: `Part ${Pe+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Me,
            error: null
          }
        }
        const fP = 1 / JM.e.clientTicksPerSecond,
          EP = 700,
          NP = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          QP = {
            progressBar: VM.progressBar.nB,
            timedClick: VM.timedClick.icon,
            gravityBar: VM.gravityBar.icon,
            precisionBar: VM.precisionBar.icon,
            rhythmClick: VM.rhythmClick.icon
          };

        function FP(ee) {
          let {
            type: Me
          } = ee;
          const [Pe, fe] = (0, Be.useState)("ready"), [Ne, Qe] = (0, Be.useState)(1), [Fe, ge] = (0, Be.useState)(!0), Ue = (0, Be.useRef)(null), Ke = (0, Be.useRef)(null), ke = (0, Be.useRef)(null), ie = (0, Be.useRef)(new Set), me = (0, Be.useRef)(!1), Re = QP[Me], ue = (0, Be.useMemo)((() => ({
            getState: () => {
              var ee, Me;
              return null !== (ee = null === (Me = ke.current) || void 0 === Me ? void 0 : Me.getState()) && void 0 !== ee ? ee : NP
            },
            onFrame: ee => (ie.current.add(ee), () => {
              ie.current.delete(ee)
            })
          })), []);
          (0, Be.useEffect)((() => {
            const ee = Ue.current,
              Me = Ke.current;
            if (!ee || !Me) return;
            const Pe = new ResizeObserver((() => {
              Qe(ee.clientWidth / Math.max(1, Me.offsetWidth))
            }));
            return Pe.observe(ee), () => {
              Pe.disconnect()
            }
          }), []), (0, Be.useEffect)((() => {
            var ee;
            if ("playing" !== Pe) return;
            let Be = !1;
            const Ee = new GM.h[Me](VM[Me], (ee => {
              Be = !0, ge(!1), fe(ee ? "succeeded" : "failed")
            }), (() => {}));
            ke.current = Ee;
            let Ne = 0,
              Qe = performance.now(),
              Fe = requestAnimationFrame((function ee(Me) {
                for (Ne += Math.min(.25, (Me - Qe) / 1e3), Qe = Me; Ne >= fP && !Be;) Ne -= fP, Ee.handleTick(fP);
                for (const Pe of ie.current) Pe();
                Be || (Fe = requestAnimationFrame(ee))
              }));
            return null === (ee = Ue.current) || void 0 === ee || ee.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Fe), Ee.tearDown(), ke.current = null, me.current = !1
            }
          }), [Pe, Me]), (0, Be.useEffect)((() => {
            if (Fe) return;
            const ee = setTimeout((() => {
              ge(!0)
            }), EP);
            return () => {
              clearTimeout(ee)
            }
          }), [Fe]);
          const Ze = ee => {
            var Me;
            "playing" === Pe && me.current !== ee && (me.current = ee, null === (Me = ke.current) || void 0 === Me || Me.handleMouseInput(ee))
          };
          return (0, de.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, de.jsxs)("div", {
              ref: Ue,
              className: Ee()("DocsQteStage", {
                Playing: "playing" === Pe
              }),
              tabIndex: "playing" === Pe ? 0 : -1,
              role: "playing" === Pe ? "button" : void 0,
              "aria-label": "playing" === Pe ? `${Me} quick time event: click or press Space` : void 0,
              onPointerDown: ee => {
                0 === ee.button && Ze(!0)
              },
              onPointerUp: () => {
                Ze(!1)
              },
              onPointerLeave: () => {
                Ze(!1)
              },
              onPointerCancel: () => {
                Ze(!1)
              },
              onKeyDown: ee => {
                "playing" !== Pe || " " !== ee.key && "Enter" !== ee.key || (ee.preventDefault(), Ze(!0))
              },
              onKeyUp: ee => {
                "playing" !== Pe || " " !== ee.key && "Enter" !== ee.key || Ze(!1)
              },
              children: [(0, de.jsx)("div", {
                ref: Ke,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Ne})`
                },
                children: "playing" === Pe && (0, de.jsx)(lM.c.Provider, {
                  value: ue,
                  children: (0, de.jsx)(XM.d, {
                    qte: {
                      type: Me,
                      parameters: VM[Me]
                    }
                  })
                })
              }), "playing" !== Pe && (0, de.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Pe && (0, de.jsxs)("div", {
                  className: Ee()("DocsQteResult", "succeeded" === Pe ? "Succeeded" : "Failed"),
                  children: [(0, de.jsx)(Oe, {
                    name: "succeeded" === Pe ? "check" : "cross",
                    isTinted: !0
                  }), (0, de.jsx)("span", {
                    children: "succeeded" === Pe ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, de.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Fe,
                  onClick: () => {
                    fe("playing")
                  },
                  children: [(0, de.jsx)(Oe, {
                    name: "ready" === Pe ? "play" : "replay"
                  }), (0, de.jsx)("span", {
                    children: "ready" === Pe ? `Try ${Me}` : "Play again"
                  })]
                })]
              })]
            }), Re && !CM(Re) && (0, de.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, de.jsx)("code", {
                children: Re
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function gP(ee) {
          let {
            level: Me,
            text: Pe,
            anchor: Be,
            className: fe
          } = ee;
          const Ne = `h${Math.min(Me,6)}`;
          return (0, de.jsxs)(Ne, {
                id: Be,
                className: Ee()("DocsHeading", fe),
                children: [(0, de.jsx)(DM, {
                      text: Pe
                    }), (0, de.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Be}`,
                        "aria-label": `Link to ${Pe.replace(/`/g,"")}`,children:"#"})]})}function UP(ee){let{items:Me,ordered:Pe}=ee;const Be=Pe?"ol":"ul";return(0,de.jsx)(Be,{className:"DocsList",children:Me.map(((ee,Me)=>(0,de.jsxs)("li",{children:[(0,de.jsx)(DM,{text:ee.text}),ee.children.length>0&&(0,de.jsx)(UP,{items:ee.children,ordered:Pe})]},Me)))})}function KP(ee){const Me=ee[0],Pe="paragraph"===(null===Me||void 0===Me?void 0:Me.kind)?Me.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Pe)?"warning":/^\*\*(tip|prefer)/.test(Pe)?"tip":"note"}function kP(ee){let{block:Me}=ee;switch(Me.kind){case"heading":return(0,de.jsx)(gP,{level:Me.level,text:Me.text,anchor:Me.anchor});case"paragraph":return(0,de.jsx)("p",{children:(0,de.jsx)(DM,{text:Me.text})});case"code":{const ee="ts"===Me.lang?function(ee){const Me=ee.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Me&&Object.hasOwn(VM,Me[1])?Me[1]:null}(Me.code):null;return(0,de.jsxs)(de.Fragment,{children:[(0,de.jsx)(De,{code:Me.code,lang:Me.lang}),ee&&(0,de.jsx)(FP,{type:ee})]})}case"table":return(0,de.jsx)("div",{className:"DocsTableScroll",children:(0,de.jsxs)("table",{className:"DocsTable",children:[(0,de.jsx)("thead",{children:(0,de.jsx)("tr",{children:Me.header.map(((ee,Me)=>(0,de.jsx)("th",{children:(0,de.jsx)(DM,{text:ee})},Me)))})}),(0,de.jsx)("tbody",{children:Me.rows.map(((ee,Me)=>(0,de.jsx)("tr",{children:ee.map(((ee,Me)=>(0,de.jsx)("td",{children:(0,de.jsx)(DM,{text:ee})},Me)))},Me)))})]})});case"list":return(0,de.jsx)(UP,{items:Me.items,ordered:Me.ordered});case"quote":return(0,de.jsx)("aside",{className:Ee()("DocsCallout",KP(Me.blocks)),children:(0,de.jsx)(iP,{blocks:Me.blocks})});case"rule":return(0,de.jsx)("hr",{className:"DocsRule"})}}function iP(ee){let{blocks:Me}=ee;return(0,de.jsx)(de.Fragment,{children:Me.map(((ee,Me)=>(0,de.jsx)(kP,{block:ee},Me)))})}var dP=Pe(5878),mP=Pe(5887);function OP(ee){return"blocks"===ee||"items"===ee}const RP=new Map;function uP(ee){let Me=RP.get(ee);return Me||(Me=function(ee){const Me={entries:[],legend:[],notes:[],examples:[]};let Pe=!1;for(const Ee of ee.split(/\r?\n/).slice(1)){if(Ee.startsWith("#")){const ee=Ee.replace(/^# ?/,""),Be=ee.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Be?Me.legend.push({code:Be[1],meaning:Be[2],usage:Be[3].trim()}):/^Examples:/.test(ee.trim())?Pe=!0:Pe&&ee.trim()?Me.examples.push(ee.trim()):ee.trim()&&!/^\s/.test(ee)&&Me.notes.push(ee.trim());continue}const ee=Ee.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Be,fe;ee&&Me.entries.push({name:ee[1],variants:null!==(Be=null===(fe=ee[2])||void 0===fe?void 0:fe.split(","))&&void 0!==Be?Be:[]})}return Me}("blocks"===ee?dP:mP),RP.set(ee,Me)),Me}function ZP(ee){let{className:Me,value:Pe,placeholder:Be,label:fe,onChange:Ee,count:Ne,children:Qe}=ee;return(0,de.jsxs)("div",{className:Me,children:[(0,de.jsx)(Oe,{name:"magnifying-glass"}),(0,de.jsx)("input",{type:"search",value:Pe,placeholder:Be,"aria-label":fe,onChange:ee=>{Ee(ee.target.value)}}),Qe,Ne&&(0,de.jsxs)("span",{className:"DocsFilterCount",children:[Ne.visible," of ",Ne.total]})]})}var SP=Pe(1585);function rP(ee){const Me=ee.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Me?Me[2]:null}function IP(ee){return"paragraph"===ee.kind&&""===ee.text.trim()}function DP(ee){const Me={name:ee.heading.text,description:[],params:[],returns:null};let Pe="description";for(const fe of ee.blocks)if(!IP(fe))if("heading"===fe.kind&&/^Parameters:?$/.test(fe.text))Pe="params";else if("heading"===fe.kind&&/^Returns:?$/.test(fe.text))Pe="returns",Me.returns={type:"",description:[]};else if("params"!==Pe||"table"!==fe.kind){if("returns"===Pe&&"paragraph"===fe.kind&&""===Me.returns.type){const ee=rP(fe.text);if(null!==ee){Me.returns.type=ee.replaceAll("\\|","|");continue}}"returns"===Pe?Me.returns.description.push(fe):Me.description.push(fe)}else for(const[ee,Pe,Ee]of fe.rows){var Be;Me.params.push({name:ee,type:null!==(Be=rP(Pe))&&void 0!==Be?Be:Pe,description:null!==Ee&&void 0!==Ee?Ee:""})}return Me}const bP=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function vP(ee){return ee.filter((ee=>!IP(ee)))}const nP=/^[\w][\w .'&!:()-]*$/,AP=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function aP(ee){var Me;if("code"===ee.kind&&"text"===ee.lang){const Me=ee.code.split("\n").map((ee=>ee.trim())).filter(Boolean);return Me.length>0&&Me.every((ee=>nP.test(ee)))?Me.map((ee=>({name:ee}))):null}return"paragraph"===ee.kind&&AP.test(ee.text.trim())?[...ee.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ee => ee[1].split(/,\s*/).map((ee => ({
                              name: ee.trim()
                            }))))): "table" === ee.kind && null !== (Me = ee.header[0]) && void 0 !== Me && Me.startsWith("Song") ? ee.rows.map((ee => {
                              let [Me, Pe] = ee;
                              return {
                                name: Me.replace(/`/g, ""),
                                caption: Pe
                              }
                            })) : null
                          }

                          function oP(ee) {
                            const Me = [];
                            for (const Pe of ee) {
                              const ee = aP(Pe),
                                Be = Me.at(-1),
                                fe = "table" === Pe.kind;
                              ee ? "names" === (null === Be || void 0 === Be ? void 0 : Be.kind) && Be.isSongs === fe ? Be.names.push(...ee) : Me.push({
                                kind: "names",
                                names: ee,
                                isSongs: fe
                              }) : Me.push({
                                kind: "block",
                                block: Pe
                              })
                            }
                            return Me
                          }
                          const wP = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function JP(ee, Me) {
                            return `${wP[ee]}-${(0,be.r)(Me)}`
                          }
                          const XP = new WeakMap;

                          function lP(ee, Me, Pe) {
                            let Be = XP.get(Me);
                            if (!Be) {
                              Be = new Map;
                              const Pe = new Set;
                              for (const fe of (0, be.t)(Me)) {
                                const Me = oP(vP(fe.blocks)).map((Me => {
                                  if ("block" === Me.kind) return Me;
                                  return {
                                    kind: "names",
                                    names: Me.names.map((Me => {
                                      var Be, Ee;
                                      const Ne = JP(ee, Me.name);
                                      let Qe = Ne;
                                      for (let ee = 2; Pe.has(Qe); ee++) Qe = `${Ne}-${ee}`;
                                      return Pe.add(Qe), {
                                        ...Me,
                                        anchor: Qe,
                                        heading: null !== (Be = null === (Ee = fe.heading) || void 0 === Ee ? void 0 : Ee.text) && void 0 !== Be ? Be : ""
                                      }
                                    })),
                                    isSongs: Me.isSongs
                                  }
                                }));
                                Be.set(fe.blocks, Me)
                              }
                              XP.set(Me, Be)
                            }
                            const fe = Be.get(Pe);
                            if (!fe) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return fe
                          }
                          const GP = "/textures/docs/skinPreviews",
                            VP = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var yP = Pe(3118),
                            LP = Pe(3133);

                          function CP(ee) {
                            return Object.hasOwn(yP.h, ee) ? yP.h[ee] : null
                          }
                          const WP = {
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
                            blendMode: LP.g.Standard
                          };

                          function YP(ee, Me, Pe) {
                            return Me + (Pe - Me) * ee()
                          }

                          function TP(ee, Me, Pe) {
                            return ee + (Me - ee) * Pe
                          }

                          function xP(ee) {
                            return ee.length > 0 && "timeFraction" in ee[0]
                          }

                          function HP(ee, Me) {
                            if (0 === ee.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!xP(ee.colorGradients)) {
                              const Pe = ee.colorGradients,
                                {
                                  color: Be
                                } = Pe[Math.floor(Me() * Pe.length) % Pe.length];
                              return [{
                                at: 0,
                                colour: [Be[0] / 255, Be[1] / 255, Be[2] / 255, 1]
                              }]
                            }
                            return [...ee.colorGradients].sort(((ee, Me) => ee.timeFraction - Me.timeFraction)).map((ee => {
                              var Pe, Be, fe;
                              const Ee = ee.minColor,
                                Ne = null !== (Pe = ee.maxColor) && void 0 !== Pe ? Pe : Ee,
                                Qe = Me(),
                                Fe = [TP(Ee[0], Ne[0], Qe) / 255, TP(Ee[1], Ne[1], Qe) / 255, TP(Ee[2], Ne[2], Qe) / 255, TP(null !== (Be = Ee[3]) && void 0 !== Be ? Be : 1, null !== (fe = Ne[3]) && void 0 !== fe ? fe : 1, Qe)];
                              return {
                                at: ee.timeFraction,
                                colour: Fe
                              }
                            }))
                          }

                          function qP(ee, Me, Pe, Be) {
                            const fe = YP(Be, ee.minEmitPower, ee.maxEmitPower),
                              Ee = Me => YP(Be, Math.min(ee.dir1[Me], ee.dir2[Me]), Math.max(ee.dir1[Me], ee.dir2[Me])) * fe,
                              Ne = [...ee.velocityGradients].sort(((ee, Me) => ee.timeFraction - Me.timeFraction)).map((ee => ({
                                at: ee.timeFraction,
                                factor: YP(Be, ee.factor, ee.factor2)
                              })));
                            return {
                              pos: [YP(Be, Me[0], Pe[0]), YP(Be, Me[1], Pe[1]), YP(Be, Me[2], Pe[2])],
                              dir: [Ee(0), Ee(1), Ee(2)],
                              age: 0,
                              life: YP(Be, ee.minLifeTime, ee.maxLifeTime),
                              size: YP(Be, ee.minSize, ee.maxSize),
                              colours: HP(ee, Be),
                              velocityFactors: Ne
                            }
                          }

                          function zP(ee, Me, Pe, Be) {
                            if (Me < ee[0].at) return Pe(Math.min(1, ee.length - 1));
                            for (let fe = 0; fe < ee.length - 1; fe++)
                              if (Me <= ee[fe + 1].at) {
                                const Ee = ee[fe + 1].at - ee[fe].at;
                                return Be(Pe(fe), Pe(fe + 1), Ee > 0 ? (Me - ee[fe].at) / Ee : 1)
                              } return Pe(ee.length - 1)
                          }

                          function pP(ee) {
                            return zP(ee.colours, ee.age / ee.life, (Me => ee.colours[Me].colour), ((ee, Me, Pe) => [TP(ee[0], Me[0], Pe), TP(ee[1], Me[1], Pe), TP(ee[2], Me[2], Pe), TP(ee[3], Me[3], Pe)]))
                          }

                          function cP(ee, Me, Pe) {
                            if (ee.age += Pe, ee.age >= ee.life) return !1;
                            const Be = function(ee) {
                              return 0 === ee.velocityFactors.length ? 1 : zP(ee.velocityFactors, ee.age / ee.life, (Me => ee.velocityFactors[Me].factor), TP)
                            }(ee) * Pe;
                            for (let Ee = 0; Ee < 3; Ee++) {
                              var fe;
                              ee.pos[Ee] += ee.dir[Ee] * Be, ee.dir[Ee] += (null !== (fe = Me[Ee]) && void 0 !== fe ? fe : 0) * Pe
                            }
                            return !0
                          }

                          function jP(ee) {
                            return String(Math.round(1e6 * ee) / 1e6)
                          }

                          function sP(ee) {
                            return `[${ee.map(jP).join(", ")}]`
                          }

                          function hP(ee, Me) {
                            const Pe = `${Me}    `;
                            return `[\n${(xP(ee)?ee.map((ee=>{const Me=[`${Pe}    timeFraction: ${jP(ee.timeFraction)},`,`${Pe}    minColor: ${sP(ee.minColor)},`];return ee.maxColor&&Me.push(`${Pe}    maxColor: ${sP(ee.maxColor)},`),`${Pe}{\n${Me.join("\n")}\n${Pe}},`})):ee.map((ee=>`
                            $ {
                              Pe
                            } {
                              color: $ {
                                sP(ee.color)
                              }
                            }, `))).join("\n")}\n${Me}]`
                          }
                          const tP = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            eB = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const MB = .6;

                          function PB(ee, Me) {
                            return `${Me?"song":"sound"}:${ee}`
                          }
                          let BB = {
                              track: null,
                              volume: MB
                            },
                            fB = null,
                            EB = 0,
                            NB = 0;
                          const QB = new Set;

                          function FB(ee) {
                            BB = {
                              ...BB,
                              ...ee
                            }, QB.forEach((ee => {
                              ee()
                            }))
                          }

                          function gB(ee) {
                            BB.track && FB({
                              track: {
                                ...BB.track,
                                ...ee
                              }
                            })
                          }

                          function UB(ee) {
                            const [Me, Pe] = (0, Be.useState)((() => ee(BB))), fe = (0, Be.useRef)(ee);
                            return fe.current = ee, (0, Be.useEffect)((() => {
                              const ee = () => {
                                Pe((() => fe.current(BB)))
                              };
                              return QB.add(ee), ee(), () => {
                                QB.delete(ee)
                              }
                            }), []), Me
                          }

                          function KB() {
                            EB++;
                            const ee = fB;
                            fB = null, null === ee || void 0 === ee || ee.stop()
                          }

                          function kB(ee, Me) {
                            let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            KB();
                            const fe = EB,
                              {
                                track: Ee
                              } = BB,
                              Ne = Ee && Ee.name === ee && Ee.isSong === Me ? Ee.duration : 0;
                            NB = Be, FB({
                              track: {
                                name: ee,
                                isSong: Me,
                                status: "loading",
                                duration: Ne
                              }
                            }), Promise.all([Pe.e(267), Pe.e(297)]).then((() => Pe(42832))).then((Pe => {
                              let {
                                playDocsSound: Ee
                              } = Pe;
                              fe === EB && (fB = Ee(ee, Me, BB.volume, Be, {
                                onPlay: ee => {
                                  fe === EB && gB({
                                    status: "playing",
                                    duration: ee
                                  })
                                },
                                onEnd: ee => {
                                  var Me, Pe;
                                  fe === EB && (fB = null, ee ? FB({
                                    track: null
                                  }) : (NB = null !== (Me = null === (Pe = BB.track) || void 0 === Pe ? void 0 : Pe.duration) && void 0 !== Me ? Me : 0, gB({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Me => {
                              console.error(`Could not play docs sound ${ee}`, Me), fe === EB && FB({
                                track: null
                              })
                            }))
                          }

                          function iB() {
                            const {
                              track: ee
                            } = BB;
                            if (!ee) return;
                            if ("playing" === ee.status && fB) return NB = fB.pI(), fB.pause(), void gB({
                              status: "paused"
                            });
                            if ("loading" === ee.status) return KB(), void gB({
                              status: "paused"
                            });
                            if (fB) return void fB.resume();
                            const Me = ee.duration > 0 && NB >= ee.duration - .05;
                            kB(ee.name, ee.isSong, Me ? 0 : NB)
                          }

                          function dB() {
                            var ee;
                            return fB && "playing" === (null === (ee = BB.track) || void 0 === ee ? void 0 : ee.status) ? fB.pI() : NB
                          }

                          function mB(ee) {
                            var Me;
                            null === (Me = fB) || void 0 === Me || Me.setVolume(ee), FB({
                              volume: ee
                            })
                          }

                          function OB() {
                            KB(), NB = 0, FB({
                              track: null
                            })
                          }
                          const RB = (0, Be.createContext)(null);
                          let uB = null;

                          function ZB() {
                            const [ee, Me] = (0, Be.useState)(null);
                            return (0, Be.useEffect)((() => {
                              let ee = !1;
                              return uB ??= Promise.all([Pe.e(89), Pe.e(93), Pe.e(90), Pe.e(91), Pe.e(92), Pe.e(219), Pe.e(38), Pe.e(272)]).then((() => Pe(42825))), uB.then((Pe => {
                                ee || Me(Pe)
                              }), (ee => {
                                console.error("Could not load the docs gallery's textures", ee), uB = null
                              })), () => {
                                ee = !0
                              }
                            }), []), ee
                          }
                          const SB = 24,
                            rB = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function IB(ee, Me) {
                            const Pe = "skins" === ee ? function(ee, Me) {
                              const Pe = VP.find((Me => ee.startsWith(Me.heading)));
                              return Pe ? function(ee, Me) {
                                return `${ee}-${Me}`
                              }(Pe.prefix, Me) : null
                            }(Me.heading, Me.name) : null;
                            return null === Pe ? null : `${GP}/${Pe}.webp`
                          }

                          function DB(ee) {
                            let {
                              kind: Me,
                              entry: Pe,
                              assets: fe,
                              renderedUrl: Ne
                            } = ee;
                            const {
                              name: Qe
                            } = Pe, [Fe, ge] = (0, Be.useState)(!1);
                            if ("icons" === Me && CM(Qe)) return (0, de.jsx)(SP.c, {
                              className: "DocsTileIcon",
                              name: Qe
                            });
                            let Ue = null;
                            var Ke;
                            if ("icons" === Me) Ue = null !== (Ke = null === fe || void 0 === fe ? void 0 : fe.getIngameIconUrl(Qe)) && void 0 !== Ke ? Ke : null;
                            else if ("particles" === Me) {
                              var ke, ie, me;
                              Ue = null !== (ke = null === fe || void 0 === fe ? void 0 : fe.getParticleTextureUrl(null !== (ie = null === (me = CP(Qe)) || void 0 === me ? void 0 : me.texture) && void 0 !== ie ? ie : Qe)) && void 0 !== ke ? ke : null
                            } else "skins" === Me && (Ue = null !== Ne && void 0 !== Ne ? Ne : rB.test(Qe) ? `/textures/charSkins/previews/${Qe}_preview.png` : null);
                            return !Ue || Fe ? (0, de.jsx)(Oe, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Me ? "person" : "image"
                            }) : (0, de.jsx)("img", {
                              className: Ee()("DocsTileImage", {
                                Pixelated: "skins" !== Me
                              }),
                              src: Ue,
                              srcSet: Ue === Ne ? `${Ue} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Ue}`), ge(!0)
                              }
                            })
                          }

                          function bB(ee) {
                            let {
                              entry: Me,
                              isSong: Pe
                            } = ee;
                            const Be = UB((ee => {
                                let {
                                  track: Be
                                } = ee;
                                return (null === Be || void 0 === Be ? void 0 : Be.name) === Me.name && Be.isSong === Pe ? Be.status : null
                              })),
                              fe = null !== Be && "paused" !== Be;
                            return (0, de.jsxs)("button", {
                              type: "button",
                              id: Me.anchor,
                              className: Ee()("DocsSoundTile", {
                                Playing: fe
                              }),
                              "data-docs-track": PB(Me.name, Pe),
                              "aria-label": fe ? `Pause ${Me.name}` : `Play ${Me.name}`,
                              onClick: () => {
                                null !== Be ? iB() : kB(Me.name, Pe)
                              },
                              children: [(0, de.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, de.jsx)(Oe, {
                                  name: fe ? "pause" : "play"
                                })
                              }), (0, de.jsx)("code", {
                                className: "DocsSoundName",
                                children: Me.name
                              }), Me.caption && (0, de.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Me.caption
                              })]
                            })
                          }

                          function vB(ee) {
                            let {
                              kind: Me,
                              names: Pe,
                              isSongs: fe
                            } = ee;
                            const Ne = ZB(),
                              [Qe, Fe] = ue(),
                              ge = !1 === (null === Qe || void 0 === Qe ? void 0 : Qe.failed) ? Qe.text : null,
                              Ue = (0, Be.useContext)(RB),
                              [Ke, ke] = (0, Be.useState)(""),
                              ie = Ke.trim().toLowerCase(),
                              me = ie ? Pe.filter((ee => ee.name.toLowerCase().includes(ie))) : Pe;
                            return (0, de.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Pe.length > SB && (0, de.jsx)(ZP, {
                                className: "DocsGalleryFilter",
                                value: Ke,
                                placeholder: `Filter ${Pe.length} names\u2026`,
                                label: "Filter names",
                                onChange: ke,
                                count: ie ? {
                                  visible: me.length,
                                  total: Pe.length
                                } : null
                              }), (0, de.jsx)("div", {
                                className: Ee()("DocsGalleryGrid", `Kind-${Me}`, {
                                  Songs: fe
                                }),
                                children: me.map((ee => {
                                  if ("sounds" === Me) return (0, de.jsx)(bB, {
                                    entry: ee,
                                    isSong: fe
                                  }, ee.anchor);
                                  if (Ue && "particles" === Me && CP(ee.name)) return (0, de.jsxs)("button", {
                                    type: "button",
                                    id: ee.anchor,
                                    className: Ee()("DocsTile Previewable", {
                                      Copied: ge === ee.name
                                    }),
                                    title: `Play "${ee.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Ue(ee.name), Fe(ee.name)
                                    },
                                    children: [(0, de.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, de.jsx)(DB, {
                                        kind: Me,
                                        entry: ee,
                                        assets: Ne,
                                        renderedUrl: null
                                      }), (0, de.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, de.jsx)(Oe, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, de.jsx)("span", {
                                      className: "DocsTileName",
                                      children: ge === ee.name ? "Copied!" : ee.name
                                    })]
                                  }, ee.anchor);
                                  const Pe = IB(Me, ee);
                                  return (0, de.jsxs)("button", {
                                    type: "button",
                                    id: ee.anchor,
                                    className: Ee()("DocsTile", {
                                      Copied: ge === ee.name
                                    }),
                                    title: `Copy "${ee.name}"`,
                                    onClick: () => {
                                      Fe(ee.name)
                                    },
                                    children: [(0, de.jsx)("span", {
                                      className: Ee()("DocsTilePreview", {
                                        Rendered: null !== Pe
                                      }),
                                      children: (0, de.jsx)(DB, {
                                        kind: Me,
                                        entry: ee,
                                        assets: Ne,
                                        renderedUrl: Pe
                                      })
                                    }), (0, de.jsx)("span", {
                                      className: "DocsTileName",
                                      children: ge === ee.name ? "Copied!" : ee.name
                                    })]
                                  }, ee.anchor)
                                }))
                              })]
                            })
                          }

                          function nB(ee) {
                            let {
                              kind: Me,
                              content: Pe,
                              blocks: Be
                            } = ee;
                            return (0, de.jsx)(de.Fragment, {
                              children: lP(Me, Pe, Be).map(((ee, Pe) => "block" === ee.kind ? (0, de.jsx)(kP, {
                                block: ee.block
                              }, Pe) : (0, de.jsx)(vB, {
                                kind: Me,
                                names: ee.names,
                                isSongs: ee.isSongs
                              }, Pe)))
                            })
                          }
                          const AB = [{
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

                          function aB(ee) {
                            let {
                              cards: Me = AB,
                              label: Pe = "Start here"
                            } = ee;
                            const fe = (0, Be.useContext)(dM);
                            return (0, de.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Pe,
                              children: Me.map((ee => {
                                let {
                                  pageId: Me,
                                  countNoun: Pe
                                } = ee;
                                const Be = Le(Me);
                                return (0, de.jsxs)(Ne.d, {
                                  to: He(fe, Be),
                                  className: "DocsLandingCard",
                                  children: [(0, de.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, de.jsx)(Oe, {
                                      name: Be.icon
                                    })
                                  }), (0, de.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Be.title
                                  }), (0, de.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Be.summary
                                  }), Pe && (0, de.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [We(Be).sections.length, " ", Pe]
                                  })]
                                }, Me)
                              }))
                            })
                          }
                          const oB = 240;

                          function wB(ee) {
                            let {
                              faces: Me
                            } = ee;
                            return (0, de.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, de.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Me.top}")`
                                }
                              }), (0, de.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Me.left}")`
                                }
                              }), (0, de.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Me.right}")`
                                }
                              })]
                            })
                          }

                          function JB(ee) {
                            let {
                              src: Me
                            } = ee;
                            const [Pe, fe] = (0, Be.useState)(!1);
                            return Pe ? null : (0, de.jsx)("img", {
                              src: Me,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Me}`), fe(!0)
                              }
                            })
                          }

                          function XB(ee) {
                            let {
                              kind: Me
                            } = ee;
                            const Pe = uP(Me),
                              fe = ZB(),
                              Ne = (0, Qe.r)(),
                              [Fe, ge] = (0, Be.useState)(""),
                              [Ue, Ke] = (0, Be.useState)(null),
                              [ke, ie] = (0, Be.useState)(oB),
                              [me, Re] = (0, Be.useState)(null),
                              ue = (0, Be.useRef)(null),
                              Se = Fe.trim().toLowerCase();
                            (0, Be.useEffect)((() => {
                              const ee = (0, be.n)(Ne.hash),
                                Be = Pe.entries.find((Pe => JP(Me, Pe.name) === ee));
                              if (Be) ue.current = Be.name, ge(Be.name), Ke(null), Re(Be.name);
                              else if (null !== ue.current) {
                                const ee = ue.current;
                                ue.current = null, ge((Me => Me === ee ? "" : Me)), Re(null)
                              }
                            }), [Pe, Me, Ne.hash, Ne.key]), (0, Be.useEffect)((() => {
                              var ee;
                              null !== me && (null === (ee = document.getElementById(JP(Me, me))) || void 0 === ee || ee.scrollIntoView({
                                block: "center"
                              }))
                            }), [Me, me]);
                            const re = Pe.entries.filter((ee => (!Se || ee.name.toLowerCase().includes(Se)) && (!Ue || ee.variants.includes(Ue))));
                            return (0, de.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Pe.notes.length > 0 && (0, de.jsx)("div", {
                                className: "DocsProse",
                                children: Pe.notes.map((ee => (0, de.jsx)("p", {
                                  children: ee
                                }, ee)))
                              }), Pe.legend.length > 0 && (0, de.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, de.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, de.jsx)("thead", {
                                    children: (0, de.jsxs)("tr", {
                                      children: [(0, de.jsx)("th", {
                                        children: "Code"
                                      }), (0, de.jsx)("th", {
                                        children: "Variant"
                                      }), (0, de.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, de.jsx)("tbody", {
                                    children: Pe.legend.map((ee => (0, de.jsxs)("tr", {
                                      children: [(0, de.jsx)("td", {
                                        children: (0, de.jsx)("button", {
                                          type: "button",
                                          className: Ee()("DocsVariantChip", {
                                            Active: Ue === ee.code
                                          }),
                                          "aria-pressed": Ue === ee.code,
                                          title: `Show only ${Me} with ${ee.meaning} variants`,
                                          onClick: () => {
                                            Ke(Ue === ee.code ? null : ee.code)
                                          },
                                          children: ee.code
                                        })
                                      }), (0, de.jsx)("td", {
                                        children: ee.meaning
                                      }), (0, de.jsx)("td", {
                                        children: (0, de.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ee.usage
                                        })
                                      })]
                                    }, ee.code)))
                                  })]
                                })
                              }), Pe.examples.length > 0 && (0, de.jsx)(De, {
                                lang: "text",
                                code: Pe.examples.join("\n")
                              }), (0, de.jsx)(ZP, {
                                className: "DocsFilterBar",
                                value: Fe,
                                placeholder: `Search ${Pe.entries.length} ${Me}\u2026`,
                                label: `Search ${Me}`,
                                onChange: ee => {
                                  ge(ee), ie(oB)
                                },
                                count: Se || Ue ? {
                                  visible: re.length,
                                  total: Pe.entries.length
                                } : null,
                                children: Ue && (0, de.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Ke(null)
                                  },
                                  children: [Ue, " ", (0, de.jsx)(Oe, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, de.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: re.slice(0, ke).map((ee => {
                                  const Pe = "blocks" === Me ? null === fe || void 0 === fe ? void 0 : fe.getBlockFaces(ee.name) : null,
                                    Be = fe && !Pe ? fe.getItemTextureUrl(ee.name) : null;
                                  return (0, de.jsxs)("div", {
                                    id: JP(Me, ee.name),
                                    className: Ee()("DocsCatalogueTile", {
                                      Linked: ee.name === me
                                    }),
                                    children: [(0, de.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Pe && (0, de.jsx)(wB, {
                                        faces: Pe
                                      }), Be && (0, de.jsx)(JB, {
                                        src: Be
                                      })]
                                    }), (0, de.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ee.name
                                    }), ee.variants.length > 0 && (0, de.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ee.variants.map((ee => (0, de.jsx)("span", {
                                        children: ee
                                      }, ee)))
                                    }), (0, de.jsx)(Ze, {
                                      text: ee.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ee.name)
                                }))
                              }), re.length > ke && (0, de.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  ie(re.length)
                                },
                                children: ["Show all ", re.length]
                              }), 0 === re.length && (0, de.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Me, " match."]
                              })]
                            })
                          }
                          var lB = Pe(5972),
                            GB = Pe(1851);
                          const VB = .95 * lB.c;

                          function yB(ee) {
                            return /^\s*```/.test(ee)
                          }

                          function LB(ee, Me) {
                            const Pe = [
                              []
                            ];
                            let Be = !1;
                            for (const fe of ee.split("\n")) !Be && Me(fe) && Pe.at(-1).length > 0 && Pe.push([]), yB(fe) && (Be = !Be), Pe.at(-1).push(fe);
                            return Pe.map((ee => ee.join("\n").trim())).filter(Boolean)
                          }

                          function CB(ee, Me) {
                            const Pe = `${"#".repeat(Me)} `,
                              Be = [];
                            let fe = !1;
                            for (const Ee of ee.split("\n")) yB(Ee) ? fe = !fe : !fe && Ee.startsWith(Pe) && Be.push(Ee.slice(Pe.length).trim());
                            return Be
                          }

                          function WB(ee) {
                            return ee.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class YB {
                            constructor(ee, Me) {
                              this.origin = Me, this.pages = void 0, this.partPaths = new Map;
                              const Pe = ee.map((ee => {
                                const Me = Me => this.resolveLinks(ee, Me).length,
                                  Pe = function(ee, Me) {
                                    const Pe = ee.map((ee => Me(ee.markdown) + 2)),
                                      Be = Pe.reduce(((ee, Me) => ee + Me), 0),
                                      fe = Be / Math.ceil(Be / VB),
                                      Ee = [];
                                    let Ne = 0;
                                    return ee.forEach(((ee, Me) => {
                                      const Be = Pe[Me];
                                      (0 === Ee.length || Ne + Be > VB || Ne + Be / 2 > fe) && (Ee.push([]), Ne = 0), Ee.at(-1).push(ee), Ne += Be
                                    })), Ee
                                  }(function(ee, Me) {
                                    return LB(ee, (ee => ee.startsWith("## "))).flatMap((ee => {
                                      var Pe;
                                      const Be = null !== (Pe = CB(ee, 2)[0]) && void 0 !== Pe ? Pe : "";
                                      if (Me(ee) <= VB) return [{
                                        markdown: ee,
                                        section: Be
                                      }];
                                      let fe = !1,
                                        Ee = "";
                                      return LB(ee, (ee => {
                                        const Me = fe && "" !== ee.trim();
                                        return fe = "" === ee.trim(), Me
                                      })).map((ee => {
                                        var Me;
                                        const Pe = CB(ee, 3),
                                          fe = ee.startsWith("### ") ? Pe[0] : Ee;
                                        return Ee = null !== (Me = Pe.at(-1)) && void 0 !== Me ? Me : Ee, {
                                          markdown: ee,
                                          section: Be || fe
                                        }
                                      }))
                                    }))
                                  }(WB(ee), Me), Me);
                                return {
                                  page: ee,
                                  groups: Pe.length > 1 ? Pe : []
                                }
                              }));
                              for (const {
                                  page: Be,
                                  groups: fe
                                }
                                of Pe) fe.forEach(((ee, Me) => {
                                const Pe = (0, lB.v)(Be.slug, Me);
                                for (const fe of ee.flatMap((ee => [...CB(ee.markdown, 2), ...CB(ee.markdown, 3)]))) {
                                  const ee = `${Be.id}#${(0,be.r)(fe)}`;
                                  this.partPaths.has(ee) || this.partPaths.set(ee, Pe)
                                }
                              }));
                              this.pages = Pe.map((ee => {
                                let {
                                  page: Me,
                                  groups: Pe
                                } = ee;
                                return {
                                  page: Me,
                                  path: (0, lB.r)(Me.slug),
                                  markdown: `# ${Me.title}\n\n${this.resolveLinks(Me,WB(Me))}\n`,
                                  parts: Pe.map(((ee, Be) => this.renderPart(Me, ee, Be, Pe.length)))
                                }
                              }))
                            }
                            url(ee) {
                              return `${this.origin}${ee}`
                            }
                            getPage(ee) {
                              return this.pages.find((Me => Me.page.id === ee))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ee => (ee.parts.length > 0 ? ee.parts : [{
                                path: ee.path,
                                label: "",
                                markdown: ee.markdown
                              }]).filter((ee => ee.markdown.length > lB.c))))
                            }
                            markdownUrl(ee, Me) {
                              const Pe = Me && this.partPaths.get(`${ee.id}#${Me}`) || (0, lB.r)(ee.slug);
                              return this.url(Me ? `${Pe}#${Me}` : Pe)
                            }
                            resolveLinks(ee, Me) {
                              return Me.replace(/\]\((#[^)]+)\)/g, ((Me, Pe) => {
                                var Be;
                                const fe = null !== (Be = Te(Pe)) && void 0 !== Be ? Be : this.samePageTarget(ee, Pe);
                                return fe ? `](${this.markdownUrl(fe.page,fe.anchor)})` : Me
                              }))
                            }
                            samePageTarget(ee, Me) {
                              const Pe = (0, be.r)(Me.slice(1));
                              return Ye(ee, Pe) ? {
                                page: ee,
                                anchor: Pe
                              } : null
                            }
                            renderPart(ee, Me, Pe, Be) {
                              const fe = function(ee) {
                                  const Me = ee.map((ee => ee.section)).filter(Boolean);
                                  if (0 === Me.length) return "";
                                  const Pe = Me[0],
                                    Be = Me.at(-1);
                                  return Pe === Be ? Pe : `${Pe} to ${Be}`
                                }(Me),
                                Ee = Me.map((ee => ee.markdown)).join("\n\n"),
                                Ne = fe ? `It covers ${fe}. ` : "",
                                Qe = `Part ${Pe+1} of ${Be} of [${ee.title}](${this.url((0,lB.r)(ee.slug))}). ${Ne}[llms.txt](${this.url(lB.i)}) lists every part.`;
                              return {
                                path: (0, lB.v)(ee.slug, Pe),
                                label: fe,
                                markdown: `# ${ee.title}, part ${Pe+1} of ${Be}\n\n${Qe}\n\n${this.resolveLinks(ee,Ee)}\n`
                              }
                            }
                            llmsTxt(ee) {
                              const Me = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${TB(lB.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Pe of ye) {
                                Me.push("", `## ${Pe.title}`, "");
                                for (const ee of Pe.pageIds) {
                                  const Pe = this.getPage(ee),
                                    {
                                      page: Be,
                                      parts: fe
                                    } = Pe,
                                    Ee = `About ${TB(Pe.markdown.length)} tokens${fe.length>0?`, in ${fe.length} parts:`:"."}`;
                                  Me.push(`- [${Be.title}](${this.url(Pe.path)}): ${Be.summary} ${Ee}`), fe.forEach(((ee, Pe) => {
                                    Me.push(`  - [Part ${Pe+1}${ee.label?`: ${ee.label}`:""}](${this.url(ee.path)})`)
                                  }))
                                }
                              }
                              return Me.push("", "## Optional", "", `- [Every page in one file](${this.url(lB.f)}): About ${TB(ee.length)} tokens, for a model with a large context window.`, ""), Me.join("\n")
                            }
                            llmsFullTxt() {
                              return ye.flatMap((ee => ee.pageIds.map((ee => this.getPage(ee).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ee = this.llmsFullTxt(),
                                Me = this.llmsTxt(ee),
                                Pe = new Map([
                                  [lB.k, Me],
                                  [lB.i, Me],
                                  [lB.f, ee]
                                ]);
                              for (const Be of this.pages) {
                                Pe.set(Be.path, Be.markdown);
                                for (const ee of Be.parts) Pe.set(ee.path, ee.markdown)
                              }
                              return Pe
                            }
                          }

                          function TB(ee) {
                            return `${Math.max(1,Math.round(ee/4e3))}K`
                          }
                          let xB = null;

                          function HB() {
                            return xB ??= new YB(Ve, GB.d), xB
                          }
                          var qB = Pe(5978);
                          const zB = [qB.c, qB.f];

                          function pB(ee) {
                            return HB().getPage(ee.id).parts.length > 0 ? `Read ${lB.j}, then the parts of the Bloxd Code API's ${ee.title} page it lists, so I can ask questions about it.` : `Read ${GB.d}${(0,lB.r)(ee.slug)} so I can ask questions about it. ${qB.e}`
                          }

                          function cB(ee) {
                            let {
                              page: Me
                            } = ee;
                            const [Pe, Be] = ue();
                            return (0, de.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, de.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Be(HB().getPage(Me.id).markdown)
                                },
                                children: [(0, de.jsx)(Oe, {
                                  name: !1 === (null === Pe || void 0 === Pe ? void 0 : Pe.failed) ? "check" : "copy"
                                }), (0, de.jsx)("span", {
                                  children: Pe ? Pe.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), zB.map((ee => (0, de.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, qB.b)(ee, pB(Me)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, de.jsx)(Oe, {
                                  name: "external-link"
                                }), (0, de.jsxs)("span", {
                                  children: ["Open in ", ee.name]
                                })]
                              }, ee.name)))]
                            })
                          }

                          function jB(ee) {
                            return `#${[0,1,2].map((Me=>Math.round(Math.min(255,Math.max(0,ee[Me]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function sB(ee) {
                            return [parseInt(ee.slice(1, 3), 16), parseInt(ee.slice(3, 5), 16), parseInt(ee.slice(5, 7), 16)]
                          }

                          function hB(ee) {
                            let {
                              label: Me,
                              min: Pe,
                              max: Be,
                              step: fe,
                              low: Ee,
                              high: Ne,
                              onChange: Qe
                            } = ee;
                            return (0, de.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, de.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, de.jsx)("span", {
                                  children: Me
                                }), (0, de.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Ee === Ne ? Ee : `${Ee}\u2013${Ne}`
                                })]
                              }), (0, de.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, de.jsx)("input", {
                                  type: "range",
                                  min: Pe,
                                  max: Be,
                                  step: fe,
                                  value: Math.min(Be, Ee),
                                  "aria-label": `Minimum ${Me.toLowerCase()}`,
                                  onChange: ee => {
                                    const Me = Number(ee.target.value);
                                    Qe(Me, Math.max(Me, Ne))
                                  }
                                }), (0, de.jsx)("input", {
                                  type: "range",
                                  min: Pe,
                                  max: Be,
                                  step: fe,
                                  value: Math.min(Be, Ne),
                                  "aria-label": `Maximum ${Me.toLowerCase()}`,
                                  onChange: ee => {
                                    const Me = Number(ee.target.value);
                                    Qe(Math.min(Me, Ee), Me)
                                  }
                                })]
                              })]
                            })
                          }

                          function tB(ee) {
                            let {
                              label: Me,
                              min: Pe,
                              max: Be,
                              step: fe,
                              value: Ee,
                              onChange: Ne,
                              format: Qe = String
                            } = ee;
                            return (0, de.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, de.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, de.jsx)("span", {
                                  children: Me
                                }), (0, de.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Qe(Ee)
                                })]
                              }), (0, de.jsx)("input", {
                                type: "range",
                                min: Pe,
                                max: Be,
                                step: fe,
                                value: Math.min(Be, Math.max(Pe, Ee)),
                                "aria-label": Me,
                                onChange: ee => {
                                  Ne(Number(ee.target.value))
                                }
                              })]
                            })
                          }

                          function ef(ee) {
                            let {
                              opts: Me,
                              onChange: Pe
                            } = ee;
                            const Be = Me.colorGradients;
                            if (!xP(Be)) return (0, de.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, de.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, de.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, de.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Be.map(((ee, Me) => (0, de.jsx)("input", {
                                  type: "color",
                                  value: jB(ee.color),
                                  "aria-label": `Colour ${Me+1}`,
                                  onChange: ee => {
                                    const fe = [...Be];
                                    fe[Me] = {
                                      color: sB(ee.target.value)
                                    }, Pe(fe)
                                  }
                                }, Me)))
                              })]
                            });
                            const fe = (ee, Me) => {
                              const fe = [...Be];
                              fe[ee] = Me, Pe(fe)
                            };
                            return (0, de.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, de.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, de.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, de.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Be.map(((ee, Me) => {
                                var Pe;
                                const Be = null !== (Pe = ee.maxColor) && void 0 !== Pe ? Pe : ee.minColor;
                                return (0, de.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, de.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ee.timeFraction), "%"]
                                  }), (0, de.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${jB(ee.minColor)}, ${jB(Be)})`
                                    }
                                  }), (0, de.jsx)("input", {
                                    type: "color",
                                    value: jB(ee.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ee.timeFraction)}%`,
                                    onChange: Pe => {
                                      fe(Me, {
                                        ...ee,
                                        minColor: [...sB(Pe.target.value), ee.minColor[3]]
                                      })
                                    }
                                  }), (0, de.jsx)("input", {
                                    type: "color",
                                    value: jB(Be),
                                    "aria-label": `Maximum colour at ${Math.round(100*ee.timeFraction)}%`,
                                    onChange: Pe => {
                                      fe(Me, {
                                        ...ee,
                                        maxColor: [...sB(Pe.target.value), Be[3]]
                                      })
                                    }
                                  })]
                                }, Me)
                              }))]
                            })
                          }
                          const Mf = [-.5, -.5, -.5],
                            Pf = [.5, .5, .5],
                            Bf = [0, 1, 2, 3, 4, 5, 6, 7].map((ee => [1 & ee ? Pf[0] : Mf[0], 2 & ee ? Pf[1] : Mf[1], 4 & ee ? Pf[2] : Mf[2]]));class ff {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ee, Me, Pe, Be) {
                              const fe = Math.round(31 * Me),
                                Ee = Math.round(31 * Pe),
                                Ne = Math.round(31 * Be),
                                Qe = `${fe}|${Ee}|${Ne}`;
                              let Fe = this.tints.get(ee);
                              (!Fe || Fe.size > 2e3) && (Fe = new Map, this.tints.set(ee, Fe));
                              let ge = Fe.get(Qe);
                              if (ge) return ge;
                              ge = document.createElement("canvas"), ge.width = ee.naturalWidth || 16, ge.height = ee.naturalHeight || 16;
                              const Ue = ge.getContext("2d");
                              return Ue ? (Ue.imageSmoothingEnabled = !1, Ue.drawImage(ee, 0, 0, ge.width, ge.height), Ue.globalCompositeOperation = "multiply", Ue.fillStyle = `rgb(${fe/31*255}, ${Ee/31*255}, ${Ne/31*255})`, Ue.fillRect(0, 0, ge.width, ge.height), Ue.globalCompositeOperation = "destination-in", Ue.drawImage(ee, 0, 0, ge.width, ge.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Fe.set(Qe, ge), ge
                            }
                          }

                          function Ef(ee) {
                            let {
                              opts: Me,
                              textureUrl: Pe,
                              burst: fe,
                              paused: Ee
                            } = ee;
                            const Ne = (0, Be.useRef)(null),
                              Qe = (0, Be.useRef)(Me);
                            Qe.current = Me;
                            const Fe = (0, Be.useRef)(Ee);
                            Fe.current = Ee;
                            const ge = (0, Be.useRef)(null),
                              Ue = (0, Be.useRef)(null),
                              Ke = (0, Be.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ee) {
                                let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Pe = [-.5, -.5, -.5],
                                  Be = [.5, .5, .5];
                                let fe = .5;
                                for (let Ee = 0; Ee < 40; Ee++) {
                                  const Ee = qP(ee, Pe, Be, Me),
                                    Ne = Math.max(Ee.life / 30, .001);
                                  for (; cP(Ee, ee.gravity, Ne);) fe = Math.max(fe, Math.hypot(Ee.pos[0], Ee.pos[1], Ee.pos[2]) + Ee.size / 2)
                                }
                                return fe
                              }(Me)))), [Me]),
                              ke = (0, Be.useRef)(Ke);
                            return ke.current = Ke, (0, Be.useEffect)((() => {
                              if (ge.current = null, !Pe) return;
                              const ee = new Image;
                              let Me = !1;
                              return ee.onload = () => {
                                Me || (ge.current = ee)
                              }, ee.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Pe}`)
                              }, ee.src = Pe, () => {
                                Me = !0
                              }
                            }), [Pe]), (0, Be.useEffect)((() => {
                              var ee;
                              null === (ee = Ue.current) || void 0 === ee || ee.call(Ue)
                            }), [Me, fe]), (0, Be.useEffect)((() => {
                              const ee = Ne.current,
                                Me = null === ee || void 0 === ee ? void 0 : ee.getContext("2d");
                              if (!ee || !Me) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Pe = new ff;
                              let Be = [],
                                fe = 0,
                                Ee = -.7,
                                Ke = ke.current,
                                ie = performance.now(),
                                de = 0,
                                me = !0,
                                Oe = null;
                              const Re = () => {
                                const ee = Qe.current,
                                  Me = Math.min(400, Math.max(0, Math.ceil(ee.manualEmitCount)));
                                Be = [];
                                for (let Pe = 0; Pe < Me; Pe++) Be.push(qP(ee, Mf, Pf, Math.random));
                                fe = 0
                              };
                              Ue.current = Re, Re();
                              const ue = Ne => {
                                de = requestAnimationFrame(ue);
                                const Ue = Math.min(.05, (Ne - ie) / 1e3);
                                if (ie = Ne, !me) return;
                                const Ze = window.devicePixelRatio || 1,
                                  Se = Math.round(ee.clientWidth * Ze),
                                  re = Math.round(ee.clientHeight * Ze);
                                if (0 === Se || 0 === re) return;
                                ee.width === Se && ee.height === re || (ee.width = Se, ee.height = re);
                                const Ie = Qe.current;
                                null === Oe && (Ee += .18 * Ue), Ke += (ke.current - Ke) * Math.min(1, 4 * Ue);
                                const De = .6 * Ue;
                                Be = Be.filter((ee => cP(ee, Ie.gravity, De))), 0 !== Be.length || Fe.current || (fe += Ue, fe > .6 && Re());
                                const be = function(ee, Me, Pe, Be) {
                                  const fe = 3.2 * Be,
                                    Ee = .44 * Math.min(ee, Me) * fe / Be,
                                    Ne = Math.cos(Pe),
                                    Qe = Math.sin(Pe),
                                    Fe = Math.cos(.42),
                                    ge = Math.sin(.42);
                                  return (Pe, Be, Ue) => {
                                    const Ke = Pe * Qe + Ue * Ne,
                                      ke = fe - (Be * ge + Ke * Fe);
                                    if (ke < .05) return null;
                                    const ie = Ee / ke;
                                    return {
                                      x: ee / 2 + (Pe * Ne - Ue * Qe) * ie,
                                      y: Me / 2 - (Be * Fe - Ke * ge) * ie,
                                      scale: ie,
                                      depth: ke
                                    }
                                  }
                                }(Se, re, Ee, Ke);
                                ! function(ee, Me, Pe, Be, fe) {
                                  const Ee = ee.createLinearGradient(0, 0, 0, Pe);
                                  Ee.addColorStop(0, "#23262d"), Ee.addColorStop(1, "#16181c"), ee.globalCompositeOperation = "source-over", ee.globalAlpha = 1, ee.fillStyle = Ee, ee.fillRect(0, 0, Me, Pe);
                                  const Ne = (Me, Pe) => {
                                      const fe = Be(Me[0], Me[1], Me[2]),
                                        Ee = Be(Pe[0], Pe[1], Pe[2]);
                                      fe && Ee && (ee.beginPath(), ee.moveTo(fe.x, fe.y), ee.lineTo(Ee.x, Ee.y), ee.stroke())
                                    },
                                    Qe = Math.ceil(fe) + 1,
                                    Fe = Mf[1];
                                  ee.lineWidth = 1, ee.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let ge = -Qe; ge <= Qe; ge++) Ne([ge + .5, Fe, .5 - Qe], [ge + .5, Fe, Qe + .5]), Ne([.5 - Qe, Fe, ge + .5], [Qe + .5, Fe, ge + .5]);
                                  ee.strokeStyle = "rgba(255, 255, 255, 0.28)", ee.setLineDash([4, 4]);
                                  for (const ge of Bf)
                                    for (const ee of Bf) {
                                      const Me = [0, 1, 2].filter((Me => ge[Me] !== ee[Me]));
                                      1 === Me.length && ge[Me[0]] < ee[Me[0]] && Ne(ge, ee)
                                    }
                                  ee.setLineDash([])
                                }(Me, Se, re, be, Ke);
                                const ve = ge.current,
                                  ne = Be.map((ee => ({
                                    particle: ee,
                                    at: be(ee.pos[0], ee.pos[1], ee.pos[2])
                                  }))).filter((ee => null !== ee.at)).sort(((ee, Me) => Me.at.depth - ee.at.depth));
                                Me.imageSmoothingEnabled = !1;
                                for (const ee of function(ee) {
                                    switch (ee) {
                                      case LP.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case LP.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case LP.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case LP.g.MultiplyAdd:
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
                                  }(Ie.blendMode)) {
                                  Me.globalCompositeOperation = ee.operation;
                                  for (const {
                                      particle: Be,
                                      at: fe
                                    }
                                    of ne) {
                                    const [Ee, Ne, Qe, Fe] = pP(Be), ge = Math.max(1, Be.size * fe.scale);
                                    Me.globalAlpha = ee.usesAlpha ? Math.min(1, Math.max(0, Fe)) : 1, ve ? Me.drawImage(Pe.get(ve, Ee, Ne, Qe), fe.x - ge / 2, fe.y - ge / 2, ge, ge) : (Me.fillStyle = `rgb(${255*Ee}, ${255*Ne}, ${255*Qe})`, Me.fillRect(fe.x - ge / 2, fe.y - ge / 2, ge, ge))
                                  }
                                }
                                Me.globalCompositeOperation = "source-over", Me.globalAlpha = 1
                              };
                              de = requestAnimationFrame(ue);
                              const Ze = new IntersectionObserver((ee => {
                                let [Me] = ee;
                                me = Me.isIntersecting
                              }));
                              Ze.observe(ee);
                              const Se = Me => {
                                  Oe = Me.clientX, ee.setPointerCapture(Me.pointerId)
                                },
                                re = ee => {
                                  null !== Oe && (Ee += .01 * (ee.clientX - Oe), Oe = ee.clientX)
                                },
                                Ie = () => {
                                  Oe = null
                                };
                              return ee.addEventListener("pointerdown", Se), ee.addEventListener("pointermove", re), ee.addEventListener("pointerup", Ie), ee.addEventListener("pointercancel", Ie), () => {
                                cancelAnimationFrame(de), Ze.disconnect(), Ue.current = null, ee.removeEventListener("pointerdown", Se), ee.removeEventListener("pointermove", re), ee.removeEventListener("pointerup", Ie), ee.removeEventListener("pointercancel", Ie)
                              }
                            }), []), (0, de.jsx)("canvas", {
                              ref: Ne,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Me.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Nf = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Qf = [{
                              mode: LP.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: LP.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: LP.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: LP.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: LP.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Ff = (0, Be.forwardRef)((function(ee, Me) {
                              var Pe, fe;
                              let {
                                textures: Ne
                              } = ee;
                              const Qe = ZB(),
                                Fe = (0, Be.useRef)(null),
                                [ge, Ue] = (0, Be.useState)(WP),
                                [Ke, ke] = (0, Be.useState)("example"),
                                [ie, me] = (0, Be.useState)(0),
                                [Re, ue] = (0, Be.useState)(!1),
                                Se = ee => {
                                  const Me = "example" === ee ? WP : CP(ee);
                                  Me && (Ue(Me), ke(ee))
                                };
                              (0, Be.useImperativeHandle)(Me, (() => ({
                                preview: ee => {
                                  var Me;
                                  Se(ee), null === (Me = Fe.current) || void 0 === Me || Me.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const re = ee => {
                                  Ue({
                                    ...ge,
                                    ...ee
                                  }), ke(null)
                                },
                                Ie = function(ee, Me) {
                                  if (null !== Me) return `${tP}    presetId: "${Me}",\n${eB}\n})`;
                                  const Pe = ee.velocityGradients.map((ee => `        {\n            timeFraction: ${jP(ee.timeFraction)},\n            factor: ${jP(ee.factor)},\n            factor2: ${jP(ee.factor2)},\n        },`)),
                                    Be = [`    dir1: ${sP(ee.dir1)},`, `    dir2: ${sP(ee.dir2)},`, eB, `    texture: "${ee.texture}",`, `    minLifeTime: ${jP(ee.minLifeTime)},`, `    maxLifeTime: ${jP(ee.maxLifeTime)},`, `    minEmitPower: ${jP(ee.minEmitPower)},`, `    maxEmitPower: ${jP(ee.maxEmitPower)},`, `    minSize: ${jP(ee.minSize)},`, `    maxSize: ${jP(ee.maxSize)},`, `    manualEmitCount: ${jP(ee.manualEmitCount)},`, `    gravity: ${sP(ee.gravity)},`, `    colorGradients: ${hP(ee.colorGradients,"    ")},`, `    velocityGradients: ${Pe.length>0?`[\n${Pe.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${jP(ee.blendMode)},`];
                                  return void 0 !== ee.hideDist && Be.push(`    hideDist: ${jP(ee.hideDist)},`), `${tP}${Be.join("\n")}\n})`
                                }(ge, null === Ke || "example" === Ke ? null : Ke),
                                be = Ne.includes(ge.texture) ? Ne : [...Ne, ge.texture];
                              return (0, de.jsxs)("section", {
                                ref: Fe,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, de.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, de.jsxs)("div", {
                                    children: [(0, de.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, de.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, de.jsx)(Ze, {
                                    text: Ie,
                                    label: "Copy code"
                                  })]
                                }), (0, de.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, de.jsx)("button", {
                                    type: "button",
                                    className: Ee()("DocsVariantChip", {
                                      Active: "example" === Ke
                                    }),
                                    onClick: () => {
                                      Se("example")
                                    },
                                    children: "Example"
                                  }), Nf.filter((ee => null !== CP(ee))).map((ee => (0, de.jsx)("button", {
                                    type: "button",
                                    className: Ee()("DocsVariantChip", {
                                      Active: Ke === ee
                                    }),
                                    onClick: () => {
                                      Se(ee)
                                    },
                                    children: ee
                                  }, ee))), (0, de.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Ke && void 0 !== Ke ? Ke : "custom",
                                    "aria-label": "Preset",
                                    onChange: ee => {
                                      Se(ee.target.value)
                                    },
                                    children: [(0, de.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Ke && (0, de.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), yP.e.map((ee => (0, de.jsx)("option", {
                                      value: ee,
                                      children: ee
                                    }, ee)))]
                                  })]
                                }), (0, de.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, de.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, de.jsx)(Ef, {
                                      opts: ge,
                                      textureUrl: null !== (Pe = null === Qe || void 0 === Qe ? void 0 : Qe.getParticleTextureUrl(ge.texture)) && void 0 !== Pe ? Pe : null,
                                      burst: ie,
                                      paused: Re
                                    }), (0, de.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, de.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          me(ie + 1)
                                        },
                                        children: [(0, de.jsx)(Oe, {
                                          name: "replay"
                                        }), (0, de.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, de.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Re,
                                        onClick: () => {
                                          ue(!Re)
                                        },
                                        children: [(0, de.jsx)(Oe, {
                                          name: Re ? "play" : "pause"
                                        }), (0, de.jsx)("span", {
                                          children: Re ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, de.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, de.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, de.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, de.jsx)("span", {
                                          children: "Texture"
                                        }), (0, de.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: ge.texture
                                        })]
                                      }), (0, de.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: be.map((ee => {
                                          var Me;
                                          const Pe = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.getParticleTextureUrl(ee)) && void 0 !== Me ? Me : null;
                                          return (0, de.jsx)("button", {
                                            type: "button",
                                            className: Ee()("DocsParticleTexture", {
                                              Active: ge.texture === ee
                                            }),
                                            title: ee,
                                            "aria-label": ee,
                                            "aria-pressed": ge.texture === ee,
                                            onClick: () => {
                                              re({
                                                texture: ee
                                              })
                                            },
                                            children: Pe ? (0, de.jsx)("img", {
                                              src: Pe,
                                              alt: ""
                                            }) : (0, de.jsx)(Oe, {
                                              name: "image"
                                            })
                                          }, ee)
                                        }))
                                      })]
                                    }), (0, de.jsx)(tB, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: ge.manualEmitCount,
                                      onChange: ee => {
                                        re({
                                          manualEmitCount: ee
                                        })
                                      }
                                    }), (0, de.jsx)(hB, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: ge.minLifeTime,
                                      high: ge.maxLifeTime,
                                      onChange: (ee, Me) => {
                                        re({
                                          minLifeTime: ee,
                                          maxLifeTime: Me
                                        })
                                      }
                                    }), (0, de.jsx)(hB, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: ge.minEmitPower,
                                      high: ge.maxEmitPower,
                                      onChange: (ee, Me) => {
                                        re({
                                          minEmitPower: ee,
                                          maxEmitPower: Me
                                        })
                                      }
                                    }), (0, de.jsx)(hB, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: ge.minSize,
                                      high: ge.maxSize,
                                      onChange: (ee, Me) => {
                                        re({
                                          minSize: ee,
                                          maxSize: Me
                                        })
                                      }
                                    }), (0, de.jsx)(tB, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (fe = ge.gravity[1]) && void 0 !== fe ? fe : 0,
                                      onChange: ee => {
                                        var Me, Pe;
                                        re({
                                          gravity: [null !== (Me = ge.gravity[0]) && void 0 !== Me ? Me : 0, ee, null !== (Pe = ge.gravity[2]) && void 0 !== Pe ? Pe : 0]
                                        })
                                      }
                                    }), (0, de.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, de.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, de.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, de.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: ge.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ee => {
                                          re({
                                            blendMode: Number(ee.target.value)
                                          })
                                        },
                                        children: Qf.map((ee => {
                                          let {
                                            mode: Me,
                                            label: Pe
                                          } = ee;
                                          return (0, de.jsx)("option", {
                                            value: Me,
                                            children: Pe
                                          }, Me)
                                        }))
                                      })]
                                    }), (0, de.jsx)(ef, {
                                      opts: ge,
                                      onChange: ee => {
                                        re({
                                          colorGradients: ee
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, de.jsx)(De, {
                                  code: Ie,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var gf = Pe(5451),
                            Uf = Pe(2242);

                          function Kf(ee, Me) {
                            return ee ? gf.b.includes(Me) ? ee.getIngameIconUrl(Me) : ee.getItemIconUrl(Me) : null
                          }

                          function kf(ee) {
                            var Me, Pe, Be;
                            let {
                              part: fe,
                              assets: Ne
                            } = ee;
                            const Qe = Kf(Ne, fe.icon),
                              Fe = null !== (Me = null === (Pe = fe.style) || void 0 === Pe ? void 0 : Pe.fontSize) && void 0 !== Me ? Me : "1.8em",
                              ge = (0, yM.rc)(fe.style);
                            return (0, de.jsxs)("span", {
                              className: Ee()("DocsBloxdTextIcon", {
                                Missing: !Qe
                              }),
                              style: {
                                width: Fe,
                                height: Fe,
                                opacity: null === (Be = fe.style) || void 0 === Be ? void 0 : Be.opacity
                              },
                              title: Qe ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Qe && ge && (0, de.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: ge,
                                  maskImage: `url("${Qe}")`,
                                  WebkitMaskImage: `url("${Qe}")`
                                }
                              }), Qe ? (0, de.jsx)("img", {
                                src: Qe,
                                alt: "",
                                className: Ee()({
                                  Tinted: ge
                                })
                              }) : (0, de.jsx)(Oe, {
                                name: "image"
                              })]
                            })
                          }

                          function df(ee) {
                            let {
                              parts: Me,
                              className: Pe
                            } = ee;
                            const Be = ZB(),
                              fe = [];
                            let Ne = [];
                            const Qe = ee => {
                              Ne.length > 0 && (fe.push((0, de.jsx)(Uf.e, {
                                text: Ne
                              }, `run-${ee}`)), Ne = [])
                            };
                            return Me.forEach(((ee, Me) => {
                              "icon" !== TM(ee) || CM(ee.icon) ? Ne.push(ee) : (Qe(Me), fe.push((0, de.jsx)(kf, {
                                part: ee,
                                assets: Be
                              }, `icon-${Me}`)))
                            })), Qe(Me.length), (0, de.jsx)("div", {
                              className: Ee()("DocsStyledTextPreview", Pe),
                              children: fe
                            })
                          }
                          const mf = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Of = null;

                          function Rf(ee) {
                            if (Of ??= document.createElement("canvas").getContext("2d"), !Of) return "#000000";
                            Of.fillStyle = "#000000", Of.fillStyle = ee;
                            const Me = Of.fillStyle;
                            return Me.startsWith("#") ? Me : "#000000"
                          }

                          function uf(ee) {
                            let {
                              value: Me,
                              label: Pe,
                              onChange: Be
                            } = ee;
                            return (0, de.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, de.jsx)("input", {
                                type: "color",
                                value: Rf(Me),
                                "aria-label": `${Pe} picker`,
                                onChange: ee => {
                                  Be(ee.target.value)
                                }
                              }), (0, de.jsx)("input", {
                                type: "text",
                                value: Me,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Pe,
                                spellCheck: !1,
                                onChange: ee => {
                                  Be(ee.target.value)
                                }
                              })]
                            })
                          }

                          function Zf(ee) {
                            let {
                              value: Me,
                              fontAwesomeIcons: Pe,
                              onChange: fe
                            } = ee;
                            const Ne = ZB(),
                              [Qe, Fe] = (0, Be.useState)(CM(Me) ? "fontAwesome" : "bloxd"),
                              [ge, Ue] = (0, Be.useState)(""),
                              Ke = ge.trim().toLowerCase(),
                              ke = "bloxd" === Qe ? gf.b : Pe,
                              ie = Ke ? ke.filter((ee => ee.toLowerCase().includes(Ke))) : ke;
                            return (0, de.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, de.jsx)("input", {
                                type: "text",
                                value: Me,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ee => {
                                  fe(ee.target.value)
                                }
                              }), (0, de.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, de.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ee => (0, de.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Qe === ee,
                                    className: Ee()("DocsVariantChip", {
                                      Active: Qe === ee
                                    }),
                                    onClick: () => {
                                      Fe(ee)
                                    },
                                    children: "bloxd" === ee ? `Bloxd icons (${gf.b.length})` : `Font Awesome (${Pe.length})`
                                  }, ee))), (0, de.jsx)("input", {
                                    type: "search",
                                    value: ge,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ee => {
                                      Ue(ee.target.value)
                                    }
                                  })
                                ]
                              }), (0, de.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [ie.map((ee => {
                                  const Pe = "bloxd" === Qe ? Kf(Ne, ee) : null;
                                  return (0, de.jsx)("button", {
                                    type: "button",
                                    title: ee,
                                    "aria-label": ee,
                                    "aria-pressed": ee === Me,
                                    className: Ee()("DocsIconPickerOption", {
                                      Active: ee === Me
                                    }),
                                    onClick: () => {
                                      fe(ee)
                                    },
                                    children: "fontAwesome" === Qe ? (0, de.jsx)(SP.c, {
                                      name: ee
                                    }) : Pe ? (0, de.jsx)("img", {
                                      src: Pe,
                                      alt: ""
                                    }) : (0, de.jsx)(Oe, {
                                      name: "image"
                                    })
                                  }, ee)
                                })), 0 === ie.length && (0, de.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", ge, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Sf(ee) {
                            let {
                              property: Me,
                              value: Pe,
                              fontAwesomeIcons: Be,
                              onChange: fe
                            } = ee;
                            const {
                              field: Ee,
                              label: Ne
                            } = Me, Qe = ee => "" !== ee || Me.isRequired ? ee : void 0;
                            switch (Ee.kind) {
                              case "text":
                                return Ee.multiline ? (0, de.jsx)("textarea", {
                                  value: String(null !== Pe && void 0 !== Pe ? Pe : ""),
                                  rows: 2,
                                  "aria-label": Ne,
                                  onChange: ee => {
                                    fe(ee.target.value)
                                  }
                                }) : (0, de.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Pe && void 0 !== Pe ? Pe : ""),
                                  "aria-label": Ne,
                                  onChange: ee => {
                                    fe(Qe(ee.target.value))
                                  }
                                });
                              case "size":
                                return (0, de.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Pe && void 0 !== Pe ? Pe : ""),
                                  placeholder: Me.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Ne,
                                  spellCheck: !1,
                                  onChange: ee => {
                                    fe(Qe(ee.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, de.jsx)(uf, {
                                  value: String(null !== Pe && void 0 !== Pe ? Pe : ""),
                                  label: Ne,
                                  onChange: ee => {
                                    fe(Qe(ee))
                                  }
                                });
                              case "colours": {
                                const ee = Array.isArray(Pe) ? Pe : [],
                                  Me = ee => {
                                    fe(ee.length > 0 ? ee : void 0)
                                  };
                                return (0, de.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ee.map(((Pe, Be) => (0, de.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, de.jsx)(uf, {
                                      value: Pe,
                                      label: `${Ne} ${Be+1}`,
                                      onChange: Pe => {
                                        Me(ee.map(((ee, Me) => Me === Be ? Pe : ee)))
                                      }
                                    }), (0, de.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Be+1}`,
                                      onClick: () => {
                                        Me(ee.filter(((ee, Me) => Me !== Be)))
                                      },
                                      children: (0, de.jsx)(Oe, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Be))), (0, de.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Pe;
                                      Me([...ee, null !== (Pe = ee.at(-1)) && void 0 !== Pe ? Pe : "#ffffff"])
                                    },
                                    children: [(0, de.jsx)(Oe, {
                                      name: "plus"
                                    }), 0 === ee.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Fe;
                                const ee = "number" === typeof Pe ? Pe : Number(null !== (Fe = Me.defaultText) && void 0 !== Fe ? Fe : 0);
                                return (0, de.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, de.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ee,
                                    "aria-label": Ne,
                                    onChange: ee => {
                                      fe(Number(ee.target.value))
                                    }
                                  }), (0, de.jsx)("output", {
                                    children: ee.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, de.jsxs)("select", {
                                  value: String(null !== Pe && void 0 !== Pe ? Pe : ""),
                                  "aria-label": Ne,
                                  onChange: ee => {
                                    fe(Qe(ee.target.value))
                                  },
                                  children: [!Me.isRequired && (0, de.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Me.defaultText, ")"]
                                  }), Ee.options.map((ee => (0, de.jsx)("option", {
                                    value: ee,
                                    children: ee
                                  }, ee)))]
                                });
                              case "icon":
                                return (0, de.jsx)(Zf, {
                                  value: String(null !== Pe && void 0 !== Pe ? Pe : ""),
                                  fontAwesomeIcons: Be,
                                  onChange: fe
                                })
                            }
                          }

                          function rf(ee) {
                            let Me;
                            try {
                              Me = JSON.parse(ee)
                            } catch (Pe) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Pe.message}`
                              }
                            }
                            return PP(Me) ? {
                              part: Me,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function If(ee) {
                            let {
                              parts: Me,
                              index: Pe,
                              fontAwesomeIcons: fe,
                              onChange: Ee,
                              sL: Ne,
                              onClose: Qe
                            } = ee;
                            const Fe = (0, Be.useContext)(mM),
                              Ue = (0, Be.useRef)(null),
                              Ke = Me[Pe],
                              ke = TM(Ke),
                              [ie, me] = (0, Be.useState)((() => JSON.stringify(Ke, null, 2))),
                              Re = (0, Be.useMemo)((() => "other" === ke ? rf(ie).error : null), [ke, ie]);
                            (0, Be.useEffect)((() => {
                              var ee;
                              null === (ee = Ue.current) || void 0 === ee || ee.focus()
                            }), []);
                            const ue = (0, de.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ee => {
                                ee.target === ee.currentTarget && Qe()
                              },
                              children: (0, de.jsxs)("div", {
                                ref: Ue,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Pe+1}: ${WM[ke]}`,
                                tabIndex: -1,
                                onKeyDown: ee => {
                                  "Escape" === ee.key ? (ee.stopPropagation(), Qe()) : "Tab" === ee.key && Ue.current && function(ee, Me) {
                                    const Pe = Array.from(ee.querySelectorAll(iM.c)),
                                      Be = Pe[0],
                                      fe = Pe.at(-1);
                                    if (!Be || !fe) return;
                                    const Ee = document.activeElement;
                                    !Me.shiftKey || Ee !== Be && Ee !== ee ? Me.shiftKey || Ee !== fe || (Me.preventDefault(), Be.focus()) : (Me.preventDefault(), fe.focus())
                                  }(Ue.current, ee)
                                },
                                children: [(0, de.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, de.jsxs)("div", {
                                    children: [(0, de.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Pe + 1]
                                    }), (0, de.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: WM[ke]
                                    })]
                                  }), (0, de.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Qe,
                                    children: (0, de.jsx)(Oe, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, de.jsx)(df, {
                                  parts: Me,
                                  className: "DocsTextDialogPreview"
                                }), (0, de.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === ke ? (0, de.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, de.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, de.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: ie,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ee => {
                                        me(ee.target.value);
                                        const Me = rf(ee.target.value);
                                        null !== Me.part && Ee(Me.part)
                                      }
                                    }), Re && (0, de.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Re
                                    })]
                                  }) : HM[ke].map((ee => {
                                    const Me = zM(Ke, ee.path),
                                      Pe = ee.isRequired ? JSON.stringify(cM(Ke, ee.path)) === JSON.stringify(Ke) : void 0 === Me;
                                    return (0, de.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, de.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, de.jsx)("span", {
                                          children: ee.label
                                        }), (0, de.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Pe,
                                          "aria-label": `Reset ${ee.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Ee(cM(Ke, ee.path))
                                          },
                                          children: [(0, de.jsx)(Oe, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, de.jsx)(Sf, {
                                        property: ee,
                                        value: Me,
                                        fontAwesomeIcons: fe,
                                        onChange: Me => {
                                          Ee(pM(Ke, ee.path, Me))
                                        }
                                      }), !ee.isRequired && (0, de.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ee.defaultText]
                                      })]
                                    }, ee.path.join("."))
                                  }))
                                }), (0, de.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, de.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Ne,
                                    children: [(0, de.jsx)(Oe, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, de.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Qe,
                                    children: "Done"
                                  })]
                                }), (0, de.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: mf.map((ee => (0, de.jsx)("option", {
                                    value: ee
                                  }, ee)))
                                })]
                              })
                            });
                            return Fe ? (0, ge.createPortal)(ue, Fe) : ue
                          }
                          const Df = [{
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
                            bf = Object.keys(YM);

                          function vf(ee) {
                            let {
                              fontAwesomeIcons: Me
                            } = ee;
                            const [Pe, fe] = (0, Be.useState)(Df[0].parts), [Ne, Qe] = (0, Be.useState)((() => tM(Df[0].parts))), [Fe, ge] = (0, Be.useState)(null), [Ue, Ke] = (0, Be.useState)(!1), [ke, ie] = (0, Be.useState)(null), [me, Re] = (0, Be.useState)(!1), [ue, Ze] = (0, Be.useState)(null), Se = (0, Be.useRef)(null), re = tM(Pe);
                            (0, Be.useLayoutEffect)((() => {
                              var ee;
                              if (!ue) return;
                              const Me = ee => {
                                  var Me;
                                  return null === (Me = Se.current) || void 0 === Me ? void 0 : Me.querySelector(`[data-focus-key="${ee}"]`)
                                },
                                Pe = Me(ue.key);
                              null === (ee = Pe && !Pe.disabled ? Pe : Me(ue.fallback)) || void 0 === ee || ee.focus(), Ze(null)
                            }), [ue]);
                            const Ie = ee => {
                                fe(ee), Qe(tM(ee)), ge(null)
                              },
                              be = ee => {
                                Ie(Pe.filter(((Me, Pe) => Pe !== ee))), Ze({
                                  key: `edit-${Math.min(ee,Pe.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              ve = (ee, Me) => {
                                const Be = [...Pe],
                                  [fe] = Be.splice(ee, 1);
                                Be.splice(ee + Me, 0, fe), Ie(Be);
                                Ze({
                                  key: `${Me<0?"up":"down"}-${ee+Me}`,
                                  fallback: `edit-${ee+Me}`
                                })
                              };
                            return (0, de.jsxs)("section", {
                              ref: Se,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, de.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, de.jsxs)("div", {
                                  children: [(0, de.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, de.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, de.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Df.map((ee => (0, de.jsx)("button", {
                                  type: "button",
                                  className: Ee()("DocsVariantChip", {
                                    Active: re === tM(ee.parts)
                                  }),
                                  onClick: () => {
                                    Ie(ee.parts)
                                  },
                                  children: ee.label
                                }, ee.label)))
                              }), (0, de.jsx)(df, {
                                parts: Pe,
                                className: "DocsTextEditorPreview"
                              }), (0, de.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, de.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, de.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, de.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Pe.map(((ee, Me) => {
                                      const Be = TM(ee);
                                      return (0, de.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, de.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Me}`,
                                          "aria-label": `Edit part ${Me+1}, ${WM[Be]}`,
                                          onClick: () => {
                                            ie(Me)
                                          },
                                          children: [(0, de.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: WM[Be]
                                          }), (0, de.jsx)(df, {
                                            parts: [ee],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Be && (0, de.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: jM(ee)
                                          })]
                                        }), (0, de.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, de.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Me+1} up`,
                                            "data-focus-key": `up-${Me}`,
                                            disabled: 0 === Me,
                                            onClick: () => {
                                              ve(Me, -1)
                                            },
                                            children: (0, de.jsx)(Oe, {
                                              name: "chevron-up"
                                            })
                                          }), (0, de.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Me+1} down`,
                                            "data-focus-key": `down-${Me}`,
                                            disabled: Me === Pe.length - 1,
                                            onClick: () => {
                                              ve(Me, 1)
                                            },
                                            children: (0, de.jsx)(Oe, {
                                              name: "chevron-down"
                                            })
                                          }), (0, de.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Me+1}`,
                                            onClick: () => {
                                              be(Me)
                                            },
                                            children: (0, de.jsx)(Oe, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Me)
                                    })), 0 === Pe.length && (0, de.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, de.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ee => {
                                      "Escape" === ee.key && me && (ee.stopPropagation(), Re(!1), Ze({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, de.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": me,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Re(!me)
                                      },
                                      children: [(0, de.jsx)(Oe, {
                                        name: "plus"
                                      }), "Add a part", (0, de.jsx)(Oe, {
                                        name: me ? "chevron-up" : "chevron-down"
                                      })]
                                    }), me && (0, de.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: bf.map((ee => (0, de.jsx)("li", {
                                        children: (0, de.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ee => {
                                              Ie([...Pe, YM[ee]]), Re(!1), ie(Pe.length)
                                            })(ee)
                                          },
                                          children: WM[ee]
                                        })
                                      }, ee)))
                                    })]
                                  })]
                                }), (0, de.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, de.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, de.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Ue,
                                      onClick: () => {
                                        Ke(!Ue)
                                      },
                                      children: [(0, de.jsx)(Oe, {
                                        name: Ue ? "check" : "pencil"
                                      }), Ue ? "Done" : "Edit"]
                                    })]
                                  }), Ue ? (0, de.jsxs)(de.Fragment, {
                                    children: [(0, de.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Ne,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ee => {
                                        Qe(ee.target.value);
                                        const Me = BP(ee.target.value);
                                        ge(Me.error), Me.parts && fe(Me.parts)
                                      }
                                    }), Fe && (0, de.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Fe
                                    })]
                                  }) : (0, de.jsx)(De, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${re})`
                                  })]
                                })]
                              }), null !== ke && ke < Pe.length && (0, de.jsx)(If, {
                                parts: Pe,
                                index: ke,
                                fontAwesomeIcons: Me,
                                onChange: ee => {
                                  ((ee, Me) => {
                                    Ie(Pe.map(((Pe, Be) => Be === ee ? Me : Pe)))
                                  })(ke, ee)
                                },
                                sL: () => {
                                  be(ke), ie(null)
                                },
                                onClose: () => {
                                  ie(null), Ze({
                                    key: `edit-${ke}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var nf = Pe(6002),
                            Af = Pe(5987),
                            af = Pe(6e3),
                            of = Pe(6008);
                          const wf = 40,
                            Jf = 800,
                            Xf = 150,
                            lf = 8e3,
                            Gf = 2e3;

                          function Vf(ee, Me) {
                            return 12 * Math.log2(Me / ee)
                          }

                          function yf(ee, Me) {
                            return Math.round(ee * 2 ** (Me / 12) * 10) / 10
                          }

                          function Lf(ee) {
                            return `${ee} ms`
                          }

                          function Cf(ee) {
                            return `${ee} st`
                          }
                          const Wf = [{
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

                          function Yf(ee) {
                            let {
                              synth: Me,
                              onChange: Pe
                            } = ee;
                            const Be = (0, nf.l)(Me);
                            return (0, de.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, de.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, de.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, de.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, de.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, de.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, de.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: nf.i.map((ee => (0, de.jsx)("button", {
                                      type: "button",
                                      className: Ee()("DocsVariantChip", {
                                        Active: Me.waveform === ee
                                      }),
                                      "aria-pressed": Me.waveform === ee,
                                      onClick: () => {
                                        Pe({
                                          waveform: ee
                                        })
                                      },
                                      children: ee
                                    }, ee)))
                                  })]
                                }), (0, de.jsx)(tB, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Vf(wf, Jf),
                                  step: .1,
                                  value: Vf(wf, Me.pitchHz),
                                  format: () => `${Me.pitchHz} Hz`,
                                  onChange: ee => {
                                    Pe({
                                      pitchHz: yf(wf, ee)
                                    })
                                  }
                                }), (0, de.jsx)(tB, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Me.syllableMs,
                                  format: Lf,
                                  onChange: ee => {
                                    Pe({
                                      syllableMs: ee
                                    })
                                  }
                                }), (0, de.jsx)(tB, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Me.volume,
                                  onChange: ee => {
                                    Pe({
                                      volume: ee
                                    })
                                  }
                                })]
                              }), (0, de.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, de.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, de.jsx)(tB, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Me.durationMs,
                                  format: Lf,
                                  onChange: ee => {
                                    Pe({
                                      durationMs: ee
                                    })
                                  }
                                }), (0, de.jsx)(tB, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Be.durationMs,
                                  step: 1,
                                  value: Be.attackMs,
                                  format: Lf,
                                  onChange: ee => {
                                    Pe({
                                      attackMs: ee
                                    })
                                  }
                                }), (0, de.jsx)(tB, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Be.durationMs - Be.attackMs,
                                  step: 1,
                                  value: Be.releaseMs,
                                  format: Lf,
                                  onChange: ee => {
                                    Pe({
                                      releaseMs: ee
                                    })
                                  }
                                }), (0, de.jsx)(tB, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Me.glideSemitones,
                                  format: Cf,
                                  onChange: ee => {
                                    Pe({
                                      glideSemitones: ee
                                    })
                                  }
                                }), (0, de.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, de.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Me.lowpassHz,
                                    onChange: ee => {
                                      Pe({
                                        lowpassHz: ee.target.checked ? Gf : null
                                      })
                                    }
                                  }), (0, de.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Me.lowpassHz && (0, de.jsx)(tB, {
                                  label: "Filter",
                                  min: 0,
                                  max: Vf(Xf, lf),
                                  step: .1,
                                  value: Vf(Xf, Me.lowpassHz),
                                  format: () => `${Me.lowpassHz} Hz`,
                                  onChange: ee => {
                                    Pe({
                                      lowpassHz: yf(Xf, ee)
                                    })
                                  }
                                })]
                              }), (0, de.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, de.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Wf.map((ee => {
                                  let {
                                    key: Be,
                                    label: fe,
                                    max: Ee
                                  } = ee;
                                  return (0, de.jsx)(tB, {
                                    label: fe,
                                    min: 0,
                                    max: Ee,
                                    step: .1,
                                    value: Me.intonation[Be],
                                    format: Cf,
                                    onChange: ee => {
                                      Pe({
                                        intonation: {
                                          ...Me.intonation,
                                          [Be]: ee
                                        }
                                      })
                                    }
                                  }, Be)
                                }))]
                              })]
                            })
                          }
                          const Tf = Object.keys(nf.k),
                            xf = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Hf(ee) {
                            var Me;
                            const Pe = JSON.stringify((0, nf.l)(ee));
                            return null !== (Me = Tf.find((ee => JSON.stringify((0, nf.l)(nf.k[ee])) === Pe))) && void 0 !== Me ? Me : null
                          }

                          function qf(ee) {
                            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ee || null === ee) return JSON.stringify(ee);
                            return `{\n${Object.entries(ee).map((ee=>{let[Pe,Be]=ee;return`${Me}    ${Pe}: ${qf(Be,`${Me}    `)},`})).join("\n")}\n${Me}}`
                          }

                          function zf(ee, Me, Pe) {
                            const Be = Hf(ee),
                              fe = [`    line: ${JSON.stringify(Me)},`];
                            return Pe && fe.push(`    speakerName: ${JSON.stringify(Pe)},`), fe.push("    voice,"), `const voice = ${Be?JSON.stringify(Be):qf((0,nf.l)(ee))}\n\napi.setClientOption(playerId, "dialogue", {\n${fe.join("\n")}\n})`
                          }
                          const pf = 400,
                            jf = 90;
                          let sf = null;

                          function hf(ee, Me, Pe) {
                            return sf ??= new AudioContext, sf.resume(), (0, of.b)(sf, sf.destination, ee, Me, Pe, (() => {}))
                          }

                          function tf() {
                            const [ee, Me] = (0, Be.useState)(nf.k.regular), [Pe, fe] = (0, Be.useState)(xf[0]), [Ne, Qe] = (0, Be.useState)("Innkeeper"), [Fe, ge] = (0, Be.useState)(0), Ue = UB((ee => ee.volume)), Ke = (0, Be.useRef)(null), ke = (0, Be.useRef)(0), ie = (0, Be.useRef)(0), me = () => {
                              var ee;
                              null === (ee = Ke.current) || void 0 === ee || ee.call(Ke), Ke.current = null
                            };
                            (0, Be.useEffect)((() => () => {
                              var ee;
                              null === (ee = Ke.current) || void 0 === ee || ee.call(Ke), window.clearTimeout(ke.current)
                            }), []);
                            const Re = (0, Be.useMemo)((() => ({
                                line: Pe,
                                speakerName: Ne || void 0,
                                voice: ee
                              })), [Pe, Ne, ee]),
                              ue = (0, Be.useRef)(Re);
                            ue.current = Re;
                            const Se = Hf(ee),
                              re = ee => {
                                window.clearTimeout(ke.current), me();
                                const {
                                  plan: Me,
                                  synth: Pe
                                } = (0, af.e)(ee);
                                Pe && (Ke.current = hf(Pe, Me.blips, Ue)), ge((ee => ee + 1))
                              },
                              Ie = zf(ee, Pe, Ne);
                            return (0, de.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, de.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, de.jsxs)("div", {
                                  children: [(0, de.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, de.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, de.jsx)(Ze, {
                                  text: Ie,
                                  label: "Copy code"
                                })]
                              }), (0, de.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Tf.map((ee => (0, de.jsx)("button", {
                                  type: "button",
                                  className: Ee()("DocsVariantChip", {
                                    Active: Se === ee
                                  }),
                                  "aria-pressed": Se === ee,
                                  onClick: () => {
                                    (ee => {
                                      const Pe = nf.k[ee];
                                      Me(Pe), re({
                                        ...Re,
                                        voice: Pe
                                      })
                                    })(ee)
                                  },
                                  children: ee
                                }, ee))), !Se && (0, de.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, de.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, de.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, de.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, de.jsx)(Af.b, {
                                      display: Re
                                    }, Fe)
                                  }), (0, de.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ee => {
                                      ee.preventDefault(), re(Re)
                                    },
                                    children: [(0, de.jsx)("input", {
                                      value: Pe,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ee => {
                                        fe(ee.target.value)
                                      }
                                    }), (0, de.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, de.jsx)(Oe, {
                                        name: "play"
                                      }), (0, de.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, de.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: xf.map((ee => (0, de.jsx)("button", {
                                      type: "button",
                                      className: Ee()("DocsVariantChip", {
                                        Active: Pe === ee
                                      }),
                                      onClick: () => {
                                        var Me;
                                        fe(Me = ee), re({
                                          ...Re,
                                          line: Me
                                        })
                                      },
                                      children: ee
                                    }, ee)))
                                  }), (0, de.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, de.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, de.jsx)("input", {
                                      value: Ne,
                                      placeholder: "No name",
                                      onChange: ee => {
                                        Qe(ee.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, de.jsx)(Yf, {
                                  synth: ee,
                                  onChange: Pe => {
                                    const Be = {
                                      ...ee,
                                      ...Pe
                                    };
                                    Me(Be);
                                    const fe = {
                                        ...Re,
                                        voice: Be
                                      },
                                      Ee = performance.now();
                                    if (Ee - ie.current >= jf) {
                                      ie.current = Ee, me();
                                      const ee = (0, af.e)(fe).plan.blips[0];
                                      ee && (Ke.current = hf((0, nf.l)(Be), [{
                                        ...ee,
                                        atMs: 0
                                      }], Ue))
                                    }
                                    window.clearTimeout(ke.current), ke.current = window.setTimeout((() => {
                                      re(ue.current)
                                    }), pf)
                                  }
                                })]
                              }), (0, de.jsx)(De, {
                                code: Ie,
                                lang: "ts"
                              })]
                            })
                          }
                          var eE = Pe(6027);
                          const ME = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            PE = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            BE = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${PE}`, "g"), eE.i],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, eE.i]
                            ];

                          function fE(ee) {
                            return `${ee.pageId}#${ee.anchor}`
                          }
                          let EE, NE, QE;

                          function FE(ee) {
                            const Me = (0, be.g)(ee),
                              Pe = new Set;
                            for (const [, , Be] of Me.matchAll(be.b)) {
                              const ee = Be.startsWith("#") ? Te(Be) : null,
                                Me = ee ? fE({
                                  pageId: ee.page.id,
                                  anchor: ee.anchor
                                }) : null;
                              null !== Me && (EE || (EE = new Set(Ve.flatMap((ee => ae(ee.layout) ? We(ee).sections.map((Me => fE({
                                pageId: ee.id,
                                anchor: Me.heading.anchor
                              }))) : [])))), EE).has(Me) && Pe.add(Me)
                            }
                            for (const [, , Be] of Me.matchAll(ME)) {
                              const ee = kM(Be);
                              ee && Pe.add(fE(ee))
                            }
                            return Pe
                          }

                          function gE(ee, Me) {
                            const Pe = new Set,
                              Be = function(ee) {
                                return ee.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ee);
                            for (const [, fe] of Be.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Pe.add(fe);
                            for (const [fe, Ee] of BE)
                              for (const [, ee] of(0, eE.c)(Be, fe, Ee)) Me.has(ee) && Pe.add(ee);
                            return Pe
                          }

                          function UE(ee, Me, Pe, Be) {
                            const fe = ee.get(Me);
                            fe ? !Be && fe.some((ee => ee.pageId === Pe.pageId)) || fe.push(Pe) : ee.set(Me, [Pe])
                          }
                          const KE = /^[A-Za-z_$][\w$]*$/;

                          function kE(ee) {
                            return KE.test(ee.name) ? ee.name : "options"
                          }

                          function iE(ee, Me) {
                            const Pe = ee.params.map(kE).join(", ");
                            return Me ? `${ee.name} = (${Pe}) => {\n\t\n}` : `api.${ee.name}(${Pe})`
                          }

                          function dE(ee) {
                            let {
                              method: Me,
                              isCallback: Pe
                            } = ee;
                            return (0, de.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, de.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Pe ? (0, de.jsxs)(de.Fragment, {
                                  children: [(0, de.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Me.name
                                  }), (0, de.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, de.jsxs)(de.Fragment, {
                                  children: [(0, de.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, de.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Me.name
                                  }), (0, de.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Me.params.map(((ee, Pe) => (0, de.jsxs)(Be.Fragment, {
                                  children: [Pe > 0 && (0, de.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, de.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Me.name}-${kE(ee)}`,
                                    children: ee.name
                                  })]
                                }, ee.name))), (0, de.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Pe ? ") => " : ")"
                                }), Pe && !Me.returns && (0, de.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Me.returns && Me.returns.type && (0, de.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Pe && (0, de.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, de.jsx)(nM, {
                                  type: Me.returns.type
                                })]
                              })]
                            })
                          }

                          function mE(ee) {
                            let {
                              title: Me,
                              references: Pe
                            } = ee;
                            const fe = (0, Be.useContext)(dM);
                            return (0, de.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, de.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Me
                              }), Pe.map((ee => (0, de.jsx)(Ne.d, {
                                to: He(fe, Le(ee.pageId), ee.anchor),
                                children: ee.label
                              }, `${ee.pageId}#${ee.anchor}`)))]
                            })
                          }

                          function OE(ee) {
                            var Me, Pe;
                            let {
                              pageId: Be,
                              anchor: fe
                            } = ee;
                            const Ee = fE({
                                pageId: Be,
                                anchor: fe
                              }),
                              Ne = null !== (Me = function() {
                                if (!QE) {
                                  QE = new Map;
                                  const Be = new Set(Ve.filter((ee => "callbacks" === ee.layout)).flatMap((ee => We(ee).sections.map((ee => ee.heading.text)))));
                                  for (const fe of Ve)
                                    if ("article" === fe.layout || "snippets" === fe.layout)
                                      for (const Ee of (0, be.t)(We(fe)))
                                        for (const {
                                            code: Ne
                                          }
                                          of(0, be.j)(Ee.blocks))
                                          for (const Qe of gE(Ne, Be)) {
                                            const Be = KM().get(Qe);
                                            if (Be) {
                                              var ee, Me, Pe;
                                              const Ne = {
                                                pageId: fe.id,
                                                anchor: null !== (ee = null === (Me = Ee.heading) || void 0 === Me ? void 0 : Me.anchor) && void 0 !== ee ? ee : "",
                                                label: null !== (Pe = fe.navTitle) && void 0 !== Pe ? Pe : fe.title
                                              };
                                              UE(QE, fE(Be), Ne, !1)
                                            }
                                          }
                                }
                                return QE
                              }().get(Ee)) && void 0 !== Me ? Me : [],
                              Qe = null !== (Pe = function() {
                                if (!NE) {
                                  NE = new Map;
                                  const ee = Le("changelog");
                                  for (const Me of We(ee).sections) {
                                    const Pe = new Set(Me.blocks.flatMap((ee => [...FE(ee)])));
                                    for (const Be of Pe) {
                                      const Pe = {
                                        pageId: ee.id,
                                        anchor: Me.heading.anchor,
                                        label: Me.heading.text
                                      };
                                      UE(NE, Be, Pe, !0)
                                    }
                                  }
                                }
                                return NE
                              }().get(Ee)) && void 0 !== Pe ? Pe : [];
                            return 0 === Ne.length && 0 === Qe.length ? null : (0, de.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Ne.length > 0 && (0, de.jsx)(mE, {
                                title: "Used in",
                                references: Ne
                              }), Qe.length > 0 && (0, de.jsx)(mE, {
                                title: "Changelog",
                                references: Qe
                              })]
                            })
                          }

                          function RE(ee) {
                            let {
                              method: Me,
                              pageId: Pe,
                              anchor: Be,
                              isCallback: fe
                            } = ee;
                            const Ee = fe ? void 0 : QM().get(Me.name),
                              Ne = Me.description.length > 0 || null === Ee || void 0 === Ee || !Ee.description ? Me.description : (0, be.x)(Ee.description);
                            return (0, de.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, de.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, de.jsx)(gP, {
                                  level: 2,
                                  text: Me.name,
                                  anchor: Be,
                                  className: "DocsCardTitle"
                                }), (0, de.jsx)(Ze, {
                                  text: iE(Me, fe),
                                  label: fe ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, de.jsx)(dE, {
                                method: Me,
                                isCallback: fe
                              }), Ee && null !== Ee.deprecation && (0, de.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, de.jsx)("strong", {
                                  children: "Deprecated"
                                }), Ee.deprecation && (0, de.jsxs)(de.Fragment, {
                                  children: [": ", (0, de.jsx)(DM, {
                                    text: (Qe = Ee.deprecation, (0, eE.q)(Qe, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, eE.e)("`\\w"), (ee => {
                                      let [Me] = ee;
                                      return KM().has(Me) ? `\`${Me}\`` : Me
                                    })))
                                  })]
                                })]
                              }), Ne.length > 0 && (0, de.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, de.jsx)(iP, {
                                  blocks: Ne
                                })
                              }), Me.params.length > 0 && (0, de.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, de.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, de.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Me.params.map((ee => (0, de.jsxs)("div", {
                                    id: `${Me.name}-${kE(ee)}`,
                                    className: "DocsParam",
                                    children: [(0, de.jsxs)("dt", {
                                      children: [(0, de.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ee.name
                                      }), (0, de.jsx)(nM, {
                                        type: ee.type
                                      })]
                                    }), ee.description && (0, de.jsx)("dd", {
                                      children: (0, de.jsx)(DM, {
                                        text: ee.description
                                      })
                                    })]
                                  }, ee.name)))
                                })]
                              }), Me.returns && (Me.returns.type || Me.returns.description.length > 0) && (0, de.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, de.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, de.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Me.returns.type && (0, de.jsx)(nM, {
                                    type: Me.returns.type
                                  }), Me.returns.description.length > 0 && (0, de.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, de.jsx)(iP, {
                                      blocks: Me.returns.description
                                    })
                                  })]
                                })]
                              }), (0, de.jsx)(OE, {
                                pageId: Pe,
                                anchor: Be
                              })]
                            });
                            var Qe
                          }

                          function uE(ee) {
                            var Me;
                            return null !== ee.defaultValue && "undefined" !== ee.defaultValue ? ee.defaultValue : null !== (Me = ee.example) && void 0 !== Me ? Me : "value"
                          }

                          function ZE(ee) {
                            let {
                              setting: Me,
                              pageId: Pe,
                              anchor: Be,
                              setterSnippet: fe
                            } = ee;
                            const Ee = null === Me.defaultValue ? null : uM(Me.defaultValue);
                            return (0, de.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, de.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, de.jsx)(gP, {
                                  level: 2,
                                  text: Me.name,
                                  anchor: Be,
                                  className: "DocsCardTitle"
                                }), (0, de.jsx)(Ze, {
                                  text: fe(Me.name, uE(Me)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, de.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, de.jsxs)("div", {
                                  children: [(0, de.jsx)("dt", {
                                    children: "Type"
                                  }), (0, de.jsx)("dd", {
                                    children: (0, de.jsx)(nM, {
                                      type: Me.type
                                    })
                                  })]
                                }), null !== Me.defaultValue && (0, de.jsxs)("div", {
                                  children: [(0, de.jsx)("dt", {
                                    children: "Default"
                                  }), (0, de.jsx)("dd", {
                                    children: (0, de.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Ee && (0, de.jsx)(ZM, {
                                        colour: Ee
                                      }), Me.defaultValue]
                                    })
                                  })]
                                }), null !== Me.example && (0, de.jsxs)("div", {
                                  children: [(0, de.jsx)("dt", {
                                    children: "Example"
                                  }), (0, de.jsx)("dd", {
                                    children: (0, de.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Me.example
                                    })
                                  })]
                                })]
                              }), Me.description.length > 0 && (0, de.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, de.jsx)(iP, {
                                  blocks: Me.description
                                })
                              }), (0, de.jsx)(OE, {
                                pageId: Pe,
                                anchor: Be
                              })]
                            })
                          }

                          function SE(ee) {
                            let {
                              section: Me
                            } = ee;
                            return (0, de.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, de.jsx)(gP, {
                                level: 2,
                                text: Me.heading.text,
                                anchor: Me.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, de.jsx)("div", {
                                className: "DocsProse",
                                children: (0, de.jsx)(iP, {
                                  blocks: Me.blocks
                                })
                              })]
                            })
                          }

                          function rE(ee) {
                            let {
                              section: Me
                            } = ee;
                            return (0, de.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, de.jsx)(gP, {
                                level: Me.heading.level,
                                text: Me.heading.text,
                                anchor: Me.heading.anchor
                              }), (0, de.jsx)(iP, {
                                blocks: Me.blocks
                              })]
                            })
                          }
                          const IE = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function DE(ee) {
                            let {
                              page: Me,
                              section: Pe
                            } = ee;
                            if ("methods" === Me.layout || "callbacks" === Me.layout) return (0, de.jsx)(RE, {
                              method: DP(Pe),
                              pageId: Me.id,
                              anchor: Pe.heading.anchor,
                              isCallback: "callbacks" === Me.layout
                            });
                            if ("settings" === Me.layout) {
                              const ee = function(ee) {
                                const Me = {
                                  name: ee.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Be of ee.blocks) {
                                  var Pe;
                                  if (IP(Be)) continue;
                                  const ee = "paragraph" === Be.kind ? Be.text.match(bP) : null;
                                  if (!ee) {
                                    Me.description.push(Be);
                                    continue
                                  }
                                  const fe = null !== (Pe = rP(ee[2])) && void 0 !== Pe ? Pe : ee[2];
                                  "Type" === ee[1] ? Me.type = fe : "Default" === ee[1] ? Me.defaultValue = fe : "" !== fe && (Me.example = fe)
                                }
                                return Me.type ? Me : null
                              }(Pe);
                              if (ee) return (0, de.jsx)(ZE, {
                                setting: ee,
                                pageId: Me.id,
                                anchor: Pe.heading.anchor,
                                setterSnippet: Me.setterSnippet
                              })
                            }
                            return "snippets" === Me.layout ? (0, de.jsx)(SE, {
                              section: Pe
                            }) : "changelog" === Me.layout ? (0, de.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, de.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, de.jsx)(gP, {
                                  level: 2,
                                  text: Pe.heading.text,
                                  anchor: Pe.heading.anchor
                                })
                              }), (0, de.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, de.jsx)(iP, {
                                  blocks: vP(Pe.blocks)
                                })
                              })]
                            }) : Me.gallery ? (0, de.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, de.jsx)(gP, {
                                level: Pe.heading.level,
                                text: Pe.heading.text,
                                anchor: Pe.heading.anchor
                              }), (0, de.jsx)(nB, {
                                kind: Me.gallery,
                                content: We(Me),
                                blocks: Pe.blocks
                              })]
                            }) : (0, de.jsx)(rE, {
                              section: Pe
                            })
                          }

                          function bE(ee) {
                            let {
                              page: Me,
                              onTocChange: Pe
                            } = ee;
                            const fe = We(Me),
                              [Ee, Ne] = (0, Be.useState)(""),
                              Qe = "article" !== Me.layout,
                              Fe = OP(Me.gallery) ? Me.gallery : null,
                              ge = null !== Fe,
                              Ue = Ee.trim().toLowerCase(),
                              Ke = (0, Be.useRef)(null),
                              ke = (0, Be.useCallback)((ee => {
                                var Me;
                                null === (Me = Ke.current) || void 0 === Me || Me.preview(ee)
                              }), []),
                              ie = (0, Be.useMemo)((() => {
                                if (!Me.hasParticlePlayground) return [];
                                const ee = oP(fe.intro).find((ee => "names" === ee.kind && !ee.names.some((ee => null !== CP(ee.name)))));
                                return "names" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.names.map((ee => ee.name)) : []
                              }), [Me, fe]),
                              me = (0, Be.useMemo)((() => {
                                if (!Me.hasTextPlayground) return [];
                                const ee = fe.sections.flatMap((ee => ee.blocks.flatMap((ee => {
                                  var Me;
                                  return (null !== (Me = aP(ee)) && void 0 !== Me ? Me : []).flatMap((ee => CM(ee.name) ? [ee.name] : []))
                                }))));
                                return [...new Set(ee)]
                              }), [Me, fe]),
                              Oe = (0, Be.useMemo)((() => Ue ? fe.sections.filter((ee => function(ee, Me) {
                                return !!ee.heading.text.toLowerCase().includes(Me) || ee.blocks.some((ee => (0, be.g)(ee).toLowerCase().includes(Me)))
                              }(ee, Ue))) : fe.sections), [fe, Ue]),
                              Re = (0, Be.useMemo)((() => function(ee, Me) {
                                return "article" !== ee.layout ? Me.map((ee => ({
                                  anchor: ee.heading.anchor,
                                  text: ee.heading.text,
                                  level: 2
                                }))) : Me.flatMap((ee => {
                                  const Me = ee.blocks.flatMap((ee => "heading" === ee.kind && 3 === ee.level ? [{
                                    anchor: ee.anchor,
                                    text: ee.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ee.heading.anchor,
                                    text: ee.heading.text,
                                    level: 2
                                  }, ...Me]
                                }))
                              }(Me, Oe)), [Me, Oe]);
                            return (0, Be.useEffect)((() => {
                              Pe(Re)
                            }), [Re, Pe]), (0, de.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, de.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, de.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: fe.title || Me.title
                                }), (0, de.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Me.summary
                                }), (0, de.jsx)(cB, {
                                  page: Me
                                }), Qe && (0, de.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, de.jsxs)("span", {
                                    children: [(0, de.jsx)("strong", {
                                      children: fe.sections.length
                                    }), " ", IE[Me.layout]]
                                  })
                                })]
                              }), "" === Me.slug && (0, de.jsx)(aB, {}), Fe && (0, de.jsx)(XB, {
                                kind: Fe
                              }, Fe), Me.hasParticlePlayground && (0, de.jsx)(Ff, {
                                ref: Ke,
                                textures: ie
                              }), !ge && fe.intro.length > 0 && (0, de.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Me.gallery ? (0, de.jsx)(RB.Provider, {
                                  value: Me.hasParticlePlayground ? ke : null,
                                  children: (0, de.jsx)(nB, {
                                    kind: Me.gallery,
                                    content: fe,
                                    blocks: fe.intro
                                  })
                                }) : (0, de.jsx)(iP, {
                                  blocks: vP(fe.intro)
                                })
                              }), Me.hasTextPlayground && (0, de.jsx)(vf, {
                                fontAwesomeIcons: me
                              }), Me.hasVoicePlayground && (0, de.jsx)(tf, {}), Me.childPageIds && (0, de.jsx)(aB, {
                                cards: Me.childPageIds.map((ee => ({
                                  pageId: ee
                                }))),
                                label: Me.title
                              }), Qe && (0, de.jsx)(ZP, {
                                className: "DocsFilterBar",
                                value: Ee,
                                placeholder: `Filter ${fe.sections.length} ${IE[Me.layout]}\u2026`,
                                label: `Filter ${IE[Me.layout]}`,
                                onChange: Ne,
                                count: Ue ? {
                                  visible: Oe.length,
                                  total: fe.sections.length
                                } : null
                              }), !ge && (0, de.jsxs)("div", {
                                className: `DocsSections Layout-${Me.layout}`,
                                children: [Oe.map((ee => (0, de.jsx)(DE, {
                                  page: Me,
                                  section: ee
                                }, ee.heading.anchor))), 0 === Oe.length && (0, de.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", IE[Me.layout], " match \u201c", Ee, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const vE = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function nE(ee) {
                            let {
                              entry: Me,
                              isActive: Pe,
                              onNavigate: Be,
                              label: fe,
                              children: Ne
                            } = ee;
                            return (0, de.jsx)("a", {
                              href: `#${Me.anchor}`,
                              "aria-label": fe,
                              className: Ee()(`Level${Me.level}`, {
                                Active: Pe
                              }),
                              "aria-current": Pe ? "location" : void 0,
                              onClick: ee => {
                                ee.preventDefault(), Be(Me.anchor)
                              },
                              children: Ne
                            })
                          }

                          function AE(ee) {
                            let {
                              toc: Me,
                              activeAnchor: Pe,
                              onNavigate: fe
                            } = ee;
                            const Ne = Math.max(0, Me.findIndex((ee => ee.anchor === Pe))),
                              Qe = (0, Be.useRef)(null),
                              Fe = (0, Be.useRef)(!1);
                            (0, Be.useEffect)((() => {
                              var ee, Pe;
                              const Be = null === (ee = Qe.current) || void 0 === ee ? void 0 : ee.closest(".DocsToc"),
                                fe = null === (Pe = Qe.current) || void 0 === Pe ? void 0 : Pe.querySelector(".DocsTimelineNotch.Active");
                              if (!Be || !fe) return;
                              let Ee = 0;
                              if (Ne === Me.length - 1) Ee = Be.scrollHeight;
                              else if (Ne > 0) {
                                const ee = Be.getBoundingClientRect(),
                                  Me = fe.getBoundingClientRect();
                                Ee = Be.scrollTop + Me.top + Me.height / 2 - (ee.top + Be.clientHeight / 2)
                              }
                              Be.scrollTo({
                                top: Ee,
                                behavior: Fe.current ? "smooth" : "auto"
                              }), Fe.current = !0
                            }), [Ne, Me.length]);
                            const ge = [];
                            return Me.forEach(((ee, Me) => {
                              var Pe, Be, fe;
                              const Ee = function(ee) {
                                  const Me = ee.trim().match(vE);
                                  return Me ? {
                                    day: Me[1],
                                    month: `${Me[2]} ${Me[3]}`
                                  } : null
                                }(ee.text),
                                Ne = null !== (Pe = null === Ee || void 0 === Ee ? void 0 : Ee.month) && void 0 !== Pe ? Pe : null;
                              null !== Ne && (null === (Be = ge.at(-1)) || void 0 === Be ? void 0 : Be.month) === Ne || ge.push({
                                month: Ne,
                                entries: []
                              }), ge.at(-1).entries.push({
                                entry: ee,
                                day: null !== (fe = null === Ee || void 0 === Ee ? void 0 : Ee.day) && void 0 !== fe ? fe : null,
                                index: Me
                              })
                            })), (0, de.jsx)("ol", {
                              ref: Qe,
                              className: "DocsTimeline",
                              children: ge.map((ee => {
                                let {
                                  month: Me,
                                  entries: Pe
                                } = ee;
                                return (0, de.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Me && (0, de.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Me
                                  }), (0, de.jsx)("ol", {
                                    children: Pe.map((ee => {
                                      let {
                                        entry: Me,
                                        day: Pe,
                                        index: Be
                                      } = ee;
                                      return (0, de.jsx)("li", {
                                        className: Ee()("DocsTimelineNotch", {
                                          Passed: Be < Ne,
                                          Active: Be === Ne
                                        }),
                                        children: (0, de.jsx)(nE, {
                                          entry: Me,
                                          isActive: Be === Ne,
                                          onNavigate: fe,
                                          label: Me.text,
                                          children: (0, de.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Pe && void 0 !== Pe ? Pe : Me.text
                                          })
                                        })
                                      }, Me.anchor)
                                    }))
                                  })]
                                }, Pe[0].entry.anchor)
                              }))
                            })
                          }

                          function aE(ee) {
                            let {
                              isChangelog: Me,
                              toc: Pe,
                              activeAnchor: Be,
                              onNavigate: fe
                            } = ee;
                            return 0 === Pe.length ? null : (0, de.jsxs)(de.Fragment, {
                              children: [(0, de.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Me ? "Updates" : "On this page"
                              }), Me ? (0, de.jsx)(AE, {
                                toc: Pe,
                                activeAnchor: Be,
                                onNavigate: fe
                              }) : (0, de.jsx)("ul", {
                                children: Pe.map((ee => (0, de.jsx)("li", {
                                  children: (0, de.jsx)(nE, {
                                    entry: ee,
                                    isActive: ee.anchor === Be,
                                    onNavigate: fe,
                                    children: ee.text.replace(/`/g, "")
                                  })
                                }, ee.anchor)))
                              })]
                            })
                          }
                          const oE = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            wE = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            JE = 20,
                            XE = 10,
                            lE = 40,
                            GE = 120;
                          let VE;

                          function yE(ee) {
                            const Me = ee.gallery;
                            if (!Me) return [];
                            if (OP(Me)) return function(ee) {
                              return uP(ee).entries.map((ee => ee.name))
                            }(Me).map((Pe => ({
                              page: ee,
                              anchor: JP(Me, Pe),
                              title: Pe,
                              kind: wE[Me],
                              text: "",
                              listedUnder: ee.title
                            })));
                            const Pe = We(ee);
                            return (0, be.t)(Pe).flatMap((Be => {
                              const fe = Be.heading ? `${ee.title} \u203a ${Be.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ee.title;
                              return lP(Me, Pe, Be.blocks).flatMap((Pe => "names" !== Pe.kind ? [] : Pe.names.map((Be => {
                                const Ee = Pe.isSongs ? "Song" : wE[Me];
                                return {
                                  page: ee,
                                  anchor: Be.anchor,
                                  title: Be.name,
                                  kind: Ee,
                                  text: "",
                                  listedUnder: fe
                                }
                              }))))
                            }))
                          }

                          function LE(ee, Me, Pe) {
                            const Be = ee.title.toLowerCase();
                            let fe = 0;
                            if (Be === Me) fe = 100;
                            else if (Be.startsWith(Me)) fe = 80;
                            else if (Be.includes(Me)) fe = 60;
                            else if (Pe.every((ee => Be.includes(ee)))) fe = 45;
                            else {
                              if (!ee.text.toLowerCase().includes(Me)) return 0;
                              fe = 20
                            }
                            return fe - Math.min(Be.length / 10, 9) + ("Page" === ee.kind ? 8 : "Method" === ee.kind ? 3 : 0) - (ee.listedUnder ? JE : 0)
                          }

                          function CE(ee, Me) {
                            const Pe = ee.toLowerCase().indexOf(Me),
                              Be = Math.max(0, Pe - GE / 3);
                            return `${Be>0?"\u2026":""}${ee.slice(Be,Be+GE)}${Be+GE<ee.length?"\u2026":""}`
                          }

                          function WE(ee) {
                            let {
                              text: Me,
                              query: Pe
                            } = ee;
                            const Be = Pe ? Me.toLowerCase().indexOf(Pe) : -1;
                            return -1 === Be ? (0, de.jsx)(de.Fragment, {
                              children: Me
                            }) : (0, de.jsxs)(de.Fragment, {
                              children: [Me.slice(0, Be), (0, de.jsx)("mark", {
                                children: Me.slice(Be, Be + Pe.length)
                              }), Me.slice(Be + Pe.length)]
                            })
                          }

                          function YE(ee) {
                            let {
                              basePath: Me,
                              onClose: Pe
                            } = ee;
                            const fe = (0, Qe.t)(),
                              [Ne, Fe] = (0, Be.useState)(""),
                              [ge, Ue] = (0, Be.useState)(0),
                              Ke = (0, Be.useRef)(null),
                              ke = (0, Be.useRef)(null),
                              ie = Ne.trim().toLowerCase(),
                              me = (0, Be.useMemo)((() => {
                                const ee = (VE || (VE = Ve.flatMap((ee => {
                                  const Me = We(ee);
                                  return [{
                                    page: ee,
                                    anchor: "",
                                    title: ee.title,
                                    kind: "Page",
                                    text: ee.summary
                                  }, ...Me.sections.flatMap((Me => {
                                    const Pe = Me.blocks.filter((ee => "paragraph" === ee.kind)).map(be.g).join(" ").replace(/[`*]/g, ""),
                                      Be = {
                                        page: ee,
                                        anchor: Me.heading.anchor,
                                        title: Me.heading.text.replace(/`/g, ""),
                                        kind: oE[ee.layout],
                                        text: Pe
                                      },
                                      fe = Me.blocks.flatMap((Me => "article" === ee.layout && "heading" === Me.kind && 3 === Me.level ? [{
                                        page: ee,
                                        anchor: Me.anchor,
                                        title: Me.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: Be.title
                                      }] : []));
                                    return [Be, ...fe]
                                  })), ...yE(ee)]
                                }))), VE);
                                if (!ie) return ee.filter((ee => "Page" === ee.kind));
                                const Me = ie.split(/\s+/);
                                let Pe = 0;
                                return ee.map((ee => ({
                                  entry: ee,
                                  score: LE(ee, ie, Me)
                                }))).filter((ee => ee.score > 0)).sort(((ee, Me) => Me.score - ee.score)).filter((ee => !ee.entry.listedUnder || (Pe++, Pe <= XE))).slice(0, lE).map((ee => ee.entry))
                              }), [ie]);
                            (0, Be.useEffect)((() => {
                              Ue(0)
                            }), [ie]), (0, Be.useEffect)((() => {
                              const ee = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ee || void 0 === ee || ee.focus()
                              }
                            }), []), (0, Be.useEffect)((() => {
                              var ee, Me;
                              null === (ee = Ke.current) || void 0 === ee || null === (Me = ee.querySelector(".Active")) || void 0 === Me || Me.scrollIntoView({
                                block: "nearest"
                              })
                            }), [ge]);
                            const Re = ee => {
                              fe(He(Me, ee.page, ee.anchor)), Pe()
                            };
                            return (0, de.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ee => {
                                ee.target === ee.currentTarget && Pe()
                              },
                              children: (0, de.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ee => {
                                  ee.target !== ke.current && ee.preventDefault()
                                },
                                onKeyDown: ee => {
                                  if ("Escape" === ee.key) Pe();
                                  else if ("Tab" === ee.key) {
                                    var Me;
                                    ee.preventDefault(), null === (Me = ke.current) || void 0 === Me || Me.focus()
                                  }
                                },
                                children: [(0, de.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, de.jsx)(Oe, {
                                    name: "magnifying-glass"
                                  }), (0, de.jsx)("input", {
                                    ref: ke,
                                    autoFocus: !0,
                                    value: Ne,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": me.length > 0 ? `DocsSearchResult-${ge}` : void 0,
                                    onChange: ee => {
                                      Fe(ee.target.value)
                                    },
                                    onKeyDown: ee => {
                                      if ("ArrowDown" === ee.key || "ArrowUp" === ee.key) {
                                        ee.preventDefault();
                                        const Me = "ArrowDown" === ee.key ? 1 : -1;
                                        Ue((ge + Me + me.length) % Math.max(me.length, 1))
                                      } else "Enter" === ee.key && me[ge] && Re(me[ge])
                                    }
                                  }), (0, de.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, de.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Ke,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!ie && (0, de.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), me.map(((ee, Me) => {
                                    var Pe;
                                    return (0, de.jsxs)("li", {
                                      id: `DocsSearchResult-${Me}`,
                                      role: "option",
                                      "aria-selected": Me === ge,
                                      className: Ee()("DocsSearchResult", {
                                        Active: Me === ge
                                      }),
                                      onMouseMove: () => {
                                        Ue(Me)
                                      },
                                      onClick: () => {
                                        Re(ee)
                                      },
                                      children: [(0, de.jsx)(Oe, {
                                        name: ee.page.icon
                                      }), (0, de.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, de.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, de.jsx)(WE, {
                                            text: ee.title,
                                            query: ie
                                          })
                                        }), ee.text && (0, de.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, de.jsx)(WE, {
                                            text: CE(ee.text, ie),
                                            query: ie
                                          })
                                        })]
                                      }), (0, de.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ee.kind ? "Page" : null !== (Pe = ee.listedUnder) && void 0 !== Pe ? Pe : `${ee.kind} \xb7 ${ee.page.title}`
                                      })]
                                    }, `${ee.page.id}#${ee.anchor}`)
                                  })), ie && 0 === me.length && (0, de.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Ne, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function TE(ee, Me) {
                            if (Me < 10) return `${ee.toFixed(1)}s`;
                            const Pe = Math.floor(ee);
                            return `${Math.floor(Pe/60)}:${String(Pe%60).padStart(2,"0")}`
                          }

                          function xE() {
                            const ee = UB((ee => ee.track)),
                              Me = UB((ee => ee.volume)),
                              [Pe, fe] = (0, Be.useState)(0),
                              Ne = (0, Be.useRef)(MB);
                            if ((0, Be.useEffect)((() => {
                                if (!ee) return;
                                if (fe(dB()), "playing" !== ee.status) return;
                                let Me = 0;
                                const Pe = () => {
                                  fe(dB()), Me = requestAnimationFrame(Pe)
                                };
                                return Me = requestAnimationFrame(Pe), () => {
                                  cancelAnimationFrame(Me)
                                }
                              }), [ee]), !ee) return null;
                            const Qe = "paused" !== ee.status,
                              Fe = Math.min(Pe, ee.duration);
                            return (0, de.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, de.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, de.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Qe ? `Pause ${ee.name}` : `Play ${ee.name}`,
                                  onClick: iB,
                                  children: (0, de.jsx)(Oe, {
                                    name: Qe ? "pause" : "play"
                                  })
                                }), (0, de.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, de.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, de.jsx)("code", {
                                      children: ee.name
                                    }), (0, de.jsx)("span", {
                                      children: ee.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, de.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, de.jsx)("span", {
                                      children: TE(Fe, ee.duration)
                                    }), (0, de.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ee.duration || 1,
                                      step: .01,
                                      value: Fe,
                                      disabled: 0 === ee.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${TE(Fe,ee.duration)} of ${TE(ee.duration,ee.duration)}`,
                                      onChange: ee => {
                                        const Me = Number(ee.target.value);
                                        ! function(ee) {
                                          var Me;
                                          NB = ee, null === (Me = fB) || void 0 === Me || Me.seek(ee)
                                        }(Me), fe(Me)
                                      }
                                    }), (0, de.jsx)("span", {
                                      children: ee.duration > 0 ? TE(ee.duration, ee.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, de.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, de.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Me ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Me ? mB(Ne.current) : (Ne.current = Me, mB(0))
                                    },
                                    children: (0, de.jsx)(Oe, {
                                      name: "volume",
                                      className: Ee()({
                                        Muted: 0 === Me
                                      })
                                    })
                                  }), (0, de.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Me,
                                    "aria-label": "Volume",
                                    onChange: ee => {
                                      mB(Number(ee.target.value))
                                    }
                                  })]
                                }), (0, de.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Me;
                                    null === (Me = document.querySelector(`[data-docs-track="${CSS.escape(PB(ee.name,ee.isSong))}"]`)) || void 0 === Me || Me.focus(), OB()
                                  },
                                  children: (0, de.jsx)(Oe, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var HE = Pe(36);
                          const qE = "docsTheme",
                            zE = window.matchMedia("(prefers-color-scheme: light)");

                          function pE(ee) {
                            let {
                              theme: Me,
                              onChange: Pe
                            } = ee;
                            const Be = "dark" === Me ? "light" : "dark";
                            return (0, de.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Be} theme`,
                              title: `Switch to ${Be} theme`,
                              onClick: () => {
                                Pe(Be)
                              },
                              children: (0, de.jsx)(Oe, {
                                name: "dark" === Me ? "moon" : "sun"
                              })
                            })
                          }
                          const cE = "https://github.com/Bloxdy/code-api",
                            jE = "https://discord.gg/playbloxd",
                            sE = 180,
                            hE = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function tE(ee) {
                            let {
                              basePath: Me,
                              activePageId: Pe,
                              onNavigate: Be
                            } = ee;
                            return (0, de.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: ye.map((ee => (0, de.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, de.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ee.title
                                }), ee.pageIds.map((ee => {
                                  var fe;
                                  const Qe = Le(ee);
                                  return (0, de.jsxs)(Ne.d, {
                                    to: He(Me, Qe),
                                    className: Ee()("DocsNavLink", {
                                      Active: Qe.id === Pe
                                    }),
                                    "aria-current": Qe.id === Pe ? "page" : void 0,
                                    onClick: Be,
                                    children: [(0, de.jsx)(Oe, {
                                      name: Qe.icon
                                    }), (0, de.jsx)("span", {
                                      children: null !== (fe = Qe.navTitle) && void 0 !== fe ? fe : Qe.title
                                    })]
                                  }, Qe.id)
                                }))]
                              }, ee.title)))
                            })
                          }

                          function eN(ee) {
                            let {
                              basePath: Me,
                              pageId: Pe
                            } = ee;
                            const Be = ye.flatMap((ee => ee.pageIds)),
                              fe = Be.indexOf(Pe),
                              Ee = fe > 0 ? Le(Be[fe - 1]) : null,
                              Qe = fe < Be.length - 1 ? Le(Be[fe + 1]) : null;
                            return (0, de.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Ee ? (0, de.jsxs)(Ne.d, {
                                className: "DocsPagerLink Previous",
                                to: He(Me, Ee),
                                children: [(0, de.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, de.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ee.title
                                })]
                              }) : (0, de.jsx)("span", {}), Qe && (0, de.jsxs)(Ne.d, {
                                className: "DocsPagerLink Next",
                                to: He(Me, Qe),
                                children: [(0, de.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, de.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Qe.title
                                })]
                              })]
                            })
                          }

                          function MN(ee) {
                            let {
                              basePath: Me,
                              embedded: Pe = !1
                            } = ee;
                            const {
                              pageSlug: fe = ""
                            } = (0, Qe.A)(), ge = (0, Qe.r)(), Ue = (0, Qe.t)(), Ke = (ke = fe, Ve.find((ee => ee.slug === ke)));
                            var ke;
                            const [ie, me] = function() {
                              const [ee, Me] = (0, Be.useState)((() => {
                                const ee = HE.k.getItem(qE);
                                return "dark" === ee || "light" === ee ? ee : null
                              })), [Pe, fe] = (0, Be.useState)(zE.matches ? "light" : "dark");
                              return (0, Be.useEffect)((() => {
                                const ee = () => {
                                  fe(zE.matches ? "light" : "dark")
                                };
                                return zE.addEventListener("change", ee), () => {
                                  zE.removeEventListener("change", ee)
                                }
                              }), []), [null !== ee && void 0 !== ee ? ee : Pe, ee => {
                                HE.k.setItem(qE, ee), Me(ee)
                              }]
                            }(), [Re, ue] = (0, Be.useState)(null), [Ze, Se] = (0, Be.useState)(!1), [re, Ie] = (0, Be.useState)(!1), [De, ve] = (0, Be.useState)([]), ne = function(ee, Me) {
                              const [Pe, fe] = (0, Be.useState)("");
                              return (0, Be.useEffect)((() => {
                                if (!Me) return;
                                let Pe = 0;
                                const Be = () => {
                                    var Be, Ee;
                                    Pe = 0;
                                    const Ne = Me.getBoundingClientRect().top + sE;
                                    let Qe = null !== (Be = null === (Ee = ee[0]) || void 0 === Ee ? void 0 : Ee.anchor) && void 0 !== Be ? Be : "";
                                    for (const Me of ee) {
                                      const ee = document.getElementById(Me.anchor);
                                      ee && ee.getBoundingClientRect().top <= Ne && (Qe = Me.anchor)
                                    }
                                    Me.scrollTop + Me.clientHeight >= Me.scrollHeight - 2 && Me.scrollTop > 0 && ee.length > 0 && (Qe = ee[ee.length - 1].anchor), fe(Qe)
                                  },
                                  Ee = () => {
                                    Pe || (Pe = requestAnimationFrame(Be))
                                  };
                                return Be(), Me.addEventListener("scroll", Ee, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Pe), Me.removeEventListener("scroll", Ee)
                                }
                              }), [ee, Me]), Pe
                            }(De, Re), Ae = "" === fe && ge.hash ? function(ee) {
                              const Me = (0, be.n)(ee);
                              if (Ye(Le("welcome"), Me)) return null;
                              const Pe = Object.hasOwn(xe, Me) ? xe[Me] : null;
                              if (Pe) return {
                                page: Le(Pe.pageId),
                                anchor: Pe.anchor
                              };
                              const Be = Le("readme");
                              return Ye(Be, Me) ? {
                                page: Be,
                                anchor: Me
                              } : Te(`#${Me}`)
                            }(ge.hash) : null;
                            (0, Be.useEffect)((() => (Fe.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              Fe.d.set({
                                musicOnFromPage: !0
                              }), OB()
                            })), []), (0, Be.useEffect)((() => {
                              const ee = ee => {
                                const Me = ee.target;
                                if (Me.closest(".DocsTextDialog")) return;
                                const Pe = Me.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Me.tagName);
                                "k" === ee.key && (ee.metaKey || ee.ctrlKey) || "/" === ee.key && !Pe ? (ee.preventDefault(), Ie(!0)) : "Escape" === ee.key && Se(!1)
                              };
                              return window.addEventListener("keydown", ee), () => {
                                window.removeEventListener("keydown", ee)
                              }
                            }), []);
                            const ae = (0, Be.useRef)(null);
                            (0, Be.useLayoutEffect)((() => {
                              var ee, Me;
                              if (!Re) return;
                              const Pe = ae.current === ge.pathname;
                              ae.current = ge.pathname;
                              const Be = (0, be.n)(ge.hash),
                                fe = Be ? document.getElementById(Be) : null;
                              if (null === (ee = Re.querySelector(".DocsTargeted")) || void 0 === ee || ee.classList.remove("DocsTargeted"), null === fe || void 0 === fe || null === (Me = fe.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Me || Me.classList.add("DocsTargeted"), fe) {
                                var Ee;
                                const ee = fe.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Ee = fe.closest(".DocsChangelogEntry")) && void 0 !== Ee ? Ee : fe).scrollIntoView({
                                  block: ee ? "center" : "start",
                                  behavior: Pe ? "smooth" : "auto"
                                })
                              } else Pe || Re.scrollTo({
                                top: 0
                              })
                            }), [Re, ge.pathname, ge.hash, ge.key]);
                            const oe = (0, Be.useCallback)((() => {
                                Se(!1)
                              }), []),
                              we = (0, Be.useCallback)((ee => {
                                Ue({
                                  hash: ee
                                })
                              }), [Ue]);
                            if (Ae) return (0, de.jsx)(Qe.c, {
                              replace: !0,
                              to: He(Me, Ae.page, Ae.anchor)
                            });
                            if (!Ke) return (0, de.jsx)(Qe.c, {
                              replace: !0,
                              to: Me
                            });
                            const Je = Pe ? "div" : "main";
                            return (0, de.jsx)(dM.Provider, {
                              value: Me,
                              children: (0, de.jsx)(mM.Provider, {
                                value: Re,
                                children: (0, de.jsxs)("div", {
                                  ref: ue,
                                  className: Ee()("DocsSite", {
                                    Embedded: Pe,
                                    NavOpen: Ze
                                  }),
                                  "data-theme": ie,
                                  children: [(0, de.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, de.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Ze ? "Close menu" : "Open menu",
                                      "aria-expanded": Ze,
                                      onClick: () => {
                                        Se(!Ze)
                                      },
                                      children: (0, de.jsx)(Oe, {
                                        name: Ze ? "cross" : "menu"
                                      })
                                    }), (0, de.jsxs)(Ne.d, {
                                      to: Me,
                                      className: "DocsBrand",
                                      children: [(0, de.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, de.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, de.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, de.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Ie(!0)
                                      },
                                      children: [(0, de.jsx)(Oe, {
                                        name: "magnifying-glass"
                                      }), (0, de.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, de.jsxs)("kbd", {
                                        children: [hE ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, de.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, de.jsxs)("a", {
                                        href: jE,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, de.jsx)(Oe, {
                                          name: "discord"
                                        }), (0, de.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, de.jsxs)("a", {
                                        href: cE,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, de.jsx)(Oe, {
                                          name: "external-link"
                                        }), (0, de.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Pe && (0, de.jsxs)(Ne.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, de.jsx)(Oe, {
                                          name: "play"
                                        }), (0, de.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, de.jsx)(pE, {
                                        theme: ie,
                                        onChange: me
                                      })]
                                    })]
                                  }), (0, de.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, de.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, de.jsx)(tE, {
                                        basePath: Me,
                                        activePageId: Ke.id,
                                        onNavigate: oe
                                      })
                                    }), (0, de.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: oe
                                    }), (0, de.jsxs)(Je, {
                                      className: "DocsMain",
                                      children: [(0, de.jsx)(bE, {
                                        page: Ke,
                                        onTocChange: ve
                                      }, Ke.id), (0, de.jsx)(eN, {
                                        basePath: Me,
                                        pageId: Ke.id
                                      })]
                                    }), (0, de.jsx)("aside", {
                                      className: Ee()("DocsToc", {
                                        Timeline: "changelog" === Ke.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, de.jsx)(aE, {
                                        isChangelog: "changelog" === Ke.layout,
                                        toc: De,
                                        activeAnchor: ne,
                                        onNavigate: we
                                      })
                                    })]
                                  }), (0, de.jsx)(xE, {}), re && (0, de.jsx)(YE, {
                                    basePath: Me,
                                    onClose: () => {
                                      Ie(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 5994: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            b: () => Qe
                          });
                          var Be = Pe(59),
                            fe = Pe(340),
                            Ee = Pe(2261),
                            Ne = Pe(1456);

                          function Qe(ee) {
                            let {
                              text: Me
                            } = ee;
                            const Pe = [];
                            let Qe = "";
                            return (0, fe.xc)(Me).forEach(((ee, Me) => {
                              if ("string" === typeof ee || !(0, Ee.h)(ee.icon)) return void(Qe += "string" === typeof ee ? ee : ee.icon);
                              const fe = Math.max(0, Qe.trimEnd().search(/\S{1,12}$/));
                              Pe.push((0, Ne.jsxs)(Be.Fragment, {
                                children: [Qe.slice(0, fe), (0, Ne.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [Qe.slice(fe), (0, Ne.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": ee.icon,
                                    children: (0, Ne.jsx)(Ee.d, {
                                      itemName: ee.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, Me)), Qe = ""
                            })), Pe.push(Qe), (0, Ne.jsx)(Ne.Fragment, {
                              children: Pe
                            })
                          }
                        }, 5906: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            e: () => Ze,
                            d: () => ue
                          });
                          var Be = Pe(59),
                            fe = Pe(1697),
                            Ee = Pe(5913),
                            Ne = Pe(2242),
                            Qe = Pe(5919),
                            Fe = Pe(1456);
                          const ge = (0, Be.memo)((function(ee) {
                            let {
                              initialParameters: Me
                            } = ee;
                            const Pe = (0, Be.useRef)(null),
                              fe = (0, Be.useRef)(null),
                              Ee = (0, Be.useRef)(0),
                              ge = (0, Be.useRef)(null),
                              Ue = Me.description,
                              Ke = Me.nB,
                              {
                                scale: ke,
                                rotation: ie
                              } = null !== Me && void 0 !== Me ? Me : {},
                              de = (0, Qe.d)();
                            return (0, Be.useEffect)((() => {
                              const ee = de.onFrame((() => {
                                const ee = de.getState();
                                if (!ee.isActive || !Pe.current || !fe.current) return;
                                const Me = ee.state;
                                if (Pe.current.value = Me.progress, Me.clickCount > Ee.current) {
                                  Ee.current = Me.clickCount;
                                  const ee = fe.current;
                                  ee.classList.add("pulse"), ge.current = setTimeout((() => {
                                    ee.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(ge.current), ee()
                              }
                            }), [de]), (0, Fe.jsx)(Fe.Fragment, {
                              children: (0, Fe.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== ke && {
                                    "--scale": ke
                                  },
                                  ...null !== ie && {
                                    "--rotation": `${ie}deg`
                                  }
                                },
                                children: [(0, Fe.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: Pe
                                }), (0, Fe.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: fe,
                                  children: (0, Fe.jsx)(Ne.e, {
                                    text: [{
                                      icon: Ke
                                    }]
                                  })
                                }), (0, Fe.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, Fe.jsx)(Ne.e, {
                                    text: Ue
                                  })
                                })]
                              })
                            })
                          }));
                          var Ue = Pe(1251),
                            Ke = Pe.n(Ue);
                          const ke = 2 * Math.PI * 90,
                            ie = (0, Be.memo)((function(ee) {
                              let {
                                initialParameters: Me
                              } = ee;
                              const Pe = (0, Be.useRef)(null),
                                fe = (0, Be.useRef)(null),
                                Ee = (0, Be.useRef)(null),
                                ge = Me.label,
                                Ue = Me.icon,
                                ie = Me.oB,
                                {
                                  scale: de,
                                  rotation: me,
                                  wB: Oe
                                } = null !== Me && void 0 !== Me ? Me : {},
                                Re = (0, Qe.d)();
                              return (0, Be.useEffect)((() => {
                                const ee = Re.onFrame((() => {
                                  var ee, Me;
                                  const Be = Re.getState();
                                  if (!Be.isActive || !fe.current) return;
                                  const Ne = Be.state,
                                    Qe = null !== (ee = Ne.timeRemaining) && void 0 !== ee ? ee : 0,
                                    Fe = null !== (Me = Ne.aB) && void 0 !== Me ? Me : 1,
                                    ge = ke * (1 - Qe / Fe);
                                  fe.current.style.strokeDashoffset = `${ge}`, Pe.current && (Pe.current.style.opacity = Qe > 0 ? "1" : "0"), Ee.current && ie && (Ee.current.textContent = `${(Qe/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  ee()
                                }
                              }), [Re, ie]), (0, Fe.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: Pe,
                                style: {
                                  ...null !== de && {
                                    "--scale": de
                                  },
                                  ...null !== me && {
                                    "--rotation": `${me}deg`
                                  }
                                },
                                children: [(0, Fe.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, Fe.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Fe.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, Fe.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: ke,
                                      ref: fe
                                    })]
                                  }), (0, Fe.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, Fe.jsx)(Ne.e, {
                                      text: [{
                                        icon: Ue
                                      }],
                                      className: Ke()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Oe
                                      })
                                    })
                                  })]
                                }), (0, Fe.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, Fe.jsx)(Ne.e, {
                                    text: ge,
                                    className: "QTETimedClickLabelText"
                                  }), ie && (0, Fe.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: Ee
                                  })]
                                })]
                              })
                            })),
                            de = (0, Be.memo)((function(ee) {
                              let {
                                initialParameters: Me
                              } = ee;
                              const Pe = (0, Be.useRef)(null),
                                fe = (0, Be.useRef)(null),
                                Ee = (0, Be.useRef)(null),
                                ge = (0, Be.useRef)(!1),
                                Ue = Me.description,
                                Ke = null === Me || void 0 === Me ? void 0 : Me.icon,
                                ke = (0, Qe.d)();
                              return (0, Be.useEffect)((() => {
                                const ee = ke.onFrame((() => {
                                  const ee = ke.getState();
                                  if (!ee.isActive) return;
                                  const Me = ee.state;
                                  if (Pe.current) {
                                    const ee = 100 * (Me.catchZonePosition - Me.XB / 2);
                                    Pe.current.style.left = `${ee}%`, Pe.current.style.width = 100 * Me.XB + "%", Me.isCatching !== ge.current && (ge.current = Me.isCatching, Me.isCatching ? Pe.current.classList.add("catching") : Pe.current.classList.remove("catching"))
                                  }
                                  fe.current && (fe.current.style.left = 100 * Me.moverPosition + "%"), Ee.current && (Ee.current.value = Me.progress)
                                }));
                                return () => {
                                  ee()
                                }
                              }), [ke]), (0, Fe.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, Fe.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, Fe.jsx)(Ne.e, {
                                    text: Ue
                                  })
                                }), (0, Fe.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: Ee
                                }), (0, Fe.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, Fe.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: Pe
                                  }), (0, Fe.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: fe,
                                    children: (0, Fe.jsx)("span", {
                                      children: Ke && (0, Fe.jsx)(Ne.e, {
                                        text: [{
                                          icon: Ke,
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
                          var me = Pe(666);
                          const Oe = (0, Be.memo)((function(ee) {
                              let {
                                initialParameters: Me
                              } = ee;
                              const Pe = (0, Be.useRef)(null),
                                fe = Me.label,
                                Ee = Me.WB,
                                {
                                  icon: ge,
                                  scale: Ue,
                                  rotation: Ke
                                } = null !== Me && void 0 !== Me ? Me : {},
                                ke = 100 * (.5 - Ee / 2),
                                ie = 100 * Ee,
                                de = (0, Qe.d)();
                              return (0, Be.useEffect)((() => {
                                const ee = de.onFrame((() => {
                                  const ee = de.getState();
                                  if (!ee.isActive || !Pe.current) return;
                                  const Me = ee.state;
                                  Pe.current.style.left = 100 * Me.markerPosition + "%"
                                }));
                                return () => {
                                  ee()
                                }
                              }), [de]), (0, Fe.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, me.M)(Ue) && {
                                    "--scale": Ue
                                  },
                                  ...!(0, me.M)(Ke) && {
                                    "--rotation": `${Ke}deg`
                                  }
                                },
                                children: [ge && (0, Fe.jsx)(Ne.e, {
                                  text: [{
                                    icon: ge
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, Fe.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, Fe.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${ke}%`,
                                      width: `${ie}%`
                                    }
                                  }), (0, Fe.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: Pe
                                  })]
                                }), (0, Fe.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, Fe.jsx)(Ne.e, {
                                    text: fe
                                  })
                                })]
                              })
                            })),
                            Re = (0, Be.memo)((function(ee) {
                              let {
                                initialParameters: Me
                              } = ee;
                              const Pe = (0, Be.useRef)(null),
                                [fe, Ee] = (0, Be.useState)((() => new Array(Me.TB).fill("pending"))),
                                [ge, Ue] = (0, Be.useState)((() => {
                                  const ee = Me.qB;
                                  return (0, me.M)(ee) || ee <= 0 ? [] : new Array(ee).fill("pending")
                                })),
                                Ke = Me.label,
                                {
                                  icon: ke
                                } = Me,
                                ie = (0, Be.useRef)(0),
                                de = (0, Be.useRef)(0),
                                Oe = (0, Be.useRef)([]),
                                Re = (0, Qe.d)();
                              return (0, Be.useEffect)((() => {
                                const ee = Re.onFrame((() => {
                                  const ee = Re.getState();
                                  if (!ee.isActive || !Pe.current) return;
                                  const Me = ee.state,
                                    Be = 30 + 60 * Me.outerCircleProgress;
                                  if (Pe.current.setAttribute("r", String(Be)), !0 === Me.lastClickResult && Me.successes > ie.current) {
                                    Pe.current.classList.remove("QTERhythmClickOuterCircle--miss"), Pe.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const ee = setTimeout((() => {
                                      var ee;
                                      null === (ee = Pe.current) || void 0 === ee || ee.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Oe.current.push(ee)
                                  } else if (!1 === Me.lastClickResult && Me.misses > de.current) {
                                    Pe.current.classList.remove("QTERhythmClickOuterCircle--hit"), Pe.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const ee = setTimeout((() => {
                                      var ee;
                                      null === (ee = Pe.current) || void 0 === ee || ee.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Oe.current.push(ee)
                                  }
                                  Me.successes === ie.current && Me.misses === de.current || (ie.current = Me.successes, de.current = Me.misses, Ee((ee => {
                                    const Pe = [...ee];
                                    for (let Be = 0; Be < Me.TB; Be++) Pe[Be] = Be < Me.successes ? "success" : "pending";
                                    return Pe
                                  })), Ue((ee => {
                                    if (0 === ee.length) return ee;
                                    const Pe = [...ee];
                                    for (let Be = 0; Be < Pe.length; Be++) Pe[Be] = Be < Me.misses ? "miss" : "pending";
                                    return Pe
                                  })))
                                }));
                                return () => {
                                  ee();
                                  for (const ee of Oe.current) clearTimeout(ee);
                                  Oe.current = []
                                }
                              }), [Re]), (0, Fe.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, Fe.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: fe.map(((ee, Me) => (0, Fe.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === ee ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, Me)))
                                }), (0, Fe.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, Fe.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Fe.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, Fe.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: Pe
                                    })]
                                  }), ke && (0, Fe.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, Fe.jsx)(Ne.e, {
                                      text: [{
                                        icon: ke
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), ge.length > 0 && (0, Fe.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: ge.map(((ee, Me) => (0, Fe.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === ee ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, Me)))
                                }), (0, Fe.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, Fe.jsx)(Ne.e, {
                                    text: Ke
                                  })
                                })]
                              })
                            }));

                          function ue(ee) {
                            let {
                              qte: Me
                            } = ee;
                            switch (Me.type) {
                              case "progressBar":
                                return (0, Fe.jsx)(ge, {
                                  initialParameters: Me.parameters
                                });
                              case "timedClick":
                                return (0, Fe.jsx)(ie, {
                                  initialParameters: Me.parameters
                                });
                              case "gravityBar":
                                return (0, Fe.jsx)(de, {
                                  initialParameters: Me.parameters
                                });
                              case "precisionBar":
                                return (0, Fe.jsx)(Oe, {
                                  initialParameters: Me.parameters
                                });
                              case "rhythmClick":
                                return (0, Fe.jsx)(Re, {
                                  initialParameters: Me.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const Ze = (0, Be.memo)((function() {
                            const [ee, Me] = (0, Be.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, fe.h)("qteStateUpdated", (ee => {
                              Me(ee)
                            })), (0, Ee.b)(ee.isActive && null !== ee.type), ee.isActive && ee.type ? (0, Fe.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, Fe.jsx)(ue, {
                                qte: ee
                              })
                            }) : null
                          }))
                        }, 5919: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            c: () => Qe,
                            d: () => Fe
                          });
                          var Be = Pe(59),
                            fe = Pe(1471),
                            Ee = Pe(5928);
                          const Ne = {
                              getState: () => Ee.e.getCurrentState(),
                              onFrame: fe.K
                            },
                            Qe = (0, Be.createContext)(Ne);

                          function Fe() {
                            return (0, Be.useContext)(Qe)
                          }
                        }, 5913: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            b: () => Qe
                          });
                          var Be = Pe(59);
                          const fe = {
                              open: 0,
                              interrupting: 0
                            },
                            Ee = new Set;

                          function Ne() {
                            for (const ee of Ee) ee()
                          }

                          function Qe(ee) {
                            let {
                              interrupts: Me = !1
                            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                            (0, Be.useLayoutEffect)((() => {
                              if (!ee) return;
                              const Pe = Me ? "interrupting" : "open";
                              return fe[Pe]++, Ne(), () => {
                                fe[Pe]--, Ne()
                              }
                            }), [ee, Me])
                          }
                        }, 6e3: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            b: () => le,
                            e: () => Xe
                          });
                          var Be = Pe(6002),
                            fe = Pe(340);
                          const Ee = 120,
                            Ne = 260,
                            Qe = 1.15,
                            Fe = 1.2,
                            ge = 2,
                            Ue = 1.08,
                            Ke = .8,
                            ke = .95,
                            ie = 8,
                            de = "[\"')\\]\u300d\u300f\uff09]*",
                            me = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${de}$`),
                            Oe = new RegExp(`[?\uff1f]${de}$`),
                            Re = new RegExp(`[!\uff01]${de}$`),
                            ue = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            Ze = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            Se = new RegExp(`[${Ze}]`),
                            re = new RegExp(`[${Ze}]|[^${Ze}]+`, "g"),
                            Ie = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function De(ee) {
                            let Me = 2166136261;
                            for (let Pe = 0; Pe < ee.length; Pe++) Me ^= ee.charCodeAt(Pe), Me = Math.imul(Me, 16777619);
                            return (Me >>> 0) / 4294967295 * 2 - 1
                          }

                          function be(ee) {
                            var Me;
                            if (Se.test(ee)) return 1;
                            const Pe = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              Be = Pe.replace(/[^0-9]/g, "");
                            if (Be.length > 0 && !/\p{L}/u.test(Pe)) return Math.min(Be.length, 4);
                            const fe = null !== (Me = Pe.match(Ie)) && void 0 !== Me ? Me : [];
                            if (0 === fe.length) {
                              var Ee, Ne;
                              const ee = null !== (Ee = null === (Ne = Pe.match(/\p{L}/gu)) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Ee ? Ee : 0;
                              return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), ie)
                            }
                            const Qe = Pe.replace(/[^\p{L}]/gu, ""),
                              Fe = fe.length > 1 && "e" === fe.at(-1) && Qe.endsWith("e") && !Qe.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
                            return Math.min(fe.length - (Fe ? 1 : 0), ie)
                          }

                          function ve(ee) {
                            return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function ne(ee) {
                            const Me = ee.replace(/[^\p{L}]/gu, "");
                            return Me.length >= 2 && Me === Me.toUpperCase() && Me !== Me.toLowerCase()
                          }

                          function Ae(ee, Me) {
                            var Pe;
                            const ie = Me && (0, Be.l)(Me),
                              de = null !== (Pe = null === ie || void 0 === ie ? void 0 : ie.syllableMs) && void 0 !== Pe ? Pe : Be.e,
                              Ze = function(ee) {
                                const Me = [];
                                for (const Be of (0, fe.xc)(ee))
                                  if ("string" === typeof Be)
                                    for (const ee of Be.split(/(\s+)/)) {
                                      if ("" === ee) continue;
                                      if (/^\s+$/.test(ee)) {
                                        Me.push({
                                          kind: "space",
                                          text: ee
                                        });
                                        continue
                                      }
                                      if (!Se.test(ee)) {
                                        Me.push({
                                          kind: "word",
                                          text: ee,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let Be = !0;
                                      for (const fe of null !== (Pe = ee.match(re)) && void 0 !== Pe ? Pe : []) {
                                        var Pe;
                                        const ee = Me.at(-1);
                                        Be || "word" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || Se.test(fe) || /[\p{L}\p{N}]/u.test(fe) ? (Be || Me.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), Me.push({
                                          kind: "word",
                                          text: fe,
                                          delayMs: 0
                                        }), Be = !1) : ee.text += fe
                                      }
                                    } else Me.push({
                                      kind: "icon",
                                      text: Be.icon,
                                      delayMs: 0
                                    });
                                return Me
                              }(ee),
                              Ie = [];
                            let Ae = [];
                            for (const Be of Ze) "space" !== Be.kind && (Ae.push(Be), me.test(Be.text) && (Ie.push(Ae), Ae = []));
                            Ie.push(Ae);
                            const ae = [];
                            let oe = 0;
                            for (const Be of Ie) {
                              var we, Je;
                              const ee = null !== (we = null === (Je = Be.at(-1)) || void 0 === Je ? void 0 : Je.text) && void 0 !== we ? we : "",
                                Me = Oe.test(ee),
                                Pe = Re.test(ee),
                                fe = Be.map((ee => "word" === ee.kind ? be(ee.text) : 1)),
                                Ze = fe.findLastIndex((ee => ee > 0));
                              for (const [Oe, Re] of Be.entries()) {
                                const ee = "word" === Re.kind,
                                  Be = fe[Oe];
                                Re.delayMs = oe;
                                for (let fe = 0; ie && fe < Be; fe++) {
                                  const {
                                    intonation: Ee
                                  } = ie;
                                  let Ne = Ze > 0 ? -Ee.declineSemitones * (Oe / Ze) : 0;
                                  Ne += De(`${ve(Re.text)}|${fe}`) * Ee.variationSemitones;
                                  const me = Math.min(1, Ee.variationSemitones);
                                  let ue = ie.glideSemitones,
                                    Se = 1;
                                  Pe && (Ne += Ee.exclaimLiftSemitones, Se *= Qe), Me && Oe === Ze && (Ne += Ee.questionRiseSemitones * (Be > 1 ? .5 + .5 * fe / (Be - 1) : 1), fe === Be - 1 && (ue = Math.abs(ue) + Ee.questionRiseSemitones / 2)), ee && ne(Re.text) && (Ne += ge * me, Se *= Fe), Be > 1 && 0 === fe && (Ne += Ke * me, Se *= Ue), ae.push({
                                    atMs: oe + fe * de,
                                    semitones: Ne,
                                    glideSemitones: ue,
                                    durationMs: fe < Be - 1 ? Math.min(ie.durationMs, de * ke) : ie.durationMs,
                                    level: Se
                                  })
                                }
                                oe += Be * de + (me.test(Re.text) ? Ne : ue.test(Re.text) ? Ee : 0)
                              }
                            }
                            return {
                              pieces: Ze.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
                                kind: "icon",
                                icon: ee.text,
                                delayMs: ee.delayMs
                              } : {
                                kind: "word",
                                text: ee.text,
                                delayMs: ee.delayMs
                              })),
                              blips: ae
                            }
                          }
                          var ae = Pe(1355),
                            oe = Pe(1415),
                            we = Pe(2273);

                          function Je(ee) {
                            if ("string" === typeof ee) return ee;
                            const Me = oe.e.get().getCurrentLanguageCode();
                            return (0, ae.q)(Me, ee.translationKey, (0, ae.m)(ee.params, we.c.shown))
                          }

                          function Xe(ee) {
                            const Me = void 0 === ee.voice ? null : (0, Be.o)(ee.voice),
                              Pe = Me && (0, Be.l)(Me);
                            return {
                              plan: Ae(Je(ee.line), Pe),
                              synth: Pe
                            }
                          }

                          function le(ee) {
                            const Me = [];
                            let Pe = [];
                            for (const [fe, Ee] of ee.entries()) {
                              var Be;
                              "space" === Ee.kind && (" " !== Ee.text || "icon" !== (null === (Be = ee[fe + 1]) || void 0 === Be ? void 0 : Be.kind)) ? (Pe.length > 0 && Me.push(Pe), Me.push([Ee]), Pe = []) : Pe.push(Ee)
                            }
                            return Pe.length > 0 && Me.push(Pe), Me
                          }
                        }, 6008: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            b: () => Ue,
                            e: () => Ke
                          });
                          var Be = Pe(6016),
                            fe = Pe(24);
                          const Ee = .25,
                            Ne = .85,
                            Qe = .02,
                            Fe = .01;

                          function ge(ee, Me, Pe, Be, fe, Ee, Qe) {
                            const {
                              waveform: Fe,
                              pitchHz: ge,
                              attackMs: Ue,
                              releaseMs: Ke,
                              lowpassHz: ke
                            } = Pe, ie = fe + Be.durationMs / 1e3, de = ge * 2 ** (Be.semitones / 12), me = ee.createOscillator();
                            me.type = Fe, me.frequency.setValueAtTime(de, fe), me.frequency.exponentialRampToValueAtTime(de * 2 ** (Be.glideSemitones / 12), ie);
                            const Oe = fe + Math.min(Ue, Be.durationMs) / 1e3,
                              Re = ee.createGain();
                            Re.gain.setValueAtTime(0, fe), Re.gain.linearRampToValueAtTime(Ee, Oe), Re.gain.linearRampToValueAtTime(Ee * Ne, Math.max(Oe, ie - Ke / 1e3)), Re.gain.linearRampToValueAtTime(0, ie);
                            const ue = [me];
                            if (null !== ke) {
                              const Me = ee.createBiquadFilter();
                              Me.type = "lowpass", Me.frequency.value = ke, ue.push(Me)
                            }
                            ue.push(Re, Me);
                            for (let Ne = 1; Ne < ue.length; Ne++) ue[Ne - 1].connect(ue[Ne]);
                            return me.onended = () => {
                              for (const ee of ue.slice(0, -1)) ee.disconnect();
                              Qe()
                            }, me.start(fe), me.stop(ie), me
                          }

                          function Ue(ee, Me, Pe, Be, fe, Ne) {
                            if (0 === Be.length) return Ne(), () => {};
                            const Ue = Ee * Pe.volume * fe,
                              Ke = ee.createGain();
                            Ke.connect(Me);
                            const ke = ee.currentTime + Qe,
                              ie = new Set;
                            for (const Ee of Be) {
                              const Me = ge(ee, Ke, Pe, Ee, ke + Ee.atMs / 1e3, Ue * Ee.level, (() => {
                                ie.delete(Me), 0 === ie.size && (Ke.disconnect(), Ne())
                              }));
                              ie.add(Me)
                            }
                            return () => {
                              const Me = ee.currentTime;
                              Ke.gain.setTargetAtTime(0, Me, Fe);
                              for (const ee of ie) try {
                                ee.stop(Me + 5 * Fe)
                              } catch {}
                            }
                          }

                          function Ke(ee, Me) {
                            var Pe;
                            const Ee = Be.Howler.ctx,
                              Ne = Be.Howler.masterGain;
                            if (!Ee || !Ne || !fe.d.get("soundOnFromAd")) return () => {};
                            const Qe = Be.Howler;
                            return null === (Pe = Qe._autoResume) || void 0 === Pe || Pe.call(Qe), Ue(Ee, Ne, ee, Me, fe.d.get("soundVolume"), (() => {
                              var ee;
                              null === (ee = Qe._autoSuspend) || void 0 === ee || ee.call(Qe)
                            }))
                          }
                        }, 5978: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            b: () => Qe,
                            c: () => fe,
                            d: () => Fe,
                            e: () => Ne,
                            f: () => Ee
                          });
                          var Be = Pe(5972);
                          const fe = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Ee = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Ne = `${Be.j} lists every page of the Bloxd Code API docs.`;

                          function Qe(ee, Me) {
                            return `${ee.url}${encodeURIComponent(Me.toWellFormed())}`
                          }

                          function Fe(ee) {
                            const Me = Qe(fe, ee);
                            return Me.length <= 3e4 ? {
                              url: Me,
                              sendsPrompt: !0
                            } : {
                              url: new URL(fe.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6016: (ee, Me, Pe) => {
                          Pe.r(Me), Pe.d(Me, {
                            Howl: () => fe.Howl,
                            Howler: () => fe.Howler,
                            musicOutput: () => Ze,
                            readyAudioContext: () => Se,
                            whenAudioOutput: () => me
                          });
                          var Be, fe = Pe(6021),
                            Ee = Pe(4887),
                            Ne = Pe(5662);
                          const Qe = fe.Howler;

                          function Fe() {
                            var ee, Me;
                            if (Qe.ctx || !Qe.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ne.f)()) return;
                            const Pe = navigator.audioSession;
                            let Be;
                            "auto" === (null === Pe || void 0 === Pe ? void 0 : Pe.type) && (Pe.type = "ambient");
                            try {
                              Be = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const fe = Be.createGain();
                            fe.gain.setValueAtTime(Qe._muted ? 0 : null !== (ee = Qe._volume) && void 0 !== ee ? ee : 1, Be.currentTime), fe.connect(Be.destination), Qe.ctx = Be, Qe.masterGain = fe, null === (Me = Qe._setup) || void 0 === Me || Me.call(Qe)
                          }
                          Qe._mobileUnloaded = !0;
                          const ge = Qe.volume.bind(fe.Howler);
                          Qe.volume = function() {
                            return Fe(), ge(...arguments)
                          };
                          const Ue = Qe.mute.bind(fe.Howler);
                          Qe.mute = ee => (Fe(), Ue(ee));
                          const Ke = fe.Howl.prototype,
                            ke = Ke.init;
                          Ke.init = function(ee) {
                            return Fe(), ke.call(this, ee)
                          };
                          let ie = [];
                          const de = Qe._setup;

                          function me(ee) {
                            Qe.ctx && Qe.masterGain ? ee() : ie.push(ee)
                          }

                          function Oe() {
                            for (; Qe._html5AudioPool.length < Qe.html5PoolSize;) {
                              const ee = new Audio;
                              ee._unlocked = !0, Qe._releaseHtml5Audio(ee)
                            }
                            for (const Me of Qe._howls)
                              if (!Me._webAudio)
                                for (const Pe of Me._getSoundIds()) {
                                  var ee;
                                  const Be = null === (ee = Me._soundById(Pe)) || void 0 === ee ? void 0 : ee._node;
                                  Be && !Be._unlocked && (Be._unlocked = !0, Be.load())
                                }
                          }
                          Qe._setup = function() {
                            if (null === de || void 0 === de || de.call(this), Qe.ctx && Qe.masterGain && ie.length > 0) {
                              const Me = ie;
                              ie = [];
                              for (const Pe of Me) try {
                                Pe()
                              } catch (ee) {
                                console.error("Audio output waiter failed", ee)
                              }
                            }
                          }, (0, Ne.f)() && (Qe._unlockAudio = () => {
                            const ee = Qe.ctx;
                            if (Qe._audioUnlocked || !ee) return;
                            Qe.autoUnlock = !1;
                            const Me = ee.createBuffer(1, 1, 22050);
                            Qe._scratchBuffer = Me;
                            const Pe = new AbortController;
                            let Be = "afterPaint";
                            const fe = () => {
                                var Be;
                                if (Qe._audioUnlocked) return;
                                null === (Be = Qe._autoResume) || void 0 === Be || Be.call(Qe);
                                const fe = ee.createBufferSource();
                                fe.buffer = Me, fe.connect(ee.destination), fe.start(0), ee.resume().catch((() => {})), fe.onended = () => {
                                  fe.disconnect(0), Qe._audioUnlocked = !0, Pe.abort();
                                  for (const ee of Qe._howls) ee._emit("unlock")
                                }
                              },
                              Fe = () => {
                                Oe(), fe()
                              },
                              ge = Me => {
                                if (Oe(), "inTap" === Be) {
                                  if ("running" === ee.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), fe()
                                } else "afterPaint" === Be && (Be = "queued", (0, Ee.d)(Me.timeStamp, (() => {
                                  Be = "inTap", fe()
                                })))
                              };
                            for (const Ee of ["touchstart", "touchend"]) document.addEventListener(Ee, Fe, {
                              capture: !0,
                              signal: Pe.signal
                            });
                            for (const Ee of Ne.b) document.addEventListener(Ee, ge, {
                              capture: !0,
                              signal: Pe.signal
                            })
                          });
                          let Re = 0;
                          const ue = null === (Be = Qe._autoSuspend) || void 0 === Be ? void 0 : Be.bind(fe.Howler);

                          function Ze() {
                            Se();
                            const {
                              ctx: ee,
                              masterGain: Me
                            } = Qe;
                            return ee && Me ? {
                              ctx: ee,
                              destination: Me,
                              holdAwake: ee => {
                                var Me, Pe;
                                (Re += ee ? 1 : -1, ee) ? null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe): null === (Pe = Qe._autoSuspend) || void 0 === Pe || Pe.call(Qe)
                              },
                              wake: () => {
                                var Me;
                                "running" !== ee.state && (null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe), ee.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function Se() {
                            var ee;
                            (Qe.volume(), Qe.ctx && Qe.autoUnlock) && (null === (ee = Qe._unlockAudio) || void 0 === ee || ee.call(Qe))
                          }
                          ue && (Qe._autoSuspend = () => Re > 0 ? fe.Howler : ue())
                        }, 5895: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            b: () => Be,
                            e: () => Ne,
                            g: () => Oe,
                            j: () => me,
                            l: () => Qe,
                            n: () => fe,
                            r: () => Ee,
                            t: () => de,
                            w: () => ie,
                            x: () => ke
                          });
                          const Be = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function fe(ee) {
                            try {
                              return decodeURIComponent(ee.slice(1))
                            } catch {
                              return ee.slice(1)
                            }
                          }

                          function Ee(ee) {
                            return ee.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Ne = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Be.source}`, "g");

                          function Qe(ee, Me) {
                            return 2 === ee.length ? Me.replace(/^ (.*) $/, "$1") : Me
                          }

                          function Fe(ee) {
                            return "" === ee.trim()
                          }

                          function ge(ee) {
                            const Me = [];
                            for (const Pe of ee.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Me.length > 0 && Me[Me.length - 1].endsWith("\\") ? Me[Me.length - 1] += `|${Pe}` : Me.push(Pe);
                            return Me.map((ee => ee.trim().replaceAll("\\|", "|")))
                          }
                          const Ue = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Ke(ee) {
                            const Me = [],
                              Pe = [{
                                indent: -1,
                                items: Me
                              }];
                            let Be = null;
                            for (const fe of ee) {
                              const ee = fe.match(Ue);
                              if (!ee) {
                                Be && (Be.text += ` ${fe.trim()}`);
                                continue
                              }
                              const Me = ee[1].replace(/\t/g, "  ").length;
                              for (; Me <= Pe[Pe.length - 1].indent;) Pe.pop();
                              Be = {
                                text: ee[3].trim(),
                                children: []
                              }, Pe[Pe.length - 1].items.push(Be), Pe.push({
                                indent: Me,
                                items: Be.children
                              })
                            }
                            return Me
                          }

                          function ke(ee) {
                            const Me = ee.replace(/\r\n/g, "\n").split("\n"),
                              Pe = [];
                            let Be = 0;
                            for (; Be < Me.length;) {
                              const ee = Me[Be];
                              if (Fe(ee)) {
                                Be++;
                                continue
                              }
                              const fe = ee.match(/^\s*```\s*(\w*)\s*$/);
                              if (fe) {
                                const ee = [];
                                for (Be++; Be < Me.length && !/^\s*```\s*$/.test(Me[Be]);) ee.push(Me[Be]), Be++;
                                Be++, Pe.push({
                                  kind: "code",
                                  lang: fe[1] || "text",
                                  code: ee.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Ne = ee.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Ne) {
                                const ee = Ne[2].trim();
                                Pe.push({
                                  kind: "heading",
                                  level: Ne[1].length,
                                  text: ee,
                                  anchor: Ee(ee)
                                }), Be++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ee)) {
                                Pe.push({
                                  kind: "rule"
                                }), Be++;
                                continue
                              }
                              if (ee.trim().startsWith("|") && Be + 1 < Me.length && /^\s*\|[\s:|-]+\|\s*$/.test(Me[Be + 1])) {
                                const fe = ge(ee),
                                  Ee = [];
                                for (Be += 2; Be < Me.length && Me[Be].trim().startsWith("|");) Ee.push(ge(Me[Be])), Be++;
                                Pe.push({
                                  kind: "table",
                                  header: fe,
                                  rows: Ee
                                });
                                continue
                              }
                              if (ee.startsWith(">")) {
                                const ee = [];
                                for (; Be < Me.length && Me[Be].startsWith(">");) ee.push(Me[Be].replace(/^>\s?/, "")), Be++;
                                Pe.push({
                                  kind: "quote",
                                  blocks: ke(ee.join("\n"))
                                });
                                continue
                              }
                              if (Ue.test(ee)) {
                                const fe = [],
                                  Ee = /^\s*\d+\./.test(ee);
                                for (; Be < Me.length && !Fe(Me[Be]) && (Ue.test(Me[Be]) || /^\s+\S/.test(Me[Be]));) fe.push(Me[Be]), Be++;
                                Pe.push({
                                  kind: "list",
                                  ordered: Ee,
                                  items: Ke(fe)
                                });
                                continue
                              }
                              const Qe = [];
                              for (; Be < Me.length && !Fe(Me[Be]) && !/^\s*```/.test(Me[Be]) && !/^#{1,6}\s/.test(Me[Be]) && !Me[Be].startsWith(">") && !Ue.test(Me[Be]) && (!Me[Be].trim().startsWith("|") || 0 !== Qe.length);) Qe.push(Me[Be].trim()), Be++;
                              0 === Qe.length && (Qe.push(Me[Be].trim()), Be++), Pe.push({
                                kind: "paragraph",
                                text: Qe.join(" ")
                              })
                            }
                            return Pe
                          }

                          function ie(ee) {
                            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const Pe = ke(ee);
                            let Be = "";
                            const fe = [],
                              Ee = [],
                              Ne = new Map;
                            for (const ge of Pe) {
                              if ("heading" === ge.kind) {
                                var Qe;
                                const ee = (null !== (Qe = Ne.get(ge.anchor)) && void 0 !== Qe ? Qe : 0) + 1;
                                Ne.set(ge.anchor, ee), ee > 1 && (ge.anchor = `${ge.anchor}-${ee}`)
                              }
                              if ("heading" === ge.kind && 1 === ge.level && !Be) {
                                Be = ge.text;
                                continue
                              }
                              if ("heading" === ge.kind && ge.level <= Me) {
                                Ee.push({
                                  heading: ge,
                                  blocks: []
                                });
                                continue
                              }
                              const ee = Ee.at(-1);
                              ee ? ee.blocks.push(ge) : fe.push(ge)
                            }
                            const Fe = ee => {
                              for (;
                                "rule" === (null === (Me = ee.at(-1)) || void 0 === Me ? void 0 : Me.kind);) {
                                var Me;
                                ee.pop()
                              }
                            };
                            Fe(fe);
                            for (const ge of Ee) Fe(ge.blocks);
                            return {
                              title: Be,
                              intro: fe,
                              sections: Ee
                            }
                          }

                          function de(ee) {
                            return [{
                              heading: null,
                              blocks: ee.intro
                            }, ...ee.sections.map((ee => ({
                              heading: ee.heading,
                              blocks: ee.blocks
                            })))]
                          }

                          function me(ee) {
                            return ee.flatMap((ee => "code" === ee.kind ? [ee] : "quote" === ee.kind ? me(ee.blocks) : []))
                          }

                          function Oe(ee) {
                            switch (ee.kind) {
                              case "heading":
                              case "paragraph":
                                return ee.text;
                              case "code":
                                return ee.code;
                              case "table":
                                return [ee.header, ...ee.rows].map((ee => ee.join(" "))).join(" ");
                              case "list": {
                                const Me = ee => ee.map((ee => `${ee.text} ${Me(ee.children)}`)).join(" ");
                                return Me(ee.items)
                              }
                              case "quote":
                                return ee.blocks.map(Oe).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 5972: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            A: () => ie,
                            c: () => fe,
                            f: () => Fe,
                            i: () => Ee,
                            j: () => Ne,
                            k: () => Qe,
                            n: () => Oe,
                            r: () => Ue,
                            v: () => Ke,
                            y: () => me
                          });
                          var Be = Pe(1851);
                          const fe = 24e3,
                            Ee = "/docs/llms.txt",
                            Ne = `${Be.d}${Ee}`,
                            Qe = "/llms.txt",
                            Fe = "/docs/llms-full.txt";

                          function ge(ee) {
                            return ee || "index"
                          }

                          function Ue(ee) {
                            return `/docs/${ge(ee)}.md`
                          }

                          function Ke(ee, Me) {
                            return `/docs/${ge(ee)}/${Me+1}.md`
                          }
                          const ke = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function ie(ee) {
                            const Me = ke.exec(ee);
                            return null === Me ? null : {
                              name: Me[1],
                              part: void 0 === Me[2] ? null : Number(Me[2])
                            }
                          }
                          const de = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function me(ee) {
                            const Me = de.exec(ee);
                            if (null === Me) return null;
                            const [, Pe = "", Be] = Me;
                            return void 0 === Be ? Ue(Pe) : Ke(Pe, Number(Be) - 1)
                          }

                          function Oe(ee) {
                            return `/docsHtml/${ge(ee)}.html`
                          }
                        }, 6027: (ee, Me, Pe) => {
                          function Be(ee) {
                            return {
                              notAfter: ee
                            }
                          }
                          Pe.d(Me, {
                            b: () => Fe,
                            c: () => ge,
                            d: () => Qe,
                            e: () => Be,
                            i: () => fe,
                            k: () => Ee,
                            o: () => Ne,
                            q: () => Ue,
                            u: () => Ke
                          });
                          const fe = Be("\\w$."),
                            Ee = Be("\\w.,");

                          function Ne(ee) {
                            return Me => Fe(Me, ee)
                          }

                          function Qe(ee) {
                            return Me => !ee.test(Me.input.slice(0, Me.index))
                          }

                          function Fe(ee, Me) {
                            return ee.index > 0 && new RegExp(`[${Me}]`).test(ee.input[ee.index - 1])
                          }

                          function ge(ee, Me, Pe) {
                            return function(ee) {
                              return void 0 !== ee && "function" !== typeof ee
                            }(Pe) ? function(ee, Me, Pe) {
                              const Be = Me.flags.replace(/[gy]/g, ""),
                                fe = new RegExp(`[^${Pe}](?:${Me.source})`, `${Be}g`),
                                Ee = [],
                                Ne = Pe => {
                                  const Be = Pe.index + Pe[0].length;
                                  return ("" === Pe[0] ? ke(ee, Me, Be) : Be) - 1
                                },
                                Qe = new RegExp(`(?:${Me.source})`, `${Be}y`).exec(ee);
                              if (Qe) {
                                if (Ee.push(Qe), !Me.global) return Ee;
                                fe.lastIndex = Ne(Qe)
                              }
                              for (let Fe = fe.exec(ee); Fe; Fe = fe.exec(ee)) {
                                const Pe = ke(ee, Me, Fe.index) - Fe.index;
                                if (Fe[0] = Fe[0].slice(Pe), Fe.index += Pe, Ee.push(Fe), !Me.global) break;
                                fe.lastIndex = Ne(Fe)
                              }
                              return Ee
                            }(ee, Me, Pe.notAfter) : function(ee, Me, Pe) {
                              const Be = new RegExp(Me.source, `${Me.flags.replace(/[gy]/g,"")}g`),
                                fe = [];
                              for (let Ee = Be.exec(ee); Ee; Ee = Be.exec(ee))
                                if (!Pe || Pe(Ee)) {
                                  if (fe.push(Ee), !Me.global) break;
                                  "" === Ee[0] && (Be.lastIndex = ke(ee, Me, Be.lastIndex))
                                } else Be.lastIndex = ke(ee, Me, Ee.index);
                              return fe
                            }(ee, Me, Pe)
                          }

                          function Ue(ee, Me, Pe, Be) {
                            let fe = "",
                              Ee = 0;
                            for (const Ne of ge(ee, Me, Pe)) fe += ee.slice(Ee, Ne.index) + Be(Ne), Ee = Ne.index + Ne[0].length;
                            return fe + ee.slice(Ee)
                          }

                          function Ke(ee, Me, Pe) {
                            const Be = [];
                            let fe = 0;
                            for (const Ee of ge(ee, Me, Pe)) Be.push(ee.slice(fe, Ee.index)), fe = Ee.index + Ee[0].length;
                            return [...Be, ee.slice(fe)]
                          }

                          function ke(ee, Me, Pe) {
                            var Be;
                            return Pe + (Me.unicode && (null !== (Be = ee.codePointAt(Pe)) && void 0 !== Be ? Be : 0) > 65535 ? 2 : 1)
                          }
                        }, 6002: (ee, Me, Pe) => {
                          Pe.d(Me, {
                            e: () => fe,
                            i: () => Be,
                            k: () => Ee,
                            l: () => Fe,
                            o: () => Ne
                          });
                          const Be = ["sine", "triangle", "square", "sawtooth"],
                            fe = 55,
                            Ee = {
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

                          function Ne(ee) {
                            return "string" !== typeof ee ? ee : Object.hasOwn(Ee, ee) ? Ee[ee] : null
                          }

                          function Qe(ee, Me, Pe) {
                            return Math.min(Pe, Math.max(Me, ee))
                          }

                          function Fe(ee) {
                            const Me = Qe(ee.durationMs, 10, 500),
                              Pe = Qe(ee.attackMs, 0, Me),
                              {
                                intonation: fe
                              } = ee;
                            return {
                              waveform: Be.includes(ee.waveform) ? ee.waveform : "sine",
                              pitchHz: Qe(ee.pitchHz, 20, 4e3),
                              glideSemitones: Qe(ee.glideSemitones, -24, 24),
                              durationMs: Me,
                              attackMs: Pe,
                              releaseMs: Qe(ee.releaseMs, 0, Me - Pe),
                              lowpassHz: null === ee.lowpassHz ? null : Qe(ee.lowpassHz, 20, 2e4),
                              volume: Qe(ee.volume, 0, 2),
                              intonation: {
                                variationSemitones: Qe(fe.variationSemitones, 0, 6),
                                declineSemitones: Qe(fe.declineSemitones, 0, 12),
                                questionRiseSemitones: Qe(fe.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: Qe(fe.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: Qe(ee.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const ee in modules) Object.freeze(modules[ee]);