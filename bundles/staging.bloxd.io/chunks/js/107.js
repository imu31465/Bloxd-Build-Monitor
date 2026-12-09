export const id = 107;
export const ids = [107, 123];
export const modules = {
    6884: (ee, Qe, je) => {
      je.d(Qe, {
        b: () => Ne,
        c: () => Pe
      });
      var le = je(1315),
        Me = je.n(le),
        ae = je(69),
        Re = je(1412),
        ne = je(6889),
        Ye = je(2320),
        re = je(3888),
        oe = je(6892),
        Ke = je(1515);
      const ie = new WeakMap;
      let Ae = 0;

      function we(ee) {
        let Qe = ie.get(ee);
        return void 0 === Qe && (Qe = Ae++, ie.set(ee, Qe)), Qe
      }

      function fe(ee) {
        let {
          piece: Qe
        } = ee;
        return "space" === Qe.kind ? (0, Ke.jsx)(Ke.Fragment, {
          children: Qe.text
        }) : (0, Ke.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${Qe.delayMs}ms`
          },
          children: (0, Ke.jsx)(ne.e, {
            text: "icon" === Qe.kind ? `[[${Qe.icon}]]` : Qe.text
          })
        })
      }

      function Ne(ee) {
        let {
          display: Qe
        } = ee;
        const {
          selectedLanguage: je
        } = (0, Re.F)(), le = (0, ae.useMemo)((() => (0, oe.b)((0, oe.c)(Qe).plan.pieces)), [Qe, je.code]);
        return (0, Ke.jsxs)("div", {
          className: Me()("Dialogue", {
            DialogueAnimateIn: !1 !== Qe.animateIn
          }),
          children: [Qe.speakerName && (0, Ke.jsx)(Ye.e, {
            text: Qe.speakerName,
            className: "DialogueSpeaker"
          }), (0, Ke.jsx)("p", {
            className: "DialogueLine",
            children: le.map(((ee, Qe) => 1 === ee.length && "space" === ee[0].kind ? ee[0].text : (0, Ke.jsx)("span", {
              className: "DialogueGlue",
              children: ee.map(((ee, Qe) => (0, Ke.jsx)(fe, {
                piece: ee
              }, Qe)))
            }, Qe)))
          })]
        })
      }
      const Pe = (0, ae.memo)((function() {
        const ee = (0, re.k)("dialogue");
        return (0, Ke.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: ee && (0, Ke.jsx)(Ne, {
            display: ee
          }, we(ee))
        })
      }))
    },
    6768: (ee, Qe, je) => {
        je.r(Qe), je.d(Qe, {
          default: () => Za
        });
        var le = je(69),
          Me = je(1315),
          ae = je.n(Me),
          Re = je(1857),
          ne = je(1863),
          Ye = je(20),
          re = je(89),
          oe = je(6770),
          Ke = je(6779),
          ie = je(6781),
          Ae = je(5899),
          we = je(1515);
        const fe = "/textures/docs/icons";

        function Ne(ee) {
          let {
            name: Qe,
            isTinted: je,
            className: le,
            style: Me
          } = ee;
          const Re = `${fe}/${Qe}.png`;
          return je ? (0, we.jsxs)("span", {
            className: ae()("DocsPixelIcon", "Tinted", le),
            "aria-hidden": "true",
            style: Me,
            children: [(0, we.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Re}")`,
                WebkitMaskImage: `url("${Re}")`
              }
            }), (0, we.jsx)("img", {
              src: Re,
              alt: ""
            })]
          }) : (0, we.jsx)("img", {
            className: ae()("DocsPixelIcon", le),
            src: Re,
            alt: "",
            "aria-hidden": "true",
            style: Me
          })
        }
        const Pe = 1500;

        function me() {
          const [ee, Qe] = (0, le.useState)(null);
          (0, le.useEffect)((() => {
            if (null === ee) return;
            const je = setTimeout((() => {
              Qe(null)
            }), Pe);
            return () => {
              clearTimeout(je)
            }
          }), [ee]);
          return [ee, ee => {
            (0, Ae.d)(ee).then((() => {
              Qe({
                text: ee,
                failed: !1
              })
            }), (je => {
              console.error("Could not copy to the clipboard", je), Qe({
                text: ee,
                failed: !0
              })
            }))
          }]
        }

        function pe(ee) {
          let {
            text: Qe,
            label: je,
            className: le
          } = ee;
          const [Me, Re] = me(), ne = !1 === (null === Me || void 0 === Me ? void 0 : Me.failed);
          return (0, we.jsxs)("button", {
            type: "button",
            className: ae()("DocsCopyButton", le, {
              Copied: ne
            }),
            title: "Copy to clipboard",
            "aria-label": je ? void 0 : `Copy ${Qe}`,
            onClick: ee => {
              ee.stopPropagation(), Re(Qe)
            },
            children: [(0, we.jsx)(Ne, {
              name: ne ? "check" : "copy"
            }), je && (0, we.jsx)("span", {
              children: ne ? "Copied" : null !== Me && void 0 !== Me && Me.failed ? "Copy failed" : je
            })]
          })
        }
        oe.c.registerLanguage("javascript", Ke.c), oe.c.registerLanguage("typescript", ie.e);
        const ce = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          ve = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Se = 24;

        function he(ee) {
          let {
            code: Qe,
            lang: je,
            compact: Me = !1
          } = ee;
          const Re = (0, le.useMemo)((() => function(ee, Qe) {
              const je = ce[Qe];
              return je ? oe.c.highlight(ee, {
                language: je
              }).value : ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Qe, je)), [Qe, je]),
            ne = Qe.split("\n").length,
            Ye = !Me && ne > Se + 6,
            [re, Ke] = (0, le.useState)(!1),
            ie = ce[je];
          return (0, we.jsxs)("div", {
            className: ae()("DocsCodeBlock", {
              Compact: Me,
              Collapsed: Ye && !re
            }),
            children: [!Me && (0, we.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, we.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: ie ? ve[ie] : "Text"
              }), (0, we.jsx)(pe, {
                text: Qe,
                label: "Copy"
              })]
            }), (0, we.jsx)("pre", {
              children: (0, we.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Re
                }
              })
            }), Ye && (0, we.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": re,
              onClick: () => {
                Ke(!re)
              },
              children: [(0, we.jsx)(Ne, {
                name: re ? "chevron-up" : "chevron-down"
              }), re ? "Show less" : `Show all ${ne} lines`]
            })]
          })
        }
        var Ge = je(6805);
        var Fe = je(6786);
        const ge = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function te(ee) {
          const Qe = new Map;
          let je, le = [],
            Me = !1;
          const ae = () => {
            je && Qe.set(je.name, je.lines.join("\n").trimEnd())
          };
          for (const Re of ee.split("\n")) {
            const ee = Re.match(ge);
            Me || Re.startsWith("/*") ? (Me || (ae(), je = void 0), le.push(Re), Me = !Re.includes("*/")) : ee ? (ae(), je = {
              name: ee[1],
              lines: [...le, Re]
            }, le = []) : je && (Re.startsWith(" ") || Re.startsWith("\t") || /^[}\])|]/.test(Re)) ? je.lines.push(Re) : je && "" !== Re.trim() && (ae(), je = void 0)
          }
          return ae(), Qe
        }

        function Be(ee) {
          return "methods" === ee || "callbacks" === ee || "settings" === ee
        }
        const ze = {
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
              setterSnippet: (ee, Qe) => `api.setClientOption(playerId, "${ee}", ${Qe})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ee, Qe) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ee}", ${Qe})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ee, Qe) => `api.setMobSetting(mobId, "${ee}", ${Qe})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ee, Qe) => `api.setVehicleSetting(vehicleId, "${ee}", ${Qe})`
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
          Le = {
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

        function Te(ee) {
          return ee.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Ue(ee) {
          let Qe = !1;
          return ee.split("\n").map((ee => (ee.startsWith("```") && (Qe = !Qe), !Qe && /^#{3,} /.test(ee) ? ee.slice(1) : ee))).join("\n")
        }

        function qe(ee) {
          return "readme" === ee ? "getting-started" : Te(ee)
        }
        const Je = "## Glossary of Referenced Types";
        const We = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Fe.b.flatMap((ee => {
            const Qe = {
              id: ee.id,
              slug: qe(ee.id),
              title: ee.title,
              markdown: ee.content,
              ...ze[ee.id]
            };
            if ("readme" === ee.id) return function(ee) {
              const Qe = ee.markdown.indexOf(Je),
                je = ee.markdown.indexOf("\n```", Qe),
                le = ee.markdown.indexOf("\n```", je + 1);
              if (-1 === Qe || -1 === je || -1 === le) throw new Error(`Getting started has no "${Je}" section with a code block`);
              const Me = ee.markdown.slice(Qe + 31, je).trim(),
                ae = [...te(ee.markdown.slice(ee.markdown.indexOf("\n", je + 1) + 1, le))].map((ee => {
                  let [Qe, je] = ee;
                  return `## ${Qe}\n\n\`\`\`ts\n${je}\n\`\`\`\n`
                })),
                Re = ee.markdown.slice(ee.markdown.indexOf("\n", le + 1) + 1);
              return [{
                ...ee,
                markdown: `${ee.markdown.slice(0,Qe)}${Re}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Me}\n\n${ae.join("\n")}`
              }]
            }(Qe);
            if ("howTo" === ee.id) {
              const {
                parent: ee,
                guides: je
              } = function(ee) {
                const [Qe, ...je] = ee.markdown.split(/^(?=## )/m), le = [Qe], Me = [];
                for (const Re of je) {
                  var ae;
                  const Qe = Re.indexOf("\n"),
                    je = Re.slice(3, Qe).trim(),
                    ne = Re.slice(Qe + 1);
                  if (!ne.includes("```")) {
                    le.push(Re);
                    continue
                  }
                  const Ye = null !== (ae = Le[je]) && void 0 !== ae ? ae : {
                    icon: "lightbulb",
                    summary: `How to use ${je.toLowerCase()} in World Code.`
                  };
                  Me.push({
                    id: `${ee.id}${je.split(/[^A-Za-z0-9]+/).map((ee=>ee.charAt(0).toUpperCase()+ee.slice(1))).join("")}`,
                    slug: `${ee.slug}-${Te(je)}`,
                    title: je,
                    layout: "article",
                    sourceAnchor: (0, Ge.q)(je),
                    markdown: `# ${je}\n\n${Ue(ne)}`,
                    ...Ye
                  })
                }
                return {
                  parent: {
                    ...ee,
                    markdown: le.join(""),
                    childPageIds: Me.map((ee => ee.id))
                  },
                  guides: Me
                }
              }(Qe);
              return [ee, ...je]
            }
            return [Qe]
          }))],
          Ce = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...We.filter((ee => void 0 !== ee.sourceAnchor)).map((ee => ee.id))]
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

        function ye(ee) {
          return We.find((Qe => Qe.id === ee))
        }
        const Ie = new Map;

        function He(ee) {
          let Qe = Ie.get(ee.id);
          return Qe || (Qe = (0, Ge.w)(ee.markdown, "changelog" === ee.layout ? 3 : 2), Ie.set(ee.id, Qe)), Qe
        }

        function se(ee, Qe) {
          return He(ee).sections.some((ee => ee.heading.anchor === Qe || ee.blocks.some((ee => "heading" === ee.kind && ee.anchor === Qe))))
        }

        function be(ee) {
          const [Qe, ...je] = ee.replace(/^#/, "").split("-"), le = We.find((ee => ee.id === Qe));
          if (!le) return null;
          const Me = je.length > 0 ? (0, Ge.q)(je.join("-")) : "";
          for (const Re of null !== (ae = le.childPageIds) && void 0 !== ae ? ae : []) {
            var ae;
            const ee = ye(Re);
            if (ee.sourceAnchor === Me) return {
              page: ee,
              anchor: ""
            };
            if (se(ee, Me)) return {
              page: ee,
              anchor: Me
            }
          }
          return {
            page: le,
            anchor: Me
          }
        }
        const de = {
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

        function ke(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const le = Qe.slug ? `${ee}/${Qe.slug}` : ee;
          return je ? `${le}#${je}` : le
        }
        var Oe = je(6807);
        const Xe = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          xe = new Set(["GameApi", "Console", "_TypeOf"]),
          Ee = 4;

        function Ve(ee) {
          let Qe = ee.length;
          for (; Qe > 0 && "" === ee[Qe - 1].trim();) Qe--;
          return ee.slice(0, Qe)
        }

        function ue(ee) {
          var Qe;
          const je = Ve(ee);
          if (null === (Qe = je.at(-1)) || void 0 === Qe || !Qe.trimEnd().endsWith("*/")) return {
            lines: je,
            doc: ""
          };
          const le = je.findLastIndex((ee => ee.startsWith("/**")));
          return -1 === le ? {
            lines: je,
            doc: ""
          } : {
            lines: Ve(je.slice(0, le)),
            doc: je.slice(le).join("\n")
          }
        }

        function Ze(ee) {
          var Qe;
          const je = ee.split("\n"),
            le = je.flatMap(((ee, Qe) => Xe.test(ee) ? [Qe] : []));
          let Me = ue(je.slice(0, null !== (Qe = le[0]) && void 0 !== Qe ? Qe : je.length)).doc;
          return le.map(((ee, Qe) => {
            var ae;
            const Re = ue(je.slice(ee, null !== (ae = le[Qe + 1]) && void 0 !== ae ? ae : je.length)),
              ne = {
                name: je[ee].match(Xe)[1],
                doc: Me,
                lines: Re.lines
              };
            return Me = Re.doc, ne
          }))
        }

        function De(ee) {
          var Qe;
          const je = ee.match(/^readonly \[([\s\S]*)\]$/);
          return je ? null !== (Qe = je[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Qe ? Qe : [] : null
        }

        function eQ(ee) {
          if (!ee.startsWith("{") || !ee.endsWith("}")) return null;
          const Qe = {
              keys: [],
              values: []
            },
            je = ee => {
              const je = ee.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              je && (Qe.keys.push(je[1].startsWith('"') ? je[1] : `"${je[1]}"`), Qe.values.push(je[2].trim()))
            };
          let le = 0,
            Me = "";
          for (const ae of ee.slice(1, -1)) "{[(".includes(ae) ? le++ : "}])".includes(ae) && le--, ";" === ae && 0 === le ? (je(Me), Me = "") : Me += ae;
          return je(Me), Qe
        }

        function QQ(ee) {
          return ee.length > Ee ? `\n\t| ${ee.join("\n\t| ")}` : ee.join(" | ")
        }

        function jQ(ee, Qe) {
          const je = function(ee, Qe) {
            return ee.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ee, je) => {
              var le;
              const Me = null === (le = Qe.get(je)) || void 0 === le ? void 0 : le.object;
              return Me ? QQ(Me.values) : ee
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ee, je) => {
              var le, Me;
              const ae = null === (le = Qe.get(je)) || void 0 === le || null === (Me = le.object) || void 0 === Me ? void 0 : Me.values.map(De);
              return null !== ae && void 0 !== ae && ae.every((ee => null !== ee)) ? QQ([...new Set(ae.flat())]) : ee
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ee, je) => {
              var le;
              const Me = null === (le = Qe.get(je)) || void 0 === le ? void 0 : le.members;
              return Me ? QQ(Me) : ee
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ee, je) => {
              var le;
              const Me = null === (le = Qe.get(je)) || void 0 === le ? void 0 : le.object;
              return Me ? QQ(Me.keys) : ee
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ee, je) => {
              var le, Me;
              return null !== (le = null === (Me = Qe.get(je)) || void 0 === Me ? void 0 : Me.text) && void 0 !== le ? le : ee
            }))
          }(ee.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Qe);
          return [ee.doc, je].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function lQ(ee) {
          const Qe = Ze(ee),
            je = function(ee) {
              const Qe = new Map,
                je = ee.find((ee => "_TypeOf" === ee.name));
              let le = null;
              const Me = () => {
                if (le) {
                  const ee = le.lines.join("\n");
                  Qe.set(le.name, {
                    text: ee,
                    members: De(ee),
                    object: eQ(ee)
                  })
                }
              };
              for (const ae of je.lines.slice(1, -1)) {
                const ee = ae.match(/^\t([\w$]+): (.+)$/);
                ee ? (Me(), le = {
                  name: ee[1],
                  lines: [ee[2]]
                }) : le && le.lines.push(ae.replace(/^\t/, ""))
              }
              return Me(), Qe
            }(Qe),
            le = new Map;
          for (const Me of Qe) xe.has(Me.name) || le.has(Me.name) || le.set(Me.name, jQ(Me, je));
          return le
        }
        let MQ, aQ, RQ;

        function nQ() {
          return aQ ??= function(ee) {
            const Qe = Ze(ee).find((ee => "GameApi" === ee.name)),
              je = new Map,
              le = Qe.lines;
            for (let ae = 0; ae < le.length; ae++) {
              var Me;
              if (!le[ae].trimStart().startsWith("/**")) continue;
              const ee = ae;
              for (; ae < le.length && !le[ae].includes("*/");) ae++;
              const Qe = null === (Me = le[ae + 1]) || void 0 === Me ? void 0 : Me.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Qe) continue;
              let Re = null;
              const ne = [];
              let Ye = "description",
                re = !1;
              for (const je of le.slice(ee, ae + 1).join("\n").split("\n").map((ee => ee.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ee = je.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ee ? (Re = ee[1].trim(), Ye = "deprecation") : je.startsWith("@") ? (Ye = "otherTag", re = !0) : "" === je.trim() ? re || (Ye = "description", ne.push(je)) : "deprecation" !== Ye || /^[A-Z]/.test(je.trim()) ? "otherTag" !== Ye && (Ye = "description", ne.push(je)) : Re = `${Re} ${je.trim()}`.trim()
              }
              je.set(Qe[1], {
                deprecation: Re,
                description: ne.join("\n").trim()
              })
            }
            return je
          }(Oe.default), aQ
        }

        function YQ() {
          if (!RQ) {
            RQ = new Map;
            for (const ee of We) {
              const Qe = (0, Ge.t)(He(ee)).flatMap((ee => ee.blocks));
              for (const ee of (0, Ge.k)(Qe))
                if ("ts" === ee.lang || "typescript" === ee.lang)
                  for (const [Qe, je] of te(ee.code)) RQ.set(Qe, je)
            }
            for (const [ee, Qe] of(MQ ??= lQ(Oe.default), MQ)) RQ.has(ee) || RQ.set(ee, Qe)
          }
          return RQ
        }
        const rQ = {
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
        let oQ;

        function KQ() {
          if (!oQ) {
            oQ = new Map;
            for (const ee of We)
              if (Be(ee.layout))
                for (const Qe of He(ee).sections) oQ.has(Qe.heading.text) || oQ.set(Qe.heading.text, {
                  pageId: ee.id,
                  anchor: Qe.heading.anchor
                })
          }
          return oQ
        }

        function iQ(ee) {
          const Qe = ee.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Qe ? KQ().get(Qe[1]) : void 0
        }
        var AQ = je(1512);
        const wQ = (0, le.createContext)("/docs"),
          fQ = (0, le.createContext)(null),
          NQ = (0, le.createContext)(!1),
          PQ = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function mQ(ee) {
          const Qe = ee.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Qe ? Qe[1] : null
        }

        function pQ(ee) {
          let {
            colour: Qe
          } = ee;
          return (0, we.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Qe
            },
            "aria-hidden": "true"
          })
        }

        function cQ(ee) {
          const Qe = [];
          let je = 0;
          for (const le of ee.matchAll(PQ)) Qe.push(ee.slice(je, le.index), (0, we.jsx)(pQ, {
            colour: le[0]
          }), le[0]), je = le.index + le[0].length;
          return Qe.push(ee.slice(je)), Qe
        }

        function vQ(ee) {
          let {
            href: Qe,
            children: je
          } = ee;
          const Me = (0, le.useContext)(wQ);
          if (Qe.startsWith("#")) {
            const ee = be(Qe);
            if (ee) return (0, we.jsx)(Re.e, {
              to: ke(Me, ee.page, ee.anchor),
              children: (0, we.jsx)(NQ.Provider, {
                value: !0,
                children: je
              })
            })
          }
          return (0, we.jsx)("a", {
            href: Qe,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, we.jsx)(NQ.Provider, {
              value: !0,
              children: je
            })
          })
        }

        function SQ(ee) {
          let {
            code: Qe
          } = ee;
          const je = (0, le.useContext)(wQ);
          if ((0, le.useContext)(NQ)) return (0, we.jsx)("code", {
            className: "DocsInlineCode",
            children: Qe
          });
          if (YQ().has(Qe)) return (0, we.jsx)(gQ, {
            type: Qe
          });
          const Me = iQ(Qe);
          if (Me) return (0, we.jsx)(Re.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: ke(je, ye(Me.pageId), Me.anchor),
            children: Qe
          });
          const ae = mQ(Qe);
          return (0, we.jsxs)("code", {
            className: "DocsInlineCode",
            children: [ae && (0, we.jsx)(pQ, {
              colour: ae
            }), Qe]
          })
        }

        function hQ(ee) {
          let {
            text: Qe
          } = ee;
          const je = [];
          let Me = 0;
          for (const le of Qe.matchAll(Ge.i)) {
            le.index > Me && je.push(...cQ(Qe.slice(Me, le.index)));
            const [, ee, ae, Re, ne, Ye] = le;
            ee ? je.push((0, we.jsx)(SQ, {
              code: (0, Ge.l)(ee, ae)
            })) : Re ? je.push((0, we.jsx)("strong", {
              children: (0, we.jsx)(hQ, {
                text: Re
              })
            })) : je.push((0, we.jsx)(vQ, {
              href: Ye,
              children: (0, we.jsx)(hQ, {
                text: ne
              })
            })), Me = le.index + le[0].length
          }
          return Me < Qe.length && je.push(...cQ(Qe.slice(Me))), (0, we.jsx)(we.Fragment, {
            children: je.map(((ee, Qe) => (0, we.jsx)(le.Fragment, {
              children: ee
            }, Qe)))
          })
        }
        const GQ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          FQ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function gQ(ee) {
          let {
            type: Qe
          } = ee;
          const je = YQ(),
            Me = [];
          for (const le of Qe.trim().matchAll(GQ)) {
            const [ee, Qe, ae, Re, ne] = le;
            Qe ? Me.push((0, we.jsx)("span", {
              className: "DocsTypeString",
              children: ee
            })) : ae && je.has(ae) ? Me.push((0, we.jsx)(LQ, {
              name: ae,
              definition: je.get(ae)
            })) : ae ? Me.push((0, we.jsx)("span", {
              className: FQ.has(ae) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ee
            })) : Re ? Me.push((0, we.jsx)("span", {
              className: "DocsTypeNumber",
              children: ee
            })) : ne ? Me.push(" ") : Me.push((0, we.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ee
            }))
          }
          return (0, we.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Me.map(((ee, Qe) => (0, we.jsx)(le.Fragment, {
              children: ee
            }, Qe)))
          })
        }
        const tQ = 480,
          BQ = 6;
        let zQ = 0;

        function LQ(ee) {
          let {
            name: Qe,
            definition: je
          } = ee;
          const Me = (0, le.useContext)(wQ),
            ae = rQ[Qe],
            ne = (0, le.useRef)(null),
            Ye = (0, le.useRef)(null),
            oe = (0, le.useRef)(null),
            [Ke, ie] = (0, le.useState)(!1),
            [Ae, fe] = (0, le.useState)(null),
            Pe = (0, le.useRef)(),
            me = (0, le.useContext)(fQ),
            [pe] = (0, le.useState)((() => "DocsTypePopover-" + zQ++)),
            ce = () => {
              clearTimeout(Pe.current), ie(!0)
            },
            ve = () => {
              clearTimeout(Pe.current), Pe.current = setTimeout((() => {
                ie(!1)
              }), 120)
            };
          return (0, le.useEffect)((() => {
            if (!Ke) return;
            const ee = ee => {
              if ("Escape" === ee.key) {
                var Qe, je;
                if (null !== (Qe = Ye.current) && void 0 !== Qe && Qe.contains(document.activeElement)) null === (je = ne.current) || void 0 === je || je.focus();
                ie(!1)
              }
            };
            return document.addEventListener("keydown", ee), () => {
              document.removeEventListener("keydown", ee)
            }
          }), [Ke]), (0, le.useEffect)((() => () => {
            clearTimeout(Pe.current)
          }), []), (0, le.useLayoutEffect)((() => {
            if (!Ke || !ne.current || !Ye.current) return void fe(null);
            const ee = ne.current.getBoundingClientRect(),
              Qe = Ye.current.offsetHeight,
              je = Math.min(tQ, window.innerWidth - 32),
              le = Math.min(Math.max(16, ee.left), window.innerWidth - je - 16),
              Me = ee.bottom + BQ + Qe < window.innerHeight;
            fe({
              left: le,
              top: Me ? ee.bottom + BQ : Math.max(16, ee.top - BQ - Qe)
            })
          }), [Ke]), (0, we.jsxs)(we.Fragment, {
            children: [(0, we.jsx)("button", {
              type: "button",
              ref: ne,
              className: "DocsTypeLink",
              "aria-expanded": Ke,
              "aria-describedby": Ke ? pe : void 0,
              onMouseEnter: ce,
              onMouseLeave: ve,
              onFocus: ce,
              onBlur: ve,
              onKeyDown: ee => {
                "Tab" === ee.key && !ee.shiftKey && oe.current && (ee.preventDefault(), oe.current.focus())
              },
              onClick: ce,
              children: Qe
            }), Ke && (0, re.createPortal)((0, we.jsxs)("span", {
              ref: Ye,
              id: pe,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Ae ? {
                left: Ae.left,
                top: Ae.top,
                maxWidth: tQ
              } : {
                visibility: "hidden"
              },
              onMouseEnter: ce,
              onMouseLeave: ve,
              onFocus: ce,
              onBlur: ve,
              children: [(0, we.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, we.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Qe
                }), ae && (0, we.jsxs)(Re.e, {
                  ref: oe,
                  className: "DocsTypePopoverLink",
                  to: ke(Me, ye(ae)),
                  onClick: () => {
                    ie(!1)
                  },
                  onKeyDown: ee => {
                    if ("Tab" === ee.key) {
                      var Qe;
                      if (ee.preventDefault(), ee.shiftKey || !ne.current || ! function(ee, Qe) {
                          const je = [...document.querySelectorAll(AQ.c)],
                            le = je.slice(je.indexOf(ee) + 1).find((ee => ee.getClientRects().length > 0 && !(null !== Qe && void 0 !== Qe && Qe.contains(ee))));
                          return null === le || void 0 === le || le.focus(), void 0 !== le
                        }(ne.current, Ye.current)) null === (Qe = ne.current) || void 0 === Qe || Qe.focus();
                      ee.shiftKey || ie(!1)
                    }
                  },
                  children: [ye(ae).title, (0, we.jsx)(Ne, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, we.jsx)(he, {
                lang: "ts",
                code: je,
                compact: !0
              })]
            }), null !== me && void 0 !== me ? me : document.body)]
          })
        }
        var TQ = je(862),
          UQ = je(6809),
          qQ = je(6811),
          JQ = je(6819);
        const WQ = {
          progressBar: {
            BM: 30,
            zM: .075,
            LM: 5,
            TM: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            UM: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            JM: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            WM: !0,
            scale: 3,
            rotation: 15,
            CM: !1
          },
          gravityBar: {
            BM: 30,
            IM: .25,
            HM: 3,
            sM: .8,
            gravity: 1,
            bM: 1.5,
            dM: 8,
            kM: 4,
            TM: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            XM: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            EM: 5,
            VM: 1200,
            uM: .15,
            ZM: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var CQ = je(439),
          yQ = je(2354);

        function IQ(ee) {
          return ee.startsWith("fa-")
        }
        const HQ = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          sQ = {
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

        function bQ(ee) {
          return "string" === typeof ee ? "text" : "entityName" in ee || "translationKey" in ee ? "other" : (0, CQ.Cb)(ee) ? "progressBar" : (0, CQ.zb)(ee) ? "keyBinding" : "icon" in ee ? "icon" : "str" in ee && "string" === typeof ee.str ? "text" : "other"
        }
        const dQ = [{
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
          kQ = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...dQ],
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
                options: yQ.n
              },
              isRequired: !0
            }, ...dQ],
            other: []
          };

        function OQ(ee) {
          return "string" === typeof ee ? {
            str: ee
          } : ee
        }

        function XQ(ee, Qe) {
          let je = OQ(ee);
          for (const le of Qe) je = je && "object" === typeof je ? je[le] : void 0;
          return je
        }

        function xQ(ee, Qe, je) {
          const le = (ee, Me) => {
            var ae;
            const Re = Qe[Me],
              ne = {
                ...ee
              };
            if (Me === Qe.length - 1) return void 0 === je ? delete ne[Re] : ne[Re] = je, ne;
            const Ye = le(null !== (ae = ee[Re]) && void 0 !== ae ? ae : {}, Me + 1);
            return 0 === Object.keys(Ye).length ? delete ne[Re] : ne[Re] = Ye, ne
          };
          return function(ee) {
            const Qe = Object.keys(ee);
            return "string" === typeof ee.str && 1 === Qe.length ? ee.str : ee
          }(le(OQ(ee), 0))
        }

        function EQ(ee, Qe) {
          const je = bQ(ee),
            le = kQ[je].find((ee => ee.path.join(".") === Qe.join("."))),
            Me = null !== le && void 0 !== le && le.isRequired && "other" !== je ? XQ(sQ[je], Qe) : void 0;
          return xQ(ee, Qe, Me)
        }

        function VQ(ee) {
          switch (bQ(ee)) {
            case "text":
              return String(XQ(ee, ["str"]));
            case "icon":
              return String(XQ(ee, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(XQ(ee,["progress"])))}%`;
            case "keyBinding":
              return String(XQ(ee, ["action"]));
            case "other":
              return JSON.stringify(ee)
          }
        }
        const uQ = /^[A-Za-z_$][\w$]*$/;

        function ZQ(ee) {
          if (Array.isArray(ee)) return `[${ee.map(ZQ).join(", ")}]`;
          if (ee && "object" === typeof ee) {
            const Qe = Object.entries(ee).map((ee => {
              let [Qe, je] = ee;
              return `${uQ.test(Qe)?Qe:JSON.stringify(Qe)}: ${ZQ(je)}`
            }));
            return 0 === Qe.length ? "{}" : `{ ${Qe.join(", ")} }`
          }
          return JSON.stringify(ee)
        }

        function DQ(ee) {
          const Qe = ee.map(ZQ),
            je = `[${Qe.join(", ")}]`;
          return je.length <= 60 ? je : `[\n${Qe.map((ee=>`    ${ee},`)).join("\n")}\n]`
        }
        const ej = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Qj(ee) {
          let Qe = "";
          for (let Me = 0; Me < ee.length; Me++) {
            const ae = ee[Me];
            if ("\\" === ae) {
              var je;
              const le = null !== (je = ee[Me + 1]) && void 0 !== je ? je : "";
              Qe += "'" === le ? "'" : ae + le, Me++
            } else if ('"' === ae) Qe += '\\"';
            else {
              var le;
              Qe += null !== (le = ej[ae]) && void 0 !== le ? le : ae
            }
          }
          return `"${Qe}"`
        }

        function jj(ee) {
          if ("string" === typeof ee) return !0;
          if (!ee || "object" !== typeof ee || Array.isArray(ee)) return !1;
          const Qe = ee;
          return "ProgressBar" === Qe.type ? "number" === typeof Qe.progress : "StyledKeyBinding" === Qe.type ? yQ.n.includes(Qe.action) : "string" === typeof Qe.icon || "string" === typeof Qe.str || "string" === typeof Qe.entityName || "string" === typeof Qe.translationKey
        }

        function lj(ee) {
          let Qe;
          try {
            Qe = function(ee) {
              let Qe = "",
                je = "",
                le = 0;
              const Me = () => {
                Qe += je.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), je = ""
              };
              for (; le < ee.length;) {
                const ae = ee.slice(le).search(/["'`]|\/\//);
                if (-1 === ae) {
                  je += ee.slice(le);
                  break
                }
                je += ee.slice(le, le + ae);
                const Re = le + ae,
                  ne = ee[Re];
                if ("/" === ne) {
                  const Qe = ee.indexOf("\n", Re);
                  le = -1 === Qe ? ee.length : Qe;
                  continue
                }
                if (Me(), "`" === ne) throw new Error("Use quotes rather than template strings.");
                let Ye = Re + 1;
                for (; Ye < ee.length && ee[Ye] !== ne;) Ye += "\\" === ee[Ye] ? 2 : 1;
                if (Ye >= ee.length) throw new Error("A string is missing its closing quote.");
                const re = ee.slice(Re + 1, Ye);
                Qe += Qj(re), le = Ye + 1
              }
              return Me(), JSON.parse(Qe)
            }(ee.trim())
          } catch (le) {
            return {
              parts: null,
              error: le instanceof SyntaxError ? "This isn't a valid array yet." : le.message
            }
          }
          if (!Array.isArray(Qe)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const je = Qe.findIndex((ee => !jj(ee)));
          return -1 !== je ? {
            parts: null,
            error: `Part ${je+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Qe,
            error: null
          }
        }
        const Mj = 1 / TQ.h.clientTicksPerSecond,
          aj = 700,
          Rj = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          nj = {
            progressBar: WQ.progressBar.UM,
            timedClick: WQ.timedClick.icon,
            gravityBar: WQ.gravityBar.icon,
            precisionBar: WQ.precisionBar.icon,
            rhythmClick: WQ.rhythmClick.icon
          };

        function Yj(ee) {
          let {
            type: Qe
          } = ee;
          const [je, Me] = (0, le.useState)("ready"), [Re, ne] = (0, le.useState)(1), [Ye, re] = (0, le.useState)(!0), oe = (0, le.useRef)(null), Ke = (0, le.useRef)(null), ie = (0, le.useRef)(null), Ae = (0, le.useRef)(new Set), fe = (0, le.useRef)(!1), Pe = nj[Qe], me = (0, le.useMemo)((() => ({
            getState: () => {
              var ee, Qe;
              return null !== (ee = null === (Qe = ie.current) || void 0 === Qe ? void 0 : Qe.getState()) && void 0 !== ee ? ee : Rj
            },
            onFrame: ee => (Ae.current.add(ee), () => {
              Ae.current.delete(ee)
            })
          })), []);
          (0, le.useEffect)((() => {
            const ee = oe.current,
              Qe = Ke.current;
            if (!ee || !Qe) return;
            const je = new ResizeObserver((() => {
              ne(ee.clientWidth / Math.max(1, Qe.offsetWidth))
            }));
            return je.observe(ee), () => {
              je.disconnect()
            }
          }), []), (0, le.useEffect)((() => {
            var ee;
            if ("playing" !== je) return;
            let le = !1;
            const ae = new JQ.g[Qe](WQ[Qe], (ee => {
              le = !0, re(!1), Me(ee ? "succeeded" : "failed")
            }), (() => {}));
            ie.current = ae;
            let Re = 0,
              ne = performance.now(),
              Ye = requestAnimationFrame((function ee(Qe) {
                for (Re += Math.min(.25, (Qe - ne) / 1e3), ne = Qe; Re >= Mj && !le;) Re -= Mj, ae.handleTick(Mj);
                for (const je of Ae.current) je();
                le || (Ye = requestAnimationFrame(ee))
              }));
            return null === (ee = oe.current) || void 0 === ee || ee.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Ye), ae.tearDown(), ie.current = null, fe.current = !1
            }
          }), [je, Qe]), (0, le.useEffect)((() => {
            if (Ye) return;
            const ee = setTimeout((() => {
              re(!0)
            }), aj);
            return () => {
              clearTimeout(ee)
            }
          }), [Ye]);
          const pe = ee => {
            var Qe;
            "playing" === je && fe.current !== ee && (fe.current = ee, null === (Qe = ie.current) || void 0 === Qe || Qe.handleMouseInput(ee))
          };
          return (0, we.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, we.jsxs)("div", {
              ref: oe,
              className: ae()("DocsQteStage", {
                Playing: "playing" === je
              }),
              tabIndex: "playing" === je ? 0 : -1,
              role: "playing" === je ? "button" : void 0,
              "aria-label": "playing" === je ? `${Qe} quick time event: click or press Space` : void 0,
              onPointerDown: ee => {
                0 === ee.button && pe(!0)
              },
              onPointerUp: () => {
                pe(!1)
              },
              onPointerLeave: () => {
                pe(!1)
              },
              onPointerCancel: () => {
                pe(!1)
              },
              onKeyDown: ee => {
                "playing" !== je || " " !== ee.key && "Enter" !== ee.key || (ee.preventDefault(), pe(!0))
              },
              onKeyUp: ee => {
                "playing" !== je || " " !== ee.key && "Enter" !== ee.key || pe(!1)
              },
              children: [(0, we.jsx)("div", {
                ref: Ke,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Re})`
                },
                children: "playing" === je && (0, we.jsx)(qQ.e.Provider, {
                  value: me,
                  children: (0, we.jsx)(UQ.b, {
                    qte: {
                      type: Qe,
                      parameters: WQ[Qe]
                    }
                  })
                })
              }), "playing" !== je && (0, we.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== je && (0, we.jsxs)("div", {
                  className: ae()("DocsQteResult", "succeeded" === je ? "Succeeded" : "Failed"),
                  children: [(0, we.jsx)(Ne, {
                    name: "succeeded" === je ? "check" : "cross",
                    isTinted: !0
                  }), (0, we.jsx)("span", {
                    children: "succeeded" === je ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, we.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Ye,
                  onClick: () => {
                    Me("playing")
                  },
                  children: [(0, we.jsx)(Ne, {
                    name: "ready" === je ? "play" : "replay"
                  }), (0, we.jsx)("span", {
                    children: "ready" === je ? `Try ${Qe}` : "Play again"
                  })]
                })]
              })]
            }), Pe && !IQ(Pe) && (0, we.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, we.jsx)("code", {
                children: Pe
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function rj(ee) {
          let {
            level: Qe,
            text: je,
            anchor: le,
            className: Me
          } = ee;
          const Re = `h${Math.min(Qe,6)}`;
          return (0, we.jsxs)(Re, {
                id: le,
                className: ae()("DocsHeading", Me),
                children: [(0, we.jsx)(hQ, {
                      text: je
                    }), (0, we.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${le}`,
                        "aria-label": `Link to ${je.replace(/`/g,"")}`,children:"#"})]})}function oj(ee){let{items:Qe,ordered:je}=ee;const le=je?"ol":"ul";return(0,we.jsx)(le,{className:"DocsList",children:Qe.map(((ee,Qe)=>(0,we.jsxs)("li",{children:[(0,we.jsx)(hQ,{text:ee.text}),ee.children.length>0&&(0,we.jsx)(oj,{items:ee.children,ordered:je})]},Qe)))})}function Kj(ee){const Qe=ee[0],je="paragraph"===(null===Qe||void 0===Qe?void 0:Qe.kind)?Qe.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(je)?"warning":/^\*\*(tip|prefer)/.test(je)?"tip":"note"}function ij(ee){let{block:Qe}=ee;switch(Qe.kind){case"heading":return(0,we.jsx)(rj,{level:Qe.level,text:Qe.text,anchor:Qe.anchor});case"paragraph":return(0,we.jsx)("p",{children:(0,we.jsx)(hQ,{text:Qe.text})});case"code":{const ee="ts"===Qe.lang?function(ee){const Qe=ee.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Qe&&Object.hasOwn(WQ,Qe[1])?Qe[1]:null}(Qe.code):null;return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)(he,{code:Qe.code,lang:Qe.lang}),ee&&(0,we.jsx)(Yj,{type:ee})]})}case"table":return(0,we.jsx)("div",{className:"DocsTableScroll",children:(0,we.jsxs)("table",{className:"DocsTable",children:[(0,we.jsx)("thead",{children:(0,we.jsx)("tr",{children:Qe.header.map(((ee,Qe)=>(0,we.jsx)("th",{children:(0,we.jsx)(hQ,{text:ee})},Qe)))})}),(0,we.jsx)("tbody",{children:Qe.rows.map(((ee,Qe)=>(0,we.jsx)("tr",{children:ee.map(((ee,Qe)=>(0,we.jsx)("td",{children:(0,we.jsx)(hQ,{text:ee})},Qe)))},Qe)))})]})});case"list":return(0,we.jsx)(oj,{items:Qe.items,ordered:Qe.ordered});case"quote":return(0,we.jsx)("aside",{className:ae()("DocsCallout",Kj(Qe.blocks)),children:(0,we.jsx)(Aj,{blocks:Qe.blocks})});case"rule":return(0,we.jsx)("hr",{className:"DocsRule"})}}function Aj(ee){let{blocks:Qe}=ee;return(0,we.jsx)(we.Fragment,{children:Qe.map(((ee,Qe)=>(0,we.jsx)(ij,{block:ee},Qe)))})}var wj=je(6795),fj=je(6802);function Nj(ee){return"blocks"===ee||"items"===ee}const Pj=new Map;function mj(ee){let Qe=Pj.get(ee);return Qe||(Qe=function(ee){const Qe={entries:[],legend:[],notes:[],examples:[]};let je=!1;for(const ae of ee.split(/\r?\n/).slice(1)){if(ae.startsWith("#")){const ee=ae.replace(/^# ?/,""),le=ee.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);le?Qe.legend.push({code:le[1],meaning:le[2],usage:le[3].trim()}):/^Examples:/.test(ee.trim())?je=!0:je&&ee.trim()?Qe.examples.push(ee.trim()):ee.trim()&&!/^\s/.test(ee)&&Qe.notes.push(ee.trim());continue}const ee=ae.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var le,Me;ee&&Qe.entries.push({name:ee[1],variants:null!==(le=null===(Me=ee[2])||void 0===Me?void 0:Me.split(","))&&void 0!==le?le:[]})}return Qe}("blocks"===ee?wj:fj),Pj.set(ee,Qe)),Qe}function pj(ee){let{className:Qe,value:je,placeholder:le,label:Me,onChange:ae,count:Re,children:ne}=ee;return(0,we.jsxs)("div",{className:Qe,children:[(0,we.jsx)(Ne,{name:"magnifying-glass"}),(0,we.jsx)("input",{type:"search",value:je,placeholder:le,"aria-label":Me,onChange:ee=>{ae(ee.target.value)}}),ne,Re&&(0,we.jsxs)("span",{className:"DocsFilterCount",children:[Re.visible," of ",Re.total]})]})}var cj=je(1676);function vj(ee){const Qe=ee.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Qe?Qe[2]:null}function Sj(ee){return"paragraph"===ee.kind&&""===ee.text.trim()}function hj(ee){const Qe={name:ee.heading.text,description:[],params:[],returns:null};let je="description";for(const Me of ee.blocks)if(!Sj(Me))if("heading"===Me.kind&&/^Parameters:?$/.test(Me.text))je="params";else if("heading"===Me.kind&&/^Returns:?$/.test(Me.text))je="returns",Qe.returns={type:"",description:[]};else if("params"!==je||"table"!==Me.kind){if("returns"===je&&"paragraph"===Me.kind&&""===Qe.returns.type){const ee=vj(Me.text);if(null!==ee){Qe.returns.type=ee.replaceAll("\\|","|");continue}}"returns"===je?Qe.returns.description.push(Me):Qe.description.push(Me)}else for(const[ee,je,ae]of Me.rows){var le;Qe.params.push({name:ee,type:null!==(le=vj(je))&&void 0!==le?le:je,description:null!==ae&&void 0!==ae?ae:""})}return Qe}const Gj=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Fj(ee){return ee.filter((ee=>!Sj(ee)))}const gj=/^[\w][\w .'&!:()-]*$/,tj=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Bj(ee){var Qe;if("code"===ee.kind&&"text"===ee.lang){const Qe=ee.code.split("\n").map((ee=>ee.trim())).filter(Boolean);return Qe.length>0&&Qe.every((ee=>gj.test(ee)))?Qe.map((ee=>({name:ee}))):null}return"paragraph"===ee.kind&&tj.test(ee.text.trim())?[...ee.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ee => ee[1].split(/,\s*/).map((ee => ({
                              name: ee.trim()
                            }))))): "table" === ee.kind && null !== (Qe = ee.header[0]) && void 0 !== Qe && Qe.startsWith("Song") ? ee.rows.map((ee => {
                              let [Qe, je] = ee;
                              return {
                                name: Qe.replace(/`/g, ""),
                                caption: je
                              }
                            })) : null
                          }

                          function zj(ee) {
                            const Qe = [];
                            for (const je of ee) {
                              const ee = Bj(je),
                                le = Qe.at(-1),
                                Me = "table" === je.kind;
                              ee ? "names" === (null === le || void 0 === le ? void 0 : le.kind) && le.isSongs === Me ? le.names.push(...ee) : Qe.push({
                                kind: "names",
                                names: ee,
                                isSongs: Me
                              }) : Qe.push({
                                kind: "block",
                                block: je
                              })
                            }
                            return Qe
                          }
                          const Lj = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Tj(ee, Qe) {
                            return `${Lj[ee]}-${(0,Ge.q)(Qe)}`
                          }
                          const Uj = new WeakMap;

                          function qj(ee, Qe, je) {
                            let le = Uj.get(Qe);
                            if (!le) {
                              le = new Map;
                              const je = new Set;
                              for (const Me of (0, Ge.t)(Qe)) {
                                const Qe = zj(Fj(Me.blocks)).map((Qe => {
                                  if ("block" === Qe.kind) return Qe;
                                  return {
                                    kind: "names",
                                    names: Qe.names.map((Qe => {
                                      var le, ae;
                                      const Re = Tj(ee, Qe.name);
                                      let ne = Re;
                                      for (let ee = 2; je.has(ne); ee++) ne = `${Re}-${ee}`;
                                      return je.add(ne), {
                                        ...Qe,
                                        anchor: ne,
                                        heading: null !== (le = null === (ae = Me.heading) || void 0 === ae ? void 0 : ae.text) && void 0 !== le ? le : ""
                                      }
                                    })),
                                    isSongs: Qe.isSongs
                                  }
                                }));
                                le.set(Me.blocks, Qe)
                              }
                              Uj.set(Qe, le)
                            }
                            const Me = le.get(je);
                            if (!Me) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Me
                          }
                          const Jj = "/textures/docs/skinPreviews",
                            Wj = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Cj = je(3583),
                            yj = je(3600);

                          function Ij(ee) {
                            return Object.hasOwn(Cj.d, ee) ? Cj.d[ee] : null
                          }
                          const Hj = {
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
                            blendMode: yj.e.Standard
                          };

                          function sj(ee, Qe, je) {
                            return Qe + (je - Qe) * ee()
                          }

                          function bj(ee, Qe, je) {
                            return ee + (Qe - ee) * je
                          }

                          function dj(ee) {
                            return ee.length > 0 && "timeFraction" in ee[0]
                          }

                          function kj(ee, Qe) {
                            if (0 === ee.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!dj(ee.colorGradients)) {
                              const je = ee.colorGradients,
                                {
                                  color: le
                                } = je[Math.floor(Qe() * je.length) % je.length];
                              return [{
                                at: 0,
                                colour: [le[0] / 255, le[1] / 255, le[2] / 255, 1]
                              }]
                            }
                            return [...ee.colorGradients].sort(((ee, Qe) => ee.timeFraction - Qe.timeFraction)).map((ee => {
                              var je, le, Me;
                              const ae = ee.minColor,
                                Re = null !== (je = ee.maxColor) && void 0 !== je ? je : ae,
                                ne = Qe(),
                                Ye = [bj(ae[0], Re[0], ne) / 255, bj(ae[1], Re[1], ne) / 255, bj(ae[2], Re[2], ne) / 255, bj(null !== (le = ae[3]) && void 0 !== le ? le : 1, null !== (Me = Re[3]) && void 0 !== Me ? Me : 1, ne)];
                              return {
                                at: ee.timeFraction,
                                colour: Ye
                              }
                            }))
                          }

                          function Oj(ee, Qe, je, le) {
                            const Me = sj(le, ee.minEmitPower, ee.maxEmitPower),
                              ae = Qe => sj(le, Math.min(ee.dir1[Qe], ee.dir2[Qe]), Math.max(ee.dir1[Qe], ee.dir2[Qe])) * Me,
                              Re = [...ee.velocityGradients].sort(((ee, Qe) => ee.timeFraction - Qe.timeFraction)).map((ee => ({
                                at: ee.timeFraction,
                                factor: sj(le, ee.factor, ee.factor2)
                              })));
                            return {
                              pos: [sj(le, Qe[0], je[0]), sj(le, Qe[1], je[1]), sj(le, Qe[2], je[2])],
                              dir: [ae(0), ae(1), ae(2)],
                              age: 0,
                              life: sj(le, ee.minLifeTime, ee.maxLifeTime),
                              size: sj(le, ee.minSize, ee.maxSize),
                              colours: kj(ee, le),
                              velocityFactors: Re
                            }
                          }

                          function Xj(ee, Qe, je, le) {
                            if (Qe < ee[0].at) return je(Math.min(1, ee.length - 1));
                            for (let Me = 0; Me < ee.length - 1; Me++)
                              if (Qe <= ee[Me + 1].at) {
                                const ae = ee[Me + 1].at - ee[Me].at;
                                return le(je(Me), je(Me + 1), ae > 0 ? (Qe - ee[Me].at) / ae : 1)
                              } return je(ee.length - 1)
                          }

                          function xj(ee) {
                            return Xj(ee.colours, ee.age / ee.life, (Qe => ee.colours[Qe].colour), ((ee, Qe, je) => [bj(ee[0], Qe[0], je), bj(ee[1], Qe[1], je), bj(ee[2], Qe[2], je), bj(ee[3], Qe[3], je)]))
                          }

                          function Ej(ee, Qe, je) {
                            if (ee.age += je, ee.age >= ee.life) return !1;
                            const le = function(ee) {
                              return 0 === ee.velocityFactors.length ? 1 : Xj(ee.velocityFactors, ee.age / ee.life, (Qe => ee.velocityFactors[Qe].factor), bj)
                            }(ee) * je;
                            for (let ae = 0; ae < 3; ae++) {
                              var Me;
                              ee.pos[ae] += ee.dir[ae] * le, ee.dir[ae] += (null !== (Me = Qe[ae]) && void 0 !== Me ? Me : 0) * je
                            }
                            return !0
                          }

                          function Vj(ee) {
                            return String(Math.round(1e6 * ee) / 1e6)
                          }

                          function uj(ee) {
                            return `[${ee.map(Vj).join(", ")}]`
                          }

                          function Zj(ee, Qe) {
                            const je = `${Qe}    `;
                            return `[\n${(dj(ee)?ee.map((ee=>{const Qe=[`${je}    timeFraction: ${Vj(ee.timeFraction)},`,`${je}    minColor: ${uj(ee.minColor)},`];return ee.maxColor&&Qe.push(`${je}    maxColor: ${uj(ee.maxColor)},`),`${je}{\n${Qe.join("\n")}\n${je}},`})):ee.map((ee=>`
                            $ {
                              je
                            } {
                              color: $ {
                                uj(ee.color)
                              }
                            }, `))).join("\n")}\n${Qe}]`
                          }
                          const Dj = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            el = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Ql = .6;

                          function jl(ee, Qe) {
                            return `${Qe?"song":"sound"}:${ee}`
                          }
                          let ll = {
                              track: null,
                              volume: Ql
                            },
                            Ml = null,
                            al = 0,
                            Rl = 0;
                          const nl = new Set;

                          function Yl(ee) {
                            ll = {
                              ...ll,
                              ...ee
                            }, nl.forEach((ee => {
                              ee()
                            }))
                          }

                          function rl(ee) {
                            ll.track && Yl({
                              track: {
                                ...ll.track,
                                ...ee
                              }
                            })
                          }

                          function ol(ee) {
                            const [Qe, je] = (0, le.useState)((() => ee(ll))), Me = (0, le.useRef)(ee);
                            return Me.current = ee, (0, le.useEffect)((() => {
                              const ee = () => {
                                je((() => Me.current(ll)))
                              };
                              return nl.add(ee), ee(), () => {
                                nl.delete(ee)
                              }
                            }), []), Qe
                          }

                          function Kl() {
                            al++;
                            const ee = Ml;
                            Ml = null, null === ee || void 0 === ee || ee.stop()
                          }

                          function il(ee, Qe) {
                            let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Kl();
                            const Me = al,
                              {
                                track: ae
                              } = ll,
                              Re = ae && ae.name === ee && ae.isSong === Qe ? ae.duration : 0;
                            Rl = le, Yl({
                              track: {
                                name: ee,
                                isSong: Qe,
                                status: "loading",
                                duration: Re
                              }
                            }), Promise.all([je.e(286), je.e(320)]).then((() => je(44238))).then((je => {
                              let {
                                playDocsSound: ae
                              } = je;
                              Me === al && (Ml = ae(ee, Qe, ll.volume, le, {
                                onPlay: ee => {
                                  Me === al && rl({
                                    status: "playing",
                                    duration: ee
                                  })
                                },
                                onEnd: ee => {
                                  var Qe, je;
                                  Me === al && (Ml = null, ee ? Yl({
                                    track: null
                                  }) : (Rl = null !== (Qe = null === (je = ll.track) || void 0 === je ? void 0 : je.duration) && void 0 !== Qe ? Qe : 0, rl({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Qe => {
                              console.error(`Could not play docs sound ${ee}`, Qe), Me === al && Yl({
                                track: null
                              })
                            }))
                          }

                          function Al() {
                            const {
                              track: ee
                            } = ll;
                            if (!ee) return;
                            if ("playing" === ee.status && Ml) return Rl = Ml.nG(), Ml.pause(), void rl({
                              status: "paused"
                            });
                            if ("loading" === ee.status) return Kl(), void rl({
                              status: "paused"
                            });
                            if (Ml) return void Ml.resume();
                            const Qe = ee.duration > 0 && Rl >= ee.duration - .05;
                            il(ee.name, ee.isSong, Qe ? 0 : Rl)
                          }

                          function wl() {
                            var ee;
                            return Ml && "playing" === (null === (ee = ll.track) || void 0 === ee ? void 0 : ee.status) ? Ml.nG() : Rl
                          }

                          function fl(ee) {
                            var Qe;
                            null === (Qe = Ml) || void 0 === Qe || Qe.setVolume(ee), Yl({
                              volume: ee
                            })
                          }

                          function Nl() {
                            Kl(), Rl = 0, Yl({
                              track: null
                            })
                          }
                          const Pl = (0, le.createContext)(null);
                          let ml = null;

                          function pl() {
                            const [ee, Qe] = (0, le.useState)(null);
                            return (0, le.useEffect)((() => {
                              let ee = !1;
                              return ml ??= Promise.all([je.e(94), je.e(98), je.e(95), je.e(99), je.e(96), je.e(97), je.e(228), je.e(39), je.e(293)]).then((() => je(44229))), ml.then((je => {
                                ee || Qe(je)
                              }), (ee => {
                                console.error("Could not load the docs gallery's textures", ee), ml = null
                              })), () => {
                                ee = !0
                              }
                            }), []), ee
                          }
                          const cl = 24,
                            vl = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Sl(ee, Qe) {
                            const je = "skins" === ee ? function(ee, Qe) {
                              const je = Wj.find((Qe => ee.startsWith(Qe.heading)));
                              return je ? function(ee, Qe) {
                                return `${ee}-${Qe}`
                              }(je.prefix, Qe) : null
                            }(Qe.heading, Qe.name) : null;
                            return null === je ? null : `${Jj}/${je}.webp`
                          }

                          function hl(ee) {
                            let {
                              kind: Qe,
                              entry: je,
                              assets: Me,
                              renderedUrl: Re
                            } = ee;
                            const {
                              name: ne
                            } = je, [Ye, re] = (0, le.useState)(!1);
                            if ("icons" === Qe && IQ(ne)) return (0, we.jsx)(cj.e, {
                              className: "DocsTileIcon",
                              name: ne
                            });
                            let oe = null;
                            var Ke;
                            if ("icons" === Qe) oe = null !== (Ke = null === Me || void 0 === Me ? void 0 : Me.getIngameIconUrl(ne)) && void 0 !== Ke ? Ke : null;
                            else if ("particles" === Qe) {
                              var ie, Ae, fe;
                              oe = null !== (ie = null === Me || void 0 === Me ? void 0 : Me.getParticleTextureUrl(null !== (Ae = null === (fe = Ij(ne)) || void 0 === fe ? void 0 : fe.texture) && void 0 !== Ae ? Ae : ne)) && void 0 !== ie ? ie : null
                            } else "skins" === Qe && (oe = null !== Re && void 0 !== Re ? Re : vl.test(ne) ? `/textures/charSkins/previews/${ne}_preview.png` : null);
                            return !oe || Ye ? (0, we.jsx)(Ne, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Qe ? "person" : "image"
                            }) : (0, we.jsx)("img", {
                              className: ae()("DocsTileImage", {
                                Pixelated: "skins" !== Qe
                              }),
                              src: oe,
                              srcSet: oe === Re ? `${oe} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${oe}`), re(!0)
                              }
                            })
                          }

                          function Gl(ee) {
                            let {
                              entry: Qe,
                              isSong: je
                            } = ee;
                            const le = ol((ee => {
                                let {
                                  track: le
                                } = ee;
                                return (null === le || void 0 === le ? void 0 : le.name) === Qe.name && le.isSong === je ? le.status : null
                              })),
                              Me = null !== le && "paused" !== le;
                            return (0, we.jsxs)("button", {
                              type: "button",
                              id: Qe.anchor,
                              className: ae()("DocsSoundTile", {
                                Playing: Me
                              }),
                              "data-docs-track": jl(Qe.name, je),
                              "aria-label": Me ? `Pause ${Qe.name}` : `Play ${Qe.name}`,
                              onClick: () => {
                                null !== le ? Al() : il(Qe.name, je)
                              },
                              children: [(0, we.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, we.jsx)(Ne, {
                                  name: Me ? "pause" : "play"
                                })
                              }), (0, we.jsx)("code", {
                                className: "DocsSoundName",
                                children: Qe.name
                              }), Qe.caption && (0, we.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Qe.caption
                              })]
                            })
                          }

                          function Fl(ee) {
                            let {
                              kind: Qe,
                              names: je,
                              isSongs: Me
                            } = ee;
                            const Re = pl(),
                              [ne, Ye] = me(),
                              re = !1 === (null === ne || void 0 === ne ? void 0 : ne.failed) ? ne.text : null,
                              oe = (0, le.useContext)(Pl),
                              [Ke, ie] = (0, le.useState)(""),
                              Ae = Ke.trim().toLowerCase(),
                              fe = Ae ? je.filter((ee => ee.name.toLowerCase().includes(Ae))) : je;
                            return (0, we.jsxs)("div", {
                              className: "DocsGallery",
                              children: [je.length > cl && (0, we.jsx)(pj, {
                                className: "DocsGalleryFilter",
                                value: Ke,
                                placeholder: `Filter ${je.length} names\u2026`,
                                label: "Filter names",
                                onChange: ie,
                                count: Ae ? {
                                  visible: fe.length,
                                  total: je.length
                                } : null
                              }), (0, we.jsx)("div", {
                                className: ae()("DocsGalleryGrid", `Kind-${Qe}`, {
                                  Songs: Me
                                }),
                                children: fe.map((ee => {
                                  if ("sounds" === Qe) return (0, we.jsx)(Gl, {
                                    entry: ee,
                                    isSong: Me
                                  }, ee.anchor);
                                  if (oe && "particles" === Qe && Ij(ee.name)) return (0, we.jsxs)("button", {
                                    type: "button",
                                    id: ee.anchor,
                                    className: ae()("DocsTile Previewable", {
                                      Copied: re === ee.name
                                    }),
                                    title: `Play "${ee.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      oe(ee.name), Ye(ee.name)
                                    },
                                    children: [(0, we.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, we.jsx)(hl, {
                                        kind: Qe,
                                        entry: ee,
                                        assets: Re,
                                        renderedUrl: null
                                      }), (0, we.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, we.jsx)(Ne, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, we.jsx)("span", {
                                      className: "DocsTileName",
                                      children: re === ee.name ? "Copied!" : ee.name
                                    })]
                                  }, ee.anchor);
                                  const je = Sl(Qe, ee);
                                  return (0, we.jsxs)("button", {
                                    type: "button",
                                    id: ee.anchor,
                                    className: ae()("DocsTile", {
                                      Copied: re === ee.name
                                    }),
                                    title: `Copy "${ee.name}"`,
                                    onClick: () => {
                                      Ye(ee.name)
                                    },
                                    children: [(0, we.jsx)("span", {
                                      className: ae()("DocsTilePreview", {
                                        Rendered: null !== je
                                      }),
                                      children: (0, we.jsx)(hl, {
                                        kind: Qe,
                                        entry: ee,
                                        assets: Re,
                                        renderedUrl: je
                                      })
                                    }), (0, we.jsx)("span", {
                                      className: "DocsTileName",
                                      children: re === ee.name ? "Copied!" : ee.name
                                    })]
                                  }, ee.anchor)
                                }))
                              })]
                            })
                          }

                          function gl(ee) {
                            let {
                              kind: Qe,
                              content: je,
                              blocks: le
                            } = ee;
                            return (0, we.jsx)(we.Fragment, {
                              children: qj(Qe, je, le).map(((ee, je) => "block" === ee.kind ? (0, we.jsx)(ij, {
                                block: ee.block
                              }, je) : (0, we.jsx)(Fl, {
                                kind: Qe,
                                names: ee.names,
                                isSongs: ee.isSongs
                              }, je)))
                            })
                          }
                          const tl = [{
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

                          function Bl(ee) {
                            let {
                              cards: Qe = tl,
                              label: je = "Start here"
                            } = ee;
                            const Me = (0, le.useContext)(wQ);
                            return (0, we.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": je,
                              children: Qe.map((ee => {
                                let {
                                  pageId: Qe,
                                  countNoun: je
                                } = ee;
                                const le = ye(Qe);
                                return (0, we.jsxs)(Re.e, {
                                  to: ke(Me, le),
                                  className: "DocsLandingCard",
                                  children: [(0, we.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, we.jsx)(Ne, {
                                      name: le.icon
                                    })
                                  }), (0, we.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: le.title
                                  }), (0, we.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: le.summary
                                  }), je && (0, we.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [He(le).sections.length, " ", je]
                                  })]
                                }, Qe)
                              }))
                            })
                          }
                          const zl = 240;

                          function Ll(ee) {
                            let {
                              faces: Qe
                            } = ee;
                            return (0, we.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, we.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Qe.top}")`
                                }
                              }), (0, we.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Qe.left}")`
                                }
                              }), (0, we.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Qe.right}")`
                                }
                              })]
                            })
                          }

                          function Tl(ee) {
                            let {
                              src: Qe
                            } = ee;
                            const [je, Me] = (0, le.useState)(!1);
                            return je ? null : (0, we.jsx)("img", {
                              src: Qe,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Qe}`), Me(!0)
                              }
                            })
                          }

                          function Ul(ee) {
                            let {
                              kind: Qe
                            } = ee;
                            const je = mj(Qe),
                              Me = pl(),
                              Re = (0, ne.r)(),
                              [Ye, re] = (0, le.useState)(""),
                              [oe, Ke] = (0, le.useState)(null),
                              [ie, Ae] = (0, le.useState)(zl),
                              [fe, Pe] = (0, le.useState)(null),
                              me = (0, le.useRef)(null),
                              ce = Ye.trim().toLowerCase();
                            (0, le.useEffect)((() => {
                              const ee = (0, Ge.n)(Re.hash),
                                le = je.entries.find((je => Tj(Qe, je.name) === ee));
                              if (le) me.current = le.name, re(le.name), Ke(null), Pe(le.name);
                              else if (null !== me.current) {
                                const ee = me.current;
                                me.current = null, re((Qe => Qe === ee ? "" : Qe)), Pe(null)
                              }
                            }), [je, Qe, Re.hash, Re.key]), (0, le.useEffect)((() => {
                              var ee;
                              null !== fe && (null === (ee = document.getElementById(Tj(Qe, fe))) || void 0 === ee || ee.scrollIntoView({
                                block: "center"
                              }))
                            }), [Qe, fe]);
                            const ve = je.entries.filter((ee => (!ce || ee.name.toLowerCase().includes(ce)) && (!oe || ee.variants.includes(oe))));
                            return (0, we.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [je.notes.length > 0 && (0, we.jsx)("div", {
                                className: "DocsProse",
                                children: je.notes.map((ee => (0, we.jsx)("p", {
                                  children: ee
                                }, ee)))
                              }), je.legend.length > 0 && (0, we.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, we.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, we.jsx)("thead", {
                                    children: (0, we.jsxs)("tr", {
                                      children: [(0, we.jsx)("th", {
                                        children: "Code"
                                      }), (0, we.jsx)("th", {
                                        children: "Variant"
                                      }), (0, we.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, we.jsx)("tbody", {
                                    children: je.legend.map((ee => (0, we.jsxs)("tr", {
                                      children: [(0, we.jsx)("td", {
                                        children: (0, we.jsx)("button", {
                                          type: "button",
                                          className: ae()("DocsVariantChip", {
                                            Active: oe === ee.code
                                          }),
                                          "aria-pressed": oe === ee.code,
                                          title: `Show only ${Qe} with ${ee.meaning} variants`,
                                          onClick: () => {
                                            Ke(oe === ee.code ? null : ee.code)
                                          },
                                          children: ee.code
                                        })
                                      }), (0, we.jsx)("td", {
                                        children: ee.meaning
                                      }), (0, we.jsx)("td", {
                                        children: (0, we.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ee.usage
                                        })
                                      })]
                                    }, ee.code)))
                                  })]
                                })
                              }), je.examples.length > 0 && (0, we.jsx)(he, {
                                lang: "text",
                                code: je.examples.join("\n")
                              }), (0, we.jsx)(pj, {
                                className: "DocsFilterBar",
                                value: Ye,
                                placeholder: `Search ${je.entries.length} ${Qe}\u2026`,
                                label: `Search ${Qe}`,
                                onChange: ee => {
                                  re(ee), Ae(zl)
                                },
                                count: ce || oe ? {
                                  visible: ve.length,
                                  total: je.entries.length
                                } : null,
                                children: oe && (0, we.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Ke(null)
                                  },
                                  children: [oe, " ", (0, we.jsx)(Ne, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, we.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: ve.slice(0, ie).map((ee => {
                                  const je = "blocks" === Qe ? null === Me || void 0 === Me ? void 0 : Me.getBlockFaces(ee.name) : null,
                                    le = Me && !je ? Me.getItemTextureUrl(ee.name) : null;
                                  return (0, we.jsxs)("div", {
                                    id: Tj(Qe, ee.name),
                                    className: ae()("DocsCatalogueTile", {
                                      Linked: ee.name === fe
                                    }),
                                    children: [(0, we.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [je && (0, we.jsx)(Ll, {
                                        faces: je
                                      }), le && (0, we.jsx)(Tl, {
                                        src: le
                                      })]
                                    }), (0, we.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ee.name
                                    }), ee.variants.length > 0 && (0, we.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ee.variants.map((ee => (0, we.jsx)("span", {
                                        children: ee
                                      }, ee)))
                                    }), (0, we.jsx)(pe, {
                                      text: ee.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ee.name)
                                }))
                              }), ve.length > ie && (0, we.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Ae(ve.length)
                                },
                                children: ["Show all ", ve.length]
                              }), 0 === ve.length && (0, we.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Qe, " match."]
                              })]
                            })
                          }
                          var ql = je(6865),
                            Jl = je(775);
                          const Wl = .95 * ql.d;

                          function Cl(ee) {
                            return /^\s*```/.test(ee)
                          }

                          function yl(ee, Qe) {
                            const je = [
                              []
                            ];
                            let le = !1;
                            for (const Me of ee.split("\n")) !le && Qe(Me) && je.at(-1).length > 0 && je.push([]), Cl(Me) && (le = !le), je.at(-1).push(Me);
                            return je.map((ee => ee.join("\n").trim())).filter(Boolean)
                          }

                          function Il(ee, Qe) {
                            const je = `${"#".repeat(Qe)} `,
                              le = [];
                            let Me = !1;
                            for (const ae of ee.split("\n")) Cl(ae) ? Me = !Me : !Me && ae.startsWith(je) && le.push(ae.slice(je.length).trim());
                            return le
                          }

                          function Hl(ee) {
                            return ee.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class sl {
                            constructor(ee, Qe) {
                              this.origin = Qe, this.pages = void 0, this.partPaths = new Map;
                              const je = ee.map((ee => {
                                const Qe = Qe => this.resolveLinks(ee, Qe).length,
                                  je = function(ee, Qe) {
                                    const je = ee.map((ee => Qe(ee.markdown) + 2)),
                                      le = je.reduce(((ee, Qe) => ee + Qe), 0),
                                      Me = le / Math.ceil(le / Wl),
                                      ae = [];
                                    let Re = 0;
                                    return ee.forEach(((ee, Qe) => {
                                      const le = je[Qe];
                                      (0 === ae.length || Re + le > Wl || Re + le / 2 > Me) && (ae.push([]), Re = 0), ae.at(-1).push(ee), Re += le
                                    })), ae
                                  }(function(ee, Qe) {
                                    return yl(ee, (ee => ee.startsWith("## "))).flatMap((ee => {
                                      var je;
                                      const le = null !== (je = Il(ee, 2)[0]) && void 0 !== je ? je : "";
                                      if (Qe(ee) <= Wl) return [{
                                        markdown: ee,
                                        section: le
                                      }];
                                      let Me = !1,
                                        ae = "";
                                      return yl(ee, (ee => {
                                        const Qe = Me && "" !== ee.trim();
                                        return Me = "" === ee.trim(), Qe
                                      })).map((ee => {
                                        var Qe;
                                        const je = Il(ee, 3),
                                          Me = ee.startsWith("### ") ? je[0] : ae;
                                        return ae = null !== (Qe = je.at(-1)) && void 0 !== Qe ? Qe : ae, {
                                          markdown: ee,
                                          section: le || Me
                                        }
                                      }))
                                    }))
                                  }(Hl(ee), Qe), Qe);
                                return {
                                  page: ee,
                                  groups: je.length > 1 ? je : []
                                }
                              }));
                              for (const {
                                  page: le,
                                  groups: Me
                                }
                                of je) Me.forEach(((ee, Qe) => {
                                const je = (0, ql.x)(le.slug, Qe);
                                for (const Me of ee.flatMap((ee => [...Il(ee.markdown, 2), ...Il(ee.markdown, 3)]))) {
                                  const ee = `${le.id}#${(0,Ge.q)(Me)}`;
                                  this.partPaths.has(ee) || this.partPaths.set(ee, je)
                                }
                              }));
                              this.pages = je.map((ee => {
                                let {
                                  page: Qe,
                                  groups: je
                                } = ee;
                                return {
                                  page: Qe,
                                  path: (0, ql.t)(Qe.slug),
                                  markdown: `# ${Qe.title}\n\n${this.resolveLinks(Qe,Hl(Qe))}\n`,
                                  parts: je.map(((ee, le) => this.renderPart(Qe, ee, le, je.length)))
                                }
                              }))
                            }
                            url(ee) {
                              return `${this.origin}${ee}`
                            }
                            getPage(ee) {
                              return this.pages.find((Qe => Qe.page.id === ee))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ee => (ee.parts.length > 0 ? ee.parts : [{
                                path: ee.path,
                                label: "",
                                markdown: ee.markdown
                              }]).filter((ee => ee.markdown.length > ql.d))))
                            }
                            markdownUrl(ee, Qe) {
                              const je = Qe && this.partPaths.get(`${ee.id}#${Qe}`) || (0, ql.t)(ee.slug);
                              return this.url(Qe ? `${je}#${Qe}` : je)
                            }
                            resolveLinks(ee, Qe) {
                              return Qe.replace(/\]\((#[^)]+)\)/g, ((Qe, je) => {
                                var le;
                                const Me = null !== (le = be(je)) && void 0 !== le ? le : this.samePageTarget(ee, je);
                                return Me ? `](${this.markdownUrl(Me.page,Me.anchor)})` : Qe
                              }))
                            }
                            samePageTarget(ee, Qe) {
                              const je = (0, Ge.q)(Qe.slice(1));
                              return se(ee, je) ? {
                                page: ee,
                                anchor: je
                              } : null
                            }
                            renderPart(ee, Qe, je, le) {
                              const Me = function(ee) {
                                  const Qe = ee.map((ee => ee.section)).filter(Boolean);
                                  if (0 === Qe.length) return "";
                                  const je = Qe[0],
                                    le = Qe.at(-1);
                                  return je === le ? je : `${je} to ${le}`
                                }(Qe),
                                ae = Qe.map((ee => ee.markdown)).join("\n\n"),
                                Re = Me ? `It covers ${Me}. ` : "",
                                ne = `Part ${je+1} of ${le} of [${ee.title}](${this.url((0,ql.t)(ee.slug))}). ${Re}[llms.txt](${this.url(ql.i)}) lists every part.`;
                              return {
                                path: (0, ql.x)(ee.slug, je),
                                label: Me,
                                markdown: `# ${ee.title}, part ${je+1} of ${le}\n\n${ne}\n\n${this.resolveLinks(ee,ae)}\n`
                              }
                            }
                            llmsTxt(ee) {
                              const Qe = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${bl(ql.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const je of Ce) {
                                Qe.push("", `## ${je.title}`, "");
                                for (const ee of je.pageIds) {
                                  const je = this.getPage(ee),
                                    {
                                      page: le,
                                      parts: Me
                                    } = je,
                                    ae = `About ${bl(je.markdown.length)} tokens${Me.length>0?`, in ${Me.length} parts:`:"."}`;
                                  Qe.push(`- [${le.title}](${this.url(je.path)}): ${le.summary} ${ae}`), Me.forEach(((ee, je) => {
                                    Qe.push(`  - [Part ${je+1}${ee.label?`: ${ee.label}`:""}](${this.url(ee.path)})`)
                                  }))
                                }
                              }
                              return Qe.push("", "## Optional", "", `- [Every page in one file](${this.url(ql.h)}): About ${bl(ee.length)} tokens, for a model with a large context window.`, ""), Qe.join("\n")
                            }
                            llmsFullTxt() {
                              return Ce.flatMap((ee => ee.pageIds.map((ee => this.getPage(ee).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ee = this.llmsFullTxt(),
                                Qe = this.llmsTxt(ee),
                                je = new Map([
                                  [ql.p, Qe],
                                  [ql.i, Qe],
                                  [ql.h, ee]
                                ]);
                              for (const le of this.pages) {
                                je.set(le.path, le.markdown);
                                for (const ee of le.parts) je.set(ee.path, ee.markdown)
                              }
                              return je
                            }
                          }

                          function bl(ee) {
                            return `${Math.max(1,Math.round(ee/4e3))}K`
                          }
                          let dl = null;

                          function kl() {
                            return dl ??= new sl(We, Jl.d), dl
                          }
                          var Ol = je(6871);
                          const Xl = [Ol.e, Ol.n];

                          function xl(ee) {
                            return kl().getPage(ee.id).parts.length > 0 ? `Read ${ql.m}, then the parts of the Bloxd Code API's ${ee.title} page it lists, so I can ask questions about it.` : `Read ${Jl.d}${(0,ql.t)(ee.slug)} so I can ask questions about it. ${Ol.j}`
                          }

                          function El(ee) {
                            let {
                              page: Qe
                            } = ee;
                            const [je, le] = me();
                            return (0, we.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, we.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  le(kl().getPage(Qe.id).markdown)
                                },
                                children: [(0, we.jsx)(Ne, {
                                  name: !1 === (null === je || void 0 === je ? void 0 : je.failed) ? "check" : "copy"
                                }), (0, we.jsx)("span", {
                                  children: je ? je.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Xl.map((ee => (0, we.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Ol.c)(ee, xl(Qe)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, we.jsx)(Ne, {
                                  name: "external-link"
                                }), (0, we.jsxs)("span", {
                                  children: ["Open in ", ee.name]
                                })]
                              }, ee.name)))]
                            })
                          }
                          var Vl = je(6876);

                          function ul(ee) {
                            let {
                              label: Qe,
                              min: je,
                              max: le,
                              step: Me,
                              low: ae,
                              high: Re,
                              onChange: ne
                            } = ee;
                            return (0, we.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, we.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, we.jsx)("span", {
                                  children: Qe
                                }), (0, we.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: ae === Re ? ae : `${ae}\u2013${Re}`
                                })]
                              }), (0, we.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, we.jsx)("input", {
                                  type: "range",
                                  min: je,
                                  max: le,
                                  step: Me,
                                  value: Math.min(le, ae),
                                  "aria-label": `Minimum ${Qe.toLowerCase()}`,
                                  onChange: ee => {
                                    const Qe = Number(ee.target.value);
                                    ne(Qe, Math.max(Qe, Re))
                                  }
                                }), (0, we.jsx)("input", {
                                  type: "range",
                                  min: je,
                                  max: le,
                                  step: Me,
                                  value: Math.min(le, Re),
                                  "aria-label": `Maximum ${Qe.toLowerCase()}`,
                                  onChange: ee => {
                                    const Qe = Number(ee.target.value);
                                    ne(Math.min(Qe, ae), Qe)
                                  }
                                })]
                              })]
                            })
                          }

                          function Zl(ee) {
                            let {
                              label: Qe,
                              min: je,
                              max: le,
                              step: Me,
                              value: ae,
                              onChange: Re,
                              format: ne = String
                            } = ee;
                            return (0, we.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, we.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, we.jsx)("span", {
                                  children: Qe
                                }), (0, we.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: ne(ae)
                                })]
                              }), (0, we.jsx)("input", {
                                type: "range",
                                min: je,
                                max: le,
                                step: Me,
                                value: Math.min(le, Math.max(je, ae)),
                                "aria-label": Qe,
                                onChange: ee => {
                                  Re(Number(ee.target.value))
                                }
                              })]
                            })
                          }

                          function Dl(ee) {
                            let {
                              opts: Qe,
                              onChange: je
                            } = ee;
                            const le = Qe.colorGradients;
                            if (!dj(le)) return (0, we.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, we.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, we.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, we.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: le.map(((ee, Qe) => (0, we.jsx)("input", {
                                  type: "color",
                                  value: (0, Vl.g)(ee.color),
                                  "aria-label": `Colour ${Qe+1}`,
                                  onChange: ee => {
                                    const Me = [...le];
                                    Me[Qe] = {
                                      color: (0, Vl.c)(ee.target.value)
                                    }, je(Me)
                                  }
                                }, Qe)))
                              })]
                            });
                            const Me = (ee, Qe) => {
                              const Me = [...le];
                              Me[ee] = Qe, je(Me)
                            };
                            return (0, we.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, we.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, we.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, we.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), le.map(((ee, Qe) => {
                                var je;
                                const le = null !== (je = ee.maxColor) && void 0 !== je ? je : ee.minColor;
                                return (0, we.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, we.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ee.timeFraction), "%"]
                                  }), (0, we.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Vl.g)(ee.minColor)}, ${(0,Vl.g)(le)})`
                                    }
                                  }), (0, we.jsx)("input", {
                                    type: "color",
                                    value: (0, Vl.g)(ee.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ee.timeFraction)}%`,
                                    onChange: je => {
                                      Me(Qe, {
                                        ...ee,
                                        minColor: [...(0, Vl.c)(je.target.value), ee.minColor[3]]
                                      })
                                    }
                                  }), (0, we.jsx)("input", {
                                    type: "color",
                                    value: (0, Vl.g)(le),
                                    "aria-label": `Maximum colour at ${Math.round(100*ee.timeFraction)}%`,
                                    onChange: je => {
                                      Me(Qe, {
                                        ...ee,
                                        maxColor: [...(0, Vl.c)(je.target.value), le[3]]
                                      })
                                    }
                                  })]
                                }, Qe)
                              }))]
                            })
                          }
                          const eM = [-.5, -.5, -.5],
                            QM = [.5, .5, .5],
                            jM = [0, 1, 2, 3, 4, 5, 6, 7].map((ee => [1 & ee ? QM[0] : eM[0], 2 & ee ? QM[1] : eM[1], 4 & ee ? QM[2] : eM[2]]));class lM {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ee, Qe, je, le) {
                              const Me = Math.round(31 * Qe),
                                ae = Math.round(31 * je),
                                Re = Math.round(31 * le),
                                ne = `${Me}|${ae}|${Re}`;
                              let Ye = this.tints.get(ee);
                              (!Ye || Ye.size > 2e3) && (Ye = new Map, this.tints.set(ee, Ye));
                              let re = Ye.get(ne);
                              if (re) return re;
                              re = document.createElement("canvas"), re.width = ee.naturalWidth || 16, re.height = ee.naturalHeight || 16;
                              const oe = re.getContext("2d");
                              return oe ? (oe.imageSmoothingEnabled = !1, oe.drawImage(ee, 0, 0, re.width, re.height), oe.globalCompositeOperation = "multiply", oe.fillStyle = `rgb(${Me/31*255}, ${ae/31*255}, ${Re/31*255})`, oe.fillRect(0, 0, re.width, re.height), oe.globalCompositeOperation = "destination-in", oe.drawImage(ee, 0, 0, re.width, re.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Ye.set(ne, re), re
                            }
                          }

                          function MM(ee) {
                            let {
                              opts: Qe,
                              textureUrl: je,
                              burst: Me,
                              paused: ae
                            } = ee;
                            const Re = (0, le.useRef)(null),
                              ne = (0, le.useRef)(Qe);
                            ne.current = Qe;
                            const Ye = (0, le.useRef)(ae);
                            Ye.current = ae;
                            const re = (0, le.useRef)(null),
                              oe = (0, le.useRef)(null),
                              Ke = (0, le.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ee) {
                                let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const je = [-.5, -.5, -.5],
                                  le = [.5, .5, .5];
                                let Me = .5;
                                for (let ae = 0; ae < 40; ae++) {
                                  const ae = Oj(ee, je, le, Qe),
                                    Re = Math.max(ae.life / 30, .001);
                                  for (; Ej(ae, ee.gravity, Re);) Me = Math.max(Me, Math.hypot(ae.pos[0], ae.pos[1], ae.pos[2]) + ae.size / 2)
                                }
                                return Me
                              }(Qe)))), [Qe]),
                              ie = (0, le.useRef)(Ke);
                            return ie.current = Ke, (0, le.useEffect)((() => {
                              if (re.current = null, !je) return;
                              const ee = new Image;
                              let Qe = !1;
                              return ee.onload = () => {
                                Qe || (re.current = ee)
                              }, ee.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${je}`)
                              }, ee.src = je, () => {
                                Qe = !0
                              }
                            }), [je]), (0, le.useEffect)((() => {
                              var ee;
                              null === (ee = oe.current) || void 0 === ee || ee.call(oe)
                            }), [Qe, Me]), (0, le.useEffect)((() => {
                              const ee = Re.current,
                                Qe = null === ee || void 0 === ee ? void 0 : ee.getContext("2d");
                              if (!ee || !Qe) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const je = new lM;
                              let le = [],
                                Me = 0,
                                ae = -.7,
                                Ke = ie.current,
                                Ae = performance.now(),
                                we = 0,
                                fe = !0,
                                Ne = null;
                              const Pe = () => {
                                const ee = ne.current,
                                  Qe = Math.min(400, Math.max(0, Math.ceil(ee.manualEmitCount)));
                                le = [];
                                for (let je = 0; je < Qe; je++) le.push(Oj(ee, eM, QM, Math.random));
                                Me = 0
                              };
                              oe.current = Pe, Pe();
                              const me = Re => {
                                we = requestAnimationFrame(me);
                                const oe = Math.min(.05, (Re - Ae) / 1e3);
                                if (Ae = Re, !fe) return;
                                const pe = window.devicePixelRatio || 1,
                                  ce = Math.round(ee.clientWidth * pe),
                                  ve = Math.round(ee.clientHeight * pe);
                                if (0 === ce || 0 === ve) return;
                                ee.width === ce && ee.height === ve || (ee.width = ce, ee.height = ve);
                                const Se = ne.current;
                                null === Ne && (ae += .18 * oe), Ke += (ie.current - Ke) * Math.min(1, 4 * oe);
                                const he = .6 * oe;
                                le = le.filter((ee => Ej(ee, Se.gravity, he))), 0 !== le.length || Ye.current || (Me += oe, Me > .6 && Pe());
                                const Ge = function(ee, Qe, je, le) {
                                  const Me = 3.2 * le,
                                    ae = .44 * Math.min(ee, Qe) * Me / le,
                                    Re = Math.cos(je),
                                    ne = Math.sin(je),
                                    Ye = Math.cos(.42),
                                    re = Math.sin(.42);
                                  return (je, le, oe) => {
                                    const Ke = je * ne + oe * Re,
                                      ie = Me - (le * re + Ke * Ye);
                                    if (ie < .05) return null;
                                    const Ae = ae / ie;
                                    return {
                                      x: ee / 2 + (je * Re - oe * ne) * Ae,
                                      y: Qe / 2 - (le * Ye - Ke * re) * Ae,
                                      scale: Ae,
                                      depth: ie
                                    }
                                  }
                                }(ce, ve, ae, Ke);
                                ! function(ee, Qe, je, le, Me) {
                                  const ae = ee.createLinearGradient(0, 0, 0, je);
                                  ae.addColorStop(0, "#23262d"), ae.addColorStop(1, "#16181c"), ee.globalCompositeOperation = "source-over", ee.globalAlpha = 1, ee.fillStyle = ae, ee.fillRect(0, 0, Qe, je);
                                  const Re = (Qe, je) => {
                                      const Me = le(Qe[0], Qe[1], Qe[2]),
                                        ae = le(je[0], je[1], je[2]);
                                      Me && ae && (ee.beginPath(), ee.moveTo(Me.x, Me.y), ee.lineTo(ae.x, ae.y), ee.stroke())
                                    },
                                    ne = Math.ceil(Me) + 1,
                                    Ye = eM[1];
                                  ee.lineWidth = 1, ee.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let re = -ne; re <= ne; re++) Re([re + .5, Ye, .5 - ne], [re + .5, Ye, ne + .5]), Re([.5 - ne, Ye, re + .5], [ne + .5, Ye, re + .5]);
                                  ee.strokeStyle = "rgba(255, 255, 255, 0.28)", ee.setLineDash([4, 4]);
                                  for (const re of jM)
                                    for (const ee of jM) {
                                      const Qe = [0, 1, 2].filter((Qe => re[Qe] !== ee[Qe]));
                                      1 === Qe.length && re[Qe[0]] < ee[Qe[0]] && Re(re, ee)
                                    }
                                  ee.setLineDash([])
                                }(Qe, ce, ve, Ge, Ke);
                                const Fe = re.current,
                                  ge = le.map((ee => ({
                                    particle: ee,
                                    at: Ge(ee.pos[0], ee.pos[1], ee.pos[2])
                                  }))).filter((ee => null !== ee.at)).sort(((ee, Qe) => Qe.at.depth - ee.at.depth));
                                Qe.imageSmoothingEnabled = !1;
                                for (const ee of function(ee) {
                                    switch (ee) {
                                      case yj.e.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case yj.e.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case yj.e.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case yj.e.MultiplyAdd:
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
                                  }(Se.blendMode)) {
                                  Qe.globalCompositeOperation = ee.operation;
                                  for (const {
                                      particle: le,
                                      at: Me
                                    }
                                    of ge) {
                                    const [ae, Re, ne, Ye] = xj(le), re = Math.max(1, le.size * Me.scale);
                                    Qe.globalAlpha = ee.usesAlpha ? Math.min(1, Math.max(0, Ye)) : 1, Fe ? Qe.drawImage(je.get(Fe, ae, Re, ne), Me.x - re / 2, Me.y - re / 2, re, re) : (Qe.fillStyle = `rgb(${255*ae}, ${255*Re}, ${255*ne})`, Qe.fillRect(Me.x - re / 2, Me.y - re / 2, re, re))
                                  }
                                }
                                Qe.globalCompositeOperation = "source-over", Qe.globalAlpha = 1
                              };
                              we = requestAnimationFrame(me);
                              const pe = new IntersectionObserver((ee => {
                                let [Qe] = ee;
                                fe = Qe.isIntersecting
                              }));
                              pe.observe(ee);
                              const ce = Qe => {
                                  Ne = Qe.clientX, ee.setPointerCapture(Qe.pointerId)
                                },
                                ve = ee => {
                                  null !== Ne && (ae += .01 * (ee.clientX - Ne), Ne = ee.clientX)
                                },
                                Se = () => {
                                  Ne = null
                                };
                              return ee.addEventListener("pointerdown", ce), ee.addEventListener("pointermove", ve), ee.addEventListener("pointerup", Se), ee.addEventListener("pointercancel", Se), () => {
                                cancelAnimationFrame(we), pe.disconnect(), oe.current = null, ee.removeEventListener("pointerdown", ce), ee.removeEventListener("pointermove", ve), ee.removeEventListener("pointerup", Se), ee.removeEventListener("pointercancel", Se)
                              }
                            }), []), (0, we.jsx)("canvas", {
                              ref: Re,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Qe.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const aM = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            RM = [{
                              mode: yj.e.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: yj.e.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: yj.e.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: yj.e.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: yj.e.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            nM = (0, le.forwardRef)((function(ee, Qe) {
                              var je, Me;
                              let {
                                textures: Re
                              } = ee;
                              const ne = pl(),
                                Ye = (0, le.useRef)(null),
                                [re, oe] = (0, le.useState)(Hj),
                                [Ke, ie] = (0, le.useState)("example"),
                                [Ae, fe] = (0, le.useState)(0),
                                [Pe, me] = (0, le.useState)(!1),
                                ce = ee => {
                                  const Qe = "example" === ee ? Hj : Ij(ee);
                                  Qe && (oe(Qe), ie(ee))
                                };
                              (0, le.useImperativeHandle)(Qe, (() => ({
                                preview: ee => {
                                  var Qe;
                                  ce(ee), null === (Qe = Ye.current) || void 0 === Qe || Qe.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const ve = ee => {
                                  oe({
                                    ...re,
                                    ...ee
                                  }), ie(null)
                                },
                                Se = function(ee, Qe) {
                                  if (null !== Qe) return `${Dj}    presetId: "${Qe}",\n${el}\n})`;
                                  const je = ee.velocityGradients.map((ee => `        {\n            timeFraction: ${Vj(ee.timeFraction)},\n            factor: ${Vj(ee.factor)},\n            factor2: ${Vj(ee.factor2)},\n        },`)),
                                    le = [`    dir1: ${uj(ee.dir1)},`, `    dir2: ${uj(ee.dir2)},`, el, `    texture: "${ee.texture}",`, `    minLifeTime: ${Vj(ee.minLifeTime)},`, `    maxLifeTime: ${Vj(ee.maxLifeTime)},`, `    minEmitPower: ${Vj(ee.minEmitPower)},`, `    maxEmitPower: ${Vj(ee.maxEmitPower)},`, `    minSize: ${Vj(ee.minSize)},`, `    maxSize: ${Vj(ee.maxSize)},`, `    manualEmitCount: ${Vj(ee.manualEmitCount)},`, `    gravity: ${uj(ee.gravity)},`, `    colorGradients: ${Zj(ee.colorGradients,"    ")},`, `    velocityGradients: ${je.length>0?`[\n${je.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Vj(ee.blendMode)},`];
                                  return void 0 !== ee.hideDist && le.push(`    hideDist: ${Vj(ee.hideDist)},`), `${Dj}${le.join("\n")}\n})`
                                }(re, null === Ke || "example" === Ke ? null : Ke),
                                Ge = Re.includes(re.texture) ? Re : [...Re, re.texture];
                              return (0, we.jsxs)("section", {
                                ref: Ye,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, we.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, we.jsxs)("div", {
                                    children: [(0, we.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, we.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, we.jsx)(pe, {
                                    text: Se,
                                    label: "Copy code"
                                  })]
                                }), (0, we.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, we.jsx)("button", {
                                    type: "button",
                                    className: ae()("DocsVariantChip", {
                                      Active: "example" === Ke
                                    }),
                                    onClick: () => {
                                      ce("example")
                                    },
                                    children: "Example"
                                  }), aM.filter((ee => null !== Ij(ee))).map((ee => (0, we.jsx)("button", {
                                    type: "button",
                                    className: ae()("DocsVariantChip", {
                                      Active: Ke === ee
                                    }),
                                    onClick: () => {
                                      ce(ee)
                                    },
                                    children: ee
                                  }, ee))), (0, we.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Ke && void 0 !== Ke ? Ke : "custom",
                                    "aria-label": "Preset",
                                    onChange: ee => {
                                      ce(ee.target.value)
                                    },
                                    children: [(0, we.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Ke && (0, we.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Cj.c.map((ee => (0, we.jsx)("option", {
                                      value: ee,
                                      children: ee
                                    }, ee)))]
                                  })]
                                }), (0, we.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, we.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, we.jsx)(MM, {
                                      opts: re,
                                      textureUrl: null !== (je = null === ne || void 0 === ne ? void 0 : ne.getParticleTextureUrl(re.texture)) && void 0 !== je ? je : null,
                                      burst: Ae,
                                      paused: Pe
                                    }), (0, we.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, we.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          fe(Ae + 1)
                                        },
                                        children: [(0, we.jsx)(Ne, {
                                          name: "replay"
                                        }), (0, we.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, we.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Pe,
                                        onClick: () => {
                                          me(!Pe)
                                        },
                                        children: [(0, we.jsx)(Ne, {
                                          name: Pe ? "play" : "pause"
                                        }), (0, we.jsx)("span", {
                                          children: Pe ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, we.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, we.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, we.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, we.jsx)("span", {
                                          children: "Texture"
                                        }), (0, we.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: re.texture
                                        })]
                                      }), (0, we.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Ge.map((ee => {
                                          var Qe;
                                          const je = null !== (Qe = null === ne || void 0 === ne ? void 0 : ne.getParticleTextureUrl(ee)) && void 0 !== Qe ? Qe : null;
                                          return (0, we.jsx)("button", {
                                            type: "button",
                                            className: ae()("DocsParticleTexture", {
                                              Active: re.texture === ee
                                            }),
                                            title: ee,
                                            "aria-label": ee,
                                            "aria-pressed": re.texture === ee,
                                            onClick: () => {
                                              ve({
                                                texture: ee
                                              })
                                            },
                                            children: je ? (0, we.jsx)("img", {
                                              src: je,
                                              alt: ""
                                            }) : (0, we.jsx)(Ne, {
                                              name: "image"
                                            })
                                          }, ee)
                                        }))
                                      })]
                                    }), (0, we.jsx)(Zl, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: re.manualEmitCount,
                                      onChange: ee => {
                                        ve({
                                          manualEmitCount: ee
                                        })
                                      }
                                    }), (0, we.jsx)(ul, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: re.minLifeTime,
                                      high: re.maxLifeTime,
                                      onChange: (ee, Qe) => {
                                        ve({
                                          minLifeTime: ee,
                                          maxLifeTime: Qe
                                        })
                                      }
                                    }), (0, we.jsx)(ul, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: re.minEmitPower,
                                      high: re.maxEmitPower,
                                      onChange: (ee, Qe) => {
                                        ve({
                                          minEmitPower: ee,
                                          maxEmitPower: Qe
                                        })
                                      }
                                    }), (0, we.jsx)(ul, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: re.minSize,
                                      high: re.maxSize,
                                      onChange: (ee, Qe) => {
                                        ve({
                                          minSize: ee,
                                          maxSize: Qe
                                        })
                                      }
                                    }), (0, we.jsx)(Zl, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Me = re.gravity[1]) && void 0 !== Me ? Me : 0,
                                      onChange: ee => {
                                        var Qe, je;
                                        ve({
                                          gravity: [null !== (Qe = re.gravity[0]) && void 0 !== Qe ? Qe : 0, ee, null !== (je = re.gravity[2]) && void 0 !== je ? je : 0]
                                        })
                                      }
                                    }), (0, we.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, we.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, we.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, we.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: re.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ee => {
                                          ve({
                                            blendMode: Number(ee.target.value)
                                          })
                                        },
                                        children: RM.map((ee => {
                                          let {
                                            mode: Qe,
                                            label: je
                                          } = ee;
                                          return (0, we.jsx)("option", {
                                            value: Qe,
                                            children: je
                                          }, Qe)
                                        }))
                                      })]
                                    }), (0, we.jsx)(Dl, {
                                      opts: re,
                                      onChange: ee => {
                                        ve({
                                          colorGradients: ee
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, we.jsx)(he, {
                                  code: Se,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var YM = je(6085),
                            rM = je(2320);

                          function oM(ee, Qe) {
                            return ee ? YM.e.includes(Qe) ? ee.getIngameIconUrl(Qe) : ee.getItemIconUrl(Qe) : null
                          }

                          function KM(ee) {
                            var Qe, je, le;
                            let {
                              part: Me,
                              assets: Re
                            } = ee;
                            const ne = oM(Re, Me.icon),
                              Ye = null !== (Qe = null === (je = Me.style) || void 0 === je ? void 0 : je.fontSize) && void 0 !== Qe ? Qe : "1.8em",
                              re = (0, CQ.ac)(Me.style);
                            return (0, we.jsxs)("span", {
                              className: ae()("DocsBloxdTextIcon", {
                                Missing: !ne
                              }),
                              style: {
                                width: Ye,
                                height: Ye,
                                opacity: null === (le = Me.style) || void 0 === le ? void 0 : le.opacity
                              },
                              title: ne ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [ne && re && (0, we.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: re,
                                  maskImage: `url("${ne}")`,
                                  WebkitMaskImage: `url("${ne}")`
                                }
                              }), ne ? (0, we.jsx)("img", {
                                src: ne,
                                alt: "",
                                className: ae()({
                                  Tinted: re
                                })
                              }) : (0, we.jsx)(Ne, {
                                name: "image"
                              })]
                            })
                          }

                          function iM(ee) {
                            let {
                              parts: Qe,
                              className: je
                            } = ee;
                            const le = pl(),
                              Me = [];
                            let Re = [];
                            const ne = ee => {
                              Re.length > 0 && (Me.push((0, we.jsx)(rM.e, {
                                text: Re
                              }, `run-${ee}`)), Re = [])
                            };
                            return Qe.forEach(((ee, Qe) => {
                              "icon" !== bQ(ee) || IQ(ee.icon) ? Re.push(ee) : (ne(Qe), Me.push((0, we.jsx)(KM, {
                                part: ee,
                                assets: le
                              }, `icon-${Qe}`)))
                            })), ne(Qe.length), (0, we.jsx)("div", {
                              className: ae()("DocsStyledTextPreview", je),
                              children: Me
                            })
                          }
                          const AM = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let wM = null;

                          function fM(ee) {
                            if (wM ??= document.createElement("canvas").getContext("2d"), !wM) return "#000000";
                            wM.fillStyle = "#000000", wM.fillStyle = ee;
                            const Qe = wM.fillStyle;
                            return Qe.startsWith("#") ? Qe : "#000000"
                          }

                          function NM(ee) {
                            let {
                              value: Qe,
                              label: je,
                              onChange: le
                            } = ee;
                            return (0, we.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, we.jsx)("input", {
                                type: "color",
                                value: fM(Qe),
                                "aria-label": `${je} picker`,
                                onChange: ee => {
                                  le(ee.target.value)
                                }
                              }), (0, we.jsx)("input", {
                                type: "text",
                                value: Qe,
                                placeholder: "#ffb914 or gold",
                                "aria-label": je,
                                spellCheck: !1,
                                onChange: ee => {
                                  le(ee.target.value)
                                }
                              })]
                            })
                          }

                          function PM(ee) {
                            let {
                              value: Qe,
                              fontAwesomeIcons: je,
                              onChange: Me
                            } = ee;
                            const Re = pl(),
                              [ne, Ye] = (0, le.useState)(IQ(Qe) ? "fontAwesome" : "bloxd"),
                              [re, oe] = (0, le.useState)(""),
                              Ke = re.trim().toLowerCase(),
                              ie = "bloxd" === ne ? YM.e : je,
                              Ae = Ke ? ie.filter((ee => ee.toLowerCase().includes(Ke))) : ie;
                            return (0, we.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, we.jsx)("input", {
                                type: "text",
                                value: Qe,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ee => {
                                  Me(ee.target.value)
                                }
                              }), (0, we.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, we.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ee => (0, we.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": ne === ee,
                                    className: ae()("DocsVariantChip", {
                                      Active: ne === ee
                                    }),
                                    onClick: () => {
                                      Ye(ee)
                                    },
                                    children: "bloxd" === ee ? `Bloxd icons (${YM.e.length})` : `Font Awesome (${je.length})`
                                  }, ee))), (0, we.jsx)("input", {
                                    type: "search",
                                    value: re,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ee => {
                                      oe(ee.target.value)
                                    }
                                  })
                                ]
                              }), (0, we.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Ae.map((ee => {
                                  const je = "bloxd" === ne ? oM(Re, ee) : null;
                                  return (0, we.jsx)("button", {
                                    type: "button",
                                    title: ee,
                                    "aria-label": ee,
                                    "aria-pressed": ee === Qe,
                                    className: ae()("DocsIconPickerOption", {
                                      Active: ee === Qe
                                    }),
                                    onClick: () => {
                                      Me(ee)
                                    },
                                    children: "fontAwesome" === ne ? (0, we.jsx)(cj.e, {
                                      name: ee
                                    }) : je ? (0, we.jsx)("img", {
                                      src: je,
                                      alt: ""
                                    }) : (0, we.jsx)(Ne, {
                                      name: "image"
                                    })
                                  }, ee)
                                })), 0 === Ae.length && (0, we.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", re, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function mM(ee) {
                            let {
                              property: Qe,
                              value: je,
                              fontAwesomeIcons: le,
                              onChange: Me
                            } = ee;
                            const {
                              field: ae,
                              label: Re
                            } = Qe, ne = ee => "" !== ee || Qe.isRequired ? ee : void 0;
                            switch (ae.kind) {
                              case "text":
                                return ae.multiline ? (0, we.jsx)("textarea", {
                                  value: String(null !== je && void 0 !== je ? je : ""),
                                  rows: 2,
                                  "aria-label": Re,
                                  onChange: ee => {
                                    Me(ee.target.value)
                                  }
                                }) : (0, we.jsx)("input", {
                                  type: "text",
                                  value: String(null !== je && void 0 !== je ? je : ""),
                                  "aria-label": Re,
                                  onChange: ee => {
                                    Me(ne(ee.target.value))
                                  }
                                });
                              case "size":
                                return (0, we.jsx)("input", {
                                  type: "text",
                                  value: String(null !== je && void 0 !== je ? je : ""),
                                  placeholder: Qe.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Re,
                                  spellCheck: !1,
                                  onChange: ee => {
                                    Me(ne(ee.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, we.jsx)(NM, {
                                  value: String(null !== je && void 0 !== je ? je : ""),
                                  label: Re,
                                  onChange: ee => {
                                    Me(ne(ee))
                                  }
                                });
                              case "colours": {
                                const ee = Array.isArray(je) ? je : [],
                                  Qe = ee => {
                                    Me(ee.length > 0 ? ee : void 0)
                                  };
                                return (0, we.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ee.map(((je, le) => (0, we.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, we.jsx)(NM, {
                                      value: je,
                                      label: `${Re} ${le+1}`,
                                      onChange: je => {
                                        Qe(ee.map(((ee, Qe) => Qe === le ? je : ee)))
                                      }
                                    }), (0, we.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${le+1}`,
                                      onClick: () => {
                                        Qe(ee.filter(((ee, Qe) => Qe !== le)))
                                      },
                                      children: (0, we.jsx)(Ne, {
                                        name: "cross"
                                      })
                                    })]
                                  }, le))), (0, we.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var je;
                                      Qe([...ee, null !== (je = ee.at(-1)) && void 0 !== je ? je : "#ffffff"])
                                    },
                                    children: [(0, we.jsx)(Ne, {
                                      name: "plus"
                                    }), 0 === ee.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Ye;
                                const ee = "number" === typeof je ? je : Number(null !== (Ye = Qe.defaultText) && void 0 !== Ye ? Ye : 0);
                                return (0, we.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, we.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ee,
                                    "aria-label": Re,
                                    onChange: ee => {
                                      Me(Number(ee.target.value))
                                    }
                                  }), (0, we.jsx)("output", {
                                    children: ee.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, we.jsxs)("select", {
                                  value: String(null !== je && void 0 !== je ? je : ""),
                                  "aria-label": Re,
                                  onChange: ee => {
                                    Me(ne(ee.target.value))
                                  },
                                  children: [!Qe.isRequired && (0, we.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Qe.defaultText, ")"]
                                  }), ae.options.map((ee => (0, we.jsx)("option", {
                                    value: ee,
                                    children: ee
                                  }, ee)))]
                                });
                              case "icon":
                                return (0, we.jsx)(PM, {
                                  value: String(null !== je && void 0 !== je ? je : ""),
                                  fontAwesomeIcons: le,
                                  onChange: Me
                                })
                            }
                          }

                          function pM(ee) {
                            let Qe;
                            try {
                              Qe = JSON.parse(ee)
                            } catch (je) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${je.message}`
                              }
                            }
                            return jj(Qe) ? {
                              part: Qe,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function cM(ee) {
                            let {
                              parts: Qe,
                              index: je,
                              fontAwesomeIcons: Me,
                              onChange: ae,
                              YH: Re,
                              onClose: ne
                            } = ee;
                            const Ye = (0, le.useContext)(fQ),
                              oe = (0, le.useRef)(null),
                              Ke = Qe[je],
                              ie = bQ(Ke),
                              [Ae, fe] = (0, le.useState)((() => JSON.stringify(Ke, null, 2))),
                              Pe = (0, le.useMemo)((() => "other" === ie ? pM(Ae).error : null), [ie, Ae]);
                            (0, le.useEffect)((() => {
                              var ee;
                              null === (ee = oe.current) || void 0 === ee || ee.focus()
                            }), []);
                            const me = (0, we.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ee => {
                                ee.target === ee.currentTarget && ne()
                              },
                              children: (0, we.jsxs)("div", {
                                ref: oe,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${je+1}: ${HQ[ie]}`,
                                tabIndex: -1,
                                onKeyDown: ee => {
                                  "Escape" === ee.key ? (ee.stopPropagation(), ne()) : "Tab" === ee.key && oe.current && function(ee, Qe) {
                                    const je = Array.from(ee.querySelectorAll(AQ.c)),
                                      le = je[0],
                                      Me = je.at(-1);
                                    if (!le || !Me) return;
                                    const ae = document.activeElement;
                                    !Qe.shiftKey || ae !== le && ae !== ee ? Qe.shiftKey || ae !== Me || (Qe.preventDefault(), le.focus()) : (Qe.preventDefault(), Me.focus())
                                  }(oe.current, ee)
                                },
                                children: [(0, we.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, we.jsxs)("div", {
                                    children: [(0, we.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", je + 1]
                                    }), (0, we.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: HQ[ie]
                                    })]
                                  }), (0, we.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: ne,
                                    children: (0, we.jsx)(Ne, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, we.jsx)(iM, {
                                  parts: Qe,
                                  className: "DocsTextDialogPreview"
                                }), (0, we.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === ie ? (0, we.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, we.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, we.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Ae,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ee => {
                                        fe(ee.target.value);
                                        const Qe = pM(ee.target.value);
                                        null !== Qe.part && ae(Qe.part)
                                      }
                                    }), Pe && (0, we.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Pe
                                    })]
                                  }) : kQ[ie].map((ee => {
                                    const Qe = XQ(Ke, ee.path),
                                      je = ee.isRequired ? JSON.stringify(EQ(Ke, ee.path)) === JSON.stringify(Ke) : void 0 === Qe;
                                    return (0, we.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, we.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, we.jsx)("span", {
                                          children: ee.label
                                        }), (0, we.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: je,
                                          "aria-label": `Reset ${ee.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            ae(EQ(Ke, ee.path))
                                          },
                                          children: [(0, we.jsx)(Ne, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, we.jsx)(mM, {
                                        property: ee,
                                        value: Qe,
                                        fontAwesomeIcons: Me,
                                        onChange: Qe => {
                                          ae(xQ(Ke, ee.path, Qe))
                                        }
                                      }), !ee.isRequired && (0, we.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ee.defaultText]
                                      })]
                                    }, ee.path.join("."))
                                  }))
                                }), (0, we.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, we.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Re,
                                    children: [(0, we.jsx)(Ne, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, we.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: ne,
                                    children: "Done"
                                  })]
                                }), (0, we.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: AM.map((ee => (0, we.jsx)("option", {
                                    value: ee
                                  }, ee)))
                                })]
                              })
                            });
                            return Ye ? (0, re.createPortal)(me, Ye) : me
                          }
                          const vM = [{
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
                            SM = Object.keys(sQ);

                          function hM(ee) {
                            let {
                              fontAwesomeIcons: Qe
                            } = ee;
                            const [je, Me] = (0, le.useState)(vM[0].parts), [Re, ne] = (0, le.useState)((() => DQ(vM[0].parts))), [Ye, re] = (0, le.useState)(null), [oe, Ke] = (0, le.useState)(!1), [ie, Ae] = (0, le.useState)(null), [fe, Pe] = (0, le.useState)(!1), [me, pe] = (0, le.useState)(null), ce = (0, le.useRef)(null), ve = DQ(je);
                            (0, le.useLayoutEffect)((() => {
                              var ee;
                              if (!me) return;
                              const Qe = ee => {
                                  var Qe;
                                  return null === (Qe = ce.current) || void 0 === Qe ? void 0 : Qe.querySelector(`[data-focus-key="${ee}"]`)
                                },
                                je = Qe(me.key);
                              null === (ee = je && !je.disabled ? je : Qe(me.fallback)) || void 0 === ee || ee.focus(), pe(null)
                            }), [me]);
                            const Se = ee => {
                                Me(ee), ne(DQ(ee)), re(null)
                              },
                              Ge = ee => {
                                Se(je.filter(((Qe, je) => je !== ee))), pe({
                                  key: `edit-${Math.min(ee,je.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Fe = (ee, Qe) => {
                                const le = [...je],
                                  [Me] = le.splice(ee, 1);
                                le.splice(ee + Qe, 0, Me), Se(le);
                                pe({
                                  key: `${Qe<0?"up":"down"}-${ee+Qe}`,
                                  fallback: `edit-${ee+Qe}`
                                })
                              };
                            return (0, we.jsxs)("section", {
                              ref: ce,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, we.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, we.jsxs)("div", {
                                  children: [(0, we.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, we.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, we.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: vM.map((ee => (0, we.jsx)("button", {
                                  type: "button",
                                  className: ae()("DocsVariantChip", {
                                    Active: ve === DQ(ee.parts)
                                  }),
                                  onClick: () => {
                                    Se(ee.parts)
                                  },
                                  children: ee.label
                                }, ee.label)))
                              }), (0, we.jsx)(iM, {
                                parts: je,
                                className: "DocsTextEditorPreview"
                              }), (0, we.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, we.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, we.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, we.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [je.map(((ee, Qe) => {
                                      const le = bQ(ee);
                                      return (0, we.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, we.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Qe}`,
                                          "aria-label": `Edit part ${Qe+1}, ${HQ[le]}`,
                                          onClick: () => {
                                            Ae(Qe)
                                          },
                                          children: [(0, we.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: HQ[le]
                                          }), (0, we.jsx)(iM, {
                                            parts: [ee],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== le && (0, we.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: VQ(ee)
                                          })]
                                        }), (0, we.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, we.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Qe+1} up`,
                                            "data-focus-key": `up-${Qe}`,
                                            disabled: 0 === Qe,
                                            onClick: () => {
                                              Fe(Qe, -1)
                                            },
                                            children: (0, we.jsx)(Ne, {
                                              name: "chevron-up"
                                            })
                                          }), (0, we.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Qe+1} down`,
                                            "data-focus-key": `down-${Qe}`,
                                            disabled: Qe === je.length - 1,
                                            onClick: () => {
                                              Fe(Qe, 1)
                                            },
                                            children: (0, we.jsx)(Ne, {
                                              name: "chevron-down"
                                            })
                                          }), (0, we.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Qe+1}`,
                                            onClick: () => {
                                              Ge(Qe)
                                            },
                                            children: (0, we.jsx)(Ne, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Qe)
                                    })), 0 === je.length && (0, we.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, we.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ee => {
                                      "Escape" === ee.key && fe && (ee.stopPropagation(), Pe(!1), pe({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, we.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": fe,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Pe(!fe)
                                      },
                                      children: [(0, we.jsx)(Ne, {
                                        name: "plus"
                                      }), "Add a part", (0, we.jsx)(Ne, {
                                        name: fe ? "chevron-up" : "chevron-down"
                                      })]
                                    }), fe && (0, we.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: SM.map((ee => (0, we.jsx)("li", {
                                        children: (0, we.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ee => {
                                              Se([...je, sQ[ee]]), Pe(!1), Ae(je.length)
                                            })(ee)
                                          },
                                          children: HQ[ee]
                                        })
                                      }, ee)))
                                    })]
                                  })]
                                }), (0, we.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, we.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, we.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": oe,
                                      onClick: () => {
                                        Ke(!oe)
                                      },
                                      children: [(0, we.jsx)(Ne, {
                                        name: oe ? "check" : "pencil"
                                      }), oe ? "Done" : "Edit"]
                                    })]
                                  }), oe ? (0, we.jsxs)(we.Fragment, {
                                    children: [(0, we.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Re,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ee => {
                                        ne(ee.target.value);
                                        const Qe = lj(ee.target.value);
                                        re(Qe.error), Qe.parts && Me(Qe.parts)
                                      }
                                    }), Ye && (0, we.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Ye
                                    })]
                                  }) : (0, we.jsx)(he, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${ve})`
                                  })]
                                })]
                              }), null !== ie && ie < je.length && (0, we.jsx)(cM, {
                                parts: je,
                                index: ie,
                                fontAwesomeIcons: Qe,
                                onChange: ee => {
                                  ((ee, Qe) => {
                                    Se(je.map(((je, le) => le === ee ? Qe : je)))
                                  })(ie, ee)
                                },
                                YH: () => {
                                  Ge(ie), Ae(null)
                                },
                                onClose: () => {
                                  Ae(null), pe({
                                    key: `edit-${ie}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var GM = je(6896),
                            FM = je(6884),
                            gM = je(6892),
                            tM = je(6899);
                          const BM = 40,
                            zM = 800,
                            LM = 150,
                            TM = 8e3,
                            UM = 2e3;

                          function qM(ee, Qe) {
                            return 12 * Math.log2(Qe / ee)
                          }

                          function JM(ee, Qe) {
                            return Math.round(ee * 2 ** (Qe / 12) * 10) / 10
                          }

                          function WM(ee) {
                            return `${ee} ms`
                          }

                          function CM(ee) {
                            return `${ee} st`
                          }
                          const yM = [{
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

                          function IM(ee) {
                            let {
                              synth: Qe,
                              onChange: je
                            } = ee;
                            const le = (0, GM.k)(Qe);
                            return (0, we.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, we.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, we.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, we.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, we.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, we.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, we.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: GM.f.map((ee => (0, we.jsx)("button", {
                                      type: "button",
                                      className: ae()("DocsVariantChip", {
                                        Active: Qe.waveform === ee
                                      }),
                                      "aria-pressed": Qe.waveform === ee,
                                      onClick: () => {
                                        je({
                                          waveform: ee
                                        })
                                      },
                                      children: ee
                                    }, ee)))
                                  })]
                                }), (0, we.jsx)(Zl, {
                                  label: "Pitch",
                                  min: 0,
                                  max: qM(BM, zM),
                                  step: .1,
                                  value: qM(BM, Qe.pitchHz),
                                  format: () => `${Qe.pitchHz} Hz`,
                                  onChange: ee => {
                                    je({
                                      pitchHz: JM(BM, ee)
                                    })
                                  }
                                }), (0, we.jsx)(Zl, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Qe.syllableMs,
                                  format: WM,
                                  onChange: ee => {
                                    je({
                                      syllableMs: ee
                                    })
                                  }
                                }), (0, we.jsx)(Zl, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Qe.volume,
                                  onChange: ee => {
                                    je({
                                      volume: ee
                                    })
                                  }
                                })]
                              }), (0, we.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, we.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, we.jsx)(Zl, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Qe.durationMs,
                                  format: WM,
                                  onChange: ee => {
                                    je({
                                      durationMs: ee
                                    })
                                  }
                                }), (0, we.jsx)(Zl, {
                                  label: "Fade in",
                                  min: 0,
                                  max: le.durationMs,
                                  step: 1,
                                  value: le.attackMs,
                                  format: WM,
                                  onChange: ee => {
                                    je({
                                      attackMs: ee
                                    })
                                  }
                                }), (0, we.jsx)(Zl, {
                                  label: "Fade out",
                                  min: 0,
                                  max: le.durationMs - le.attackMs,
                                  step: 1,
                                  value: le.releaseMs,
                                  format: WM,
                                  onChange: ee => {
                                    je({
                                      releaseMs: ee
                                    })
                                  }
                                }), (0, we.jsx)(Zl, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Qe.glideSemitones,
                                  format: CM,
                                  onChange: ee => {
                                    je({
                                      glideSemitones: ee
                                    })
                                  }
                                }), (0, we.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, we.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Qe.lowpassHz,
                                    onChange: ee => {
                                      je({
                                        lowpassHz: ee.target.checked ? UM : null
                                      })
                                    }
                                  }), (0, we.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Qe.lowpassHz && (0, we.jsx)(Zl, {
                                  label: "Filter",
                                  min: 0,
                                  max: qM(LM, TM),
                                  step: .1,
                                  value: qM(LM, Qe.lowpassHz),
                                  format: () => `${Qe.lowpassHz} Hz`,
                                  onChange: ee => {
                                    je({
                                      lowpassHz: JM(LM, ee)
                                    })
                                  }
                                })]
                              }), (0, we.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, we.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), yM.map((ee => {
                                  let {
                                    key: le,
                                    label: Me,
                                    max: ae
                                  } = ee;
                                  return (0, we.jsx)(Zl, {
                                    label: Me,
                                    min: 0,
                                    max: ae,
                                    step: .1,
                                    value: Qe.intonation[le],
                                    format: CM,
                                    onChange: ee => {
                                      je({
                                        intonation: {
                                          ...Qe.intonation,
                                          [le]: ee
                                        }
                                      })
                                    }
                                  }, le)
                                }))]
                              })]
                            })
                          }
                          const HM = Object.keys(GM.j),
                            sM = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function bM(ee) {
                            var Qe;
                            const je = JSON.stringify((0, GM.k)(ee));
                            return null !== (Qe = HM.find((ee => JSON.stringify((0, GM.k)(GM.j[ee])) === je))) && void 0 !== Qe ? Qe : null
                          }

                          function dM(ee) {
                            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ee || null === ee) return JSON.stringify(ee);
                            return `{\n${Object.entries(ee).map((ee=>{let[je,le]=ee;return`${Qe}    ${je}: ${dM(le,`${Qe}    `)},`})).join("\n")}\n${Qe}}`
                          }

                          function kM(ee, Qe, je) {
                            const le = bM(ee),
                              Me = [`    line: ${JSON.stringify(Qe)},`];
                            return je && Me.push(`    speakerName: ${JSON.stringify(je)},`), Me.push("    voice,"), `const voice = ${le?JSON.stringify(le):dM((0,GM.k)(ee))}\n\napi.setClientOption(playerId, "dialogue", {\n${Me.join("\n")}\n})`
                          }
                          const OM = 400,
                            XM = 90;
                          let xM = null;

                          function EM(ee, Qe, je) {
                            return xM ??= new AudioContext, xM.resume(), (0, tM.b)(xM, xM.destination, ee, Qe, je, (() => {}))
                          }

                          function VM() {
                            const [ee, Qe] = (0, le.useState)(GM.j.regular), [je, Me] = (0, le.useState)(sM[0]), [Re, ne] = (0, le.useState)("Innkeeper"), [Ye, re] = (0, le.useState)(0), oe = ol((ee => ee.volume)), Ke = (0, le.useRef)(null), ie = (0, le.useRef)(0), Ae = (0, le.useRef)(0), fe = () => {
                              var ee;
                              null === (ee = Ke.current) || void 0 === ee || ee.call(Ke), Ke.current = null
                            };
                            (0, le.useEffect)((() => () => {
                              var ee;
                              null === (ee = Ke.current) || void 0 === ee || ee.call(Ke), window.clearTimeout(ie.current)
                            }), []);
                            const Pe = (0, le.useMemo)((() => ({
                                line: je,
                                speakerName: Re || void 0,
                                voice: ee
                              })), [je, Re, ee]),
                              me = (0, le.useRef)(Pe);
                            me.current = Pe;
                            const ce = bM(ee),
                              ve = ee => {
                                window.clearTimeout(ie.current), fe();
                                const {
                                  plan: Qe,
                                  synth: je
                                } = (0, gM.c)(ee);
                                je && (Ke.current = EM(je, Qe.blips, oe)), re((ee => ee + 1))
                              },
                              Se = kM(ee, je, Re);
                            return (0, we.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, we.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, we.jsxs)("div", {
                                  children: [(0, we.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, we.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, we.jsx)(pe, {
                                  text: Se,
                                  label: "Copy code"
                                })]
                              }), (0, we.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [HM.map((ee => (0, we.jsx)("button", {
                                  type: "button",
                                  className: ae()("DocsVariantChip", {
                                    Active: ce === ee
                                  }),
                                  "aria-pressed": ce === ee,
                                  onClick: () => {
                                    (ee => {
                                      const je = GM.j[ee];
                                      Qe(je), ve({
                                        ...Pe,
                                        voice: je
                                      })
                                    })(ee)
                                  },
                                  children: ee
                                }, ee))), !ce && (0, we.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, we.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, we.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, we.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, we.jsx)(FM.b, {
                                      display: Pe
                                    }, Ye)
                                  }), (0, we.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ee => {
                                      ee.preventDefault(), ve(Pe)
                                    },
                                    children: [(0, we.jsx)("input", {
                                      value: je,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ee => {
                                        Me(ee.target.value)
                                      }
                                    }), (0, we.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, we.jsx)(Ne, {
                                        name: "play"
                                      }), (0, we.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, we.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: sM.map((ee => (0, we.jsx)("button", {
                                      type: "button",
                                      className: ae()("DocsVariantChip", {
                                        Active: je === ee
                                      }),
                                      onClick: () => {
                                        var Qe;
                                        Me(Qe = ee), ve({
                                          ...Pe,
                                          line: Qe
                                        })
                                      },
                                      children: ee
                                    }, ee)))
                                  }), (0, we.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, we.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, we.jsx)("input", {
                                      value: Re,
                                      placeholder: "No name",
                                      onChange: ee => {
                                        ne(ee.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, we.jsx)(IM, {
                                  synth: ee,
                                  onChange: je => {
                                    const le = {
                                      ...ee,
                                      ...je
                                    };
                                    Qe(le);
                                    const Me = {
                                        ...Pe,
                                        voice: le
                                      },
                                      ae = performance.now();
                                    if (ae - Ae.current >= XM) {
                                      Ae.current = ae, fe();
                                      const ee = (0, gM.c)(Me).plan.blips[0];
                                      ee && (Ke.current = EM((0, GM.k)(le), [{
                                        ...ee,
                                        atMs: 0
                                      }], oe))
                                    }
                                    window.clearTimeout(ie.current), ie.current = window.setTimeout((() => {
                                      ve(me.current)
                                    }), OM)
                                  }
                                })]
                              }), (0, we.jsx)(he, {
                                code: Se,
                                lang: "ts"
                              })]
                            })
                          }
                          var uM = je(6916);
                          const ZM = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            DM = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            ea = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${DM}`, "g"), uM.s],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, uM.s]
                            ];

                          function Qa(ee) {
                            return `${ee.pageId}#${ee.anchor}`
                          }
                          let ja, la, Ma;

                          function aa(ee) {
                            const Qe = (0, Ge.j)(ee),
                              je = new Set;
                            for (const [, , le] of Qe.matchAll(Ge.e)) {
                              const ee = le.startsWith("#") ? be(le) : null,
                                Qe = ee ? Qa({
                                  pageId: ee.page.id,
                                  anchor: ee.anchor
                                }) : null;
                              null !== Qe && (ja || (ja = new Set(We.flatMap((ee => Be(ee.layout) ? He(ee).sections.map((Qe => Qa({
                                pageId: ee.id,
                                anchor: Qe.heading.anchor
                              }))) : [])))), ja).has(Qe) && je.add(Qe)
                            }
                            for (const [, , le] of Qe.matchAll(ZM)) {
                              const ee = iQ(le);
                              ee && je.add(Qa(ee))
                            }
                            return je
                          }

                          function Ra(ee, Qe) {
                            const je = new Set,
                              le = function(ee) {
                                return ee.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ee);
                            for (const [, Me] of le.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) je.add(Me);
                            for (const [Me, ae] of ea)
                              for (const [, ee] of(0, uM.g)(le, Me, ae)) Qe.has(ee) && je.add(ee);
                            return je
                          }

                          function na(ee, Qe, je, le) {
                            const Me = ee.get(Qe);
                            Me ? !le && Me.some((ee => ee.pageId === je.pageId)) || Me.push(je) : ee.set(Qe, [je])
                          }
                          const Ya = /^[A-Za-z_$][\w$]*$/;

                          function ra(ee) {
                            return Ya.test(ee.name) ? ee.name : "options"
                          }

                          function oa(ee, Qe) {
                            const je = ee.params.map(ra).join(", ");
                            return Qe ? `${ee.name} = (${je}) => {\n\t\n}` : `api.${ee.name}(${je})`
                          }

                          function Ka(ee) {
                            let {
                              method: Qe,
                              isCallback: je
                            } = ee;
                            return (0, we.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, we.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [je ? (0, we.jsxs)(we.Fragment, {
                                  children: [(0, we.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Qe.name
                                  }), (0, we.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, we.jsxs)(we.Fragment, {
                                  children: [(0, we.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, we.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Qe.name
                                  }), (0, we.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Qe.params.map(((ee, je) => (0, we.jsxs)(le.Fragment, {
                                  children: [je > 0 && (0, we.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, we.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Qe.name}-${ra(ee)}`,
                                    children: ee.name
                                  })]
                                }, ee.name))), (0, we.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: je ? ") => " : ")"
                                }), je && !Qe.returns && (0, we.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Qe.returns && Qe.returns.type && (0, we.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!je && (0, we.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, we.jsx)(gQ, {
                                  type: Qe.returns.type
                                })]
                              })]
                            })
                          }

                          function ia(ee) {
                            let {
                              title: Qe,
                              references: je
                            } = ee;
                            const Me = (0, le.useContext)(wQ);
                            return (0, we.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, we.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Qe
                              }), je.map((ee => (0, we.jsx)(Re.e, {
                                to: ke(Me, ye(ee.pageId), ee.anchor),
                                children: ee.label
                              }, `${ee.pageId}#${ee.anchor}`)))]
                            })
                          }

                          function Aa(ee) {
                            var Qe, je;
                            let {
                              pageId: le,
                              anchor: Me
                            } = ee;
                            const ae = Qa({
                                pageId: le,
                                anchor: Me
                              }),
                              Re = null !== (Qe = function() {
                                if (!Ma) {
                                  Ma = new Map;
                                  const le = new Set(We.filter((ee => "callbacks" === ee.layout)).flatMap((ee => He(ee).sections.map((ee => ee.heading.text)))));
                                  for (const Me of We)
                                    if ("article" === Me.layout || "snippets" === Me.layout)
                                      for (const ae of (0, Ge.t)(He(Me)))
                                        for (const {
                                            code: Re
                                          }
                                          of(0, Ge.k)(ae.blocks))
                                          for (const ne of Ra(Re, le)) {
                                            const le = KQ().get(ne);
                                            if (le) {
                                              var ee, Qe, je;
                                              const Re = {
                                                pageId: Me.id,
                                                anchor: null !== (ee = null === (Qe = ae.heading) || void 0 === Qe ? void 0 : Qe.anchor) && void 0 !== ee ? ee : "",
                                                label: null !== (je = Me.navTitle) && void 0 !== je ? je : Me.title
                                              };
                                              na(Ma, Qa(le), Re, !1)
                                            }
                                          }
                                }
                                return Ma
                              }().get(ae)) && void 0 !== Qe ? Qe : [],
                              ne = null !== (je = function() {
                                if (!la) {
                                  la = new Map;
                                  const ee = ye("changelog");
                                  for (const Qe of He(ee).sections) {
                                    const je = new Set(Qe.blocks.flatMap((ee => [...aa(ee)])));
                                    for (const le of je) {
                                      const je = {
                                        pageId: ee.id,
                                        anchor: Qe.heading.anchor,
                                        label: Qe.heading.text
                                      };
                                      na(la, le, je, !0)
                                    }
                                  }
                                }
                                return la
                              }().get(ae)) && void 0 !== je ? je : [];
                            return 0 === Re.length && 0 === ne.length ? null : (0, we.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Re.length > 0 && (0, we.jsx)(ia, {
                                title: "Used in",
                                references: Re
                              }), ne.length > 0 && (0, we.jsx)(ia, {
                                title: "Changelog",
                                references: ne
                              })]
                            })
                          }

                          function wa(ee) {
                            let {
                              method: Qe,
                              pageId: je,
                              anchor: le,
                              isCallback: Me
                            } = ee;
                            const ae = Me ? void 0 : nQ().get(Qe.name),
                              Re = Qe.description.length > 0 || null === ae || void 0 === ae || !ae.description ? Qe.description : (0, Ge.x)(ae.description);
                            return (0, we.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, we.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, we.jsx)(rj, {
                                  level: 2,
                                  text: Qe.name,
                                  anchor: le,
                                  className: "DocsCardTitle"
                                }), (0, we.jsx)(pe, {
                                  text: oa(Qe, Me),
                                  label: Me ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, we.jsx)(Ka, {
                                method: Qe,
                                isCallback: Me
                              }), ae && null !== ae.deprecation && (0, we.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, we.jsx)("strong", {
                                  children: "Deprecated"
                                }), ae.deprecation && (0, we.jsxs)(we.Fragment, {
                                  children: [": ", (0, we.jsx)(hQ, {
                                    text: (ne = ae.deprecation, (0, uM.x)(ne, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, uM.o)("`\\w"), (ee => {
                                      let [Qe] = ee;
                                      return KQ().has(Qe) ? `\`${Qe}\`` : Qe
                                    })))
                                  })]
                                })]
                              }), Re.length > 0 && (0, we.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, we.jsx)(Aj, {
                                  blocks: Re
                                })
                              }), Qe.params.length > 0 && (0, we.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, we.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, we.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Qe.params.map((ee => (0, we.jsxs)("div", {
                                    id: `${Qe.name}-${ra(ee)}`,
                                    className: "DocsParam",
                                    children: [(0, we.jsxs)("dt", {
                                      children: [(0, we.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ee.name
                                      }), (0, we.jsx)(gQ, {
                                        type: ee.type
                                      })]
                                    }), ee.description && (0, we.jsx)("dd", {
                                      children: (0, we.jsx)(hQ, {
                                        text: ee.description
                                      })
                                    })]
                                  }, ee.name)))
                                })]
                              }), Qe.returns && (Qe.returns.type || Qe.returns.description.length > 0) && (0, we.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, we.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, we.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Qe.returns.type && (0, we.jsx)(gQ, {
                                    type: Qe.returns.type
                                  }), Qe.returns.description.length > 0 && (0, we.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, we.jsx)(Aj, {
                                      blocks: Qe.returns.description
                                    })
                                  })]
                                })]
                              }), (0, we.jsx)(Aa, {
                                pageId: je,
                                anchor: le
                              })]
                            });
                            var ne
                          }

                          function fa(ee) {
                            var Qe;
                            return null !== ee.defaultValue && "undefined" !== ee.defaultValue ? ee.defaultValue : null !== (Qe = ee.example) && void 0 !== Qe ? Qe : "value"
                          }

                          function Na(ee) {
                            let {
                              setting: Qe,
                              pageId: je,
                              anchor: le,
                              setterSnippet: Me
                            } = ee;
                            const ae = null === Qe.defaultValue ? null : mQ(Qe.defaultValue);
                            return (0, we.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, we.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, we.jsx)(rj, {
                                  level: 2,
                                  text: Qe.name,
                                  anchor: le,
                                  className: "DocsCardTitle"
                                }), (0, we.jsx)(pe, {
                                  text: Me(Qe.name, fa(Qe)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, we.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, we.jsxs)("div", {
                                  children: [(0, we.jsx)("dt", {
                                    children: "Type"
                                  }), (0, we.jsx)("dd", {
                                    children: (0, we.jsx)(gQ, {
                                      type: Qe.type
                                    })
                                  })]
                                }), null !== Qe.defaultValue && (0, we.jsxs)("div", {
                                  children: [(0, we.jsx)("dt", {
                                    children: "Default"
                                  }), (0, we.jsx)("dd", {
                                    children: (0, we.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [ae && (0, we.jsx)(pQ, {
                                        colour: ae
                                      }), Qe.defaultValue]
                                    })
                                  })]
                                }), null !== Qe.example && (0, we.jsxs)("div", {
                                  children: [(0, we.jsx)("dt", {
                                    children: "Example"
                                  }), (0, we.jsx)("dd", {
                                    children: (0, we.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Qe.example
                                    })
                                  })]
                                })]
                              }), Qe.description.length > 0 && (0, we.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, we.jsx)(Aj, {
                                  blocks: Qe.description
                                })
                              }), (0, we.jsx)(Aa, {
                                pageId: je,
                                anchor: le
                              })]
                            })
                          }

                          function Pa(ee) {
                            let {
                              section: Qe
                            } = ee;
                            return (0, we.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, we.jsx)(rj, {
                                level: 2,
                                text: Qe.heading.text,
                                anchor: Qe.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, we.jsx)("div", {
                                className: "DocsProse",
                                children: (0, we.jsx)(Aj, {
                                  blocks: Qe.blocks
                                })
                              })]
                            })
                          }

                          function ma(ee) {
                            let {
                              section: Qe
                            } = ee;
                            return (0, we.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, we.jsx)(rj, {
                                level: Qe.heading.level,
                                text: Qe.heading.text,
                                anchor: Qe.heading.anchor
                              }), (0, we.jsx)(Aj, {
                                blocks: Qe.blocks
                              })]
                            })
                          }
                          const pa = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function ca(ee) {
                            let {
                              page: Qe,
                              section: je
                            } = ee;
                            if ("methods" === Qe.layout || "callbacks" === Qe.layout) return (0, we.jsx)(wa, {
                              method: hj(je),
                              pageId: Qe.id,
                              anchor: je.heading.anchor,
                              isCallback: "callbacks" === Qe.layout
                            });
                            if ("settings" === Qe.layout) {
                              const ee = function(ee) {
                                const Qe = {
                                  name: ee.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const le of ee.blocks) {
                                  var je;
                                  if (Sj(le)) continue;
                                  const ee = "paragraph" === le.kind ? le.text.match(Gj) : null;
                                  if (!ee) {
                                    Qe.description.push(le);
                                    continue
                                  }
                                  const Me = null !== (je = vj(ee[2])) && void 0 !== je ? je : ee[2];
                                  "Type" === ee[1] ? Qe.type = Me : "Default" === ee[1] ? Qe.defaultValue = Me : "" !== Me && (Qe.example = Me)
                                }
                                return Qe.type ? Qe : null
                              }(je);
                              if (ee) return (0, we.jsx)(Na, {
                                setting: ee,
                                pageId: Qe.id,
                                anchor: je.heading.anchor,
                                setterSnippet: Qe.setterSnippet
                              })
                            }
                            return "snippets" === Qe.layout ? (0, we.jsx)(Pa, {
                              section: je
                            }) : "changelog" === Qe.layout ? (0, we.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, we.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, we.jsx)(rj, {
                                  level: 2,
                                  text: je.heading.text,
                                  anchor: je.heading.anchor
                                })
                              }), (0, we.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, we.jsx)(Aj, {
                                  blocks: Fj(je.blocks)
                                })
                              })]
                            }) : Qe.gallery ? (0, we.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, we.jsx)(rj, {
                                level: je.heading.level,
                                text: je.heading.text,
                                anchor: je.heading.anchor
                              }), (0, we.jsx)(gl, {
                                kind: Qe.gallery,
                                content: He(Qe),
                                blocks: je.blocks
                              })]
                            }) : (0, we.jsx)(ma, {
                              section: je
                            })
                          }

                          function va(ee) {
                            let {
                              page: Qe,
                              onTocChange: je
                            } = ee;
                            const Me = He(Qe),
                              [ae, Re] = (0, le.useState)(""),
                              ne = "article" !== Qe.layout,
                              Ye = Nj(Qe.gallery) ? Qe.gallery : null,
                              re = null !== Ye,
                              oe = ae.trim().toLowerCase(),
                              Ke = (0, le.useRef)(null),
                              ie = (0, le.useCallback)((ee => {
                                var Qe;
                                null === (Qe = Ke.current) || void 0 === Qe || Qe.preview(ee)
                              }), []),
                              Ae = (0, le.useMemo)((() => {
                                if (!Qe.hasParticlePlayground) return [];
                                const ee = zj(Me.intro).find((ee => "names" === ee.kind && !ee.names.some((ee => null !== Ij(ee.name)))));
                                return "names" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.names.map((ee => ee.name)) : []
                              }), [Qe, Me]),
                              fe = (0, le.useMemo)((() => {
                                if (!Qe.hasTextPlayground) return [];
                                const ee = Me.sections.flatMap((ee => ee.blocks.flatMap((ee => {
                                  var Qe;
                                  return (null !== (Qe = Bj(ee)) && void 0 !== Qe ? Qe : []).flatMap((ee => IQ(ee.name) ? [ee.name] : []))
                                }))));
                                return [...new Set(ee)]
                              }), [Qe, Me]),
                              Ne = (0, le.useMemo)((() => oe ? Me.sections.filter((ee => function(ee, Qe) {
                                return !!ee.heading.text.toLowerCase().includes(Qe) || ee.blocks.some((ee => (0, Ge.j)(ee).toLowerCase().includes(Qe)))
                              }(ee, oe))) : Me.sections), [Me, oe]),
                              Pe = (0, le.useMemo)((() => function(ee, Qe) {
                                return "article" !== ee.layout ? Qe.map((ee => ({
                                  anchor: ee.heading.anchor,
                                  text: ee.heading.text,
                                  level: 2
                                }))) : Qe.flatMap((ee => {
                                  const Qe = ee.blocks.flatMap((ee => "heading" === ee.kind && 3 === ee.level ? [{
                                    anchor: ee.anchor,
                                    text: ee.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ee.heading.anchor,
                                    text: ee.heading.text,
                                    level: 2
                                  }, ...Qe]
                                }))
                              }(Qe, Ne)), [Qe, Ne]);
                            return (0, le.useEffect)((() => {
                              je(Pe)
                            }), [Pe, je]), (0, we.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, we.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, we.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: Me.title || Qe.title
                                }), (0, we.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Qe.summary
                                }), (0, we.jsx)(El, {
                                  page: Qe
                                }), ne && (0, we.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, we.jsxs)("span", {
                                    children: [(0, we.jsx)("strong", {
                                      children: Me.sections.length
                                    }), " ", pa[Qe.layout]]
                                  })
                                })]
                              }), "" === Qe.slug && (0, we.jsx)(Bl, {}), Ye && (0, we.jsx)(Ul, {
                                kind: Ye
                              }, Ye), Qe.hasParticlePlayground && (0, we.jsx)(nM, {
                                ref: Ke,
                                textures: Ae
                              }), !re && Me.intro.length > 0 && (0, we.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Qe.gallery ? (0, we.jsx)(Pl.Provider, {
                                  value: Qe.hasParticlePlayground ? ie : null,
                                  children: (0, we.jsx)(gl, {
                                    kind: Qe.gallery,
                                    content: Me,
                                    blocks: Me.intro
                                  })
                                }) : (0, we.jsx)(Aj, {
                                  blocks: Fj(Me.intro)
                                })
                              }), Qe.hasTextPlayground && (0, we.jsx)(hM, {
                                fontAwesomeIcons: fe
                              }), Qe.hasVoicePlayground && (0, we.jsx)(VM, {}), Qe.childPageIds && (0, we.jsx)(Bl, {
                                cards: Qe.childPageIds.map((ee => ({
                                  pageId: ee
                                }))),
                                label: Qe.title
                              }), ne && (0, we.jsx)(pj, {
                                className: "DocsFilterBar",
                                value: ae,
                                placeholder: `Filter ${Me.sections.length} ${pa[Qe.layout]}\u2026`,
                                label: `Filter ${pa[Qe.layout]}`,
                                onChange: Re,
                                count: oe ? {
                                  visible: Ne.length,
                                  total: Me.sections.length
                                } : null
                              }), !re && (0, we.jsxs)("div", {
                                className: `DocsSections Layout-${Qe.layout}`,
                                children: [Ne.map((ee => (0, we.jsx)(ca, {
                                  page: Qe,
                                  section: ee
                                }, ee.heading.anchor))), 0 === Ne.length && (0, we.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", pa[Qe.layout], " match \u201c", ae, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Sa = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function ha(ee) {
                            let {
                              entry: Qe,
                              isActive: je,
                              onNavigate: le,
                              label: Me,
                              children: Re
                            } = ee;
                            return (0, we.jsx)("a", {
                              href: `#${Qe.anchor}`,
                              "aria-label": Me,
                              className: ae()(`Level${Qe.level}`, {
                                Active: je
                              }),
                              "aria-current": je ? "location" : void 0,
                              onClick: ee => {
                                ee.preventDefault(), le(Qe.anchor)
                              },
                              children: Re
                            })
                          }

                          function Ga(ee) {
                            let {
                              toc: Qe,
                              activeAnchor: je,
                              onNavigate: Me
                            } = ee;
                            const Re = Math.max(0, Qe.findIndex((ee => ee.anchor === je))),
                              ne = (0, le.useRef)(null),
                              Ye = (0, le.useRef)(!1);
                            (0, le.useEffect)((() => {
                              var ee, je;
                              const le = null === (ee = ne.current) || void 0 === ee ? void 0 : ee.closest(".DocsToc"),
                                Me = null === (je = ne.current) || void 0 === je ? void 0 : je.querySelector(".DocsTimelineNotch.Active");
                              if (!le || !Me) return;
                              let ae = 0;
                              if (Re === Qe.length - 1) ae = le.scrollHeight;
                              else if (Re > 0) {
                                const ee = le.getBoundingClientRect(),
                                  Qe = Me.getBoundingClientRect();
                                ae = le.scrollTop + Qe.top + Qe.height / 2 - (ee.top + le.clientHeight / 2)
                              }
                              le.scrollTo({
                                top: ae,
                                behavior: Ye.current ? "smooth" : "auto"
                              }), Ye.current = !0
                            }), [Re, Qe.length]);
                            const re = [];
                            return Qe.forEach(((ee, Qe) => {
                              var je, le, Me;
                              const ae = function(ee) {
                                  const Qe = ee.trim().match(Sa);
                                  return Qe ? {
                                    day: Qe[1],
                                    month: `${Qe[2]} ${Qe[3]}`
                                  } : null
                                }(ee.text),
                                Re = null !== (je = null === ae || void 0 === ae ? void 0 : ae.month) && void 0 !== je ? je : null;
                              null !== Re && (null === (le = re.at(-1)) || void 0 === le ? void 0 : le.month) === Re || re.push({
                                month: Re,
                                entries: []
                              }), re.at(-1).entries.push({
                                entry: ee,
                                day: null !== (Me = null === ae || void 0 === ae ? void 0 : ae.day) && void 0 !== Me ? Me : null,
                                index: Qe
                              })
                            })), (0, we.jsx)("ol", {
                              ref: ne,
                              className: "DocsTimeline",
                              children: re.map((ee => {
                                let {
                                  month: Qe,
                                  entries: je
                                } = ee;
                                return (0, we.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Qe && (0, we.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Qe
                                  }), (0, we.jsx)("ol", {
                                    children: je.map((ee => {
                                      let {
                                        entry: Qe,
                                        day: je,
                                        index: le
                                      } = ee;
                                      return (0, we.jsx)("li", {
                                        className: ae()("DocsTimelineNotch", {
                                          Passed: le < Re,
                                          Active: le === Re
                                        }),
                                        children: (0, we.jsx)(ha, {
                                          entry: Qe,
                                          isActive: le === Re,
                                          onNavigate: Me,
                                          label: Qe.text,
                                          children: (0, we.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== je && void 0 !== je ? je : Qe.text
                                          })
                                        })
                                      }, Qe.anchor)
                                    }))
                                  })]
                                }, je[0].entry.anchor)
                              }))
                            })
                          }

                          function Fa(ee) {
                            let {
                              isChangelog: Qe,
                              toc: je,
                              activeAnchor: le,
                              onNavigate: Me
                            } = ee;
                            return 0 === je.length ? null : (0, we.jsxs)(we.Fragment, {
                              children: [(0, we.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Qe ? "Updates" : "On this page"
                              }), Qe ? (0, we.jsx)(Ga, {
                                toc: je,
                                activeAnchor: le,
                                onNavigate: Me
                              }) : (0, we.jsx)("ul", {
                                children: je.map((ee => (0, we.jsx)("li", {
                                  children: (0, we.jsx)(ha, {
                                    entry: ee,
                                    isActive: ee.anchor === le,
                                    onNavigate: Me,
                                    children: ee.text.replace(/`/g, "")
                                  })
                                }, ee.anchor)))
                              })]
                            })
                          }
                          const ga = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            ta = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Ba = 20,
                            za = 10,
                            La = 40,
                            Ta = 120;
                          let Ua;

                          function qa(ee) {
                            const Qe = ee.gallery;
                            if (!Qe) return [];
                            if (Nj(Qe)) return function(ee) {
                              return mj(ee).entries.map((ee => ee.name))
                            }(Qe).map((je => ({
                              page: ee,
                              anchor: Tj(Qe, je),
                              title: je,
                              kind: ta[Qe],
                              text: "",
                              listedUnder: ee.title
                            })));
                            const je = He(ee);
                            return (0, Ge.t)(je).flatMap((le => {
                              const Me = le.heading ? `${ee.title} \u203a ${le.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ee.title;
                              return qj(Qe, je, le.blocks).flatMap((je => "names" !== je.kind ? [] : je.names.map((le => {
                                const ae = je.isSongs ? "Song" : ta[Qe];
                                return {
                                  page: ee,
                                  anchor: le.anchor,
                                  title: le.name,
                                  kind: ae,
                                  text: "",
                                  listedUnder: Me
                                }
                              }))))
                            }))
                          }

                          function Ja(ee, Qe, je) {
                            const le = ee.title.toLowerCase();
                            let Me = 0;
                            if (le === Qe) Me = 100;
                            else if (le.startsWith(Qe)) Me = 80;
                            else if (le.includes(Qe)) Me = 60;
                            else if (je.every((ee => le.includes(ee)))) Me = 45;
                            else {
                              if (!ee.text.toLowerCase().includes(Qe)) return 0;
                              Me = 20
                            }
                            return Me - Math.min(le.length / 10, 9) + ("Page" === ee.kind ? 8 : "Method" === ee.kind ? 3 : 0) - (ee.listedUnder ? Ba : 0)
                          }

                          function Wa(ee, Qe) {
                            const je = ee.toLowerCase().indexOf(Qe),
                              le = Math.max(0, je - Ta / 3);
                            return `${le>0?"\u2026":""}${ee.slice(le,le+Ta)}${le+Ta<ee.length?"\u2026":""}`
                          }

                          function Ca(ee) {
                            let {
                              text: Qe,
                              query: je
                            } = ee;
                            const le = je ? Qe.toLowerCase().indexOf(je) : -1;
                            return -1 === le ? (0, we.jsx)(we.Fragment, {
                              children: Qe
                            }) : (0, we.jsxs)(we.Fragment, {
                              children: [Qe.slice(0, le), (0, we.jsx)("mark", {
                                children: Qe.slice(le, le + je.length)
                              }), Qe.slice(le + je.length)]
                            })
                          }

                          function ya(ee) {
                            let {
                              basePath: Qe,
                              onClose: je
                            } = ee;
                            const Me = (0, ne.t)(),
                              [Re, Ye] = (0, le.useState)(""),
                              [re, oe] = (0, le.useState)(0),
                              Ke = (0, le.useRef)(null),
                              ie = (0, le.useRef)(null),
                              Ae = Re.trim().toLowerCase(),
                              fe = (0, le.useMemo)((() => {
                                const ee = (Ua || (Ua = We.flatMap((ee => {
                                  const Qe = He(ee);
                                  return [{
                                    page: ee,
                                    anchor: "",
                                    title: ee.title,
                                    kind: "Page",
                                    text: ee.summary
                                  }, ...Qe.sections.flatMap((Qe => {
                                    const je = Qe.blocks.filter((ee => "paragraph" === ee.kind)).map(Ge.j).join(" ").replace(/[`*]/g, ""),
                                      le = {
                                        page: ee,
                                        anchor: Qe.heading.anchor,
                                        title: Qe.heading.text.replace(/`/g, ""),
                                        kind: ga[ee.layout],
                                        text: je
                                      },
                                      Me = Qe.blocks.flatMap((Qe => "article" === ee.layout && "heading" === Qe.kind && 3 === Qe.level ? [{
                                        page: ee,
                                        anchor: Qe.anchor,
                                        title: Qe.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: le.title
                                      }] : []));
                                    return [le, ...Me]
                                  })), ...qa(ee)]
                                }))), Ua);
                                if (!Ae) return ee.filter((ee => "Page" === ee.kind));
                                const Qe = Ae.split(/\s+/);
                                let je = 0;
                                return ee.map((ee => ({
                                  entry: ee,
                                  score: Ja(ee, Ae, Qe)
                                }))).filter((ee => ee.score > 0)).sort(((ee, Qe) => Qe.score - ee.score)).filter((ee => !ee.entry.listedUnder || (je++, je <= za))).slice(0, La).map((ee => ee.entry))
                              }), [Ae]);
                            (0, le.useEffect)((() => {
                              oe(0)
                            }), [Ae]), (0, le.useEffect)((() => {
                              const ee = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ee || void 0 === ee || ee.focus()
                              }
                            }), []), (0, le.useEffect)((() => {
                              var ee, Qe;
                              null === (ee = Ke.current) || void 0 === ee || null === (Qe = ee.querySelector(".Active")) || void 0 === Qe || Qe.scrollIntoView({
                                block: "nearest"
                              })
                            }), [re]);
                            const Pe = ee => {
                              Me(ke(Qe, ee.page, ee.anchor)), je()
                            };
                            return (0, we.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ee => {
                                ee.target === ee.currentTarget && je()
                              },
                              children: (0, we.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ee => {
                                  ee.target !== ie.current && ee.preventDefault()
                                },
                                onKeyDown: ee => {
                                  if ("Escape" === ee.key) je();
                                  else if ("Tab" === ee.key) {
                                    var Qe;
                                    ee.preventDefault(), null === (Qe = ie.current) || void 0 === Qe || Qe.focus()
                                  }
                                },
                                children: [(0, we.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, we.jsx)(Ne, {
                                    name: "magnifying-glass"
                                  }), (0, we.jsx)("input", {
                                    ref: ie,
                                    autoFocus: !0,
                                    value: Re,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": fe.length > 0 ? `DocsSearchResult-${re}` : void 0,
                                    onChange: ee => {
                                      Ye(ee.target.value)
                                    },
                                    onKeyDown: ee => {
                                      if ("ArrowDown" === ee.key || "ArrowUp" === ee.key) {
                                        ee.preventDefault();
                                        const Qe = "ArrowDown" === ee.key ? 1 : -1;
                                        oe((re + Qe + fe.length) % Math.max(fe.length, 1))
                                      } else "Enter" === ee.key && fe[re] && Pe(fe[re])
                                    }
                                  }), (0, we.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, we.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Ke,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Ae && (0, we.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), fe.map(((ee, Qe) => {
                                    var je;
                                    return (0, we.jsxs)("li", {
                                      id: `DocsSearchResult-${Qe}`,
                                      role: "option",
                                      "aria-selected": Qe === re,
                                      className: ae()("DocsSearchResult", {
                                        Active: Qe === re
                                      }),
                                      onMouseMove: () => {
                                        oe(Qe)
                                      },
                                      onClick: () => {
                                        Pe(ee)
                                      },
                                      children: [(0, we.jsx)(Ne, {
                                        name: ee.page.icon
                                      }), (0, we.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, we.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, we.jsx)(Ca, {
                                            text: ee.title,
                                            query: Ae
                                          })
                                        }), ee.text && (0, we.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, we.jsx)(Ca, {
                                            text: Wa(ee.text, Ae),
                                            query: Ae
                                          })
                                        })]
                                      }), (0, we.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ee.kind ? "Page" : null !== (je = ee.listedUnder) && void 0 !== je ? je : `${ee.kind} \xb7 ${ee.page.title}`
                                      })]
                                    }, `${ee.page.id}#${ee.anchor}`)
                                  })), Ae && 0 === fe.length && (0, we.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Re, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Ia(ee, Qe) {
                            if (Qe < 10) return `${ee.toFixed(1)}s`;
                            const je = Math.floor(ee);
                            return `${Math.floor(je/60)}:${String(je%60).padStart(2,"0")}`
                          }

                          function Ha() {
                            const ee = ol((ee => ee.track)),
                              Qe = ol((ee => ee.volume)),
                              [je, Me] = (0, le.useState)(0),
                              Re = (0, le.useRef)(Ql);
                            if ((0, le.useEffect)((() => {
                                if (!ee) return;
                                if (Me(wl()), "playing" !== ee.status) return;
                                let Qe = 0;
                                const je = () => {
                                  Me(wl()), Qe = requestAnimationFrame(je)
                                };
                                return Qe = requestAnimationFrame(je), () => {
                                  cancelAnimationFrame(Qe)
                                }
                              }), [ee]), !ee) return null;
                            const ne = "paused" !== ee.status,
                              Ye = Math.min(je, ee.duration);
                            return (0, we.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, we.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, we.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": ne ? `Pause ${ee.name}` : `Play ${ee.name}`,
                                  onClick: Al,
                                  children: (0, we.jsx)(Ne, {
                                    name: ne ? "pause" : "play"
                                  })
                                }), (0, we.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, we.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, we.jsx)("code", {
                                      children: ee.name
                                    }), (0, we.jsx)("span", {
                                      children: ee.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, we.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, we.jsx)("span", {
                                      children: Ia(Ye, ee.duration)
                                    }), (0, we.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ee.duration || 1,
                                      step: .01,
                                      value: Ye,
                                      disabled: 0 === ee.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Ia(Ye,ee.duration)} of ${Ia(ee.duration,ee.duration)}`,
                                      onChange: ee => {
                                        const Qe = Number(ee.target.value);
                                        ! function(ee) {
                                          var Qe;
                                          Rl = ee, null === (Qe = Ml) || void 0 === Qe || Qe.seek(ee)
                                        }(Qe), Me(Qe)
                                      }
                                    }), (0, we.jsx)("span", {
                                      children: ee.duration > 0 ? Ia(ee.duration, ee.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, we.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, we.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Qe ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Qe ? fl(Re.current) : (Re.current = Qe, fl(0))
                                    },
                                    children: (0, we.jsx)(Ne, {
                                      name: "volume",
                                      className: ae()({
                                        Muted: 0 === Qe
                                      })
                                    })
                                  }), (0, we.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Qe,
                                    "aria-label": "Volume",
                                    onChange: ee => {
                                      fl(Number(ee.target.value))
                                    }
                                  })]
                                }), (0, we.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Qe;
                                    null === (Qe = document.querySelector(`[data-docs-track="${CSS.escape(jl(ee.name,ee.isSong))}"]`)) || void 0 === Qe || Qe.focus(), Nl()
                                  },
                                  children: (0, we.jsx)(Ne, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var sa = je(42);
                          const ba = "docsTheme",
                            da = window.matchMedia("(prefers-color-scheme: light)");

                          function ka(ee) {
                            let {
                              theme: Qe,
                              onChange: je
                            } = ee;
                            const le = "dark" === Qe ? "light" : "dark";
                            return (0, we.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${le} theme`,
                              title: `Switch to ${le} theme`,
                              onClick: () => {
                                je(le)
                              },
                              children: (0, we.jsx)(Ne, {
                                name: "dark" === Qe ? "moon" : "sun"
                              })
                            })
                          }
                          const Oa = "https://github.com/Bloxdy/code-api",
                            Xa = "https://discord.gg/playbloxd",
                            xa = 180,
                            Ea = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Va(ee) {
                            let {
                              basePath: Qe,
                              activePageId: je,
                              onNavigate: le
                            } = ee;
                            return (0, we.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Ce.map((ee => (0, we.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, we.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ee.title
                                }), ee.pageIds.map((ee => {
                                  var Me;
                                  const ne = ye(ee);
                                  return (0, we.jsxs)(Re.e, {
                                    to: ke(Qe, ne),
                                    className: ae()("DocsNavLink", {
                                      Active: ne.id === je
                                    }),
                                    "aria-current": ne.id === je ? "page" : void 0,
                                    onClick: le,
                                    children: [(0, we.jsx)(Ne, {
                                      name: ne.icon
                                    }), (0, we.jsx)("span", {
                                      children: null !== (Me = ne.navTitle) && void 0 !== Me ? Me : ne.title
                                    })]
                                  }, ne.id)
                                }))]
                              }, ee.title)))
                            })
                          }

                          function ua(ee) {
                            let {
                              basePath: Qe,
                              pageId: je
                            } = ee;
                            const le = Ce.flatMap((ee => ee.pageIds)),
                              Me = le.indexOf(je),
                              ae = Me > 0 ? ye(le[Me - 1]) : null,
                              ne = Me < le.length - 1 ? ye(le[Me + 1]) : null;
                            return (0, we.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [ae ? (0, we.jsxs)(Re.e, {
                                className: "DocsPagerLink Previous",
                                to: ke(Qe, ae),
                                children: [(0, we.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, we.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: ae.title
                                })]
                              }) : (0, we.jsx)("span", {}), ne && (0, we.jsxs)(Re.e, {
                                className: "DocsPagerLink Next",
                                to: ke(Qe, ne),
                                children: [(0, we.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, we.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: ne.title
                                })]
                              })]
                            })
                          }

                          function Za(ee) {
                            let {
                              basePath: Qe,
                              embedded: je = !1
                            } = ee;
                            const {
                              pageSlug: Me = ""
                            } = (0, ne.z)(), re = (0, ne.r)(), oe = (0, ne.t)(), Ke = (ie = Me, We.find((ee => ee.slug === ie)));
                            var ie;
                            const [Ae, fe] = function() {
                              const [ee, Qe] = (0, le.useState)((() => {
                                const ee = sa.i.getItem(ba);
                                return "dark" === ee || "light" === ee ? ee : null
                              })), [je, Me] = (0, le.useState)(da.matches ? "light" : "dark");
                              return (0, le.useEffect)((() => {
                                const ee = () => {
                                  Me(da.matches ? "light" : "dark")
                                };
                                return da.addEventListener("change", ee), () => {
                                  da.removeEventListener("change", ee)
                                }
                              }), []), [null !== ee && void 0 !== ee ? ee : je, ee => {
                                sa.i.setItem(ba, ee), Qe(ee)
                              }]
                            }(), [Pe, me] = (0, le.useState)(null), [pe, ce] = (0, le.useState)(!1), [ve, Se] = (0, le.useState)(!1), [he, Fe] = (0, le.useState)([]), ge = function(ee, Qe) {
                              const [je, Me] = (0, le.useState)("");
                              return (0, le.useEffect)((() => {
                                if (!Qe) return;
                                let je = 0;
                                const le = () => {
                                    var le, ae;
                                    je = 0;
                                    const Re = Qe.getBoundingClientRect().top + xa;
                                    let ne = null !== (le = null === (ae = ee[0]) || void 0 === ae ? void 0 : ae.anchor) && void 0 !== le ? le : "";
                                    for (const Qe of ee) {
                                      const ee = document.getElementById(Qe.anchor);
                                      ee && ee.getBoundingClientRect().top <= Re && (ne = Qe.anchor)
                                    }
                                    Qe.scrollTop + Qe.clientHeight >= Qe.scrollHeight - 2 && Qe.scrollTop > 0 && ee.length > 0 && (ne = ee[ee.length - 1].anchor), Me(ne)
                                  },
                                  ae = () => {
                                    je || (je = requestAnimationFrame(le))
                                  };
                                return le(), Qe.addEventListener("scroll", ae, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(je), Qe.removeEventListener("scroll", ae)
                                }
                              }), [ee, Qe]), je
                            }(he, Pe), te = "" === Me && re.hash ? function(ee) {
                              const Qe = (0, Ge.n)(ee);
                              if (se(ye("welcome"), Qe)) return null;
                              const je = Object.hasOwn(de, Qe) ? de[Qe] : null;
                              if (je) return {
                                page: ye(je.pageId),
                                anchor: je.anchor
                              };
                              const le = ye("readme");
                              return se(le, Qe) ? {
                                page: le,
                                anchor: Qe
                              } : be(`#${Qe}`)
                            }(re.hash) : null;
                            (0, le.useEffect)((() => (Ye.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              Ye.d.set({
                                musicOnFromPage: !0
                              }), Nl()
                            })), []), (0, le.useEffect)((() => {
                              const ee = ee => {
                                const Qe = ee.target;
                                if (Qe.closest(".DocsTextDialog")) return;
                                const je = Qe.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Qe.tagName);
                                "k" === ee.key && (ee.metaKey || ee.ctrlKey) || "/" === ee.key && !je ? (ee.preventDefault(), Se(!0)) : "Escape" === ee.key && ce(!1)
                              };
                              return window.addEventListener("keydown", ee), () => {
                                window.removeEventListener("keydown", ee)
                              }
                            }), []);
                            const Be = (0, le.useRef)(null);
                            (0, le.useLayoutEffect)((() => {
                              var ee, Qe;
                              if (!Pe) return;
                              const je = Be.current === re.pathname;
                              Be.current = re.pathname;
                              const le = (0, Ge.n)(re.hash),
                                Me = le ? document.getElementById(le) : null;
                              if (null === (ee = Pe.querySelector(".DocsTargeted")) || void 0 === ee || ee.classList.remove("DocsTargeted"), null === Me || void 0 === Me || null === (Qe = Me.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Qe || Qe.classList.add("DocsTargeted"), Me) {
                                var ae;
                                const ee = Me.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (ae = Me.closest(".DocsChangelogEntry")) && void 0 !== ae ? ae : Me).scrollIntoView({
                                  block: ee ? "center" : "start",
                                  behavior: je ? "smooth" : "auto"
                                })
                              } else je || Pe.scrollTo({
                                top: 0
                              })
                            }), [Pe, re.pathname, re.hash, re.key]);
                            const ze = (0, le.useCallback)((() => {
                                ce(!1)
                              }), []),
                              Le = (0, le.useCallback)((ee => {
                                oe({
                                  hash: ee
                                })
                              }), [oe]);
                            if (te) return (0, we.jsx)(ne.c, {
                              replace: !0,
                              to: ke(Qe, te.page, te.anchor)
                            });
                            if (!Ke) return (0, we.jsx)(ne.c, {
                              replace: !0,
                              to: Qe
                            });
                            const Te = je ? "div" : "main";
                            return (0, we.jsx)(wQ.Provider, {
                              value: Qe,
                              children: (0, we.jsx)(fQ.Provider, {
                                value: Pe,
                                children: (0, we.jsxs)("div", {
                                  ref: me,
                                  className: ae()("DocsSite", {
                                    Embedded: je,
                                    NavOpen: pe
                                  }),
                                  "data-theme": Ae,
                                  children: [(0, we.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, we.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": pe ? "Close menu" : "Open menu",
                                      "aria-expanded": pe,
                                      onClick: () => {
                                        ce(!pe)
                                      },
                                      children: (0, we.jsx)(Ne, {
                                        name: pe ? "cross" : "menu"
                                      })
                                    }), (0, we.jsxs)(Re.e, {
                                      to: Qe,
                                      className: "DocsBrand",
                                      children: [(0, we.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, we.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, we.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, we.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Se(!0)
                                      },
                                      children: [(0, we.jsx)(Ne, {
                                        name: "magnifying-glass"
                                      }), (0, we.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, we.jsxs)("kbd", {
                                        children: [Ea ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, we.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, we.jsxs)("a", {
                                        href: Xa,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, we.jsx)(Ne, {
                                          name: "discord"
                                        }), (0, we.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, we.jsxs)("a", {
                                        href: Oa,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, we.jsx)(Ne, {
                                          name: "external-link"
                                        }), (0, we.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !je && (0, we.jsxs)(Re.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, we.jsx)(Ne, {
                                          name: "play"
                                        }), (0, we.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, we.jsx)(ka, {
                                        theme: Ae,
                                        onChange: fe
                                      })]
                                    })]
                                  }), (0, we.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, we.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, we.jsx)(Va, {
                                        basePath: Qe,
                                        activePageId: Ke.id,
                                        onNavigate: ze
                                      })
                                    }), (0, we.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: ze
                                    }), (0, we.jsxs)(Te, {
                                      className: "DocsMain",
                                      children: [(0, we.jsx)(va, {
                                        page: Ke,
                                        onTocChange: Fe
                                      }, Ke.id), (0, we.jsx)(ua, {
                                        basePath: Qe,
                                        pageId: Ke.id
                                      })]
                                    }), (0, we.jsx)("aside", {
                                      className: ae()("DocsToc", {
                                        Timeline: "changelog" === Ke.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, we.jsx)(Fa, {
                                        isChangelog: "changelog" === Ke.layout,
                                        toc: he,
                                        activeAnchor: ge,
                                        onNavigate: Le
                                      })
                                    })]
                                  }), (0, we.jsx)(Ha, {}), ve && (0, we.jsx)(ya, {
                                    basePath: Qe,
                                    onClose: () => {
                                      Se(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6889: (ee, Qe, je) => {
                          je.d(Qe, {
                            e: () => ne
                          });
                          var le = je(69),
                            Me = je(439),
                            ae = je(2516),
                            Re = je(1515);

                          function ne(ee) {
                            let {
                              text: Qe
                            } = ee;
                            const je = [];
                            let ne = "";
                            return (0, Me.ec)(Qe).forEach(((ee, Qe) => {
                              if ("string" === typeof ee || !(0, ae.g)(ee.icon)) return void(ne += "string" === typeof ee ? ee : ee.icon);
                              const Me = Math.max(0, ne.trimEnd().search(/\S{1,12}$/));
                              je.push((0, Re.jsxs)(le.Fragment, {
                                children: [ne.slice(0, Me), (0, Re.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [ne.slice(Me), (0, Re.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": ee.icon,
                                    children: (0, Re.jsx)(ae.c, {
                                      itemName: ee.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, Qe)), ne = ""
                            })), je.push(ne), (0, Re.jsx)(Re.Fragment, {
                              children: je
                            })
                          }
                        }, 6809: (ee, Qe, je) => {
                          je.d(Qe, {
                            e: () => me,
                            b: () => Pe
                          });
                          var le = je(69),
                            Me = je(1765),
                            ae = je(2320),
                            Re = je(6811),
                            ne = je(1515);
                          const Ye = (0, le.memo)((function(ee) {
                            let {
                              initialParameters: Qe
                            } = ee;
                            const je = (0, le.useRef)(null),
                              Me = (0, le.useRef)(null),
                              Ye = (0, le.useRef)(0),
                              re = (0, le.useRef)(null),
                              oe = Qe.description,
                              Ke = Qe.UM,
                              {
                                scale: ie,
                                rotation: Ae
                              } = null !== Qe && void 0 !== Qe ? Qe : {},
                              we = (0, Re.h)();
                            return (0, le.useEffect)((() => {
                              const ee = we.onFrame((() => {
                                const ee = we.getState();
                                if (!ee.isActive || !je.current || !Me.current) return;
                                const Qe = ee.state;
                                if (je.current.value = Qe.progress, Qe.clickCount > Ye.current) {
                                  Ye.current = Qe.clickCount;
                                  const ee = Me.current;
                                  ee.classList.add("pulse"), re.current = setTimeout((() => {
                                    ee.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(re.current), ee()
                              }
                            }), [we]), (0, ne.jsx)(ne.Fragment, {
                              children: (0, ne.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== ie && {
                                    "--scale": ie
                                  },
                                  ...null !== Ae && {
                                    "--rotation": `${Ae}deg`
                                  }
                                },
                                children: [(0, ne.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: je
                                }), (0, ne.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: Me,
                                  children: (0, ne.jsx)(ae.e, {
                                    text: [{
                                      icon: Ke
                                    }]
                                  })
                                }), (0, ne.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, ne.jsx)(ae.e, {
                                    text: oe
                                  })
                                })]
                              })
                            })
                          }));
                          var re = je(1315),
                            oe = je.n(re);
                          const Ke = 2 * Math.PI * 90,
                            ie = (0, le.memo)((function(ee) {
                              let {
                                initialParameters: Qe
                              } = ee;
                              const je = (0, le.useRef)(null),
                                Me = (0, le.useRef)(null),
                                Ye = (0, le.useRef)(null),
                                re = Qe.label,
                                ie = Qe.icon,
                                Ae = Qe.WM,
                                {
                                  scale: we,
                                  rotation: fe,
                                  CM: Ne
                                } = null !== Qe && void 0 !== Qe ? Qe : {},
                                Pe = (0, Re.h)();
                              return (0, le.useEffect)((() => {
                                const ee = Pe.onFrame((() => {
                                  var ee, Qe;
                                  const le = Pe.getState();
                                  if (!le.isActive || !Me.current) return;
                                  const ae = le.state,
                                    Re = null !== (ee = ae.timeRemaining) && void 0 !== ee ? ee : 0,
                                    ne = null !== (Qe = ae.JM) && void 0 !== Qe ? Qe : 1,
                                    re = Ke * (1 - Re / ne);
                                  Me.current.style.strokeDashoffset = `${re}`, je.current && (je.current.style.opacity = Re > 0 ? "1" : "0"), Ye.current && Ae && (Ye.current.textContent = `${(Re/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  ee()
                                }
                              }), [Pe, Ae]), (0, ne.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: je,
                                style: {
                                  ...null !== we && {
                                    "--scale": we
                                  },
                                  ...null !== fe && {
                                    "--rotation": `${fe}deg`
                                  }
                                },
                                children: [(0, ne.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, ne.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, ne.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, ne.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: Ke,
                                      ref: Me
                                    })]
                                  }), (0, ne.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, ne.jsx)(ae.e, {
                                      text: [{
                                        icon: ie
                                      }],
                                      className: oe()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Ne
                                      })
                                    })
                                  })]
                                }), (0, ne.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, ne.jsx)(ae.e, {
                                    text: re,
                                    className: "QTETimedClickLabelText"
                                  }), Ae && (0, ne.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: Ye
                                  })]
                                })]
                              })
                            })),
                            Ae = (0, le.memo)((function(ee) {
                              let {
                                initialParameters: Qe
                              } = ee;
                              const je = (0, le.useRef)(null),
                                Me = (0, le.useRef)(null),
                                Ye = (0, le.useRef)(null),
                                re = (0, le.useRef)(!1),
                                oe = Qe.description,
                                Ke = null === Qe || void 0 === Qe ? void 0 : Qe.icon,
                                ie = (0, Re.h)();
                              return (0, le.useEffect)((() => {
                                const ee = ie.onFrame((() => {
                                  const ee = ie.getState();
                                  if (!ee.isActive) return;
                                  const Qe = ee.state;
                                  if (je.current) {
                                    const ee = 100 * (Qe.catchZonePosition - Qe.IM / 2);
                                    je.current.style.left = `${ee}%`, je.current.style.width = 100 * Qe.IM + "%", Qe.isCatching !== re.current && (re.current = Qe.isCatching, Qe.isCatching ? je.current.classList.add("catching") : je.current.classList.remove("catching"))
                                  }
                                  Me.current && (Me.current.style.left = 100 * Qe.moverPosition + "%"), Ye.current && (Ye.current.value = Qe.progress)
                                }));
                                return () => {
                                  ee()
                                }
                              }), [ie]), (0, ne.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, ne.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, ne.jsx)(ae.e, {
                                    text: oe
                                  })
                                }), (0, ne.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: Ye
                                }), (0, ne.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, ne.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: je
                                  }), (0, ne.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: Me,
                                    children: (0, ne.jsx)("span", {
                                      children: Ke && (0, ne.jsx)(ae.e, {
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
                          var we = je(735);
                          const fe = (0, le.memo)((function(ee) {
                              let {
                                initialParameters: Qe
                              } = ee;
                              const je = (0, le.useRef)(null),
                                Me = Qe.label,
                                Ye = Qe.XM,
                                {
                                  icon: re,
                                  scale: oe,
                                  rotation: Ke
                                } = null !== Qe && void 0 !== Qe ? Qe : {},
                                ie = 100 * (.5 - Ye / 2),
                                Ae = 100 * Ye,
                                fe = (0, Re.h)();
                              return (0, le.useEffect)((() => {
                                const ee = fe.onFrame((() => {
                                  const ee = fe.getState();
                                  if (!ee.isActive || !je.current) return;
                                  const Qe = ee.state;
                                  je.current.style.left = 100 * Qe.markerPosition + "%"
                                }));
                                return () => {
                                  ee()
                                }
                              }), [fe]), (0, ne.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, we.F)(oe) && {
                                    "--scale": oe
                                  },
                                  ...!(0, we.F)(Ke) && {
                                    "--rotation": `${Ke}deg`
                                  }
                                },
                                children: [re && (0, ne.jsx)(ae.e, {
                                  text: [{
                                    icon: re
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, ne.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, ne.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${ie}%`,
                                      width: `${Ae}%`
                                    }
                                  }), (0, ne.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: je
                                  })]
                                }), (0, ne.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, ne.jsx)(ae.e, {
                                    text: Me
                                  })
                                })]
                              })
                            })),
                            Ne = (0, le.memo)((function(ee) {
                              let {
                                initialParameters: Qe
                              } = ee;
                              const je = (0, le.useRef)(null),
                                [Me, Ye] = (0, le.useState)((() => new Array(Qe.EM).fill("pending"))),
                                [re, oe] = (0, le.useState)((() => {
                                  const ee = Qe.ZM;
                                  return (0, we.F)(ee) || ee <= 0 ? [] : new Array(ee).fill("pending")
                                })),
                                Ke = Qe.label,
                                {
                                  icon: ie
                                } = Qe,
                                Ae = (0, le.useRef)(0),
                                fe = (0, le.useRef)(0),
                                Ne = (0, le.useRef)([]),
                                Pe = (0, Re.h)();
                              return (0, le.useEffect)((() => {
                                const ee = Pe.onFrame((() => {
                                  const ee = Pe.getState();
                                  if (!ee.isActive || !je.current) return;
                                  const Qe = ee.state,
                                    le = 30 + 60 * Qe.outerCircleProgress;
                                  if (je.current.setAttribute("r", String(le)), !0 === Qe.lastClickResult && Qe.successes > Ae.current) {
                                    je.current.classList.remove("QTERhythmClickOuterCircle--miss"), je.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const ee = setTimeout((() => {
                                      var ee;
                                      null === (ee = je.current) || void 0 === ee || ee.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Ne.current.push(ee)
                                  } else if (!1 === Qe.lastClickResult && Qe.misses > fe.current) {
                                    je.current.classList.remove("QTERhythmClickOuterCircle--hit"), je.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const ee = setTimeout((() => {
                                      var ee;
                                      null === (ee = je.current) || void 0 === ee || ee.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Ne.current.push(ee)
                                  }
                                  Qe.successes === Ae.current && Qe.misses === fe.current || (Ae.current = Qe.successes, fe.current = Qe.misses, Ye((ee => {
                                    const je = [...ee];
                                    for (let le = 0; le < Qe.EM; le++) je[le] = le < Qe.successes ? "success" : "pending";
                                    return je
                                  })), oe((ee => {
                                    if (0 === ee.length) return ee;
                                    const je = [...ee];
                                    for (let le = 0; le < je.length; le++) je[le] = le < Qe.misses ? "miss" : "pending";
                                    return je
                                  })))
                                }));
                                return () => {
                                  ee();
                                  for (const ee of Ne.current) clearTimeout(ee);
                                  Ne.current = []
                                }
                              }), [Pe]), (0, ne.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, ne.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Me.map(((ee, Qe) => (0, ne.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === ee ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, Qe)))
                                }), (0, ne.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, ne.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, ne.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, ne.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: je
                                    })]
                                  }), ie && (0, ne.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, ne.jsx)(ae.e, {
                                      text: [{
                                        icon: ie
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), re.length > 0 && (0, ne.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: re.map(((ee, Qe) => (0, ne.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === ee ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, Qe)))
                                }), (0, ne.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, ne.jsx)(ae.e, {
                                    text: Ke
                                  })
                                })]
                              })
                            }));

                          function Pe(ee) {
                            let {
                              qte: Qe
                            } = ee;
                            switch (Qe.type) {
                              case "progressBar":
                                return (0, ne.jsx)(Ye, {
                                  initialParameters: Qe.parameters
                                });
                              case "timedClick":
                                return (0, ne.jsx)(ie, {
                                  initialParameters: Qe.parameters
                                });
                              case "gravityBar":
                                return (0, ne.jsx)(Ae, {
                                  initialParameters: Qe.parameters
                                });
                              case "precisionBar":
                                return (0, ne.jsx)(fe, {
                                  initialParameters: Qe.parameters
                                });
                              case "rhythmClick":
                                return (0, ne.jsx)(Ne, {
                                  initialParameters: Qe.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const me = (0, le.memo)((function() {
                            const [ee, Qe] = (0, le.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, Me.e)("qteStateUpdated", (ee => {
                              Qe(ee)
                            })), ee.isActive && ee.type ? (0, ne.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, ne.jsx)(Pe, {
                                qte: ee
                              })
                            }) : null
                          }))
                        }, 6811: (ee, Qe, je) => {
                          je.d(Qe, {
                            e: () => ne,
                            h: () => Ye
                          });
                          var le = je(69),
                            Me = je(1532),
                            ae = je(6819);
                          const Re = {
                              getState: () => ae.d.getCurrentState(),
                              onFrame: Me.O
                            },
                            ne = (0, le.createContext)(Re);

                          function Ye() {
                            return (0, le.useContext)(ne)
                          }
                        }, 6892: (ee, Qe, je) => {
                          je.d(Qe, {
                            b: () => qe,
                            c: () => Ue
                          });
                          var le = je(6896),
                            Me = je(439);
                          const ae = 120,
                            Re = 260,
                            ne = 1.15,
                            Ye = 1.2,
                            re = 2,
                            oe = 1.08,
                            Ke = .8,
                            ie = .95,
                            Ae = 8,
                            we = "[\"')\\]\u300d\u300f\uff09]*",
                            fe = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${we}$`),
                            Ne = new RegExp(`[?\uff1f]${we}$`),
                            Pe = new RegExp(`[!\uff01]${we}$`),
                            me = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            pe = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            ce = new RegExp(`[${pe}]`),
                            ve = new RegExp(`[${pe}]|[^${pe}]+`, "g"),
                            Se = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function he(ee) {
                            let Qe = 2166136261;
                            for (let je = 0; je < ee.length; je++) Qe ^= ee.charCodeAt(je), Qe = Math.imul(Qe, 16777619);
                            return (Qe >>> 0) / 4294967295 * 2 - 1
                          }

                          function Ge(ee) {
                            var Qe;
                            if (ce.test(ee)) return 1;
                            const je = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              le = je.replace(/[^0-9]/g, "");
                            if (le.length > 0 && !/\p{L}/u.test(je)) return Math.min(le.length, 4);
                            const Me = null !== (Qe = je.match(Se)) && void 0 !== Qe ? Qe : [];
                            if (0 === Me.length) {
                              var ae, Re;
                              const ee = null !== (ae = null === (Re = je.match(/\p{L}/gu)) || void 0 === Re ? void 0 : Re.length) && void 0 !== ae ? ae : 0;
                              return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), Ae)
                            }
                            const ne = je.replace(/[^\p{L}]/gu, ""),
                              Ye = Me.length > 1 && "e" === Me.at(-1) && ne.endsWith("e") && !ne.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
                            return Math.min(Me.length - (Ye ? 1 : 0), Ae)
                          }

                          function Fe(ee) {
                            return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function ge(ee) {
                            const Qe = ee.replace(/[^\p{L}]/gu, "");
                            return Qe.length >= 2 && Qe === Qe.toUpperCase() && Qe !== Qe.toLowerCase()
                          }

                          function te(ee, Qe) {
                            var je;
                            const Ae = Qe && (0, le.k)(Qe),
                              we = null !== (je = null === Ae || void 0 === Ae ? void 0 : Ae.syllableMs) && void 0 !== je ? je : le.e,
                              pe = function(ee) {
                                const Qe = [];
                                for (const le of (0, Me.ec)(ee))
                                  if ("string" === typeof le)
                                    for (const ee of le.split(/(\s+)/)) {
                                      if ("" === ee) continue;
                                      if (/^\s+$/.test(ee)) {
                                        Qe.push({
                                          kind: "space",
                                          text: ee
                                        });
                                        continue
                                      }
                                      if (!ce.test(ee)) {
                                        Qe.push({
                                          kind: "word",
                                          text: ee,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let le = !0;
                                      for (const Me of null !== (je = ee.match(ve)) && void 0 !== je ? je : []) {
                                        var je;
                                        const ee = Qe.at(-1);
                                        le || "word" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || ce.test(Me) || /[\p{L}\p{N}]/u.test(Me) ? (le || Qe.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), Qe.push({
                                          kind: "word",
                                          text: Me,
                                          delayMs: 0
                                        }), le = !1) : ee.text += Me
                                      }
                                    } else Qe.push({
                                      kind: "icon",
                                      text: le.icon,
                                      delayMs: 0
                                    });
                                return Qe
                              }(ee),
                              Se = [];
                            let te = [];
                            for (const le of pe) "space" !== le.kind && (te.push(le), fe.test(le.text) && (Se.push(te), te = []));
                            Se.push(te);
                            const Be = [];
                            let ze = 0;
                            for (const le of Se) {
                              var Le, Te;
                              const ee = null !== (Le = null === (Te = le.at(-1)) || void 0 === Te ? void 0 : Te.text) && void 0 !== Le ? Le : "",
                                Qe = Ne.test(ee),
                                je = Pe.test(ee),
                                Me = le.map((ee => "word" === ee.kind ? Ge(ee.text) : 1)),
                                pe = Me.findLastIndex((ee => ee > 0));
                              for (const [Ne, Pe] of le.entries()) {
                                const ee = "word" === Pe.kind,
                                  le = Me[Ne];
                                Pe.delayMs = ze;
                                for (let Me = 0; Ae && Me < le; Me++) {
                                  const {
                                    intonation: ae
                                  } = Ae;
                                  let Re = pe > 0 ? -ae.declineSemitones * (Ne / pe) : 0;
                                  Re += he(`${Fe(Pe.text)}|${Me}`) * ae.variationSemitones;
                                  const fe = Math.min(1, ae.variationSemitones);
                                  let me = Ae.glideSemitones,
                                    ce = 1;
                                  je && (Re += ae.exclaimLiftSemitones, ce *= ne), Qe && Ne === pe && (Re += ae.questionRiseSemitones * (le > 1 ? .5 + .5 * Me / (le - 1) : 1), Me === le - 1 && (me = Math.abs(me) + ae.questionRiseSemitones / 2)), ee && ge(Pe.text) && (Re += re * fe, ce *= Ye), le > 1 && 0 === Me && (Re += Ke * fe, ce *= oe), Be.push({
                                    atMs: ze + Me * we,
                                    semitones: Re,
                                    glideSemitones: me,
                                    durationMs: Me < le - 1 ? Math.min(Ae.durationMs, we * ie) : Ae.durationMs,
                                    level: ce
                                  })
                                }
                                ze += le * we + (fe.test(Pe.text) ? Re : me.test(Pe.text) ? ae : 0)
                              }
                            }
                            return {
                              pieces: pe.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
                                kind: "icon",
                                icon: ee.text,
                                delayMs: ee.delayMs
                              } : {
                                kind: "word",
                                text: ee.text,
                                delayMs: ee.delayMs
                              })),
                              blips: Be
                            }
                          }
                          var Be = je(1412),
                            ze = je(1474),
                            Le = je(2388);

                          function Te(ee) {
                            if ("string" === typeof ee) return ee;
                            const Qe = ze.h.get().getCurrentLanguageCode();
                            return (0, Be.w)(Qe, ee.translationKey, (0, Be.v)(ee.params, Le.e.shown))
                          }

                          function Ue(ee) {
                            const Qe = void 0 === ee.voice ? null : (0, le.n)(ee.voice),
                              je = Qe && (0, le.k)(Qe);
                            return {
                              plan: te(Te(ee.line), je),
                              synth: je
                            }
                          }

                          function qe(ee) {
                            const Qe = [];
                            let je = [];
                            for (const [Me, ae] of ee.entries()) {
                              var le;
                              "space" === ae.kind && (" " !== ae.text || "icon" !== (null === (le = ee[Me + 1]) || void 0 === le ? void 0 : le.kind)) ? (je.length > 0 && Qe.push(je), Qe.push([ae]), je = []) : je.push(ae)
                            }
                            return je.length > 0 && Qe.push(je), Qe
                          }
                        }, 6899: (ee, Qe, je) => {
                          je.d(Qe, {
                            b: () => oe,
                            c: () => Ke
                          });
                          var le = je(6908),
                            Me = je(20);
                          const ae = .25,
                            Re = .85,
                            ne = .02,
                            Ye = .01;

                          function re(ee, Qe, je, le, Me, ae, ne) {
                            const {
                              waveform: Ye,
                              pitchHz: re,
                              attackMs: oe,
                              releaseMs: Ke,
                              lowpassHz: ie
                            } = je, Ae = Me + le.durationMs / 1e3, we = re * 2 ** (le.semitones / 12), fe = ee.createOscillator();
                            fe.type = Ye, fe.frequency.setValueAtTime(we, Me), fe.frequency.exponentialRampToValueAtTime(we * 2 ** (le.glideSemitones / 12), Ae);
                            const Ne = Me + Math.min(oe, le.durationMs) / 1e3,
                              Pe = ee.createGain();
                            Pe.gain.setValueAtTime(0, Me), Pe.gain.linearRampToValueAtTime(ae, Ne), Pe.gain.linearRampToValueAtTime(ae * Re, Math.max(Ne, Ae - Ke / 1e3)), Pe.gain.linearRampToValueAtTime(0, Ae);
                            const me = [fe];
                            if (null !== ie) {
                              const Qe = ee.createBiquadFilter();
                              Qe.type = "lowpass", Qe.frequency.value = ie, me.push(Qe)
                            }
                            me.push(Pe, Qe);
                            for (let Re = 1; Re < me.length; Re++) me[Re - 1].connect(me[Re]);
                            return fe.onended = () => {
                              for (const ee of me.slice(0, -1)) ee.disconnect();
                              ne()
                            }, fe.start(Me), fe.stop(Ae), fe
                          }

                          function oe(ee, Qe, je, le, Me, Re) {
                            if (0 === le.length) return Re(), () => {};
                            const oe = ae * je.volume * Me,
                              Ke = ee.createGain();
                            Ke.connect(Qe);
                            const ie = ee.currentTime + ne,
                              Ae = new Set;
                            for (const ae of le) {
                              const Qe = re(ee, Ke, je, ae, ie + ae.atMs / 1e3, oe * ae.level, (() => {
                                Ae.delete(Qe), 0 === Ae.size && (Ke.disconnect(), Re())
                              }));
                              Ae.add(Qe)
                            }
                            return () => {
                              const Qe = ee.currentTime;
                              Ke.gain.setTargetAtTime(0, Qe, Ye);
                              for (const ee of Ae) try {
                                ee.stop(Qe + 5 * Ye)
                              } catch {}
                            }
                          }

                          function Ke(ee, Qe) {
                            var je;
                            const ae = le.Howler.ctx,
                              Re = le.Howler.masterGain;
                            if (!ae || !Re || !Me.d.get("soundOnFromAd")) return () => {};
                            const ne = le.Howler;
                            return null === (je = ne._autoResume) || void 0 === je || je.call(ne), oe(ae, Re, ee, Qe, Me.d.get("soundVolume"), (() => {
                              var ee;
                              null === (ee = ne._autoSuspend) || void 0 === ee || ee.call(ne)
                            }))
                          }
                        }, 6871: (ee, Qe, je) => {
                          je.d(Qe, {
                            c: () => ne,
                            e: () => Me,
                            h: () => Ye,
                            j: () => Re,
                            n: () => ae
                          });
                          var le = je(6865);
                          const Me = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            ae = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Re = `${le.m} lists every page of the Bloxd Code API docs.`;

                          function ne(ee, Qe) {
                            return `${ee.url}${encodeURIComponent(Qe.toWellFormed())}`
                          }

                          function Ye(ee) {
                            const Qe = ne(Me, ee);
                            return Qe.length <= 3e4 ? {
                              url: Qe,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Me.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6876: (ee, Qe, je) => {
                          function le(ee) {
                            return `#${[0,1,2].map((Qe=>Math.round(Math.min(255,Math.max(0,ee[Qe]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Me(ee) {
                            return [parseInt(ee.slice(1, 3), 16), parseInt(ee.slice(3, 5), 16), parseInt(ee.slice(5, 7), 16)]
                          }
                          je.d(Qe, {
                            c: () => Me,
                            g: () => le
                          })
                        }, 6908: (ee, Qe, je) => {
                          je.r(Qe), je.d(Qe, {
                            Howl: () => Me.Howl,
                            Howler: () => Me.Howler,
                            howlerOutput: () => Ye,
                            howlerResumed: () => he,
                            musicOutput: () => ce,
                            readyAudioContext: () => Fe,
                            resumeHowler: () => Se,
                            whenAudioOutput: () => Ne
                          });
                          var le, Me = je(6913),
                            ae = je(5582),
                            Re = je(6332);
                          const ne = Me.Howler,
                            Ye = ne;

                          function re() {
                            var ee, Qe;
                            if (ne.ctx || !ne.usingWebAudio || "undefined" === typeof AudioContext || !(0, Re.l)()) return;
                            const je = navigator.audioSession;
                            let le;
                            "auto" === (null === je || void 0 === je ? void 0 : je.type) && (je.type = "ambient");
                            try {
                              le = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Me = le.createGain();
                            Me.gain.setValueAtTime(ne._muted ? 0 : null !== (ee = ne._volume) && void 0 !== ee ? ee : 1, le.currentTime), Me.connect(le.destination), ne.ctx = le, ne.masterGain = Me, null === (Qe = ne._setup) || void 0 === Qe || Qe.call(ne)
                          }
                          ne._mobileUnloaded = !0;
                          const oe = ne.volume.bind(Me.Howler);
                          ne.volume = function() {
                            return re(), oe(...arguments)
                          };
                          const Ke = ne.mute.bind(Me.Howler);
                          ne.mute = ee => (re(), Ke(ee));
                          const ie = Me.Howl.prototype,
                            Ae = ie.init;
                          ie.init = function(ee) {
                            return re(), Ae.call(this, ee)
                          };
                          let we = [];
                          const fe = ne._setup;

                          function Ne(ee) {
                            ne.ctx && ne.masterGain ? ee() : we.push(ee)
                          }

                          function Pe() {
                            for (; ne._html5AudioPool.length < ne.html5PoolSize;) {
                              const ee = new Audio;
                              ee._unlocked = !0, ne._releaseHtml5Audio(ee)
                            }
                            for (const Qe of ne._howls)
                              if (!Qe._webAudio)
                                for (const je of Qe._getSoundIds()) {
                                  var ee;
                                  const le = null === (ee = Qe._soundById(je)) || void 0 === ee ? void 0 : ee._node;
                                  le && !le._unlocked && (le._unlocked = !0, le.load())
                                }
                          }
                          ne._setup = function() {
                            if (null === fe || void 0 === fe || fe.call(this), ne.ctx && ne.masterGain && we.length > 0) {
                              const Qe = we;
                              we = [];
                              for (const je of Qe) try {
                                je()
                              } catch (ee) {
                                console.error("Audio output waiter failed", ee)
                              }
                            }
                          }, (0, Re.l)() && (ne._unlockAudio = () => {
                            const ee = ne.ctx;
                            if (ne._audioUnlocked || !ee) return;
                            ne.autoUnlock = !1;
                            const Qe = ee.createBuffer(1, 1, 22050);
                            ne._scratchBuffer = Qe;
                            const je = new AbortController;
                            let le = "afterPaint";
                            const Me = () => {
                                var le;
                                if (ne._audioUnlocked) return;
                                null === (le = ne._autoResume) || void 0 === le || le.call(ne);
                                const Me = ee.createBufferSource();
                                Me.buffer = Qe, Me.connect(ee.destination), Me.start(0), ee.resume().catch((() => {})), Me.onended = () => {
                                  Me.disconnect(0), ne._audioUnlocked = !0, je.abort();
                                  for (const ee of ne._howls) ee._emit("unlock")
                                }
                              },
                              Ye = () => {
                                Pe(), Me()
                              },
                              re = Qe => {
                                if (Pe(), "inTap" === le) {
                                  if ("running" === ee.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Me()
                                } else "afterPaint" === le && (le = "queued", (0, ae.b)(Qe.timeStamp, (() => {
                                  le = "inTap", Me()
                                })))
                              };
                            for (const ae of ["touchstart", "touchend"]) document.addEventListener(ae, Ye, {
                              capture: !0,
                              signal: je.signal
                            });
                            for (const ae of Re.e) document.addEventListener(ae, re, {
                              capture: !0,
                              signal: je.signal
                            })
                          });
                          let me = 0;
                          const pe = null === (le = ne._autoSuspend) || void 0 === le ? void 0 : le.bind(Me.Howler);

                          function ce() {
                            Fe();
                            const {
                              ctx: ee,
                              masterGain: Qe
                            } = ne;
                            return ee && Qe ? {
                              ctx: ee,
                              destination: Qe,
                              holdAwake: ee => {
                                var Qe, je;
                                (me += ee ? 1 : -1, ee) ? null === (Qe = ne._autoResume) || void 0 === Qe || Qe.call(ne): null === (je = ne._autoSuspend) || void 0 === je || je.call(ne)
                              },
                              sleep: () => {
                                var Qe;
                                if (me > 0 || "suspending" === ne.state || "running" !== ee.state) return;
                                ve(), null === (Qe = ne._autoSuspend) || void 0 === Qe || Qe.call(ne);
                                const je = ne._suspendTimer;
                                if (null === je || void 0 === je) return;
                                clearTimeout(je), ne._suspendTimer = null, ne.state = "suspending";
                                const le = () => {
                                  var ee, Qe;
                                  (ne.state = "suspended", ne._resumeAfterSuspend) && (delete ne._resumeAfterSuspend, null === (ee = ne._autoResume) || void 0 === ee || ee.call(ne), null === (Qe = ne._autoSuspend) || void 0 === Qe || Qe.call(ne))
                                };
                                ee.suspend().then(le, le)
                              },
                              wake: Se
                            } : null
                          }

                          function ve() {
                            ne._suspendTimer && (clearTimeout(ne._suspendTimer), ne._suspendTimer = null)
                          }

                          function Se() {
                            const ee = ne.ctx;
                            if (ee && "running" !== ee.state) {
                              if ("suspending" === ne.state) return ne._resumeAfterSuspend = !0, void ee.resume().catch((() => {}));
                              ve(), ee.resume().then(Ge, (() => {}))
                            }
                          }

                          function he() {
                            "suspending" !== ne.state ? Ge() : ne._resumeAfterSuspend = !0
                          }

                          function Ge() {
                            var ee;
                            ne.state = "running";
                            for (const Qe of ne._howls) Qe._emit("resume");
                            null === (ee = ne._autoSuspend) || void 0 === ee || ee.call(ne)
                          }

                          function Fe() {
                            var ee;
                            (ne.volume(), ne.ctx && ne.autoUnlock) && (null === (ee = ne._unlockAudio) || void 0 === ee || ee.call(ne))
                          }
                          pe && (ne._autoSuspend = () => me > 0 ? Me.Howler : pe())
                        }, 6805: (ee, Qe, je) => {
                          je.d(Qe, {
                            e: () => le,
                            i: () => Re,
                            j: () => Ne,
                            k: () => fe,
                            l: () => ne,
                            n: () => Me,
                            q: () => ae,
                            t: () => we,
                            w: () => Ae,
                            x: () => ie
                          });
                          const le = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function Me(ee) {
                            try {
                              return decodeURIComponent(ee.slice(1))
                            } catch {
                              return ee.slice(1)
                            }
                          }

                          function ae(ee) {
                            return ee.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Re = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${le.source}`, "g");

                          function ne(ee, Qe) {
                            return 2 === ee.length ? Qe.replace(/^ (.*) $/, "$1") : Qe
                          }

                          function Ye(ee) {
                            return "" === ee.trim()
                          }

                          function re(ee) {
                            const Qe = [];
                            for (const je of ee.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Qe.length > 0 && Qe[Qe.length - 1].endsWith("\\") ? Qe[Qe.length - 1] += `|${je}` : Qe.push(je);
                            return Qe.map((ee => ee.trim().replaceAll("\\|", "|")))
                          }
                          const oe = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Ke(ee) {
                            const Qe = [],
                              je = [{
                                indent: -1,
                                items: Qe
                              }];
                            let le = null;
                            for (const Me of ee) {
                              const ee = Me.match(oe);
                              if (!ee) {
                                le && (le.text += ` ${Me.trim()}`);
                                continue
                              }
                              const Qe = ee[1].replace(/\t/g, "  ").length;
                              for (; Qe <= je[je.length - 1].indent;) je.pop();
                              le = {
                                text: ee[3].trim(),
                                children: []
                              }, je[je.length - 1].items.push(le), je.push({
                                indent: Qe,
                                items: le.children
                              })
                            }
                            return Qe
                          }

                          function ie(ee) {
                            const Qe = ee.replace(/\r\n/g, "\n").split("\n"),
                              je = [];
                            let le = 0;
                            for (; le < Qe.length;) {
                              const ee = Qe[le];
                              if (Ye(ee)) {
                                le++;
                                continue
                              }
                              const Me = ee.match(/^\s*```\s*(\w*)\s*$/);
                              if (Me) {
                                const ee = [];
                                for (le++; le < Qe.length && !/^\s*```\s*$/.test(Qe[le]);) ee.push(Qe[le]), le++;
                                le++, je.push({
                                  kind: "code",
                                  lang: Me[1] || "text",
                                  code: ee.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Re = ee.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Re) {
                                const ee = Re[2].trim();
                                je.push({
                                  kind: "heading",
                                  level: Re[1].length,
                                  text: ee,
                                  anchor: ae(ee)
                                }), le++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ee)) {
                                je.push({
                                  kind: "rule"
                                }), le++;
                                continue
                              }
                              if (ee.trim().startsWith("|") && le + 1 < Qe.length && /^\s*\|[\s:|-]+\|\s*$/.test(Qe[le + 1])) {
                                const Me = re(ee),
                                  ae = [];
                                for (le += 2; le < Qe.length && Qe[le].trim().startsWith("|");) ae.push(re(Qe[le])), le++;
                                je.push({
                                  kind: "table",
                                  header: Me,
                                  rows: ae
                                });
                                continue
                              }
                              if (ee.startsWith(">")) {
                                const ee = [];
                                for (; le < Qe.length && Qe[le].startsWith(">");) ee.push(Qe[le].replace(/^>\s?/, "")), le++;
                                je.push({
                                  kind: "quote",
                                  blocks: ie(ee.join("\n"))
                                });
                                continue
                              }
                              if (oe.test(ee)) {
                                const Me = [],
                                  ae = /^\s*\d+\./.test(ee);
                                for (; le < Qe.length && !Ye(Qe[le]) && (oe.test(Qe[le]) || /^\s+\S/.test(Qe[le]));) Me.push(Qe[le]), le++;
                                je.push({
                                  kind: "list",
                                  ordered: ae,
                                  items: Ke(Me)
                                });
                                continue
                              }
                              const ne = [];
                              for (; le < Qe.length && !Ye(Qe[le]) && !/^\s*```/.test(Qe[le]) && !/^#{1,6}\s/.test(Qe[le]) && !Qe[le].startsWith(">") && !oe.test(Qe[le]) && (!Qe[le].trim().startsWith("|") || 0 !== ne.length);) ne.push(Qe[le].trim()), le++;
                              0 === ne.length && (ne.push(Qe[le].trim()), le++), je.push({
                                kind: "paragraph",
                                text: ne.join(" ")
                              })
                            }
                            return je
                          }

                          function Ae(ee) {
                            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const je = ie(ee);
                            let le = "";
                            const Me = [],
                              ae = [],
                              Re = new Map;
                            for (const re of je) {
                              if ("heading" === re.kind) {
                                var ne;
                                const ee = (null !== (ne = Re.get(re.anchor)) && void 0 !== ne ? ne : 0) + 1;
                                Re.set(re.anchor, ee), ee > 1 && (re.anchor = `${re.anchor}-${ee}`)
                              }
                              if ("heading" === re.kind && 1 === re.level && !le) {
                                le = re.text;
                                continue
                              }
                              if ("heading" === re.kind && re.level <= Qe) {
                                ae.push({
                                  heading: re,
                                  blocks: []
                                });
                                continue
                              }
                              const ee = ae.at(-1);
                              ee ? ee.blocks.push(re) : Me.push(re)
                            }
                            const Ye = ee => {
                              for (;
                                "rule" === (null === (Qe = ee.at(-1)) || void 0 === Qe ? void 0 : Qe.kind);) {
                                var Qe;
                                ee.pop()
                              }
                            };
                            Ye(Me);
                            for (const re of ae) Ye(re.blocks);
                            return {
                              title: le,
                              intro: Me,
                              sections: ae
                            }
                          }

                          function we(ee) {
                            return [{
                              heading: null,
                              blocks: ee.intro
                            }, ...ee.sections.map((ee => ({
                              heading: ee.heading,
                              blocks: ee.blocks
                            })))]
                          }

                          function fe(ee) {
                            return ee.flatMap((ee => "code" === ee.kind ? [ee] : "quote" === ee.kind ? fe(ee.blocks) : []))
                          }

                          function Ne(ee) {
                            switch (ee.kind) {
                              case "heading":
                              case "paragraph":
                                return ee.text;
                              case "code":
                                return ee.code;
                              case "table":
                                return [ee.header, ...ee.rows].map((ee => ee.join(" "))).join(" ");
                              case "list": {
                                const Qe = ee => ee.map((ee => `${ee.text} ${Qe(ee.children)}`)).join(" ");
                                return Qe(ee.items)
                              }
                              case "quote":
                                return ee.blocks.map(Ne).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6865: (ee, Qe, je) => {
                          je.d(Qe, {
                            A: () => Ae,
                            d: () => Me,
                            h: () => Ye,
                            i: () => ae,
                            m: () => Re,
                            p: () => ne,
                            r: () => Ne,
                            t: () => oe,
                            x: () => Ke,
                            y: () => fe
                          });
                          var le = je(775);
                          const Me = 24e3,
                            ae = "/docs/llms.txt",
                            Re = `${le.d}${ae}`,
                            ne = "/llms.txt",
                            Ye = "/docs/llms-full.txt";

                          function re(ee) {
                            return ee || "index"
                          }

                          function oe(ee) {
                            return `/docs/${re(ee)}.md`
                          }

                          function Ke(ee, Qe) {
                            return `/docs/${re(ee)}/${Qe+1}.md`
                          }
                          const ie = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function Ae(ee) {
                            const Qe = ie.exec(ee);
                            return null === Qe ? null : {
                              name: Qe[1],
                              part: void 0 === Qe[2] ? null : Number(Qe[2])
                            }
                          }
                          const we = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function fe(ee) {
                            const Qe = we.exec(ee);
                            if (null === Qe) return null;
                            const [, je = "", le] = Qe;
                            return void 0 === le ? oe(je) : Ke(je, Number(le) - 1)
                          }

                          function Ne(ee) {
                            return `/docsHtml/${re(ee)}.html`
                          }
                        }, 6916: (ee, Qe, je) => {
                          function le(ee) {
                            return {
                              notAfter: ee
                            }
                          }
                          je.d(Qe, {
                            e: () => Ye,
                            g: () => re,
                            k: () => ne,
                            o: () => le,
                            s: () => Me,
                            t: () => ae,
                            v: () => Re,
                            x: () => oe,
                            z: () => Ke
                          });
                          const Me = le("\\w$."),
                            ae = le("\\w.,");

                          function Re(ee) {
                            return Qe => Ye(Qe, ee)
                          }

                          function ne(ee) {
                            return Qe => !ee.test(Qe.input.slice(0, Qe.index))
                          }

                          function Ye(ee, Qe) {
                            return ee.index > 0 && new RegExp(`[${Qe}]`).test(ee.input[ee.index - 1])
                          }

                          function re(ee, Qe, je) {
                            return function(ee) {
                              return void 0 !== ee && "function" !== typeof ee
                            }(je) ? function(ee, Qe, je) {
                              const le = Qe.flags.replace(/[gy]/g, ""),
                                Me = new RegExp(`[^${je}](?:${Qe.source})`, `${le}g`),
                                ae = [],
                                Re = je => {
                                  const le = je.index + je[0].length;
                                  return ("" === je[0] ? ie(ee, Qe, le) : le) - 1
                                },
                                ne = new RegExp(`(?:${Qe.source})`, `${le}y`).exec(ee);
                              if (ne) {
                                if (ae.push(ne), !Qe.global) return ae;
                                Me.lastIndex = Re(ne)
                              }
                              for (let Ye = Me.exec(ee); Ye; Ye = Me.exec(ee)) {
                                const je = ie(ee, Qe, Ye.index) - Ye.index;
                                if (Ye[0] = Ye[0].slice(je), Ye.index += je, ae.push(Ye), !Qe.global) break;
                                Me.lastIndex = Re(Ye)
                              }
                              return ae
                            }(ee, Qe, je.notAfter) : function(ee, Qe, je) {
                              const le = new RegExp(Qe.source, `${Qe.flags.replace(/[gy]/g,"")}g`),
                                Me = [];
                              for (let ae = le.exec(ee); ae; ae = le.exec(ee))
                                if (!je || je(ae)) {
                                  if (Me.push(ae), !Qe.global) break;
                                  "" === ae[0] && (le.lastIndex = ie(ee, Qe, le.lastIndex))
                                } else le.lastIndex = ie(ee, Qe, ae.index);
                              return Me
                            }(ee, Qe, je)
                          }

                          function oe(ee, Qe, je, le) {
                            let Me = "",
                              ae = 0;
                            for (const Re of re(ee, Qe, je)) Me += ee.slice(ae, Re.index) + le(Re), ae = Re.index + Re[0].length;
                            return Me + ee.slice(ae)
                          }

                          function Ke(ee, Qe, je) {
                            const le = [];
                            let Me = 0;
                            for (const ae of re(ee, Qe, je)) le.push(ee.slice(Me, ae.index)), Me = ae.index + ae[0].length;
                            return [...le, ee.slice(Me)]
                          }

                          function ie(ee, Qe, je) {
                            var le;
                            return je + (Qe.unicode && (null !== (le = ee.codePointAt(je)) && void 0 !== le ? le : 0) > 65535 ? 2 : 1)
                          }
                        }, 6896: (ee, Qe, je) => {
                          je.d(Qe, {
                            e: () => Me,
                            f: () => le,
                            j: () => ae,
                            k: () => Ye,
                            n: () => Re
                          });
                          const le = ["sine", "triangle", "square", "sawtooth"],
                            Me = 55,
                            ae = {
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

                          function Re(ee) {
                            return "string" !== typeof ee ? ee : Object.hasOwn(ae, ee) ? ae[ee] : null
                          }

                          function ne(ee, Qe, je) {
                            return Math.min(je, Math.max(Qe, ee))
                          }

                          function Ye(ee) {
                            const Qe = ne(ee.durationMs, 10, 500),
                              je = ne(ee.attackMs, 0, Qe),
                              {
                                intonation: Me
                              } = ee;
                            return {
                              waveform: le.includes(ee.waveform) ? ee.waveform : "sine",
                              pitchHz: ne(ee.pitchHz, 20, 4e3),
                              glideSemitones: ne(ee.glideSemitones, -24, 24),
                              durationMs: Qe,
                              attackMs: je,
                              releaseMs: ne(ee.releaseMs, 0, Qe - je),
                              lowpassHz: null === ee.lowpassHz ? null : ne(ee.lowpassHz, 20, 2e4),
                              volume: ne(ee.volume, 0, 2),
                              intonation: {
                                variationSemitones: ne(Me.variationSemitones, 0, 6),
                                declineSemitones: ne(Me.declineSemitones, 0, 12),
                                questionRiseSemitones: ne(Me.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: ne(Me.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: ne(ee.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const ee in modules) Object.freeze(modules[ee]);