export const id = 106;
export const ids = [106, 122];
export const modules = {
    6861: (bb, Lb, Qb) => {
      Qb.d(Lb, {
        c: () => kb,
        d: () => ib
      });
      var Yb = Qb(1385),
        Vb = Qb.n(Yb),
        Hb = Qb(73),
        Sb = Qb(1477),
        rb = Qb(6864),
        fb = Qb(2367),
        mb = Qb(3813),
        Ab = Qb(6870),
        Fb = Qb(1569);
      const wb = new WeakMap;
      let Xb = 0;

      function Gb(bb) {
        let Lb = wb.get(bb);
        return void 0 === Lb && (Lb = Xb++, wb.set(bb, Lb)), Lb
      }

      function Tb(bb) {
        let {
          piece: Lb
        } = bb;
        return "space" === Lb.kind ? (0, Fb.jsx)(Fb.Fragment, {
          children: Lb.text
        }) : (0, Fb.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${Lb.delayMs}ms`
          },
          children: (0, Fb.jsx)(rb.e, {
            text: "icon" === Lb.kind ? `[[${Lb.icon}]]` : Lb.text
          })
        })
      }

      function kb(bb) {
        let {
          display: Lb
        } = bb;
        const {
          selectedLanguage: Qb
        } = (0, Sb.F)(), Yb = (0, Hb.useMemo)((() => (0, Ab.e)((0, Ab.h)(Lb).plan.pieces)), [Lb, Qb.code]);
        return (0, Fb.jsxs)("div", {
          className: Vb()("Dialogue", {
            DialogueAnimateIn: !1 !== Lb.animateIn
          }),
          children: [Lb.speakerName && (0, Fb.jsx)(fb.d, {
            text: Lb.speakerName,
            className: "DialogueSpeaker"
          }), (0, Fb.jsx)("p", {
            className: "DialogueLine",
            children: Yb.map(((bb, Lb) => 1 === bb.length && "space" === bb[0].kind ? bb[0].text : (0, Fb.jsx)("span", {
              className: "DialogueGlue",
              children: bb.map(((bb, Lb) => (0, Fb.jsx)(Tb, {
                piece: bb
              }, Lb)))
            }, Lb)))
          })]
        })
      }
      const ib = (0, Hb.memo)((function() {
        const bb = (0, mb.j)("dialogue");
        return (0, Fb.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: bb && (0, Fb.jsx)(kb, {
            display: bb
          }, Gb(bb))
        })
      }))
    },
    6736: (bb, Lb, Qb) => {
        Qb.r(Lb), Qb.d(Lb, {
          default: () => RH
        });
        var Yb = Qb(73),
          Vb = Qb(1385),
          Hb = Qb.n(Vb),
          Sb = Qb(1896),
          rb = Qb(1905),
          fb = Qb(23),
          mb = Qb(90),
          Ab = Qb(6742),
          Fb = Qb(6751),
          wb = Qb(6756),
          Xb = Qb(5872),
          Gb = Qb(1569);
        const Tb = "/textures/docs/icons";

        function kb(bb) {
          let {
            name: Lb,
            isTinted: Qb,
            className: Yb,
            style: Vb
          } = bb;
          const Sb = `${Tb}/${Lb}.png`;
          return Qb ? (0, Gb.jsxs)("span", {
            className: Hb()("DocsPixelIcon", "Tinted", Yb),
            "aria-hidden": "true",
            style: Vb,
            children: [(0, Gb.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Sb}")`,
                WebkitMaskImage: `url("${Sb}")`
              }
            }), (0, Gb.jsx)("img", {
              src: Sb,
              alt: ""
            })]
          }) : (0, Gb.jsx)("img", {
            className: Hb()("DocsPixelIcon", Yb),
            src: Sb,
            alt: "",
            "aria-hidden": "true",
            style: Vb
          })
        }
        const ib = 1500;

        function ab() {
          const [bb, Lb] = (0, Yb.useState)(null);
          (0, Yb.useEffect)((() => {
            if (null === bb) return;
            const Qb = setTimeout((() => {
              Lb(null)
            }), ib);
            return () => {
              clearTimeout(Qb)
            }
          }), [bb]);
          return [bb, bb => {
            (0, Xb.c)(bb).then((() => {
              Lb({
                text: bb,
                failed: !1
              })
            }), (Qb => {
              console.error("Could not copy to the clipboard", Qb), Lb({
                text: bb,
                failed: !0
              })
            }))
          }]
        }

        function lb(bb) {
          let {
            text: Lb,
            label: Qb,
            className: Yb
          } = bb;
          const [Vb, Sb] = ab(), rb = !1 === (null === Vb || void 0 === Vb ? void 0 : Vb.failed);
          return (0, Gb.jsxs)("button", {
            type: "button",
            className: Hb()("DocsCopyButton", Yb, {
              Copied: rb
            }),
            title: "Copy to clipboard",
            "aria-label": Qb ? void 0 : `Copy ${Lb}`,
            onClick: bb => {
              bb.stopPropagation(), Sb(Lb)
            },
            children: [(0, Gb.jsx)(kb, {
              name: rb ? "check" : "copy"
            }), Qb && (0, Gb.jsx)("span", {
              children: rb ? "Copied" : null !== Vb && void 0 !== Vb && Vb.failed ? "Copy failed" : Qb
            })]
          })
        }
        Ab.e.registerLanguage("javascript", Fb.c), Ab.e.registerLanguage("typescript", wb.b);
        const Nb = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          sb = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          xb = 24;

        function zb(bb) {
          let {
            code: Lb,
            lang: Qb,
            compact: Vb = !1
          } = bb;
          const Sb = (0, Yb.useMemo)((() => function(bb, Lb) {
              const Qb = Nb[Lb];
              return Qb ? Ab.e.highlight(bb, {
                language: Qb
              }).value : bb.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Lb, Qb)), [Lb, Qb]),
            rb = Lb.split("\n").length,
            fb = !Vb && rb > xb + 6,
            [mb, Fb] = (0, Yb.useState)(!1),
            wb = Nb[Qb];
          return (0, Gb.jsxs)("div", {
            className: Hb()("DocsCodeBlock", {
              Compact: Vb,
              Collapsed: fb && !mb
            }),
            children: [!Vb && (0, Gb.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Gb.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: wb ? sb[wb] : "Text"
              }), (0, Gb.jsx)(lb, {
                text: Lb,
                label: "Copy"
              })]
            }), (0, Gb.jsx)("pre", {
              children: (0, Gb.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Sb
                }
              })
            }), fb && (0, Gb.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": mb,
              onClick: () => {
                Fb(!mb)
              },
              children: [(0, Gb.jsx)(kb, {
                name: mb ? "chevron-up" : "chevron-down"
              }), mb ? "Show less" : `Show all ${rb} lines`]
            })]
          })
        }
        var Pb = Qb(6780);
        var gb = Qb(6758);
        const Jb = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function eb(bb) {
          const Lb = new Map;
          let Qb, Yb = [],
            Vb = !1;
          const Hb = () => {
            Qb && Lb.set(Qb.name, Qb.lines.join("\n").trimEnd())
          };
          for (const Sb of bb.split("\n")) {
            const bb = Sb.match(Jb);
            Vb || Sb.startsWith("/*") ? (Vb || (Hb(), Qb = void 0), Yb.push(Sb), Vb = !Sb.includes("*/")) : bb ? (Hb(), Qb = {
              name: bb[1],
              lines: [...Yb, Sb]
            }, Yb = []) : Qb && (Sb.startsWith(" ") || Sb.startsWith("\t") || /^[}\])|]/.test(Sb)) ? Qb.lines.push(Sb) : Qb && "" !== Sb.trim() && (Hb(), Qb = void 0)
          }
          return Hb(), Lb
        }

        function Kb(bb) {
          return "methods" === bb || "callbacks" === bb || "settings" === bb
        }
        const pb = {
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
              setterSnippet: (bb, Lb) => `api.setClientOption(playerId, "${bb}", ${Lb})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (bb, Lb) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${bb}", ${Lb})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (bb, Lb) => `api.setMobSetting(mobId, "${bb}", ${Lb})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (bb, Lb) => `api.setVehicleSetting(vehicleId, "${bb}", ${Lb})`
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
          Mb = {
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

        function ob(bb) {
          return bb.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function jb(bb) {
          let Lb = !1;
          return bb.split("\n").map((bb => (bb.startsWith("```") && (Lb = !Lb), !Lb && /^#{3,} /.test(bb) ? bb.slice(1) : bb))).join("\n")
        }

        function Ib(bb) {
          return "readme" === bb ? "getting-started" : ob(bb)
        }
        const Eb = "## Glossary of Referenced Types";
        const Ob = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...gb.d.flatMap((bb => {
            const Lb = {
              id: bb.id,
              slug: Ib(bb.id),
              title: bb.title,
              markdown: bb.content,
              ...pb[bb.id]
            };
            if ("readme" === bb.id) return function(bb) {
              const Lb = bb.markdown.indexOf(Eb),
                Qb = bb.markdown.indexOf("\n```", Lb),
                Yb = bb.markdown.indexOf("\n```", Qb + 1);
              if (-1 === Lb || -1 === Qb || -1 === Yb) throw new Error(`Getting started has no "${Eb}" section with a code block`);
              const Vb = bb.markdown.slice(Lb + 31, Qb).trim(),
                Hb = [...eb(bb.markdown.slice(bb.markdown.indexOf("\n", Qb + 1) + 1, Yb))].map((bb => {
                  let [Lb, Qb] = bb;
                  return `## ${Lb}\n\n\`\`\`ts\n${Qb}\n\`\`\`\n`
                })),
                Sb = bb.markdown.slice(bb.markdown.indexOf("\n", Yb + 1) + 1);
              return [{
                ...bb,
                markdown: `${bb.markdown.slice(0,Lb)}${Sb}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Vb}\n\n${Hb.join("\n")}`
              }]
            }(Lb);
            if ("howTo" === bb.id) {
              const {
                parent: bb,
                guides: Qb
              } = function(bb) {
                const [Lb, ...Qb] = bb.markdown.split(/^(?=## )/m), Yb = [Lb], Vb = [];
                for (const Sb of Qb) {
                  var Hb;
                  const Lb = Sb.indexOf("\n"),
                    Qb = Sb.slice(3, Lb).trim(),
                    rb = Sb.slice(Lb + 1);
                  if (!rb.includes("```")) {
                    Yb.push(Sb);
                    continue
                  }
                  const fb = null !== (Hb = Mb[Qb]) && void 0 !== Hb ? Hb : {
                    icon: "lightbulb",
                    summary: `How to use ${Qb.toLowerCase()} in World Code.`
                  };
                  Vb.push({
                    id: `${bb.id}${Qb.split(/[^A-Za-z0-9]+/).map((bb=>bb.charAt(0).toUpperCase()+bb.slice(1))).join("")}`,
                    slug: `${bb.slug}-${ob(Qb)}`,
                    title: Qb,
                    layout: "article",
                    sourceAnchor: (0, Pb.v)(Qb),
                    markdown: `# ${Qb}\n\n${jb(rb)}`,
                    ...fb
                  })
                }
                return {
                  parent: {
                    ...bb,
                    markdown: Yb.join(""),
                    childPageIds: Vb.map((bb => bb.id))
                  },
                  guides: Vb
                }
              }(Lb);
              return [bb, ...Qb]
            }
            return [Lb]
          }))],
          Bb = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Ob.filter((bb => void 0 !== bb.sourceAnchor)).map((bb => bb.id))]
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

        function hb(bb) {
          return Ob.find((Lb => Lb.id === bb))
        }
        const tb = new Map;

        function Cb(bb) {
          let Lb = tb.get(bb.id);
          return Lb || (Lb = (0, Pb.z)(bb.markdown, "changelog" === bb.layout ? 3 : 2), tb.set(bb.id, Lb)), Lb
        }

        function qb(bb, Lb) {
          return Cb(bb).sections.some((bb => bb.heading.anchor === Lb || bb.blocks.some((bb => "heading" === bb.kind && bb.anchor === Lb))))
        }

        function ub(bb) {
          const [Lb, ...Qb] = bb.replace(/^#/, "").split("-"), Yb = Ob.find((bb => bb.id === Lb));
          if (!Yb) return null;
          const Vb = Qb.length > 0 ? (0, Pb.v)(Qb.join("-")) : "";
          for (const Sb of null !== (Hb = Yb.childPageIds) && void 0 !== Hb ? Hb : []) {
            var Hb;
            const bb = hb(Sb);
            if (bb.sourceAnchor === Vb) return {
              page: bb,
              anchor: ""
            };
            if (qb(bb, Vb)) return {
              page: bb,
              anchor: Vb
            }
          }
          return {
            page: Yb,
            anchor: Vb
          }
        }
        const cb = {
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

        function yb(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Yb = Lb.slug ? `${bb}/${Lb.slug}` : bb;
          return Qb ? `${Yb}#${Qb}` : Yb
        }
        var Wb = Qb(6786);
        const Db = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Ub = new Set(["GameApi", "Console", "_TypeOf"]),
          Zb = 4;

        function nb(bb) {
          let Lb = bb.length;
          for (; Lb > 0 && "" === bb[Lb - 1].trim();) Lb--;
          return bb.slice(0, Lb)
        }

        function vb(bb) {
          var Lb;
          const Qb = nb(bb);
          if (null === (Lb = Qb.at(-1)) || void 0 === Lb || !Lb.trimEnd().endsWith("*/")) return {
            lines: Qb,
            doc: ""
          };
          const Yb = Qb.findLastIndex((bb => bb.startsWith("/**")));
          return -1 === Yb ? {
            lines: Qb,
            doc: ""
          } : {
            lines: nb(Qb.slice(0, Yb)),
            doc: Qb.slice(Yb).join("\n")
          }
        }

        function Rb(bb) {
          var Lb;
          const Qb = bb.split("\n"),
            Yb = Qb.flatMap(((bb, Lb) => Db.test(bb) ? [Lb] : []));
          let Vb = vb(Qb.slice(0, null !== (Lb = Yb[0]) && void 0 !== Lb ? Lb : Qb.length)).doc;
          return Yb.map(((bb, Lb) => {
            var Hb;
            const Sb = vb(Qb.slice(bb, null !== (Hb = Yb[Lb + 1]) && void 0 !== Hb ? Hb : Qb.length)),
              rb = {
                name: Qb[bb].match(Db)[1],
                doc: Vb,
                lines: Sb.lines
              };
            return Vb = Sb.doc, rb
          }))
        }

        function db(bb) {
          var Lb;
          const Qb = bb.match(/^readonly \[([\s\S]*)\]$/);
          return Qb ? null !== (Lb = Qb[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Lb ? Lb : [] : null
        }

        function bL(bb) {
          if (!bb.startsWith("{") || !bb.endsWith("}")) return null;
          const Lb = {
              keys: [],
              values: []
            },
            Qb = bb => {
              const Qb = bb.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Qb && (Lb.keys.push(Qb[1].startsWith('"') ? Qb[1] : `"${Qb[1]}"`), Lb.values.push(Qb[2].trim()))
            };
          let Yb = 0,
            Vb = "";
          for (const Hb of bb.slice(1, -1)) "{[(".includes(Hb) ? Yb++ : "}])".includes(Hb) && Yb--, ";" === Hb && 0 === Yb ? (Qb(Vb), Vb = "") : Vb += Hb;
          return Qb(Vb), Lb
        }

        function LL(bb) {
          return bb.length > Zb ? `\n\t| ${bb.join("\n\t| ")}` : bb.join(" | ")
        }

        function QL(bb, Lb) {
          const Qb = function(bb, Lb) {
            return bb.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((bb, Qb) => {
              var Yb;
              const Vb = null === (Yb = Lb.get(Qb)) || void 0 === Yb ? void 0 : Yb.object;
              return Vb ? LL(Vb.values) : bb
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((bb, Qb) => {
              var Yb, Vb;
              const Hb = null === (Yb = Lb.get(Qb)) || void 0 === Yb || null === (Vb = Yb.object) || void 0 === Vb ? void 0 : Vb.values.map(db);
              return null !== Hb && void 0 !== Hb && Hb.every((bb => null !== bb)) ? LL([...new Set(Hb.flat())]) : bb
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((bb, Qb) => {
              var Yb;
              const Vb = null === (Yb = Lb.get(Qb)) || void 0 === Yb ? void 0 : Yb.members;
              return Vb ? LL(Vb) : bb
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((bb, Qb) => {
              var Yb;
              const Vb = null === (Yb = Lb.get(Qb)) || void 0 === Yb ? void 0 : Yb.object;
              return Vb ? LL(Vb.keys) : bb
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((bb, Qb) => {
              var Yb, Vb;
              return null !== (Yb = null === (Vb = Lb.get(Qb)) || void 0 === Vb ? void 0 : Vb.text) && void 0 !== Yb ? Yb : bb
            }))
          }(bb.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Lb);
          return [bb.doc, Qb].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function YL(bb) {
          const Lb = Rb(bb),
            Qb = function(bb) {
              const Lb = new Map,
                Qb = bb.find((bb => "_TypeOf" === bb.name));
              let Yb = null;
              const Vb = () => {
                if (Yb) {
                  const bb = Yb.lines.join("\n");
                  Lb.set(Yb.name, {
                    text: bb,
                    members: db(bb),
                    object: bL(bb)
                  })
                }
              };
              for (const Hb of Qb.lines.slice(1, -1)) {
                const bb = Hb.match(/^\t([\w$]+): (.+)$/);
                bb ? (Vb(), Yb = {
                  name: bb[1],
                  lines: [bb[2]]
                }) : Yb && Yb.lines.push(Hb.replace(/^\t/, ""))
              }
              return Vb(), Lb
            }(Lb),
            Yb = new Map;
          for (const Vb of Lb) Ub.has(Vb.name) || Yb.has(Vb.name) || Yb.set(Vb.name, QL(Vb, Qb));
          return Yb
        }
        let VL, HL, SL;

        function rL() {
          return HL ??= function(bb) {
            const Lb = Rb(bb).find((bb => "GameApi" === bb.name)),
              Qb = new Map,
              Yb = Lb.lines;
            for (let Hb = 0; Hb < Yb.length; Hb++) {
              var Vb;
              if (!Yb[Hb].trimStart().startsWith("/**")) continue;
              const bb = Hb;
              for (; Hb < Yb.length && !Yb[Hb].includes("*/");) Hb++;
              const Lb = null === (Vb = Yb[Hb + 1]) || void 0 === Vb ? void 0 : Vb.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Lb) continue;
              let Sb = null;
              const rb = [];
              let fb = "description",
                mb = !1;
              for (const Qb of Yb.slice(bb, Hb + 1).join("\n").split("\n").map((bb => bb.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const bb = Qb.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                bb ? (Sb = bb[1].trim(), fb = "deprecation") : Qb.startsWith("@") ? (fb = "otherTag", mb = !0) : "" === Qb.trim() ? mb || (fb = "description", rb.push(Qb)) : "deprecation" !== fb || /^[A-Z]/.test(Qb.trim()) ? "otherTag" !== fb && (fb = "description", rb.push(Qb)) : Sb = `${Sb} ${Qb.trim()}`.trim()
              }
              Qb.set(Lb[1], {
                deprecation: Sb,
                description: rb.join("\n").trim()
              })
            }
            return Qb
          }(Wb.default), HL
        }

        function fL() {
          if (!SL) {
            SL = new Map;
            for (const bb of Ob) {
              const Lb = (0, Pb.x)(Cb(bb)).flatMap((bb => bb.blocks));
              for (const bb of (0, Pb.l)(Lb))
                if ("ts" === bb.lang || "typescript" === bb.lang)
                  for (const [Lb, Qb] of eb(bb.code)) SL.set(Lb, Qb)
            }
            for (const [bb, Lb] of(VL ??= YL(Wb.default), VL)) SL.has(bb) || SL.set(bb, Lb)
          }
          return SL
        }
        const mL = {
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
        let AL;

        function FL() {
          if (!AL) {
            AL = new Map;
            for (const bb of Ob)
              if (Kb(bb.layout))
                for (const Lb of Cb(bb).sections) AL.has(Lb.heading.text) || AL.set(Lb.heading.text, {
                  pageId: bb.id,
                  anchor: Lb.heading.anchor
                })
          }
          return AL
        }

        function wL(bb) {
          const Lb = bb.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Lb ? FL().get(Lb[1]) : void 0
        }
        var XL = Qb(1560);
        const GL = (0, Yb.createContext)("/docs"),
          TL = (0, Yb.createContext)(null),
          kL = (0, Yb.createContext)(!1),
          iL = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function aL(bb) {
          const Lb = bb.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Lb ? Lb[1] : null
        }

        function lL(bb) {
          let {
            colour: Lb
          } = bb;
          return (0, Gb.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Lb
            },
            "aria-hidden": "true"
          })
        }

        function NL(bb) {
          const Lb = [];
          let Qb = 0;
          for (const Yb of bb.matchAll(iL)) Lb.push(bb.slice(Qb, Yb.index), (0, Gb.jsx)(lL, {
            colour: Yb[0]
          }), Yb[0]), Qb = Yb.index + Yb[0].length;
          return Lb.push(bb.slice(Qb)), Lb
        }

        function sL(bb) {
          let {
            href: Lb,
            children: Qb
          } = bb;
          const Vb = (0, Yb.useContext)(GL);
          if (Lb.startsWith("#")) {
            const bb = ub(Lb);
            if (bb) return (0, Gb.jsx)(Sb.c, {
              to: yb(Vb, bb.page, bb.anchor),
              children: (0, Gb.jsx)(kL.Provider, {
                value: !0,
                children: Qb
              })
            })
          }
          return (0, Gb.jsx)("a", {
            href: Lb,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Gb.jsx)(kL.Provider, {
              value: !0,
              children: Qb
            })
          })
        }

        function xL(bb) {
          let {
            code: Lb
          } = bb;
          const Qb = (0, Yb.useContext)(GL);
          if ((0, Yb.useContext)(kL)) return (0, Gb.jsx)("code", {
            className: "DocsInlineCode",
            children: Lb
          });
          if (fL().has(Lb)) return (0, Gb.jsx)(JL, {
            type: Lb
          });
          const Vb = wL(Lb);
          if (Vb) return (0, Gb.jsx)(Sb.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: yb(Qb, hb(Vb.pageId), Vb.anchor),
            children: Lb
          });
          const Hb = aL(Lb);
          return (0, Gb.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Hb && (0, Gb.jsx)(lL, {
              colour: Hb
            }), Lb]
          })
        }

        function zL(bb) {
          let {
            text: Lb
          } = bb;
          const Qb = [];
          let Vb = 0;
          for (const Yb of Lb.matchAll(Pb.g)) {
            Yb.index > Vb && Qb.push(...NL(Lb.slice(Vb, Yb.index)));
            const [, bb, Hb, Sb, rb, fb] = Yb;
            bb ? Qb.push((0, Gb.jsx)(xL, {
              code: (0, Pb.o)(bb, Hb)
            })) : Sb ? Qb.push((0, Gb.jsx)("strong", {
              children: (0, Gb.jsx)(zL, {
                text: Sb
              })
            })) : Qb.push((0, Gb.jsx)(sL, {
              href: fb,
              children: (0, Gb.jsx)(zL, {
                text: rb
              })
            })), Vb = Yb.index + Yb[0].length
          }
          return Vb < Lb.length && Qb.push(...NL(Lb.slice(Vb))), (0, Gb.jsx)(Gb.Fragment, {
            children: Qb.map(((bb, Lb) => (0, Gb.jsx)(Yb.Fragment, {
              children: bb
            }, Lb)))
          })
        }
        const PL = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          gL = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function JL(bb) {
          let {
            type: Lb
          } = bb;
          const Qb = fL(),
            Vb = [];
          for (const Yb of Lb.trim().matchAll(PL)) {
            const [bb, Lb, Hb, Sb, rb] = Yb;
            Lb ? Vb.push((0, Gb.jsx)("span", {
              className: "DocsTypeString",
              children: bb
            })) : Hb && Qb.has(Hb) ? Vb.push((0, Gb.jsx)(ML, {
              name: Hb,
              definition: Qb.get(Hb)
            })) : Hb ? Vb.push((0, Gb.jsx)("span", {
              className: gL.has(Hb) ? "DocsTypeKeyword" : "DocsTypeName",
              children: bb
            })) : Sb ? Vb.push((0, Gb.jsx)("span", {
              className: "DocsTypeNumber",
              children: bb
            })) : rb ? Vb.push(" ") : Vb.push((0, Gb.jsx)("span", {
              className: "DocsTypePunctuation",
              children: bb
            }))
          }
          return (0, Gb.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Vb.map(((bb, Lb) => (0, Gb.jsx)(Yb.Fragment, {
              children: bb
            }, Lb)))
          })
        }
        const eL = 480,
          KL = 6;
        let pL = 0;

        function ML(bb) {
          let {
            name: Lb,
            definition: Qb
          } = bb;
          const Vb = (0, Yb.useContext)(GL),
            Hb = mL[Lb],
            rb = (0, Yb.useRef)(null),
            fb = (0, Yb.useRef)(null),
            Ab = (0, Yb.useRef)(null),
            [Fb, wb] = (0, Yb.useState)(!1),
            [Xb, Tb] = (0, Yb.useState)(null),
            ib = (0, Yb.useRef)(),
            ab = (0, Yb.useContext)(TL),
            [lb] = (0, Yb.useState)((() => "DocsTypePopover-" + pL++)),
            Nb = () => {
              clearTimeout(ib.current), wb(!0)
            },
            sb = () => {
              clearTimeout(ib.current), ib.current = setTimeout((() => {
                wb(!1)
              }), 120)
            };
          return (0, Yb.useEffect)((() => {
            if (!Fb) return;
            const bb = bb => {
              if ("Escape" === bb.key) {
                var Lb, Qb;
                if (null !== (Lb = fb.current) && void 0 !== Lb && Lb.contains(document.activeElement)) null === (Qb = rb.current) || void 0 === Qb || Qb.focus();
                wb(!1)
              }
            };
            return document.addEventListener("keydown", bb), () => {
              document.removeEventListener("keydown", bb)
            }
          }), [Fb]), (0, Yb.useEffect)((() => () => {
            clearTimeout(ib.current)
          }), []), (0, Yb.useLayoutEffect)((() => {
            if (!Fb || !rb.current || !fb.current) return void Tb(null);
            const bb = rb.current.getBoundingClientRect(),
              Lb = fb.current.offsetHeight,
              Qb = Math.min(eL, window.innerWidth - 32),
              Yb = Math.min(Math.max(16, bb.left), window.innerWidth - Qb - 16),
              Vb = bb.bottom + KL + Lb < window.innerHeight;
            Tb({
              left: Yb,
              top: Vb ? bb.bottom + KL : Math.max(16, bb.top - KL - Lb)
            })
          }), [Fb]), (0, Gb.jsxs)(Gb.Fragment, {
            children: [(0, Gb.jsx)("button", {
              type: "button",
              ref: rb,
              className: "DocsTypeLink",
              "aria-expanded": Fb,
              "aria-describedby": Fb ? lb : void 0,
              onMouseEnter: Nb,
              onMouseLeave: sb,
              onFocus: Nb,
              onBlur: sb,
              onKeyDown: bb => {
                "Tab" === bb.key && !bb.shiftKey && Ab.current && (bb.preventDefault(), Ab.current.focus())
              },
              onClick: Nb,
              children: Lb
            }), Fb && (0, mb.createPortal)((0, Gb.jsxs)("span", {
              ref: fb,
              id: lb,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Xb ? {
                left: Xb.left,
                top: Xb.top,
                maxWidth: eL
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Nb,
              onMouseLeave: sb,
              onFocus: Nb,
              onBlur: sb,
              children: [(0, Gb.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Gb.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Lb
                }), Hb && (0, Gb.jsxs)(Sb.c, {
                  ref: Ab,
                  className: "DocsTypePopoverLink",
                  to: yb(Vb, hb(Hb)),
                  onClick: () => {
                    wb(!1)
                  },
                  onKeyDown: bb => {
                    if ("Tab" === bb.key) {
                      var Lb;
                      if (bb.preventDefault(), bb.shiftKey || !rb.current || ! function(bb, Lb) {
                          const Qb = [...document.querySelectorAll(XL.c)],
                            Yb = Qb.slice(Qb.indexOf(bb) + 1).find((bb => bb.getClientRects().length > 0 && !(null !== Lb && void 0 !== Lb && Lb.contains(bb))));
                          return null === Yb || void 0 === Yb || Yb.focus(), void 0 !== Yb
                        }(rb.current, fb.current)) null === (Lb = rb.current) || void 0 === Lb || Lb.focus();
                      bb.shiftKey || wb(!1)
                    }
                  },
                  children: [hb(Hb).title, (0, Gb.jsx)(kb, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Gb.jsx)(zb, {
                lang: "ts",
                code: Qb,
                compact: !0
              })]
            }), null !== ab && void 0 !== ab ? ab : document.body)]
          })
        }
        var oL = Qb(901),
          jL = Qb(6793),
          IL = Qb(6796),
          EL = Qb(6799);
        const OL = {
          progressBar: {
            YQ: 30,
            VQ: .075,
            SQ: 5,
            rQ: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            fQ: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            AQ: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            FQ: !0,
            scale: 3,
            rotation: 15,
            wQ: !1
          },
          gravityBar: {
            YQ: 30,
            TQ: .25,
            kQ: 3,
            iQ: .8,
            gravity: 1,
            aQ: 1.5,
            lQ: 8,
            NQ: 4,
            rQ: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            xQ: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            gQ: 5,
            JQ: 1200,
            eQ: .15,
            KQ: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var BL = Qb(430),
          hL = Qb(2395);

        function tL(bb) {
          return bb.startsWith("fa-")
        }
        const CL = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          qL = {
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

        function uL(bb) {
          return "string" === typeof bb ? "text" : "entityName" in bb || "translationKey" in bb ? "other" : (0, BL.zb)(bb) ? "progressBar" : (0, BL.yb)(bb) ? "keyBinding" : "icon" in bb ? "icon" : "str" in bb && "string" === typeof bb.str ? "text" : "other"
        }
        const cL = [{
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
          yL = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...cL],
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
                options: hL.k
              },
              isRequired: !0
            }, ...cL],
            other: []
          };

        function WL(bb) {
          return "string" === typeof bb ? {
            str: bb
          } : bb
        }

        function DL(bb, Lb) {
          let Qb = WL(bb);
          for (const Yb of Lb) Qb = Qb && "object" === typeof Qb ? Qb[Yb] : void 0;
          return Qb
        }

        function UL(bb, Lb, Qb) {
          const Yb = (bb, Vb) => {
            var Hb;
            const Sb = Lb[Vb],
              rb = {
                ...bb
              };
            if (Vb === Lb.length - 1) return void 0 === Qb ? delete rb[Sb] : rb[Sb] = Qb, rb;
            const fb = Yb(null !== (Hb = bb[Sb]) && void 0 !== Hb ? Hb : {}, Vb + 1);
            return 0 === Object.keys(fb).length ? delete rb[Sb] : rb[Sb] = fb, rb
          };
          return function(bb) {
            const Lb = Object.keys(bb);
            return "string" === typeof bb.str && 1 === Lb.length ? bb.str : bb
          }(Yb(WL(bb), 0))
        }

        function ZL(bb, Lb) {
          const Qb = uL(bb),
            Yb = yL[Qb].find((bb => bb.path.join(".") === Lb.join("."))),
            Vb = null !== Yb && void 0 !== Yb && Yb.isRequired && "other" !== Qb ? DL(qL[Qb], Lb) : void 0;
          return UL(bb, Lb, Vb)
        }

        function nL(bb) {
          switch (uL(bb)) {
            case "text":
              return String(DL(bb, ["str"]));
            case "icon":
              return String(DL(bb, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(DL(bb,["progress"])))}%`;
            case "keyBinding":
              return String(DL(bb, ["action"]));
            case "other":
              return JSON.stringify(bb)
          }
        }
        const vL = /^[A-Za-z_$][\w$]*$/;

        function RL(bb) {
          if (Array.isArray(bb)) return `[${bb.map(RL).join(", ")}]`;
          if (bb && "object" === typeof bb) {
            const Lb = Object.entries(bb).map((bb => {
              let [Lb, Qb] = bb;
              return `${vL.test(Lb)?Lb:JSON.stringify(Lb)}: ${RL(Qb)}`
            }));
            return 0 === Lb.length ? "{}" : `{ ${Lb.join(", ")} }`
          }
          return JSON.stringify(bb)
        }

        function dL(bb) {
          const Lb = bb.map(RL),
            Qb = `[${Lb.join(", ")}]`;
          return Qb.length <= 60 ? Qb : `[\n${Lb.map((bb=>`    ${bb},`)).join("\n")}\n]`
        }
        const bQ = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function LQ(bb) {
          let Lb = "";
          for (let Vb = 0; Vb < bb.length; Vb++) {
            const Hb = bb[Vb];
            if ("\\" === Hb) {
              var Qb;
              const Yb = null !== (Qb = bb[Vb + 1]) && void 0 !== Qb ? Qb : "";
              Lb += "'" === Yb ? "'" : Hb + Yb, Vb++
            } else if ('"' === Hb) Lb += '\\"';
            else {
              var Yb;
              Lb += null !== (Yb = bQ[Hb]) && void 0 !== Yb ? Yb : Hb
            }
          }
          return `"${Lb}"`
        }

        function QQ(bb) {
          if ("string" === typeof bb) return !0;
          if (!bb || "object" !== typeof bb || Array.isArray(bb)) return !1;
          const Lb = bb;
          return "ProgressBar" === Lb.type ? "number" === typeof Lb.progress : "StyledKeyBinding" === Lb.type ? hL.k.includes(Lb.action) : "string" === typeof Lb.icon || "string" === typeof Lb.str || "string" === typeof Lb.entityName || "string" === typeof Lb.translationKey
        }

        function YQ(bb) {
          let Lb;
          try {
            Lb = function(bb) {
              let Lb = "",
                Qb = "",
                Yb = 0;
              const Vb = () => {
                Lb += Qb.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Qb = ""
              };
              for (; Yb < bb.length;) {
                const Hb = bb.slice(Yb).search(/["'`]|\/\//);
                if (-1 === Hb) {
                  Qb += bb.slice(Yb);
                  break
                }
                Qb += bb.slice(Yb, Yb + Hb);
                const Sb = Yb + Hb,
                  rb = bb[Sb];
                if ("/" === rb) {
                  const Lb = bb.indexOf("\n", Sb);
                  Yb = -1 === Lb ? bb.length : Lb;
                  continue
                }
                if (Vb(), "`" === rb) throw new Error("Use quotes rather than template strings.");
                let fb = Sb + 1;
                for (; fb < bb.length && bb[fb] !== rb;) fb += "\\" === bb[fb] ? 2 : 1;
                if (fb >= bb.length) throw new Error("A string is missing its closing quote.");
                const mb = bb.slice(Sb + 1, fb);
                Lb += LQ(mb), Yb = fb + 1
              }
              return Vb(), JSON.parse(Lb)
            }(bb.trim())
          } catch (Yb) {
            return {
              parts: null,
              error: Yb instanceof SyntaxError ? "This isn't a valid array yet." : Yb.message
            }
          }
          if (!Array.isArray(Lb)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Qb = Lb.findIndex((bb => !QQ(bb)));
          return -1 !== Qb ? {
            parts: null,
            error: `Part ${Qb+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Lb,
            error: null
          }
        }
        const VQ = 1 / oL.f.clientTicksPerSecond,
          HQ = 700,
          SQ = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          rQ = {
            progressBar: OL.progressBar.fQ,
            timedClick: OL.timedClick.icon,
            gravityBar: OL.gravityBar.icon,
            precisionBar: OL.precisionBar.icon,
            rhythmClick: OL.rhythmClick.icon
          };

        function fQ(bb) {
          let {
            type: Lb
          } = bb;
          const [Qb, Vb] = (0, Yb.useState)("ready"), [Sb, rb] = (0, Yb.useState)(1), [fb, mb] = (0, Yb.useState)(!0), Ab = (0, Yb.useRef)(null), Fb = (0, Yb.useRef)(null), wb = (0, Yb.useRef)(null), Xb = (0, Yb.useRef)(new Set), Tb = (0, Yb.useRef)(!1), ib = rQ[Lb], ab = (0, Yb.useMemo)((() => ({
            getState: () => {
              var bb, Lb;
              return null !== (bb = null === (Lb = wb.current) || void 0 === Lb ? void 0 : Lb.getState()) && void 0 !== bb ? bb : SQ
            },
            onFrame: bb => (Xb.current.add(bb), () => {
              Xb.current.delete(bb)
            })
          })), []);
          (0, Yb.useEffect)((() => {
            const bb = Ab.current,
              Lb = Fb.current;
            if (!bb || !Lb) return;
            const Qb = new ResizeObserver((() => {
              rb(bb.clientWidth / Math.max(1, Lb.offsetWidth))
            }));
            return Qb.observe(bb), () => {
              Qb.disconnect()
            }
          }), []), (0, Yb.useEffect)((() => {
            var bb;
            if ("playing" !== Qb) return;
            let Yb = !1;
            const Hb = new EL.e[Lb](OL[Lb], (bb => {
              Yb = !0, mb(!1), Vb(bb ? "succeeded" : "failed")
            }), (() => {}));
            wb.current = Hb;
            let Sb = 0,
              rb = performance.now(),
              fb = requestAnimationFrame((function bb(Lb) {
                for (Sb += Math.min(.25, (Lb - rb) / 1e3), rb = Lb; Sb >= VQ && !Yb;) Sb -= VQ, Hb.handleTick(VQ);
                for (const Qb of Xb.current) Qb();
                Yb || (fb = requestAnimationFrame(bb))
              }));
            return null === (bb = Ab.current) || void 0 === bb || bb.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(fb), Hb.tearDown(), wb.current = null, Tb.current = !1
            }
          }), [Qb, Lb]), (0, Yb.useEffect)((() => {
            if (fb) return;
            const bb = setTimeout((() => {
              mb(!0)
            }), HQ);
            return () => {
              clearTimeout(bb)
            }
          }), [fb]);
          const lb = bb => {
            var Lb;
            "playing" === Qb && Tb.current !== bb && (Tb.current = bb, null === (Lb = wb.current) || void 0 === Lb || Lb.handleMouseInput(bb))
          };
          return (0, Gb.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Gb.jsxs)("div", {
              ref: Ab,
              className: Hb()("DocsQteStage", {
                Playing: "playing" === Qb
              }),
              tabIndex: "playing" === Qb ? 0 : -1,
              role: "playing" === Qb ? "button" : void 0,
              "aria-label": "playing" === Qb ? `${Lb} quick time event: click or press Space` : void 0,
              onPointerDown: bb => {
                0 === bb.button && lb(!0)
              },
              onPointerUp: () => {
                lb(!1)
              },
              onPointerLeave: () => {
                lb(!1)
              },
              onPointerCancel: () => {
                lb(!1)
              },
              onKeyDown: bb => {
                "playing" !== Qb || " " !== bb.key && "Enter" !== bb.key || (bb.preventDefault(), lb(!0))
              },
              onKeyUp: bb => {
                "playing" !== Qb || " " !== bb.key && "Enter" !== bb.key || lb(!1)
              },
              children: [(0, Gb.jsx)("div", {
                ref: Fb,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Sb})`
                },
                children: "playing" === Qb && (0, Gb.jsx)(IL.c.Provider, {
                  value: ab,
                  children: (0, Gb.jsx)(jL.b, {
                    qte: {
                      type: Lb,
                      parameters: OL[Lb]
                    }
                  })
                })
              }), "playing" !== Qb && (0, Gb.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Qb && (0, Gb.jsxs)("div", {
                  className: Hb()("DocsQteResult", "succeeded" === Qb ? "Succeeded" : "Failed"),
                  children: [(0, Gb.jsx)(kb, {
                    name: "succeeded" === Qb ? "check" : "cross",
                    isTinted: !0
                  }), (0, Gb.jsx)("span", {
                    children: "succeeded" === Qb ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Gb.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !fb,
                  onClick: () => {
                    Vb("playing")
                  },
                  children: [(0, Gb.jsx)(kb, {
                    name: "ready" === Qb ? "play" : "replay"
                  }), (0, Gb.jsx)("span", {
                    children: "ready" === Qb ? `Try ${Lb}` : "Play again"
                  })]
                })]
              })]
            }), ib && !tL(ib) && (0, Gb.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Gb.jsx)("code", {
                children: ib
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function mQ(bb) {
          let {
            level: Lb,
            text: Qb,
            anchor: Yb,
            className: Vb
          } = bb;
          const Sb = `h${Math.min(Lb,6)}`;
          return (0, Gb.jsxs)(Sb, {
                id: Yb,
                className: Hb()("DocsHeading", Vb),
                children: [(0, Gb.jsx)(zL, {
                      text: Qb
                    }), (0, Gb.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Yb}`,
                        "aria-label": `Link to ${Qb.replace(/`/g,"")}`,children:"#"})]})}function AQ(bb){let{items:Lb,ordered:Qb}=bb;const Yb=Qb?"ol":"ul";return(0,Gb.jsx)(Yb,{className:"DocsList",children:Lb.map(((bb,Lb)=>(0,Gb.jsxs)("li",{children:[(0,Gb.jsx)(zL,{text:bb.text}),bb.children.length>0&&(0,Gb.jsx)(AQ,{items:bb.children,ordered:Qb})]},Lb)))})}function FQ(bb){const Lb=bb[0],Qb="paragraph"===(null===Lb||void 0===Lb?void 0:Lb.kind)?Lb.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Qb)?"warning":/^\*\*(tip|prefer)/.test(Qb)?"tip":"note"}function wQ(bb){let{block:Lb}=bb;switch(Lb.kind){case"heading":return(0,Gb.jsx)(mQ,{level:Lb.level,text:Lb.text,anchor:Lb.anchor});case"paragraph":return(0,Gb.jsx)("p",{children:(0,Gb.jsx)(zL,{text:Lb.text})});case"code":{const bb="ts"===Lb.lang?function(bb){const Lb=bb.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Lb&&Object.hasOwn(OL,Lb[1])?Lb[1]:null}(Lb.code):null;return(0,Gb.jsxs)(Gb.Fragment,{children:[(0,Gb.jsx)(zb,{code:Lb.code,lang:Lb.lang}),bb&&(0,Gb.jsx)(fQ,{type:bb})]})}case"table":return(0,Gb.jsx)("div",{className:"DocsTableScroll",children:(0,Gb.jsxs)("table",{className:"DocsTable",children:[(0,Gb.jsx)("thead",{children:(0,Gb.jsx)("tr",{children:Lb.header.map(((bb,Lb)=>(0,Gb.jsx)("th",{children:(0,Gb.jsx)(zL,{text:bb})},Lb)))})}),(0,Gb.jsx)("tbody",{children:Lb.rows.map(((bb,Lb)=>(0,Gb.jsx)("tr",{children:bb.map(((bb,Lb)=>(0,Gb.jsx)("td",{children:(0,Gb.jsx)(zL,{text:bb})},Lb)))},Lb)))})]})});case"list":return(0,Gb.jsx)(AQ,{items:Lb.items,ordered:Lb.ordered});case"quote":return(0,Gb.jsx)("aside",{className:Hb()("DocsCallout",FQ(Lb.blocks)),children:(0,Gb.jsx)(XQ,{blocks:Lb.blocks})});case"rule":return(0,Gb.jsx)("hr",{className:"DocsRule"})}}function XQ(bb){let{blocks:Lb}=bb;return(0,Gb.jsx)(Gb.Fragment,{children:Lb.map(((bb,Lb)=>(0,Gb.jsx)(wQ,{block:bb},Lb)))})}var GQ=Qb(6767),TQ=Qb(6771);function kQ(bb){return"blocks"===bb||"items"===bb}const iQ=new Map;function aQ(bb){let Lb=iQ.get(bb);return Lb||(Lb=function(bb){const Lb={entries:[],legend:[],notes:[],examples:[]};let Qb=!1;for(const Hb of bb.split(/\r?\n/).slice(1)){if(Hb.startsWith("#")){const bb=Hb.replace(/^# ?/,""),Yb=bb.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Yb?Lb.legend.push({code:Yb[1],meaning:Yb[2],usage:Yb[3].trim()}):/^Examples:/.test(bb.trim())?Qb=!0:Qb&&bb.trim()?Lb.examples.push(bb.trim()):bb.trim()&&!/^\s/.test(bb)&&Lb.notes.push(bb.trim());continue}const bb=Hb.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Yb,Vb;bb&&Lb.entries.push({name:bb[1],variants:null!==(Yb=null===(Vb=bb[2])||void 0===Vb?void 0:Vb.split(","))&&void 0!==Yb?Yb:[]})}return Lb}("blocks"===bb?GQ:TQ),iQ.set(bb,Lb)),Lb}function lQ(bb){let{className:Lb,value:Qb,placeholder:Yb,label:Vb,onChange:Hb,count:Sb,children:rb}=bb;return(0,Gb.jsxs)("div",{className:Lb,children:[(0,Gb.jsx)(kb,{name:"magnifying-glass"}),(0,Gb.jsx)("input",{type:"search",value:Qb,placeholder:Yb,"aria-label":Vb,onChange:bb=>{Hb(bb.target.value)}}),rb,Sb&&(0,Gb.jsxs)("span",{className:"DocsFilterCount",children:[Sb.visible," of ",Sb.total]})]})}var NQ=Qb(1729);function sQ(bb){const Lb=bb.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Lb?Lb[2]:null}function xQ(bb){return"paragraph"===bb.kind&&""===bb.text.trim()}function zQ(bb){const Lb={name:bb.heading.text,description:[],params:[],returns:null};let Qb="description";for(const Vb of bb.blocks)if(!xQ(Vb))if("heading"===Vb.kind&&/^Parameters:?$/.test(Vb.text))Qb="params";else if("heading"===Vb.kind&&/^Returns:?$/.test(Vb.text))Qb="returns",Lb.returns={type:"",description:[]};else if("params"!==Qb||"table"!==Vb.kind){if("returns"===Qb&&"paragraph"===Vb.kind&&""===Lb.returns.type){const bb=sQ(Vb.text);if(null!==bb){Lb.returns.type=bb.replaceAll("\\|","|");continue}}"returns"===Qb?Lb.returns.description.push(Vb):Lb.description.push(Vb)}else for(const[bb,Qb,Hb]of Vb.rows){var Yb;Lb.params.push({name:bb,type:null!==(Yb=sQ(Qb))&&void 0!==Yb?Yb:Qb,description:null!==Hb&&void 0!==Hb?Hb:""})}return Lb}const PQ=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function gQ(bb){return bb.filter((bb=>!xQ(bb)))}const JQ=/^[\w][\w .'&!:()-]*$/,eQ=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function KQ(bb){var Lb;if("code"===bb.kind&&"text"===bb.lang){const Lb=bb.code.split("\n").map((bb=>bb.trim())).filter(Boolean);return Lb.length>0&&Lb.every((bb=>JQ.test(bb)))?Lb.map((bb=>({name:bb}))):null}return"paragraph"===bb.kind&&eQ.test(bb.text.trim())?[...bb.text.matchAll(/`([ ^ `]+)` / g)].flatMap((bb => bb[1].split(/,\s*/).map((bb => ({
                              name: bb.trim()
                            }))))): "table" === bb.kind && null !== (Lb = bb.header[0]) && void 0 !== Lb && Lb.startsWith("Song") ? bb.rows.map((bb => {
                              let [Lb, Qb] = bb;
                              return {
                                name: Lb.replace(/`/g, ""),
                                caption: Qb
                              }
                            })) : null
                          }

                          function pQ(bb) {
                            const Lb = [];
                            for (const Qb of bb) {
                              const bb = KQ(Qb),
                                Yb = Lb.at(-1),
                                Vb = "table" === Qb.kind;
                              bb ? "names" === (null === Yb || void 0 === Yb ? void 0 : Yb.kind) && Yb.isSongs === Vb ? Yb.names.push(...bb) : Lb.push({
                                kind: "names",
                                names: bb,
                                isSongs: Vb
                              }) : Lb.push({
                                kind: "block",
                                block: Qb
                              })
                            }
                            return Lb
                          }
                          const MQ = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function oQ(bb, Lb) {
                            return `${MQ[bb]}-${(0,Pb.v)(Lb)}`
                          }
                          const jQ = new WeakMap;

                          function IQ(bb, Lb, Qb) {
                            let Yb = jQ.get(Lb);
                            if (!Yb) {
                              Yb = new Map;
                              const Qb = new Set;
                              for (const Vb of (0, Pb.x)(Lb)) {
                                const Lb = pQ(gQ(Vb.blocks)).map((Lb => {
                                  if ("block" === Lb.kind) return Lb;
                                  return {
                                    kind: "names",
                                    names: Lb.names.map((Lb => {
                                      var Yb, Hb;
                                      const Sb = oQ(bb, Lb.name);
                                      let rb = Sb;
                                      for (let bb = 2; Qb.has(rb); bb++) rb = `${Sb}-${bb}`;
                                      return Qb.add(rb), {
                                        ...Lb,
                                        anchor: rb,
                                        heading: null !== (Yb = null === (Hb = Vb.heading) || void 0 === Hb ? void 0 : Hb.text) && void 0 !== Yb ? Yb : ""
                                      }
                                    })),
                                    isSongs: Lb.isSongs
                                  }
                                }));
                                Yb.set(Vb.blocks, Lb)
                              }
                              jQ.set(Lb, Yb)
                            }
                            const Vb = Yb.get(Qb);
                            if (!Vb) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Vb
                          }
                          const EQ = "/textures/docs/skinPreviews",
                            OQ = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var BQ = Qb(3509),
                            hQ = Qb(3524);

                          function tQ(bb) {
                            return Object.hasOwn(BQ.g, bb) ? BQ.g[bb] : null
                          }
                          const CQ = {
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
                            blendMode: hQ.g.Standard
                          };

                          function qQ(bb, Lb, Qb) {
                            return Lb + (Qb - Lb) * bb()
                          }

                          function uQ(bb, Lb, Qb) {
                            return bb + (Lb - bb) * Qb
                          }

                          function cQ(bb) {
                            return bb.length > 0 && "timeFraction" in bb[0]
                          }

                          function yQ(bb, Lb) {
                            if (0 === bb.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!cQ(bb.colorGradients)) {
                              const Qb = bb.colorGradients,
                                {
                                  color: Yb
                                } = Qb[Math.floor(Lb() * Qb.length) % Qb.length];
                              return [{
                                at: 0,
                                colour: [Yb[0] / 255, Yb[1] / 255, Yb[2] / 255, 1]
                              }]
                            }
                            return [...bb.colorGradients].sort(((bb, Lb) => bb.timeFraction - Lb.timeFraction)).map((bb => {
                              var Qb, Yb, Vb;
                              const Hb = bb.minColor,
                                Sb = null !== (Qb = bb.maxColor) && void 0 !== Qb ? Qb : Hb,
                                rb = Lb(),
                                fb = [uQ(Hb[0], Sb[0], rb) / 255, uQ(Hb[1], Sb[1], rb) / 255, uQ(Hb[2], Sb[2], rb) / 255, uQ(null !== (Yb = Hb[3]) && void 0 !== Yb ? Yb : 1, null !== (Vb = Sb[3]) && void 0 !== Vb ? Vb : 1, rb)];
                              return {
                                at: bb.timeFraction,
                                colour: fb
                              }
                            }))
                          }

                          function WQ(bb, Lb, Qb, Yb) {
                            const Vb = qQ(Yb, bb.minEmitPower, bb.maxEmitPower),
                              Hb = Lb => qQ(Yb, Math.min(bb.dir1[Lb], bb.dir2[Lb]), Math.max(bb.dir1[Lb], bb.dir2[Lb])) * Vb,
                              Sb = [...bb.velocityGradients].sort(((bb, Lb) => bb.timeFraction - Lb.timeFraction)).map((bb => ({
                                at: bb.timeFraction,
                                factor: qQ(Yb, bb.factor, bb.factor2)
                              })));
                            return {
                              pos: [qQ(Yb, Lb[0], Qb[0]), qQ(Yb, Lb[1], Qb[1]), qQ(Yb, Lb[2], Qb[2])],
                              dir: [Hb(0), Hb(1), Hb(2)],
                              age: 0,
                              life: qQ(Yb, bb.minLifeTime, bb.maxLifeTime),
                              size: qQ(Yb, bb.minSize, bb.maxSize),
                              colours: yQ(bb, Yb),
                              velocityFactors: Sb
                            }
                          }

                          function DQ(bb, Lb, Qb, Yb) {
                            if (Lb < bb[0].at) return Qb(Math.min(1, bb.length - 1));
                            for (let Vb = 0; Vb < bb.length - 1; Vb++)
                              if (Lb <= bb[Vb + 1].at) {
                                const Hb = bb[Vb + 1].at - bb[Vb].at;
                                return Yb(Qb(Vb), Qb(Vb + 1), Hb > 0 ? (Lb - bb[Vb].at) / Hb : 1)
                              } return Qb(bb.length - 1)
                          }

                          function UQ(bb) {
                            return DQ(bb.colours, bb.age / bb.life, (Lb => bb.colours[Lb].colour), ((bb, Lb, Qb) => [uQ(bb[0], Lb[0], Qb), uQ(bb[1], Lb[1], Qb), uQ(bb[2], Lb[2], Qb), uQ(bb[3], Lb[3], Qb)]))
                          }

                          function ZQ(bb, Lb, Qb) {
                            if (bb.age += Qb, bb.age >= bb.life) return !1;
                            const Yb = function(bb) {
                              return 0 === bb.velocityFactors.length ? 1 : DQ(bb.velocityFactors, bb.age / bb.life, (Lb => bb.velocityFactors[Lb].factor), uQ)
                            }(bb) * Qb;
                            for (let Hb = 0; Hb < 3; Hb++) {
                              var Vb;
                              bb.pos[Hb] += bb.dir[Hb] * Yb, bb.dir[Hb] += (null !== (Vb = Lb[Hb]) && void 0 !== Vb ? Vb : 0) * Qb
                            }
                            return !0
                          }

                          function nQ(bb) {
                            return String(Math.round(1e6 * bb) / 1e6)
                          }

                          function vQ(bb) {
                            return `[${bb.map(nQ).join(", ")}]`
                          }

                          function RQ(bb, Lb) {
                            const Qb = `${Lb}    `;
                            return `[\n${(cQ(bb)?bb.map((bb=>{const Lb=[`${Qb}    timeFraction: ${nQ(bb.timeFraction)},`,`${Qb}    minColor: ${vQ(bb.minColor)},`];return bb.maxColor&&Lb.push(`${Qb}    maxColor: ${vQ(bb.maxColor)},`),`${Qb}{\n${Lb.join("\n")}\n${Qb}},`})):bb.map((bb=>`
                            $ {
                              Qb
                            } {
                              color: $ {
                                vQ(bb.color)
                              }
                            }, `))).join("\n")}\n${Lb}]`
                          }
                          const dQ = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            bY = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const LY = .6;

                          function QY(bb, Lb) {
                            return `${Lb?"song":"sound"}:${bb}`
                          }
                          let YY = {
                              track: null,
                              volume: LY
                            },
                            VY = null,
                            HY = 0,
                            SY = 0;
                          const rY = new Set;

                          function fY(bb) {
                            YY = {
                              ...YY,
                              ...bb
                            }, rY.forEach((bb => {
                              bb()
                            }))
                          }

                          function mY(bb) {
                            YY.track && fY({
                              track: {
                                ...YY.track,
                                ...bb
                              }
                            })
                          }

                          function AY(bb) {
                            const [Lb, Qb] = (0, Yb.useState)((() => bb(YY))), Vb = (0, Yb.useRef)(bb);
                            return Vb.current = bb, (0, Yb.useEffect)((() => {
                              const bb = () => {
                                Qb((() => Vb.current(YY)))
                              };
                              return rY.add(bb), bb(), () => {
                                rY.delete(bb)
                              }
                            }), []), Lb
                          }

                          function FY() {
                            HY++;
                            const bb = VY;
                            VY = null, null === bb || void 0 === bb || bb.stop()
                          }

                          function wY(bb, Lb) {
                            let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            FY();
                            const Vb = HY,
                              {
                                track: Hb
                              } = YY,
                              Sb = Hb && Hb.name === bb && Hb.isSong === Lb ? Hb.duration : 0;
                            SY = Yb, fY({
                              track: {
                                name: bb,
                                isSong: Lb,
                                status: "loading",
                                duration: Sb
                              }
                            }), Promise.all([Qb.e(285), Qb.e(318)]).then((() => Qb(43969))).then((Qb => {
                              let {
                                playDocsSound: Hb
                              } = Qb;
                              Vb === HY && (VY = Hb(bb, Lb, YY.volume, Yb, {
                                onPlay: bb => {
                                  Vb === HY && mY({
                                    status: "playing",
                                    duration: bb
                                  })
                                },
                                onEnd: bb => {
                                  var Lb, Qb;
                                  Vb === HY && (VY = null, bb ? fY({
                                    track: null
                                  }) : (SY = null !== (Lb = null === (Qb = YY.track) || void 0 === Qb ? void 0 : Qb.duration) && void 0 !== Lb ? Lb : 0, mY({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Lb => {
                              console.error(`Could not play docs sound ${bb}`, Lb), Vb === HY && fY({
                                track: null
                              })
                            }))
                          }

                          function XY() {
                            const {
                              track: bb
                            } = YY;
                            if (!bb) return;
                            if ("playing" === bb.status && VY) return SY = VY.KJ(), VY.pause(), void mY({
                              status: "paused"
                            });
                            if ("loading" === bb.status) return FY(), void mY({
                              status: "paused"
                            });
                            if (VY) return void VY.resume();
                            const Lb = bb.duration > 0 && SY >= bb.duration - .05;
                            wY(bb.name, bb.isSong, Lb ? 0 : SY)
                          }

                          function GY() {
                            var bb;
                            return VY && "playing" === (null === (bb = YY.track) || void 0 === bb ? void 0 : bb.status) ? VY.KJ() : SY
                          }

                          function TY(bb) {
                            var Lb;
                            null === (Lb = VY) || void 0 === Lb || Lb.setVolume(bb), fY({
                              volume: bb
                            })
                          }

                          function kY() {
                            FY(), SY = 0, fY({
                              track: null
                            })
                          }
                          const iY = (0, Yb.createContext)(null);
                          let aY = null;

                          function lY() {
                            const [bb, Lb] = (0, Yb.useState)(null);
                            return (0, Yb.useEffect)((() => {
                              let bb = !1;
                              return aY ??= Promise.all([Qb.e(93), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(95), Qb.e(96), Qb.e(227), Qb.e(39), Qb.e(292)]).then((() => Qb(43966))), aY.then((Qb => {
                                bb || Lb(Qb)
                              }), (bb => {
                                console.error("Could not load the docs gallery's textures", bb), aY = null
                              })), () => {
                                bb = !0
                              }
                            }), []), bb
                          }
                          const NY = 24,
                            sY = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function xY(bb, Lb) {
                            const Qb = "skins" === bb ? function(bb, Lb) {
                              const Qb = OQ.find((Lb => bb.startsWith(Lb.heading)));
                              return Qb ? function(bb, Lb) {
                                return `${bb}-${Lb}`
                              }(Qb.prefix, Lb) : null
                            }(Lb.heading, Lb.name) : null;
                            return null === Qb ? null : `${EQ}/${Qb}.webp`
                          }

                          function zY(bb) {
                            let {
                              kind: Lb,
                              entry: Qb,
                              assets: Vb,
                              renderedUrl: Sb
                            } = bb;
                            const {
                              name: rb
                            } = Qb, [fb, mb] = (0, Yb.useState)(!1);
                            if ("icons" === Lb && tL(rb)) return (0, Gb.jsx)(NQ.b, {
                              className: "DocsTileIcon",
                              name: rb
                            });
                            let Ab = null;
                            var Fb;
                            if ("icons" === Lb) Ab = null !== (Fb = null === Vb || void 0 === Vb ? void 0 : Vb.getIngameIconUrl(rb)) && void 0 !== Fb ? Fb : null;
                            else if ("particles" === Lb) {
                              var wb, Xb, Tb;
                              Ab = null !== (wb = null === Vb || void 0 === Vb ? void 0 : Vb.getParticleTextureUrl(null !== (Xb = null === (Tb = tQ(rb)) || void 0 === Tb ? void 0 : Tb.texture) && void 0 !== Xb ? Xb : rb)) && void 0 !== wb ? wb : null
                            } else "skins" === Lb && (Ab = null !== Sb && void 0 !== Sb ? Sb : sY.test(rb) ? `/textures/charSkins/previews/${rb}_preview.png` : null);
                            return !Ab || fb ? (0, Gb.jsx)(kb, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Lb ? "person" : "image"
                            }) : (0, Gb.jsx)("img", {
                              className: Hb()("DocsTileImage", {
                                Pixelated: "skins" !== Lb
                              }),
                              src: Ab,
                              srcSet: Ab === Sb ? `${Ab} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Ab}`), mb(!0)
                              }
                            })
                          }

                          function PY(bb) {
                            let {
                              entry: Lb,
                              isSong: Qb
                            } = bb;
                            const Yb = AY((bb => {
                                let {
                                  track: Yb
                                } = bb;
                                return (null === Yb || void 0 === Yb ? void 0 : Yb.name) === Lb.name && Yb.isSong === Qb ? Yb.status : null
                              })),
                              Vb = null !== Yb && "paused" !== Yb;
                            return (0, Gb.jsxs)("button", {
                              type: "button",
                              id: Lb.anchor,
                              className: Hb()("DocsSoundTile", {
                                Playing: Vb
                              }),
                              "data-docs-track": QY(Lb.name, Qb),
                              "aria-label": Vb ? `Pause ${Lb.name}` : `Play ${Lb.name}`,
                              onClick: () => {
                                null !== Yb ? XY() : wY(Lb.name, Qb)
                              },
                              children: [(0, Gb.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Gb.jsx)(kb, {
                                  name: Vb ? "pause" : "play"
                                })
                              }), (0, Gb.jsx)("code", {
                                className: "DocsSoundName",
                                children: Lb.name
                              }), Lb.caption && (0, Gb.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Lb.caption
                              })]
                            })
                          }

                          function gY(bb) {
                            let {
                              kind: Lb,
                              names: Qb,
                              isSongs: Vb
                            } = bb;
                            const Sb = lY(),
                              [rb, fb] = ab(),
                              mb = !1 === (null === rb || void 0 === rb ? void 0 : rb.failed) ? rb.text : null,
                              Ab = (0, Yb.useContext)(iY),
                              [Fb, wb] = (0, Yb.useState)(""),
                              Xb = Fb.trim().toLowerCase(),
                              Tb = Xb ? Qb.filter((bb => bb.name.toLowerCase().includes(Xb))) : Qb;
                            return (0, Gb.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Qb.length > NY && (0, Gb.jsx)(lQ, {
                                className: "DocsGalleryFilter",
                                value: Fb,
                                placeholder: `Filter ${Qb.length} names\u2026`,
                                label: "Filter names",
                                onChange: wb,
                                count: Xb ? {
                                  visible: Tb.length,
                                  total: Qb.length
                                } : null
                              }), (0, Gb.jsx)("div", {
                                className: Hb()("DocsGalleryGrid", `Kind-${Lb}`, {
                                  Songs: Vb
                                }),
                                children: Tb.map((bb => {
                                  if ("sounds" === Lb) return (0, Gb.jsx)(PY, {
                                    entry: bb,
                                    isSong: Vb
                                  }, bb.anchor);
                                  if (Ab && "particles" === Lb && tQ(bb.name)) return (0, Gb.jsxs)("button", {
                                    type: "button",
                                    id: bb.anchor,
                                    className: Hb()("DocsTile Previewable", {
                                      Copied: mb === bb.name
                                    }),
                                    title: `Play "${bb.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Ab(bb.name), fb(bb.name)
                                    },
                                    children: [(0, Gb.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Gb.jsx)(zY, {
                                        kind: Lb,
                                        entry: bb,
                                        assets: Sb,
                                        renderedUrl: null
                                      }), (0, Gb.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Gb.jsx)(kb, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Gb.jsx)("span", {
                                      className: "DocsTileName",
                                      children: mb === bb.name ? "Copied!" : bb.name
                                    })]
                                  }, bb.anchor);
                                  const Qb = xY(Lb, bb);
                                  return (0, Gb.jsxs)("button", {
                                    type: "button",
                                    id: bb.anchor,
                                    className: Hb()("DocsTile", {
                                      Copied: mb === bb.name
                                    }),
                                    title: `Copy "${bb.name}"`,
                                    onClick: () => {
                                      fb(bb.name)
                                    },
                                    children: [(0, Gb.jsx)("span", {
                                      className: Hb()("DocsTilePreview", {
                                        Rendered: null !== Qb
                                      }),
                                      children: (0, Gb.jsx)(zY, {
                                        kind: Lb,
                                        entry: bb,
                                        assets: Sb,
                                        renderedUrl: Qb
                                      })
                                    }), (0, Gb.jsx)("span", {
                                      className: "DocsTileName",
                                      children: mb === bb.name ? "Copied!" : bb.name
                                    })]
                                  }, bb.anchor)
                                }))
                              })]
                            })
                          }

                          function JY(bb) {
                            let {
                              kind: Lb,
                              content: Qb,
                              blocks: Yb
                            } = bb;
                            return (0, Gb.jsx)(Gb.Fragment, {
                              children: IQ(Lb, Qb, Yb).map(((bb, Qb) => "block" === bb.kind ? (0, Gb.jsx)(wQ, {
                                block: bb.block
                              }, Qb) : (0, Gb.jsx)(gY, {
                                kind: Lb,
                                names: bb.names,
                                isSongs: bb.isSongs
                              }, Qb)))
                            })
                          }
                          const eY = [{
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

                          function KY(bb) {
                            let {
                              cards: Lb = eY,
                              label: Qb = "Start here"
                            } = bb;
                            const Vb = (0, Yb.useContext)(GL);
                            return (0, Gb.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Qb,
                              children: Lb.map((bb => {
                                let {
                                  pageId: Lb,
                                  countNoun: Qb
                                } = bb;
                                const Yb = hb(Lb);
                                return (0, Gb.jsxs)(Sb.c, {
                                  to: yb(Vb, Yb),
                                  className: "DocsLandingCard",
                                  children: [(0, Gb.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Gb.jsx)(kb, {
                                      name: Yb.icon
                                    })
                                  }), (0, Gb.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Yb.title
                                  }), (0, Gb.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Yb.summary
                                  }), Qb && (0, Gb.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Cb(Yb).sections.length, " ", Qb]
                                  })]
                                }, Lb)
                              }))
                            })
                          }
                          const pY = 240;

                          function MY(bb) {
                            let {
                              faces: Lb
                            } = bb;
                            return (0, Gb.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Gb.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Lb.top}")`
                                }
                              }), (0, Gb.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Lb.left}")`
                                }
                              }), (0, Gb.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Lb.right}")`
                                }
                              })]
                            })
                          }

                          function oY(bb) {
                            let {
                              src: Lb
                            } = bb;
                            const [Qb, Vb] = (0, Yb.useState)(!1);
                            return Qb ? null : (0, Gb.jsx)("img", {
                              src: Lb,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Lb}`), Vb(!0)
                              }
                            })
                          }

                          function jY(bb) {
                            let {
                              kind: Lb
                            } = bb;
                            const Qb = aQ(Lb),
                              Vb = lY(),
                              Sb = (0, rb.v)(),
                              [fb, mb] = (0, Yb.useState)(""),
                              [Ab, Fb] = (0, Yb.useState)(null),
                              [wb, Xb] = (0, Yb.useState)(pY),
                              [Tb, ib] = (0, Yb.useState)(null),
                              ab = (0, Yb.useRef)(null),
                              Nb = fb.trim().toLowerCase();
                            (0, Yb.useEffect)((() => {
                              const bb = (0, Pb.s)(Sb.hash),
                                Yb = Qb.entries.find((Qb => oQ(Lb, Qb.name) === bb));
                              if (Yb) ab.current = Yb.name, mb(Yb.name), Fb(null), ib(Yb.name);
                              else if (null !== ab.current) {
                                const bb = ab.current;
                                ab.current = null, mb((Lb => Lb === bb ? "" : Lb)), ib(null)
                              }
                            }), [Qb, Lb, Sb.hash, Sb.key]), (0, Yb.useEffect)((() => {
                              var bb;
                              null !== Tb && (null === (bb = document.getElementById(oQ(Lb, Tb))) || void 0 === bb || bb.scrollIntoView({
                                block: "center"
                              }))
                            }), [Lb, Tb]);
                            const sb = Qb.entries.filter((bb => (!Nb || bb.name.toLowerCase().includes(Nb)) && (!Ab || bb.variants.includes(Ab))));
                            return (0, Gb.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Qb.notes.length > 0 && (0, Gb.jsx)("div", {
                                className: "DocsProse",
                                children: Qb.notes.map((bb => (0, Gb.jsx)("p", {
                                  children: bb
                                }, bb)))
                              }), Qb.legend.length > 0 && (0, Gb.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Gb.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Gb.jsx)("thead", {
                                    children: (0, Gb.jsxs)("tr", {
                                      children: [(0, Gb.jsx)("th", {
                                        children: "Code"
                                      }), (0, Gb.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Gb.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Gb.jsx)("tbody", {
                                    children: Qb.legend.map((bb => (0, Gb.jsxs)("tr", {
                                      children: [(0, Gb.jsx)("td", {
                                        children: (0, Gb.jsx)("button", {
                                          type: "button",
                                          className: Hb()("DocsVariantChip", {
                                            Active: Ab === bb.code
                                          }),
                                          "aria-pressed": Ab === bb.code,
                                          title: `Show only ${Lb} with ${bb.meaning} variants`,
                                          onClick: () => {
                                            Fb(Ab === bb.code ? null : bb.code)
                                          },
                                          children: bb.code
                                        })
                                      }), (0, Gb.jsx)("td", {
                                        children: bb.meaning
                                      }), (0, Gb.jsx)("td", {
                                        children: (0, Gb.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: bb.usage
                                        })
                                      })]
                                    }, bb.code)))
                                  })]
                                })
                              }), Qb.examples.length > 0 && (0, Gb.jsx)(zb, {
                                lang: "text",
                                code: Qb.examples.join("\n")
                              }), (0, Gb.jsx)(lQ, {
                                className: "DocsFilterBar",
                                value: fb,
                                placeholder: `Search ${Qb.entries.length} ${Lb}\u2026`,
                                label: `Search ${Lb}`,
                                onChange: bb => {
                                  mb(bb), Xb(pY)
                                },
                                count: Nb || Ab ? {
                                  visible: sb.length,
                                  total: Qb.entries.length
                                } : null,
                                children: Ab && (0, Gb.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Fb(null)
                                  },
                                  children: [Ab, " ", (0, Gb.jsx)(kb, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Gb.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: sb.slice(0, wb).map((bb => {
                                  const Qb = "blocks" === Lb ? null === Vb || void 0 === Vb ? void 0 : Vb.getBlockFaces(bb.name) : null,
                                    Yb = Vb && !Qb ? Vb.getItemTextureUrl(bb.name) : null;
                                  return (0, Gb.jsxs)("div", {
                                    id: oQ(Lb, bb.name),
                                    className: Hb()("DocsCatalogueTile", {
                                      Linked: bb.name === Tb
                                    }),
                                    children: [(0, Gb.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Qb && (0, Gb.jsx)(MY, {
                                        faces: Qb
                                      }), Yb && (0, Gb.jsx)(oY, {
                                        src: Yb
                                      })]
                                    }), (0, Gb.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: bb.name
                                    }), bb.variants.length > 0 && (0, Gb.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: bb.variants.map((bb => (0, Gb.jsx)("span", {
                                        children: bb
                                      }, bb)))
                                    }), (0, Gb.jsx)(lb, {
                                      text: bb.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, bb.name)
                                }))
                              }), sb.length > wb && (0, Gb.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Xb(sb.length)
                                },
                                children: ["Show all ", sb.length]
                              }), 0 === sb.length && (0, Gb.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Lb, " match."]
                              })]
                            })
                          }
                          var IY = Qb(6841),
                            EY = Qb(782);
                          const OY = .95 * IY.e;

                          function BY(bb) {
                            return /^\s*```/.test(bb)
                          }

                          function hY(bb, Lb) {
                            const Qb = [
                              []
                            ];
                            let Yb = !1;
                            for (const Vb of bb.split("\n")) !Yb && Lb(Vb) && Qb.at(-1).length > 0 && Qb.push([]), BY(Vb) && (Yb = !Yb), Qb.at(-1).push(Vb);
                            return Qb.map((bb => bb.join("\n").trim())).filter(Boolean)
                          }

                          function tY(bb, Lb) {
                            const Qb = `${"#".repeat(Lb)} `,
                              Yb = [];
                            let Vb = !1;
                            for (const Hb of bb.split("\n")) BY(Hb) ? Vb = !Vb : !Vb && Hb.startsWith(Qb) && Yb.push(Hb.slice(Qb.length).trim());
                            return Yb
                          }

                          function CY(bb) {
                            return bb.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class qY {
                            constructor(bb, Lb) {
                              this.origin = Lb, this.pages = void 0, this.partPaths = new Map;
                              const Qb = bb.map((bb => {
                                const Lb = Lb => this.resolveLinks(bb, Lb).length,
                                  Qb = function(bb, Lb) {
                                    const Qb = bb.map((bb => Lb(bb.markdown) + 2)),
                                      Yb = Qb.reduce(((bb, Lb) => bb + Lb), 0),
                                      Vb = Yb / Math.ceil(Yb / OY),
                                      Hb = [];
                                    let Sb = 0;
                                    return bb.forEach(((bb, Lb) => {
                                      const Yb = Qb[Lb];
                                      (0 === Hb.length || Sb + Yb > OY || Sb + Yb / 2 > Vb) && (Hb.push([]), Sb = 0), Hb.at(-1).push(bb), Sb += Yb
                                    })), Hb
                                  }(function(bb, Lb) {
                                    return hY(bb, (bb => bb.startsWith("## "))).flatMap((bb => {
                                      var Qb;
                                      const Yb = null !== (Qb = tY(bb, 2)[0]) && void 0 !== Qb ? Qb : "";
                                      if (Lb(bb) <= OY) return [{
                                        markdown: bb,
                                        section: Yb
                                      }];
                                      let Vb = !1,
                                        Hb = "";
                                      return hY(bb, (bb => {
                                        const Lb = Vb && "" !== bb.trim();
                                        return Vb = "" === bb.trim(), Lb
                                      })).map((bb => {
                                        var Lb;
                                        const Qb = tY(bb, 3),
                                          Vb = bb.startsWith("### ") ? Qb[0] : Hb;
                                        return Hb = null !== (Lb = Qb.at(-1)) && void 0 !== Lb ? Lb : Hb, {
                                          markdown: bb,
                                          section: Yb || Vb
                                        }
                                      }))
                                    }))
                                  }(CY(bb), Lb), Lb);
                                return {
                                  page: bb,
                                  groups: Qb.length > 1 ? Qb : []
                                }
                              }));
                              for (const {
                                  page: Yb,
                                  groups: Vb
                                }
                                of Qb) Vb.forEach(((bb, Lb) => {
                                const Qb = (0, IY.s)(Yb.slug, Lb);
                                for (const Vb of bb.flatMap((bb => [...tY(bb.markdown, 2), ...tY(bb.markdown, 3)]))) {
                                  const bb = `${Yb.id}#${(0,Pb.v)(Vb)}`;
                                  this.partPaths.has(bb) || this.partPaths.set(bb, Qb)
                                }
                              }));
                              this.pages = Qb.map((bb => {
                                let {
                                  page: Lb,
                                  groups: Qb
                                } = bb;
                                return {
                                  page: Lb,
                                  path: (0, IY.q)(Lb.slug),
                                  markdown: `# ${Lb.title}\n\n${this.resolveLinks(Lb,CY(Lb))}\n`,
                                  parts: Qb.map(((bb, Yb) => this.renderPart(Lb, bb, Yb, Qb.length)))
                                }
                              }))
                            }
                            url(bb) {
                              return `${this.origin}${bb}`
                            }
                            getPage(bb) {
                              return this.pages.find((Lb => Lb.page.id === bb))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((bb => (bb.parts.length > 0 ? bb.parts : [{
                                path: bb.path,
                                label: "",
                                markdown: bb.markdown
                              }]).filter((bb => bb.markdown.length > IY.e))))
                            }
                            markdownUrl(bb, Lb) {
                              const Qb = Lb && this.partPaths.get(`${bb.id}#${Lb}`) || (0, IY.q)(bb.slug);
                              return this.url(Lb ? `${Qb}#${Lb}` : Qb)
                            }
                            resolveLinks(bb, Lb) {
                              return Lb.replace(/\]\((#[^)]+)\)/g, ((Lb, Qb) => {
                                var Yb;
                                const Vb = null !== (Yb = ub(Qb)) && void 0 !== Yb ? Yb : this.samePageTarget(bb, Qb);
                                return Vb ? `](${this.markdownUrl(Vb.page,Vb.anchor)})` : Lb
                              }))
                            }
                            samePageTarget(bb, Lb) {
                              const Qb = (0, Pb.v)(Lb.slice(1));
                              return qb(bb, Qb) ? {
                                page: bb,
                                anchor: Qb
                              } : null
                            }
                            renderPart(bb, Lb, Qb, Yb) {
                              const Vb = function(bb) {
                                  const Lb = bb.map((bb => bb.section)).filter(Boolean);
                                  if (0 === Lb.length) return "";
                                  const Qb = Lb[0],
                                    Yb = Lb.at(-1);
                                  return Qb === Yb ? Qb : `${Qb} to ${Yb}`
                                }(Lb),
                                Hb = Lb.map((bb => bb.markdown)).join("\n\n"),
                                Sb = Vb ? `It covers ${Vb}. ` : "",
                                rb = `Part ${Qb+1} of ${Yb} of [${bb.title}](${this.url((0,IY.q)(bb.slug))}). ${Sb}[llms.txt](${this.url(IY.h)}) lists every part.`;
                              return {
                                path: (0, IY.s)(bb.slug, Qb),
                                label: Vb,
                                markdown: `# ${bb.title}, part ${Qb+1} of ${Yb}\n\n${rb}\n\n${this.resolveLinks(bb,Hb)}\n`
                              }
                            }
                            llmsTxt(bb) {
                              const Lb = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${uY(IY.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Qb of Bb) {
                                Lb.push("", `## ${Qb.title}`, "");
                                for (const bb of Qb.pageIds) {
                                  const Qb = this.getPage(bb),
                                    {
                                      page: Yb,
                                      parts: Vb
                                    } = Qb,
                                    Hb = `About ${uY(Qb.markdown.length)} tokens${Vb.length>0?`, in ${Vb.length} parts:`:"."}`;
                                  Lb.push(`- [${Yb.title}](${this.url(Qb.path)}): ${Yb.summary} ${Hb}`), Vb.forEach(((bb, Qb) => {
                                    Lb.push(`  - [Part ${Qb+1}${bb.label?`: ${bb.label}`:""}](${this.url(bb.path)})`)
                                  }))
                                }
                              }
                              return Lb.push("", "## Optional", "", `- [Every page in one file](${this.url(IY.g)}): About ${uY(bb.length)} tokens, for a model with a large context window.`, ""), Lb.join("\n")
                            }
                            llmsFullTxt() {
                              return Bb.flatMap((bb => bb.pageIds.map((bb => this.getPage(bb).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const bb = this.llmsFullTxt(),
                                Lb = this.llmsTxt(bb),
                                Qb = new Map([
                                  [IY.l, Lb],
                                  [IY.h, Lb],
                                  [IY.g, bb]
                                ]);
                              for (const Yb of this.pages) {
                                Qb.set(Yb.path, Yb.markdown);
                                for (const bb of Yb.parts) Qb.set(bb.path, bb.markdown)
                              }
                              return Qb
                            }
                          }

                          function uY(bb) {
                            return `${Math.max(1,Math.round(bb/4e3))}K`
                          }
                          let cY = null;

                          function yY() {
                            return cY ??= new qY(Ob, EY.e), cY
                          }
                          var WY = Qb(6850);
                          const DY = [WY.g, WY.p];

                          function UY(bb) {
                            return yY().getPage(bb.id).parts.length > 0 ? `Read ${IY.k}, then the parts of the Bloxd Code API's ${bb.title} page it lists, so I can ask questions about it.` : `Read ${EY.e}${(0,IY.q)(bb.slug)} so I can ask questions about it. ${WY.m}`
                          }

                          function ZY(bb) {
                            let {
                              page: Lb
                            } = bb;
                            const [Qb, Yb] = ab();
                            return (0, Gb.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Gb.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Yb(yY().getPage(Lb.id).markdown)
                                },
                                children: [(0, Gb.jsx)(kb, {
                                  name: !1 === (null === Qb || void 0 === Qb ? void 0 : Qb.failed) ? "check" : "copy"
                                }), (0, Gb.jsx)("span", {
                                  children: Qb ? Qb.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), DY.map((bb => (0, Gb.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, WY.d)(bb, UY(Lb)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Gb.jsx)(kb, {
                                  name: "external-link"
                                }), (0, Gb.jsxs)("span", {
                                  children: ["Open in ", bb.name]
                                })]
                              }, bb.name)))]
                            })
                          }
                          var nY = Qb(6853);

                          function vY(bb) {
                            let {
                              label: Lb,
                              min: Qb,
                              max: Yb,
                              step: Vb,
                              low: Hb,
                              high: Sb,
                              onChange: rb
                            } = bb;
                            return (0, Gb.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Gb.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Gb.jsx)("span", {
                                  children: Lb
                                }), (0, Gb.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Hb === Sb ? Hb : `${Hb}\u2013${Sb}`
                                })]
                              }), (0, Gb.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Gb.jsx)("input", {
                                  type: "range",
                                  min: Qb,
                                  max: Yb,
                                  step: Vb,
                                  value: Math.min(Yb, Hb),
                                  "aria-label": `Minimum ${Lb.toLowerCase()}`,
                                  onChange: bb => {
                                    const Lb = Number(bb.target.value);
                                    rb(Lb, Math.max(Lb, Sb))
                                  }
                                }), (0, Gb.jsx)("input", {
                                  type: "range",
                                  min: Qb,
                                  max: Yb,
                                  step: Vb,
                                  value: Math.min(Yb, Sb),
                                  "aria-label": `Maximum ${Lb.toLowerCase()}`,
                                  onChange: bb => {
                                    const Lb = Number(bb.target.value);
                                    rb(Math.min(Lb, Hb), Lb)
                                  }
                                })]
                              })]
                            })
                          }

                          function RY(bb) {
                            let {
                              label: Lb,
                              min: Qb,
                              max: Yb,
                              step: Vb,
                              value: Hb,
                              onChange: Sb,
                              format: rb = String
                            } = bb;
                            return (0, Gb.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Gb.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Gb.jsx)("span", {
                                  children: Lb
                                }), (0, Gb.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: rb(Hb)
                                })]
                              }), (0, Gb.jsx)("input", {
                                type: "range",
                                min: Qb,
                                max: Yb,
                                step: Vb,
                                value: Math.min(Yb, Math.max(Qb, Hb)),
                                "aria-label": Lb,
                                onChange: bb => {
                                  Sb(Number(bb.target.value))
                                }
                              })]
                            })
                          }

                          function dY(bb) {
                            let {
                              opts: Lb,
                              onChange: Qb
                            } = bb;
                            const Yb = Lb.colorGradients;
                            if (!cQ(Yb)) return (0, Gb.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Gb.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Gb.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Gb.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Yb.map(((bb, Lb) => (0, Gb.jsx)("input", {
                                  type: "color",
                                  value: (0, nY.c)(bb.color),
                                  "aria-label": `Colour ${Lb+1}`,
                                  onChange: bb => {
                                    const Vb = [...Yb];
                                    Vb[Lb] = {
                                      color: (0, nY.b)(bb.target.value)
                                    }, Qb(Vb)
                                  }
                                }, Lb)))
                              })]
                            });
                            const Vb = (bb, Lb) => {
                              const Vb = [...Yb];
                              Vb[bb] = Lb, Qb(Vb)
                            };
                            return (0, Gb.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Gb.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Gb.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Gb.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Yb.map(((bb, Lb) => {
                                var Qb;
                                const Yb = null !== (Qb = bb.maxColor) && void 0 !== Qb ? Qb : bb.minColor;
                                return (0, Gb.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Gb.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * bb.timeFraction), "%"]
                                  }), (0, Gb.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,nY.c)(bb.minColor)}, ${(0,nY.c)(Yb)})`
                                    }
                                  }), (0, Gb.jsx)("input", {
                                    type: "color",
                                    value: (0, nY.c)(bb.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*bb.timeFraction)}%`,
                                    onChange: Qb => {
                                      Vb(Lb, {
                                        ...bb,
                                        minColor: [...(0, nY.b)(Qb.target.value), bb.minColor[3]]
                                      })
                                    }
                                  }), (0, Gb.jsx)("input", {
                                    type: "color",
                                    value: (0, nY.c)(Yb),
                                    "aria-label": `Maximum colour at ${Math.round(100*bb.timeFraction)}%`,
                                    onChange: Qb => {
                                      Vb(Lb, {
                                        ...bb,
                                        maxColor: [...(0, nY.b)(Qb.target.value), Yb[3]]
                                      })
                                    }
                                  })]
                                }, Lb)
                              }))]
                            })
                          }
                          const bV = [-.5, -.5, -.5],
                            LV = [.5, .5, .5],
                            QV = [0, 1, 2, 3, 4, 5, 6, 7].map((bb => [1 & bb ? LV[0] : bV[0], 2 & bb ? LV[1] : bV[1], 4 & bb ? LV[2] : bV[2]]));class YV {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(bb, Lb, Qb, Yb) {
                              const Vb = Math.round(31 * Lb),
                                Hb = Math.round(31 * Qb),
                                Sb = Math.round(31 * Yb),
                                rb = `${Vb}|${Hb}|${Sb}`;
                              let fb = this.tints.get(bb);
                              (!fb || fb.size > 2e3) && (fb = new Map, this.tints.set(bb, fb));
                              let mb = fb.get(rb);
                              if (mb) return mb;
                              mb = document.createElement("canvas"), mb.width = bb.naturalWidth || 16, mb.height = bb.naturalHeight || 16;
                              const Ab = mb.getContext("2d");
                              return Ab ? (Ab.imageSmoothingEnabled = !1, Ab.drawImage(bb, 0, 0, mb.width, mb.height), Ab.globalCompositeOperation = "multiply", Ab.fillStyle = `rgb(${Vb/31*255}, ${Hb/31*255}, ${Sb/31*255})`, Ab.fillRect(0, 0, mb.width, mb.height), Ab.globalCompositeOperation = "destination-in", Ab.drawImage(bb, 0, 0, mb.width, mb.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), fb.set(rb, mb), mb
                            }
                          }

                          function VV(bb) {
                            let {
                              opts: Lb,
                              textureUrl: Qb,
                              burst: Vb,
                              paused: Hb
                            } = bb;
                            const Sb = (0, Yb.useRef)(null),
                              rb = (0, Yb.useRef)(Lb);
                            rb.current = Lb;
                            const fb = (0, Yb.useRef)(Hb);
                            fb.current = Hb;
                            const mb = (0, Yb.useRef)(null),
                              Ab = (0, Yb.useRef)(null),
                              Fb = (0, Yb.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(bb) {
                                let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Qb = [-.5, -.5, -.5],
                                  Yb = [.5, .5, .5];
                                let Vb = .5;
                                for (let Hb = 0; Hb < 40; Hb++) {
                                  const Hb = WQ(bb, Qb, Yb, Lb),
                                    Sb = Math.max(Hb.life / 30, .001);
                                  for (; ZQ(Hb, bb.gravity, Sb);) Vb = Math.max(Vb, Math.hypot(Hb.pos[0], Hb.pos[1], Hb.pos[2]) + Hb.size / 2)
                                }
                                return Vb
                              }(Lb)))), [Lb]),
                              wb = (0, Yb.useRef)(Fb);
                            return wb.current = Fb, (0, Yb.useEffect)((() => {
                              if (mb.current = null, !Qb) return;
                              const bb = new Image;
                              let Lb = !1;
                              return bb.onload = () => {
                                Lb || (mb.current = bb)
                              }, bb.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Qb}`)
                              }, bb.src = Qb, () => {
                                Lb = !0
                              }
                            }), [Qb]), (0, Yb.useEffect)((() => {
                              var bb;
                              null === (bb = Ab.current) || void 0 === bb || bb.call(Ab)
                            }), [Lb, Vb]), (0, Yb.useEffect)((() => {
                              const bb = Sb.current,
                                Lb = null === bb || void 0 === bb ? void 0 : bb.getContext("2d");
                              if (!bb || !Lb) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Qb = new YV;
                              let Yb = [],
                                Vb = 0,
                                Hb = -.7,
                                Fb = wb.current,
                                Xb = performance.now(),
                                Gb = 0,
                                Tb = !0,
                                kb = null;
                              const ib = () => {
                                const bb = rb.current,
                                  Lb = Math.min(400, Math.max(0, Math.ceil(bb.manualEmitCount)));
                                Yb = [];
                                for (let Qb = 0; Qb < Lb; Qb++) Yb.push(WQ(bb, bV, LV, Math.random));
                                Vb = 0
                              };
                              Ab.current = ib, ib();
                              const ab = Sb => {
                                Gb = requestAnimationFrame(ab);
                                const Ab = Math.min(.05, (Sb - Xb) / 1e3);
                                if (Xb = Sb, !Tb) return;
                                const lb = window.devicePixelRatio || 1,
                                  Nb = Math.round(bb.clientWidth * lb),
                                  sb = Math.round(bb.clientHeight * lb);
                                if (0 === Nb || 0 === sb) return;
                                bb.width === Nb && bb.height === sb || (bb.width = Nb, bb.height = sb);
                                const xb = rb.current;
                                null === kb && (Hb += .18 * Ab), Fb += (wb.current - Fb) * Math.min(1, 4 * Ab);
                                const zb = .6 * Ab;
                                Yb = Yb.filter((bb => ZQ(bb, xb.gravity, zb))), 0 !== Yb.length || fb.current || (Vb += Ab, Vb > .6 && ib());
                                const Pb = function(bb, Lb, Qb, Yb) {
                                  const Vb = 3.2 * Yb,
                                    Hb = .44 * Math.min(bb, Lb) * Vb / Yb,
                                    Sb = Math.cos(Qb),
                                    rb = Math.sin(Qb),
                                    fb = Math.cos(.42),
                                    mb = Math.sin(.42);
                                  return (Qb, Yb, Ab) => {
                                    const Fb = Qb * rb + Ab * Sb,
                                      wb = Vb - (Yb * mb + Fb * fb);
                                    if (wb < .05) return null;
                                    const Xb = Hb / wb;
                                    return {
                                      x: bb / 2 + (Qb * Sb - Ab * rb) * Xb,
                                      y: Lb / 2 - (Yb * fb - Fb * mb) * Xb,
                                      scale: Xb,
                                      depth: wb
                                    }
                                  }
                                }(Nb, sb, Hb, Fb);
                                ! function(bb, Lb, Qb, Yb, Vb) {
                                  const Hb = bb.createLinearGradient(0, 0, 0, Qb);
                                  Hb.addColorStop(0, "#23262d"), Hb.addColorStop(1, "#16181c"), bb.globalCompositeOperation = "source-over", bb.globalAlpha = 1, bb.fillStyle = Hb, bb.fillRect(0, 0, Lb, Qb);
                                  const Sb = (Lb, Qb) => {
                                      const Vb = Yb(Lb[0], Lb[1], Lb[2]),
                                        Hb = Yb(Qb[0], Qb[1], Qb[2]);
                                      Vb && Hb && (bb.beginPath(), bb.moveTo(Vb.x, Vb.y), bb.lineTo(Hb.x, Hb.y), bb.stroke())
                                    },
                                    rb = Math.ceil(Vb) + 1,
                                    fb = bV[1];
                                  bb.lineWidth = 1, bb.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let mb = -rb; mb <= rb; mb++) Sb([mb + .5, fb, .5 - rb], [mb + .5, fb, rb + .5]), Sb([.5 - rb, fb, mb + .5], [rb + .5, fb, mb + .5]);
                                  bb.strokeStyle = "rgba(255, 255, 255, 0.28)", bb.setLineDash([4, 4]);
                                  for (const mb of QV)
                                    for (const bb of QV) {
                                      const Lb = [0, 1, 2].filter((Lb => mb[Lb] !== bb[Lb]));
                                      1 === Lb.length && mb[Lb[0]] < bb[Lb[0]] && Sb(mb, bb)
                                    }
                                  bb.setLineDash([])
                                }(Lb, Nb, sb, Pb, Fb);
                                const gb = mb.current,
                                  Jb = Yb.map((bb => ({
                                    particle: bb,
                                    at: Pb(bb.pos[0], bb.pos[1], bb.pos[2])
                                  }))).filter((bb => null !== bb.at)).sort(((bb, Lb) => Lb.at.depth - bb.at.depth));
                                Lb.imageSmoothingEnabled = !1;
                                for (const bb of function(bb) {
                                    switch (bb) {
                                      case hQ.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case hQ.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case hQ.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case hQ.g.MultiplyAdd:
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
                                  }(xb.blendMode)) {
                                  Lb.globalCompositeOperation = bb.operation;
                                  for (const {
                                      particle: Yb,
                                      at: Vb
                                    }
                                    of Jb) {
                                    const [Hb, Sb, rb, fb] = UQ(Yb), mb = Math.max(1, Yb.size * Vb.scale);
                                    Lb.globalAlpha = bb.usesAlpha ? Math.min(1, Math.max(0, fb)) : 1, gb ? Lb.drawImage(Qb.get(gb, Hb, Sb, rb), Vb.x - mb / 2, Vb.y - mb / 2, mb, mb) : (Lb.fillStyle = `rgb(${255*Hb}, ${255*Sb}, ${255*rb})`, Lb.fillRect(Vb.x - mb / 2, Vb.y - mb / 2, mb, mb))
                                  }
                                }
                                Lb.globalCompositeOperation = "source-over", Lb.globalAlpha = 1
                              };
                              Gb = requestAnimationFrame(ab);
                              const lb = new IntersectionObserver((bb => {
                                let [Lb] = bb;
                                Tb = Lb.isIntersecting
                              }));
                              lb.observe(bb);
                              const Nb = Lb => {
                                  kb = Lb.clientX, bb.setPointerCapture(Lb.pointerId)
                                },
                                sb = bb => {
                                  null !== kb && (Hb += .01 * (bb.clientX - kb), kb = bb.clientX)
                                },
                                xb = () => {
                                  kb = null
                                };
                              return bb.addEventListener("pointerdown", Nb), bb.addEventListener("pointermove", sb), bb.addEventListener("pointerup", xb), bb.addEventListener("pointercancel", xb), () => {
                                cancelAnimationFrame(Gb), lb.disconnect(), Ab.current = null, bb.removeEventListener("pointerdown", Nb), bb.removeEventListener("pointermove", sb), bb.removeEventListener("pointerup", xb), bb.removeEventListener("pointercancel", xb)
                              }
                            }), []), (0, Gb.jsx)("canvas", {
                              ref: Sb,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Lb.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const HV = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            SV = [{
                              mode: hQ.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: hQ.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: hQ.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: hQ.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: hQ.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            rV = (0, Yb.forwardRef)((function(bb, Lb) {
                              var Qb, Vb;
                              let {
                                textures: Sb
                              } = bb;
                              const rb = lY(),
                                fb = (0, Yb.useRef)(null),
                                [mb, Ab] = (0, Yb.useState)(CQ),
                                [Fb, wb] = (0, Yb.useState)("example"),
                                [Xb, Tb] = (0, Yb.useState)(0),
                                [ib, ab] = (0, Yb.useState)(!1),
                                Nb = bb => {
                                  const Lb = "example" === bb ? CQ : tQ(bb);
                                  Lb && (Ab(Lb), wb(bb))
                                };
                              (0, Yb.useImperativeHandle)(Lb, (() => ({
                                preview: bb => {
                                  var Lb;
                                  Nb(bb), null === (Lb = fb.current) || void 0 === Lb || Lb.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const sb = bb => {
                                  Ab({
                                    ...mb,
                                    ...bb
                                  }), wb(null)
                                },
                                xb = function(bb, Lb) {
                                  if (null !== Lb) return `${dQ}    presetId: "${Lb}",\n${bY}\n})`;
                                  const Qb = bb.velocityGradients.map((bb => `        {\n            timeFraction: ${nQ(bb.timeFraction)},\n            factor: ${nQ(bb.factor)},\n            factor2: ${nQ(bb.factor2)},\n        },`)),
                                    Yb = [`    dir1: ${vQ(bb.dir1)},`, `    dir2: ${vQ(bb.dir2)},`, bY, `    texture: "${bb.texture}",`, `    minLifeTime: ${nQ(bb.minLifeTime)},`, `    maxLifeTime: ${nQ(bb.maxLifeTime)},`, `    minEmitPower: ${nQ(bb.minEmitPower)},`, `    maxEmitPower: ${nQ(bb.maxEmitPower)},`, `    minSize: ${nQ(bb.minSize)},`, `    maxSize: ${nQ(bb.maxSize)},`, `    manualEmitCount: ${nQ(bb.manualEmitCount)},`, `    gravity: ${vQ(bb.gravity)},`, `    colorGradients: ${RQ(bb.colorGradients,"    ")},`, `    velocityGradients: ${Qb.length>0?`[\n${Qb.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${nQ(bb.blendMode)},`];
                                  return void 0 !== bb.hideDist && Yb.push(`    hideDist: ${nQ(bb.hideDist)},`), `${dQ}${Yb.join("\n")}\n})`
                                }(mb, null === Fb || "example" === Fb ? null : Fb),
                                Pb = Sb.includes(mb.texture) ? Sb : [...Sb, mb.texture];
                              return (0, Gb.jsxs)("section", {
                                ref: fb,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Gb.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Gb.jsxs)("div", {
                                    children: [(0, Gb.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Gb.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Gb.jsx)(lb, {
                                    text: xb,
                                    label: "Copy code"
                                  })]
                                }), (0, Gb.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Gb.jsx)("button", {
                                    type: "button",
                                    className: Hb()("DocsVariantChip", {
                                      Active: "example" === Fb
                                    }),
                                    onClick: () => {
                                      Nb("example")
                                    },
                                    children: "Example"
                                  }), HV.filter((bb => null !== tQ(bb))).map((bb => (0, Gb.jsx)("button", {
                                    type: "button",
                                    className: Hb()("DocsVariantChip", {
                                      Active: Fb === bb
                                    }),
                                    onClick: () => {
                                      Nb(bb)
                                    },
                                    children: bb
                                  }, bb))), (0, Gb.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Fb && void 0 !== Fb ? Fb : "custom",
                                    "aria-label": "Preset",
                                    onChange: bb => {
                                      Nb(bb.target.value)
                                    },
                                    children: [(0, Gb.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Fb && (0, Gb.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), BQ.d.map((bb => (0, Gb.jsx)("option", {
                                      value: bb,
                                      children: bb
                                    }, bb)))]
                                  })]
                                }), (0, Gb.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Gb.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Gb.jsx)(VV, {
                                      opts: mb,
                                      textureUrl: null !== (Qb = null === rb || void 0 === rb ? void 0 : rb.getParticleTextureUrl(mb.texture)) && void 0 !== Qb ? Qb : null,
                                      burst: Xb,
                                      paused: ib
                                    }), (0, Gb.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Gb.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Tb(Xb + 1)
                                        },
                                        children: [(0, Gb.jsx)(kb, {
                                          name: "replay"
                                        }), (0, Gb.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Gb.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": ib,
                                        onClick: () => {
                                          ab(!ib)
                                        },
                                        children: [(0, Gb.jsx)(kb, {
                                          name: ib ? "play" : "pause"
                                        }), (0, Gb.jsx)("span", {
                                          children: ib ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Gb.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Gb.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Gb.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Gb.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Gb.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: mb.texture
                                        })]
                                      }), (0, Gb.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Pb.map((bb => {
                                          var Lb;
                                          const Qb = null !== (Lb = null === rb || void 0 === rb ? void 0 : rb.getParticleTextureUrl(bb)) && void 0 !== Lb ? Lb : null;
                                          return (0, Gb.jsx)("button", {
                                            type: "button",
                                            className: Hb()("DocsParticleTexture", {
                                              Active: mb.texture === bb
                                            }),
                                            title: bb,
                                            "aria-label": bb,
                                            "aria-pressed": mb.texture === bb,
                                            onClick: () => {
                                              sb({
                                                texture: bb
                                              })
                                            },
                                            children: Qb ? (0, Gb.jsx)("img", {
                                              src: Qb,
                                              alt: ""
                                            }) : (0, Gb.jsx)(kb, {
                                              name: "image"
                                            })
                                          }, bb)
                                        }))
                                      })]
                                    }), (0, Gb.jsx)(RY, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: mb.manualEmitCount,
                                      onChange: bb => {
                                        sb({
                                          manualEmitCount: bb
                                        })
                                      }
                                    }), (0, Gb.jsx)(vY, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: mb.minLifeTime,
                                      high: mb.maxLifeTime,
                                      onChange: (bb, Lb) => {
                                        sb({
                                          minLifeTime: bb,
                                          maxLifeTime: Lb
                                        })
                                      }
                                    }), (0, Gb.jsx)(vY, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: mb.minEmitPower,
                                      high: mb.maxEmitPower,
                                      onChange: (bb, Lb) => {
                                        sb({
                                          minEmitPower: bb,
                                          maxEmitPower: Lb
                                        })
                                      }
                                    }), (0, Gb.jsx)(vY, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: mb.minSize,
                                      high: mb.maxSize,
                                      onChange: (bb, Lb) => {
                                        sb({
                                          minSize: bb,
                                          maxSize: Lb
                                        })
                                      }
                                    }), (0, Gb.jsx)(RY, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Vb = mb.gravity[1]) && void 0 !== Vb ? Vb : 0,
                                      onChange: bb => {
                                        var Lb, Qb;
                                        sb({
                                          gravity: [null !== (Lb = mb.gravity[0]) && void 0 !== Lb ? Lb : 0, bb, null !== (Qb = mb.gravity[2]) && void 0 !== Qb ? Qb : 0]
                                        })
                                      }
                                    }), (0, Gb.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Gb.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Gb.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Gb.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: mb.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: bb => {
                                          sb({
                                            blendMode: Number(bb.target.value)
                                          })
                                        },
                                        children: SV.map((bb => {
                                          let {
                                            mode: Lb,
                                            label: Qb
                                          } = bb;
                                          return (0, Gb.jsx)("option", {
                                            value: Lb,
                                            children: Qb
                                          }, Lb)
                                        }))
                                      })]
                                    }), (0, Gb.jsx)(dY, {
                                      opts: mb,
                                      onChange: bb => {
                                        sb({
                                          colorGradients: bb
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Gb.jsx)(zb, {
                                  code: xb,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var fV = Qb(6040),
                            mV = Qb(2367);

                          function AV(bb, Lb) {
                            return bb ? fV.b.includes(Lb) ? bb.getIngameIconUrl(Lb) : bb.getItemIconUrl(Lb) : null
                          }

                          function FV(bb) {
                            var Lb, Qb, Yb;
                            let {
                              part: Vb,
                              assets: Sb
                            } = bb;
                            const rb = AV(Sb, Vb.icon),
                              fb = null !== (Lb = null === (Qb = Vb.style) || void 0 === Qb ? void 0 : Qb.fontSize) && void 0 !== Lb ? Lb : "1.8em",
                              mb = (0, BL.fc)(Vb.style);
                            return (0, Gb.jsxs)("span", {
                              className: Hb()("DocsBloxdTextIcon", {
                                Missing: !rb
                              }),
                              style: {
                                width: fb,
                                height: fb,
                                opacity: null === (Yb = Vb.style) || void 0 === Yb ? void 0 : Yb.opacity
                              },
                              title: rb ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [rb && mb && (0, Gb.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: mb,
                                  maskImage: `url("${rb}")`,
                                  WebkitMaskImage: `url("${rb}")`
                                }
                              }), rb ? (0, Gb.jsx)("img", {
                                src: rb,
                                alt: "",
                                className: Hb()({
                                  Tinted: mb
                                })
                              }) : (0, Gb.jsx)(kb, {
                                name: "image"
                              })]
                            })
                          }

                          function wV(bb) {
                            let {
                              parts: Lb,
                              className: Qb
                            } = bb;
                            const Yb = lY(),
                              Vb = [];
                            let Sb = [];
                            const rb = bb => {
                              Sb.length > 0 && (Vb.push((0, Gb.jsx)(mV.d, {
                                text: Sb
                              }, `run-${bb}`)), Sb = [])
                            };
                            return Lb.forEach(((bb, Lb) => {
                              "icon" !== uL(bb) || tL(bb.icon) ? Sb.push(bb) : (rb(Lb), Vb.push((0, Gb.jsx)(FV, {
                                part: bb,
                                assets: Yb
                              }, `icon-${Lb}`)))
                            })), rb(Lb.length), (0, Gb.jsx)("div", {
                              className: Hb()("DocsStyledTextPreview", Qb),
                              children: Vb
                            })
                          }
                          const XV = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let GV = null;

                          function TV(bb) {
                            if (GV ??= document.createElement("canvas").getContext("2d"), !GV) return "#000000";
                            GV.fillStyle = "#000000", GV.fillStyle = bb;
                            const Lb = GV.fillStyle;
                            return Lb.startsWith("#") ? Lb : "#000000"
                          }

                          function kV(bb) {
                            let {
                              value: Lb,
                              label: Qb,
                              onChange: Yb
                            } = bb;
                            return (0, Gb.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Gb.jsx)("input", {
                                type: "color",
                                value: TV(Lb),
                                "aria-label": `${Qb} picker`,
                                onChange: bb => {
                                  Yb(bb.target.value)
                                }
                              }), (0, Gb.jsx)("input", {
                                type: "text",
                                value: Lb,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Qb,
                                spellCheck: !1,
                                onChange: bb => {
                                  Yb(bb.target.value)
                                }
                              })]
                            })
                          }

                          function iV(bb) {
                            let {
                              value: Lb,
                              fontAwesomeIcons: Qb,
                              onChange: Vb
                            } = bb;
                            const Sb = lY(),
                              [rb, fb] = (0, Yb.useState)(tL(Lb) ? "fontAwesome" : "bloxd"),
                              [mb, Ab] = (0, Yb.useState)(""),
                              Fb = mb.trim().toLowerCase(),
                              wb = "bloxd" === rb ? fV.b : Qb,
                              Xb = Fb ? wb.filter((bb => bb.toLowerCase().includes(Fb))) : wb;
                            return (0, Gb.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Gb.jsx)("input", {
                                type: "text",
                                value: Lb,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: bb => {
                                  Vb(bb.target.value)
                                }
                              }), (0, Gb.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Gb.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((bb => (0, Gb.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": rb === bb,
                                    className: Hb()("DocsVariantChip", {
                                      Active: rb === bb
                                    }),
                                    onClick: () => {
                                      fb(bb)
                                    },
                                    children: "bloxd" === bb ? `Bloxd icons (${fV.b.length})` : `Font Awesome (${Qb.length})`
                                  }, bb))), (0, Gb.jsx)("input", {
                                    type: "search",
                                    value: mb,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: bb => {
                                      Ab(bb.target.value)
                                    }
                                  })
                                ]
                              }), (0, Gb.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Xb.map((bb => {
                                  const Qb = "bloxd" === rb ? AV(Sb, bb) : null;
                                  return (0, Gb.jsx)("button", {
                                    type: "button",
                                    title: bb,
                                    "aria-label": bb,
                                    "aria-pressed": bb === Lb,
                                    className: Hb()("DocsIconPickerOption", {
                                      Active: bb === Lb
                                    }),
                                    onClick: () => {
                                      Vb(bb)
                                    },
                                    children: "fontAwesome" === rb ? (0, Gb.jsx)(NQ.b, {
                                      name: bb
                                    }) : Qb ? (0, Gb.jsx)("img", {
                                      src: Qb,
                                      alt: ""
                                    }) : (0, Gb.jsx)(kb, {
                                      name: "image"
                                    })
                                  }, bb)
                                })), 0 === Xb.length && (0, Gb.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", mb, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function aV(bb) {
                            let {
                              property: Lb,
                              value: Qb,
                              fontAwesomeIcons: Yb,
                              onChange: Vb
                            } = bb;
                            const {
                              field: Hb,
                              label: Sb
                            } = Lb, rb = bb => "" !== bb || Lb.isRequired ? bb : void 0;
                            switch (Hb.kind) {
                              case "text":
                                return Hb.multiline ? (0, Gb.jsx)("textarea", {
                                  value: String(null !== Qb && void 0 !== Qb ? Qb : ""),
                                  rows: 2,
                                  "aria-label": Sb,
                                  onChange: bb => {
                                    Vb(bb.target.value)
                                  }
                                }) : (0, Gb.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Qb && void 0 !== Qb ? Qb : ""),
                                  "aria-label": Sb,
                                  onChange: bb => {
                                    Vb(rb(bb.target.value))
                                  }
                                });
                              case "size":
                                return (0, Gb.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Qb && void 0 !== Qb ? Qb : ""),
                                  placeholder: Lb.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Sb,
                                  spellCheck: !1,
                                  onChange: bb => {
                                    Vb(rb(bb.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Gb.jsx)(kV, {
                                  value: String(null !== Qb && void 0 !== Qb ? Qb : ""),
                                  label: Sb,
                                  onChange: bb => {
                                    Vb(rb(bb))
                                  }
                                });
                              case "colours": {
                                const bb = Array.isArray(Qb) ? Qb : [],
                                  Lb = bb => {
                                    Vb(bb.length > 0 ? bb : void 0)
                                  };
                                return (0, Gb.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [bb.map(((Qb, Yb) => (0, Gb.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Gb.jsx)(kV, {
                                      value: Qb,
                                      label: `${Sb} ${Yb+1}`,
                                      onChange: Qb => {
                                        Lb(bb.map(((bb, Lb) => Lb === Yb ? Qb : bb)))
                                      }
                                    }), (0, Gb.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Yb+1}`,
                                      onClick: () => {
                                        Lb(bb.filter(((bb, Lb) => Lb !== Yb)))
                                      },
                                      children: (0, Gb.jsx)(kb, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Yb))), (0, Gb.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Qb;
                                      Lb([...bb, null !== (Qb = bb.at(-1)) && void 0 !== Qb ? Qb : "#ffffff"])
                                    },
                                    children: [(0, Gb.jsx)(kb, {
                                      name: "plus"
                                    }), 0 === bb.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var fb;
                                const bb = "number" === typeof Qb ? Qb : Number(null !== (fb = Lb.defaultText) && void 0 !== fb ? fb : 0);
                                return (0, Gb.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Gb.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: bb,
                                    "aria-label": Sb,
                                    onChange: bb => {
                                      Vb(Number(bb.target.value))
                                    }
                                  }), (0, Gb.jsx)("output", {
                                    children: bb.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Gb.jsxs)("select", {
                                  value: String(null !== Qb && void 0 !== Qb ? Qb : ""),
                                  "aria-label": Sb,
                                  onChange: bb => {
                                    Vb(rb(bb.target.value))
                                  },
                                  children: [!Lb.isRequired && (0, Gb.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Lb.defaultText, ")"]
                                  }), Hb.options.map((bb => (0, Gb.jsx)("option", {
                                    value: bb,
                                    children: bb
                                  }, bb)))]
                                });
                              case "icon":
                                return (0, Gb.jsx)(iV, {
                                  value: String(null !== Qb && void 0 !== Qb ? Qb : ""),
                                  fontAwesomeIcons: Yb,
                                  onChange: Vb
                                })
                            }
                          }

                          function lV(bb) {
                            let Lb;
                            try {
                              Lb = JSON.parse(bb)
                            } catch (Qb) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Qb.message}`
                              }
                            }
                            return QQ(Lb) ? {
                              part: Lb,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function NV(bb) {
                            let {
                              parts: Lb,
                              index: Qb,
                              fontAwesomeIcons: Vb,
                              onChange: Hb,
                              uZ: Sb,
                              onClose: rb
                            } = bb;
                            const fb = (0, Yb.useContext)(TL),
                              Ab = (0, Yb.useRef)(null),
                              Fb = Lb[Qb],
                              wb = uL(Fb),
                              [Xb, Tb] = (0, Yb.useState)((() => JSON.stringify(Fb, null, 2))),
                              ib = (0, Yb.useMemo)((() => "other" === wb ? lV(Xb).error : null), [wb, Xb]);
                            (0, Yb.useEffect)((() => {
                              var bb;
                              null === (bb = Ab.current) || void 0 === bb || bb.focus()
                            }), []);
                            const ab = (0, Gb.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: bb => {
                                bb.target === bb.currentTarget && rb()
                              },
                              children: (0, Gb.jsxs)("div", {
                                ref: Ab,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Qb+1}: ${CL[wb]}`,
                                tabIndex: -1,
                                onKeyDown: bb => {
                                  "Escape" === bb.key ? (bb.stopPropagation(), rb()) : "Tab" === bb.key && Ab.current && function(bb, Lb) {
                                    const Qb = Array.from(bb.querySelectorAll(XL.c)),
                                      Yb = Qb[0],
                                      Vb = Qb.at(-1);
                                    if (!Yb || !Vb) return;
                                    const Hb = document.activeElement;
                                    !Lb.shiftKey || Hb !== Yb && Hb !== bb ? Lb.shiftKey || Hb !== Vb || (Lb.preventDefault(), Yb.focus()) : (Lb.preventDefault(), Vb.focus())
                                  }(Ab.current, bb)
                                },
                                children: [(0, Gb.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Gb.jsxs)("div", {
                                    children: [(0, Gb.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Qb + 1]
                                    }), (0, Gb.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: CL[wb]
                                    })]
                                  }), (0, Gb.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: rb,
                                    children: (0, Gb.jsx)(kb, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Gb.jsx)(wV, {
                                  parts: Lb,
                                  className: "DocsTextDialogPreview"
                                }), (0, Gb.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === wb ? (0, Gb.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Gb.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Gb.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Xb,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: bb => {
                                        Tb(bb.target.value);
                                        const Lb = lV(bb.target.value);
                                        null !== Lb.part && Hb(Lb.part)
                                      }
                                    }), ib && (0, Gb.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: ib
                                    })]
                                  }) : yL[wb].map((bb => {
                                    const Lb = DL(Fb, bb.path),
                                      Qb = bb.isRequired ? JSON.stringify(ZL(Fb, bb.path)) === JSON.stringify(Fb) : void 0 === Lb;
                                    return (0, Gb.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Gb.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Gb.jsx)("span", {
                                          children: bb.label
                                        }), (0, Gb.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Qb,
                                          "aria-label": `Reset ${bb.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Hb(ZL(Fb, bb.path))
                                          },
                                          children: [(0, Gb.jsx)(kb, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Gb.jsx)(aV, {
                                        property: bb,
                                        value: Lb,
                                        fontAwesomeIcons: Vb,
                                        onChange: Lb => {
                                          Hb(UL(Fb, bb.path, Lb))
                                        }
                                      }), !bb.isRequired && (0, Gb.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", bb.defaultText]
                                      })]
                                    }, bb.path.join("."))
                                  }))
                                }), (0, Gb.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Gb.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Sb,
                                    children: [(0, Gb.jsx)(kb, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Gb.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: rb,
                                    children: "Done"
                                  })]
                                }), (0, Gb.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: XV.map((bb => (0, Gb.jsx)("option", {
                                    value: bb
                                  }, bb)))
                                })]
                              })
                            });
                            return fb ? (0, mb.createPortal)(ab, fb) : ab
                          }
                          const sV = [{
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
                            xV = Object.keys(qL);

                          function zV(bb) {
                            let {
                              fontAwesomeIcons: Lb
                            } = bb;
                            const [Qb, Vb] = (0, Yb.useState)(sV[0].parts), [Sb, rb] = (0, Yb.useState)((() => dL(sV[0].parts))), [fb, mb] = (0, Yb.useState)(null), [Ab, Fb] = (0, Yb.useState)(!1), [wb, Xb] = (0, Yb.useState)(null), [Tb, ib] = (0, Yb.useState)(!1), [ab, lb] = (0, Yb.useState)(null), Nb = (0, Yb.useRef)(null), sb = dL(Qb);
                            (0, Yb.useLayoutEffect)((() => {
                              var bb;
                              if (!ab) return;
                              const Lb = bb => {
                                  var Lb;
                                  return null === (Lb = Nb.current) || void 0 === Lb ? void 0 : Lb.querySelector(`[data-focus-key="${bb}"]`)
                                },
                                Qb = Lb(ab.key);
                              null === (bb = Qb && !Qb.disabled ? Qb : Lb(ab.fallback)) || void 0 === bb || bb.focus(), lb(null)
                            }), [ab]);
                            const xb = bb => {
                                Vb(bb), rb(dL(bb)), mb(null)
                              },
                              Pb = bb => {
                                xb(Qb.filter(((Lb, Qb) => Qb !== bb))), lb({
                                  key: `edit-${Math.min(bb,Qb.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              gb = (bb, Lb) => {
                                const Yb = [...Qb],
                                  [Vb] = Yb.splice(bb, 1);
                                Yb.splice(bb + Lb, 0, Vb), xb(Yb);
                                lb({
                                  key: `${Lb<0?"up":"down"}-${bb+Lb}`,
                                  fallback: `edit-${bb+Lb}`
                                })
                              };
                            return (0, Gb.jsxs)("section", {
                              ref: Nb,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Gb.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Gb.jsxs)("div", {
                                  children: [(0, Gb.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Gb.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Gb.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: sV.map((bb => (0, Gb.jsx)("button", {
                                  type: "button",
                                  className: Hb()("DocsVariantChip", {
                                    Active: sb === dL(bb.parts)
                                  }),
                                  onClick: () => {
                                    xb(bb.parts)
                                  },
                                  children: bb.label
                                }, bb.label)))
                              }), (0, Gb.jsx)(wV, {
                                parts: Qb,
                                className: "DocsTextEditorPreview"
                              }), (0, Gb.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Gb.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Gb.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Gb.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Qb.map(((bb, Lb) => {
                                      const Yb = uL(bb);
                                      return (0, Gb.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Gb.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Lb}`,
                                          "aria-label": `Edit part ${Lb+1}, ${CL[Yb]}`,
                                          onClick: () => {
                                            Xb(Lb)
                                          },
                                          children: [(0, Gb.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: CL[Yb]
                                          }), (0, Gb.jsx)(wV, {
                                            parts: [bb],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Yb && (0, Gb.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: nL(bb)
                                          })]
                                        }), (0, Gb.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Gb.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Lb+1} up`,
                                            "data-focus-key": `up-${Lb}`,
                                            disabled: 0 === Lb,
                                            onClick: () => {
                                              gb(Lb, -1)
                                            },
                                            children: (0, Gb.jsx)(kb, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Gb.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Lb+1} down`,
                                            "data-focus-key": `down-${Lb}`,
                                            disabled: Lb === Qb.length - 1,
                                            onClick: () => {
                                              gb(Lb, 1)
                                            },
                                            children: (0, Gb.jsx)(kb, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Gb.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Lb+1}`,
                                            onClick: () => {
                                              Pb(Lb)
                                            },
                                            children: (0, Gb.jsx)(kb, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Lb)
                                    })), 0 === Qb.length && (0, Gb.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Gb.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: bb => {
                                      "Escape" === bb.key && Tb && (bb.stopPropagation(), ib(!1), lb({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Gb.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Tb,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        ib(!Tb)
                                      },
                                      children: [(0, Gb.jsx)(kb, {
                                        name: "plus"
                                      }), "Add a part", (0, Gb.jsx)(kb, {
                                        name: Tb ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Tb && (0, Gb.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: xV.map((bb => (0, Gb.jsx)("li", {
                                        children: (0, Gb.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (bb => {
                                              xb([...Qb, qL[bb]]), ib(!1), Xb(Qb.length)
                                            })(bb)
                                          },
                                          children: CL[bb]
                                        })
                                      }, bb)))
                                    })]
                                  })]
                                }), (0, Gb.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Gb.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Gb.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Ab,
                                      onClick: () => {
                                        Fb(!Ab)
                                      },
                                      children: [(0, Gb.jsx)(kb, {
                                        name: Ab ? "check" : "pencil"
                                      }), Ab ? "Done" : "Edit"]
                                    })]
                                  }), Ab ? (0, Gb.jsxs)(Gb.Fragment, {
                                    children: [(0, Gb.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Sb,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: bb => {
                                        rb(bb.target.value);
                                        const Lb = YQ(bb.target.value);
                                        mb(Lb.error), Lb.parts && Vb(Lb.parts)
                                      }
                                    }), fb && (0, Gb.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: fb
                                    })]
                                  }) : (0, Gb.jsx)(zb, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${sb})`
                                  })]
                                })]
                              }), null !== wb && wb < Qb.length && (0, Gb.jsx)(NV, {
                                parts: Qb,
                                index: wb,
                                fontAwesomeIcons: Lb,
                                onChange: bb => {
                                  ((bb, Lb) => {
                                    xb(Qb.map(((Qb, Yb) => Yb === bb ? Lb : Qb)))
                                  })(wb, bb)
                                },
                                uZ: () => {
                                  Pb(wb), Xb(null)
                                },
                                onClose: () => {
                                  Xb(null), lb({
                                    key: `edit-${wb}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var PV = Qb(6878),
                            gV = Qb(6861),
                            JV = Qb(6870),
                            eV = Qb(6885);
                          const KV = 40,
                            pV = 800,
                            MV = 150,
                            oV = 8e3,
                            jV = 2e3;

                          function IV(bb, Lb) {
                            return 12 * Math.log2(Lb / bb)
                          }

                          function EV(bb, Lb) {
                            return Math.round(bb * 2 ** (Lb / 12) * 10) / 10
                          }

                          function OV(bb) {
                            return `${bb} ms`
                          }

                          function BV(bb) {
                            return `${bb} st`
                          }
                          const hV = [{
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

                          function tV(bb) {
                            let {
                              synth: Lb,
                              onChange: Qb
                            } = bb;
                            const Yb = (0, PV.l)(Lb);
                            return (0, Gb.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Gb.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Gb.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Gb.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Gb.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Gb.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Gb.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: PV.g.map((bb => (0, Gb.jsx)("button", {
                                      type: "button",
                                      className: Hb()("DocsVariantChip", {
                                        Active: Lb.waveform === bb
                                      }),
                                      "aria-pressed": Lb.waveform === bb,
                                      onClick: () => {
                                        Qb({
                                          waveform: bb
                                        })
                                      },
                                      children: bb
                                    }, bb)))
                                  })]
                                }), (0, Gb.jsx)(RY, {
                                  label: "Pitch",
                                  min: 0,
                                  max: IV(KV, pV),
                                  step: .1,
                                  value: IV(KV, Lb.pitchHz),
                                  format: () => `${Lb.pitchHz} Hz`,
                                  onChange: bb => {
                                    Qb({
                                      pitchHz: EV(KV, bb)
                                    })
                                  }
                                }), (0, Gb.jsx)(RY, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Lb.syllableMs,
                                  format: OV,
                                  onChange: bb => {
                                    Qb({
                                      syllableMs: bb
                                    })
                                  }
                                }), (0, Gb.jsx)(RY, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Lb.volume,
                                  onChange: bb => {
                                    Qb({
                                      volume: bb
                                    })
                                  }
                                })]
                              }), (0, Gb.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Gb.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Gb.jsx)(RY, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Lb.durationMs,
                                  format: OV,
                                  onChange: bb => {
                                    Qb({
                                      durationMs: bb
                                    })
                                  }
                                }), (0, Gb.jsx)(RY, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Yb.durationMs,
                                  step: 1,
                                  value: Yb.attackMs,
                                  format: OV,
                                  onChange: bb => {
                                    Qb({
                                      attackMs: bb
                                    })
                                  }
                                }), (0, Gb.jsx)(RY, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Yb.durationMs - Yb.attackMs,
                                  step: 1,
                                  value: Yb.releaseMs,
                                  format: OV,
                                  onChange: bb => {
                                    Qb({
                                      releaseMs: bb
                                    })
                                  }
                                }), (0, Gb.jsx)(RY, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Lb.glideSemitones,
                                  format: BV,
                                  onChange: bb => {
                                    Qb({
                                      glideSemitones: bb
                                    })
                                  }
                                }), (0, Gb.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Gb.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Lb.lowpassHz,
                                    onChange: bb => {
                                      Qb({
                                        lowpassHz: bb.target.checked ? jV : null
                                      })
                                    }
                                  }), (0, Gb.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Lb.lowpassHz && (0, Gb.jsx)(RY, {
                                  label: "Filter",
                                  min: 0,
                                  max: IV(MV, oV),
                                  step: .1,
                                  value: IV(MV, Lb.lowpassHz),
                                  format: () => `${Lb.lowpassHz} Hz`,
                                  onChange: bb => {
                                    Qb({
                                      lowpassHz: EV(MV, bb)
                                    })
                                  }
                                })]
                              }), (0, Gb.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Gb.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), hV.map((bb => {
                                  let {
                                    key: Yb,
                                    label: Vb,
                                    max: Hb
                                  } = bb;
                                  return (0, Gb.jsx)(RY, {
                                    label: Vb,
                                    min: 0,
                                    max: Hb,
                                    step: .1,
                                    value: Lb.intonation[Yb],
                                    format: BV,
                                    onChange: bb => {
                                      Qb({
                                        intonation: {
                                          ...Lb.intonation,
                                          [Yb]: bb
                                        }
                                      })
                                    }
                                  }, Yb)
                                }))]
                              })]
                            })
                          }
                          const CV = Object.keys(PV.k),
                            qV = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function uV(bb) {
                            var Lb;
                            const Qb = JSON.stringify((0, PV.l)(bb));
                            return null !== (Lb = CV.find((bb => JSON.stringify((0, PV.l)(PV.k[bb])) === Qb))) && void 0 !== Lb ? Lb : null
                          }

                          function cV(bb) {
                            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof bb || null === bb) return JSON.stringify(bb);
                            return `{\n${Object.entries(bb).map((bb=>{let[Qb,Yb]=bb;return`${Lb}    ${Qb}: ${cV(Yb,`${Lb}    `)},`})).join("\n")}\n${Lb}}`
                          }

                          function yV(bb, Lb, Qb) {
                            const Yb = uV(bb),
                              Vb = [`    line: ${JSON.stringify(Lb)},`];
                            return Qb && Vb.push(`    speakerName: ${JSON.stringify(Qb)},`), Vb.push("    voice,"), `const voice = ${Yb?JSON.stringify(Yb):cV((0,PV.l)(bb))}\n\napi.setClientOption(playerId, "dialogue", {\n${Vb.join("\n")}\n})`
                          }
                          const WV = 400,
                            DV = 90;
                          let UV = null;

                          function ZV(bb, Lb, Qb) {
                            return UV ??= new AudioContext, UV.resume(), (0, eV.b)(UV, UV.destination, bb, Lb, Qb, (() => {}))
                          }

                          function nV() {
                            const [bb, Lb] = (0, Yb.useState)(PV.k.regular), [Qb, Vb] = (0, Yb.useState)(qV[0]), [Sb, rb] = (0, Yb.useState)("Innkeeper"), [fb, mb] = (0, Yb.useState)(0), Ab = AY((bb => bb.volume)), Fb = (0, Yb.useRef)(null), wb = (0, Yb.useRef)(0), Xb = (0, Yb.useRef)(0), Tb = () => {
                              var bb;
                              null === (bb = Fb.current) || void 0 === bb || bb.call(Fb), Fb.current = null
                            };
                            (0, Yb.useEffect)((() => () => {
                              var bb;
                              null === (bb = Fb.current) || void 0 === bb || bb.call(Fb), window.clearTimeout(wb.current)
                            }), []);
                            const ib = (0, Yb.useMemo)((() => ({
                                line: Qb,
                                speakerName: Sb || void 0,
                                voice: bb
                              })), [Qb, Sb, bb]),
                              ab = (0, Yb.useRef)(ib);
                            ab.current = ib;
                            const Nb = uV(bb),
                              sb = bb => {
                                window.clearTimeout(wb.current), Tb();
                                const {
                                  plan: Lb,
                                  synth: Qb
                                } = (0, JV.h)(bb);
                                Qb && (Fb.current = ZV(Qb, Lb.blips, Ab)), mb((bb => bb + 1))
                              },
                              xb = yV(bb, Qb, Sb);
                            return (0, Gb.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Gb.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Gb.jsxs)("div", {
                                  children: [(0, Gb.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Gb.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Gb.jsx)(lb, {
                                  text: xb,
                                  label: "Copy code"
                                })]
                              }), (0, Gb.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [CV.map((bb => (0, Gb.jsx)("button", {
                                  type: "button",
                                  className: Hb()("DocsVariantChip", {
                                    Active: Nb === bb
                                  }),
                                  "aria-pressed": Nb === bb,
                                  onClick: () => {
                                    (bb => {
                                      const Qb = PV.k[bb];
                                      Lb(Qb), sb({
                                        ...ib,
                                        voice: Qb
                                      })
                                    })(bb)
                                  },
                                  children: bb
                                }, bb))), !Nb && (0, Gb.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Gb.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Gb.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Gb.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Gb.jsx)(gV.c, {
                                      display: ib
                                    }, fb)
                                  }), (0, Gb.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: bb => {
                                      bb.preventDefault(), sb(ib)
                                    },
                                    children: [(0, Gb.jsx)("input", {
                                      value: Qb,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: bb => {
                                        Vb(bb.target.value)
                                      }
                                    }), (0, Gb.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Gb.jsx)(kb, {
                                        name: "play"
                                      }), (0, Gb.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Gb.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: qV.map((bb => (0, Gb.jsx)("button", {
                                      type: "button",
                                      className: Hb()("DocsVariantChip", {
                                        Active: Qb === bb
                                      }),
                                      onClick: () => {
                                        var Lb;
                                        Vb(Lb = bb), sb({
                                          ...ib,
                                          line: Lb
                                        })
                                      },
                                      children: bb
                                    }, bb)))
                                  }), (0, Gb.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Gb.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Gb.jsx)("input", {
                                      value: Sb,
                                      placeholder: "No name",
                                      onChange: bb => {
                                        rb(bb.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Gb.jsx)(tV, {
                                  synth: bb,
                                  onChange: Qb => {
                                    const Yb = {
                                      ...bb,
                                      ...Qb
                                    };
                                    Lb(Yb);
                                    const Vb = {
                                        ...ib,
                                        voice: Yb
                                      },
                                      Hb = performance.now();
                                    if (Hb - Xb.current >= DV) {
                                      Xb.current = Hb, Tb();
                                      const bb = (0, JV.h)(Vb).plan.blips[0];
                                      bb && (Fb.current = ZV((0, PV.l)(Yb), [{
                                        ...bb,
                                        atMs: 0
                                      }], Ab))
                                    }
                                    window.clearTimeout(wb.current), wb.current = window.setTimeout((() => {
                                      sb(ab.current)
                                    }), WV)
                                  }
                                })]
                              }), (0, Gb.jsx)(zb, {
                                code: xb,
                                lang: "ts"
                              })]
                            })
                          }
                          var vV = Qb(6900);
                          const RV = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            dV = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            bH = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${dV}`, "g"), vV.p],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, vV.p]
                            ];

                          function LH(bb) {
                            return `${bb.pageId}#${bb.anchor}`
                          }
                          let QH, YH, VH;

                          function HH(bb) {
                            const Lb = (0, Pb.j)(bb),
                              Qb = new Set;
                            for (const [, , Yb] of Lb.matchAll(Pb.c)) {
                              const bb = Yb.startsWith("#") ? ub(Yb) : null,
                                Lb = bb ? LH({
                                  pageId: bb.page.id,
                                  anchor: bb.anchor
                                }) : null;
                              null !== Lb && (QH || (QH = new Set(Ob.flatMap((bb => Kb(bb.layout) ? Cb(bb).sections.map((Lb => LH({
                                pageId: bb.id,
                                anchor: Lb.heading.anchor
                              }))) : [])))), QH).has(Lb) && Qb.add(Lb)
                            }
                            for (const [, , Yb] of Lb.matchAll(RV)) {
                              const bb = wL(Yb);
                              bb && Qb.add(LH(bb))
                            }
                            return Qb
                          }

                          function SH(bb, Lb) {
                            const Qb = new Set,
                              Yb = function(bb) {
                                return bb.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(bb);
                            for (const [, Vb] of Yb.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Qb.add(Vb);
                            for (const [Vb, Hb] of bH)
                              for (const [, bb] of(0, vV.i)(Yb, Vb, Hb)) Lb.has(bb) && Qb.add(bb);
                            return Qb
                          }

                          function rH(bb, Lb, Qb, Yb) {
                            const Vb = bb.get(Lb);
                            Vb ? !Yb && Vb.some((bb => bb.pageId === Qb.pageId)) || Vb.push(Qb) : bb.set(Lb, [Qb])
                          }
                          const fH = /^[A-Za-z_$][\w$]*$/;

                          function mH(bb) {
                            return fH.test(bb.name) ? bb.name : "options"
                          }

                          function AH(bb, Lb) {
                            const Qb = bb.params.map(mH).join(", ");
                            return Lb ? `${bb.name} = (${Qb}) => {\n\t\n}` : `api.${bb.name}(${Qb})`
                          }

                          function FH(bb) {
                            let {
                              method: Lb,
                              isCallback: Qb
                            } = bb;
                            return (0, Gb.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Gb.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Qb ? (0, Gb.jsxs)(Gb.Fragment, {
                                  children: [(0, Gb.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Lb.name
                                  }), (0, Gb.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Gb.jsxs)(Gb.Fragment, {
                                  children: [(0, Gb.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Gb.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Lb.name
                                  }), (0, Gb.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Lb.params.map(((bb, Qb) => (0, Gb.jsxs)(Yb.Fragment, {
                                  children: [Qb > 0 && (0, Gb.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Gb.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Lb.name}-${mH(bb)}`,
                                    children: bb.name
                                  })]
                                }, bb.name))), (0, Gb.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Qb ? ") => " : ")"
                                }), Qb && !Lb.returns && (0, Gb.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Lb.returns && Lb.returns.type && (0, Gb.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Qb && (0, Gb.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Gb.jsx)(JL, {
                                  type: Lb.returns.type
                                })]
                              })]
                            })
                          }

                          function wH(bb) {
                            let {
                              title: Lb,
                              references: Qb
                            } = bb;
                            const Vb = (0, Yb.useContext)(GL);
                            return (0, Gb.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Gb.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Lb
                              }), Qb.map((bb => (0, Gb.jsx)(Sb.c, {
                                to: yb(Vb, hb(bb.pageId), bb.anchor),
                                children: bb.label
                              }, `${bb.pageId}#${bb.anchor}`)))]
                            })
                          }

                          function XH(bb) {
                            var Lb, Qb;
                            let {
                              pageId: Yb,
                              anchor: Vb
                            } = bb;
                            const Hb = LH({
                                pageId: Yb,
                                anchor: Vb
                              }),
                              Sb = null !== (Lb = function() {
                                if (!VH) {
                                  VH = new Map;
                                  const Yb = new Set(Ob.filter((bb => "callbacks" === bb.layout)).flatMap((bb => Cb(bb).sections.map((bb => bb.heading.text)))));
                                  for (const Vb of Ob)
                                    if ("article" === Vb.layout || "snippets" === Vb.layout)
                                      for (const Hb of (0, Pb.x)(Cb(Vb)))
                                        for (const {
                                            code: Sb
                                          }
                                          of(0, Pb.l)(Hb.blocks))
                                          for (const rb of SH(Sb, Yb)) {
                                            const Yb = FL().get(rb);
                                            if (Yb) {
                                              var bb, Lb, Qb;
                                              const Sb = {
                                                pageId: Vb.id,
                                                anchor: null !== (bb = null === (Lb = Hb.heading) || void 0 === Lb ? void 0 : Lb.anchor) && void 0 !== bb ? bb : "",
                                                label: null !== (Qb = Vb.navTitle) && void 0 !== Qb ? Qb : Vb.title
                                              };
                                              rH(VH, LH(Yb), Sb, !1)
                                            }
                                          }
                                }
                                return VH
                              }().get(Hb)) && void 0 !== Lb ? Lb : [],
                              rb = null !== (Qb = function() {
                                if (!YH) {
                                  YH = new Map;
                                  const bb = hb("changelog");
                                  for (const Lb of Cb(bb).sections) {
                                    const Qb = new Set(Lb.blocks.flatMap((bb => [...HH(bb)])));
                                    for (const Yb of Qb) {
                                      const Qb = {
                                        pageId: bb.id,
                                        anchor: Lb.heading.anchor,
                                        label: Lb.heading.text
                                      };
                                      rH(YH, Yb, Qb, !0)
                                    }
                                  }
                                }
                                return YH
                              }().get(Hb)) && void 0 !== Qb ? Qb : [];
                            return 0 === Sb.length && 0 === rb.length ? null : (0, Gb.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Sb.length > 0 && (0, Gb.jsx)(wH, {
                                title: "Used in",
                                references: Sb
                              }), rb.length > 0 && (0, Gb.jsx)(wH, {
                                title: "Changelog",
                                references: rb
                              })]
                            })
                          }

                          function GH(bb) {
                            let {
                              method: Lb,
                              pageId: Qb,
                              anchor: Yb,
                              isCallback: Vb
                            } = bb;
                            const Hb = Vb ? void 0 : rL().get(Lb.name),
                              Sb = Lb.description.length > 0 || null === Hb || void 0 === Hb || !Hb.description ? Lb.description : (0, Pb.C)(Hb.description);
                            return (0, Gb.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Gb.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Gb.jsx)(mQ, {
                                  level: 2,
                                  text: Lb.name,
                                  anchor: Yb,
                                  className: "DocsCardTitle"
                                }), (0, Gb.jsx)(lb, {
                                  text: AH(Lb, Vb),
                                  label: Vb ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Gb.jsx)(FH, {
                                method: Lb,
                                isCallback: Vb
                              }), Hb && null !== Hb.deprecation && (0, Gb.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Gb.jsx)("strong", {
                                  children: "Deprecated"
                                }), Hb.deprecation && (0, Gb.jsxs)(Gb.Fragment, {
                                  children: [": ", (0, Gb.jsx)(zL, {
                                    text: (rb = Hb.deprecation, (0, vV.y)(rb, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, vV.m)("`\\w"), (bb => {
                                      let [Lb] = bb;
                                      return FL().has(Lb) ? `\`${Lb}\`` : Lb
                                    })))
                                  })]
                                })]
                              }), Sb.length > 0 && (0, Gb.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Gb.jsx)(XQ, {
                                  blocks: Sb
                                })
                              }), Lb.params.length > 0 && (0, Gb.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Gb.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Gb.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Lb.params.map((bb => (0, Gb.jsxs)("div", {
                                    id: `${Lb.name}-${mH(bb)}`,
                                    className: "DocsParam",
                                    children: [(0, Gb.jsxs)("dt", {
                                      children: [(0, Gb.jsx)("code", {
                                        className: "DocsParamName",
                                        children: bb.name
                                      }), (0, Gb.jsx)(JL, {
                                        type: bb.type
                                      })]
                                    }), bb.description && (0, Gb.jsx)("dd", {
                                      children: (0, Gb.jsx)(zL, {
                                        text: bb.description
                                      })
                                    })]
                                  }, bb.name)))
                                })]
                              }), Lb.returns && (Lb.returns.type || Lb.returns.description.length > 0) && (0, Gb.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Gb.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Gb.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Lb.returns.type && (0, Gb.jsx)(JL, {
                                    type: Lb.returns.type
                                  }), Lb.returns.description.length > 0 && (0, Gb.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Gb.jsx)(XQ, {
                                      blocks: Lb.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Gb.jsx)(XH, {
                                pageId: Qb,
                                anchor: Yb
                              })]
                            });
                            var rb
                          }

                          function TH(bb) {
                            var Lb;
                            return null !== bb.defaultValue && "undefined" !== bb.defaultValue ? bb.defaultValue : null !== (Lb = bb.example) && void 0 !== Lb ? Lb : "value"
                          }

                          function kH(bb) {
                            let {
                              setting: Lb,
                              pageId: Qb,
                              anchor: Yb,
                              setterSnippet: Vb
                            } = bb;
                            const Hb = null === Lb.defaultValue ? null : aL(Lb.defaultValue);
                            return (0, Gb.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Gb.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Gb.jsx)(mQ, {
                                  level: 2,
                                  text: Lb.name,
                                  anchor: Yb,
                                  className: "DocsCardTitle"
                                }), (0, Gb.jsx)(lb, {
                                  text: Vb(Lb.name, TH(Lb)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Gb.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Gb.jsxs)("div", {
                                  children: [(0, Gb.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Gb.jsx)("dd", {
                                    children: (0, Gb.jsx)(JL, {
                                      type: Lb.type
                                    })
                                  })]
                                }), null !== Lb.defaultValue && (0, Gb.jsxs)("div", {
                                  children: [(0, Gb.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Gb.jsx)("dd", {
                                    children: (0, Gb.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Hb && (0, Gb.jsx)(lL, {
                                        colour: Hb
                                      }), Lb.defaultValue]
                                    })
                                  })]
                                }), null !== Lb.example && (0, Gb.jsxs)("div", {
                                  children: [(0, Gb.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Gb.jsx)("dd", {
                                    children: (0, Gb.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Lb.example
                                    })
                                  })]
                                })]
                              }), Lb.description.length > 0 && (0, Gb.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Gb.jsx)(XQ, {
                                  blocks: Lb.description
                                })
                              }), (0, Gb.jsx)(XH, {
                                pageId: Qb,
                                anchor: Yb
                              })]
                            })
                          }

                          function iH(bb) {
                            let {
                              section: Lb
                            } = bb;
                            return (0, Gb.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Gb.jsx)(mQ, {
                                level: 2,
                                text: Lb.heading.text,
                                anchor: Lb.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Gb.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Gb.jsx)(XQ, {
                                  blocks: Lb.blocks
                                })
                              })]
                            })
                          }

                          function aH(bb) {
                            let {
                              section: Lb
                            } = bb;
                            return (0, Gb.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Gb.jsx)(mQ, {
                                level: Lb.heading.level,
                                text: Lb.heading.text,
                                anchor: Lb.heading.anchor
                              }), (0, Gb.jsx)(XQ, {
                                blocks: Lb.blocks
                              })]
                            })
                          }
                          const lH = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function NH(bb) {
                            let {
                              page: Lb,
                              section: Qb
                            } = bb;
                            if ("methods" === Lb.layout || "callbacks" === Lb.layout) return (0, Gb.jsx)(GH, {
                              method: zQ(Qb),
                              pageId: Lb.id,
                              anchor: Qb.heading.anchor,
                              isCallback: "callbacks" === Lb.layout
                            });
                            if ("settings" === Lb.layout) {
                              const bb = function(bb) {
                                const Lb = {
                                  name: bb.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Yb of bb.blocks) {
                                  var Qb;
                                  if (xQ(Yb)) continue;
                                  const bb = "paragraph" === Yb.kind ? Yb.text.match(PQ) : null;
                                  if (!bb) {
                                    Lb.description.push(Yb);
                                    continue
                                  }
                                  const Vb = null !== (Qb = sQ(bb[2])) && void 0 !== Qb ? Qb : bb[2];
                                  "Type" === bb[1] ? Lb.type = Vb : "Default" === bb[1] ? Lb.defaultValue = Vb : "" !== Vb && (Lb.example = Vb)
                                }
                                return Lb.type ? Lb : null
                              }(Qb);
                              if (bb) return (0, Gb.jsx)(kH, {
                                setting: bb,
                                pageId: Lb.id,
                                anchor: Qb.heading.anchor,
                                setterSnippet: Lb.setterSnippet
                              })
                            }
                            return "snippets" === Lb.layout ? (0, Gb.jsx)(iH, {
                              section: Qb
                            }) : "changelog" === Lb.layout ? (0, Gb.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Gb.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Gb.jsx)(mQ, {
                                  level: 2,
                                  text: Qb.heading.text,
                                  anchor: Qb.heading.anchor
                                })
                              }), (0, Gb.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Gb.jsx)(XQ, {
                                  blocks: gQ(Qb.blocks)
                                })
                              })]
                            }) : Lb.gallery ? (0, Gb.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Gb.jsx)(mQ, {
                                level: Qb.heading.level,
                                text: Qb.heading.text,
                                anchor: Qb.heading.anchor
                              }), (0, Gb.jsx)(JY, {
                                kind: Lb.gallery,
                                content: Cb(Lb),
                                blocks: Qb.blocks
                              })]
                            }) : (0, Gb.jsx)(aH, {
                              section: Qb
                            })
                          }

                          function sH(bb) {
                            let {
                              page: Lb,
                              onTocChange: Qb
                            } = bb;
                            const Vb = Cb(Lb),
                              [Hb, Sb] = (0, Yb.useState)(""),
                              rb = "article" !== Lb.layout,
                              fb = kQ(Lb.gallery) ? Lb.gallery : null,
                              mb = null !== fb,
                              Ab = Hb.trim().toLowerCase(),
                              Fb = (0, Yb.useRef)(null),
                              wb = (0, Yb.useCallback)((bb => {
                                var Lb;
                                null === (Lb = Fb.current) || void 0 === Lb || Lb.preview(bb)
                              }), []),
                              Xb = (0, Yb.useMemo)((() => {
                                if (!Lb.hasParticlePlayground) return [];
                                const bb = pQ(Vb.intro).find((bb => "names" === bb.kind && !bb.names.some((bb => null !== tQ(bb.name)))));
                                return "names" === (null === bb || void 0 === bb ? void 0 : bb.kind) ? bb.names.map((bb => bb.name)) : []
                              }), [Lb, Vb]),
                              Tb = (0, Yb.useMemo)((() => {
                                if (!Lb.hasTextPlayground) return [];
                                const bb = Vb.sections.flatMap((bb => bb.blocks.flatMap((bb => {
                                  var Lb;
                                  return (null !== (Lb = KQ(bb)) && void 0 !== Lb ? Lb : []).flatMap((bb => tL(bb.name) ? [bb.name] : []))
                                }))));
                                return [...new Set(bb)]
                              }), [Lb, Vb]),
                              kb = (0, Yb.useMemo)((() => Ab ? Vb.sections.filter((bb => function(bb, Lb) {
                                return !!bb.heading.text.toLowerCase().includes(Lb) || bb.blocks.some((bb => (0, Pb.j)(bb).toLowerCase().includes(Lb)))
                              }(bb, Ab))) : Vb.sections), [Vb, Ab]),
                              ib = (0, Yb.useMemo)((() => function(bb, Lb) {
                                return "article" !== bb.layout ? Lb.map((bb => ({
                                  anchor: bb.heading.anchor,
                                  text: bb.heading.text,
                                  level: 2
                                }))) : Lb.flatMap((bb => {
                                  const Lb = bb.blocks.flatMap((bb => "heading" === bb.kind && 3 === bb.level ? [{
                                    anchor: bb.anchor,
                                    text: bb.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: bb.heading.anchor,
                                    text: bb.heading.text,
                                    level: 2
                                  }, ...Lb]
                                }))
                              }(Lb, kb)), [Lb, kb]);
                            return (0, Yb.useEffect)((() => {
                              Qb(ib)
                            }), [ib, Qb]), (0, Gb.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Gb.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Gb.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: Vb.title || Lb.title
                                }), (0, Gb.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Lb.summary
                                }), (0, Gb.jsx)(ZY, {
                                  page: Lb
                                }), rb && (0, Gb.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Gb.jsxs)("span", {
                                    children: [(0, Gb.jsx)("strong", {
                                      children: Vb.sections.length
                                    }), " ", lH[Lb.layout]]
                                  })
                                })]
                              }), "" === Lb.slug && (0, Gb.jsx)(KY, {}), fb && (0, Gb.jsx)(jY, {
                                kind: fb
                              }, fb), Lb.hasParticlePlayground && (0, Gb.jsx)(rV, {
                                ref: Fb,
                                textures: Xb
                              }), !mb && Vb.intro.length > 0 && (0, Gb.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Lb.gallery ? (0, Gb.jsx)(iY.Provider, {
                                  value: Lb.hasParticlePlayground ? wb : null,
                                  children: (0, Gb.jsx)(JY, {
                                    kind: Lb.gallery,
                                    content: Vb,
                                    blocks: Vb.intro
                                  })
                                }) : (0, Gb.jsx)(XQ, {
                                  blocks: gQ(Vb.intro)
                                })
                              }), Lb.hasTextPlayground && (0, Gb.jsx)(zV, {
                                fontAwesomeIcons: Tb
                              }), Lb.hasVoicePlayground && (0, Gb.jsx)(nV, {}), Lb.childPageIds && (0, Gb.jsx)(KY, {
                                cards: Lb.childPageIds.map((bb => ({
                                  pageId: bb
                                }))),
                                label: Lb.title
                              }), rb && (0, Gb.jsx)(lQ, {
                                className: "DocsFilterBar",
                                value: Hb,
                                placeholder: `Filter ${Vb.sections.length} ${lH[Lb.layout]}\u2026`,
                                label: `Filter ${lH[Lb.layout]}`,
                                onChange: Sb,
                                count: Ab ? {
                                  visible: kb.length,
                                  total: Vb.sections.length
                                } : null
                              }), !mb && (0, Gb.jsxs)("div", {
                                className: `DocsSections Layout-${Lb.layout}`,
                                children: [kb.map((bb => (0, Gb.jsx)(NH, {
                                  page: Lb,
                                  section: bb
                                }, bb.heading.anchor))), 0 === kb.length && (0, Gb.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", lH[Lb.layout], " match \u201c", Hb, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const xH = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function zH(bb) {
                            let {
                              entry: Lb,
                              isActive: Qb,
                              onNavigate: Yb,
                              label: Vb,
                              children: Sb
                            } = bb;
                            return (0, Gb.jsx)("a", {
                              href: `#${Lb.anchor}`,
                              "aria-label": Vb,
                              className: Hb()(`Level${Lb.level}`, {
                                Active: Qb
                              }),
                              "aria-current": Qb ? "location" : void 0,
                              onClick: bb => {
                                bb.preventDefault(), Yb(Lb.anchor)
                              },
                              children: Sb
                            })
                          }

                          function PH(bb) {
                            let {
                              toc: Lb,
                              activeAnchor: Qb,
                              onNavigate: Vb
                            } = bb;
                            const Sb = Math.max(0, Lb.findIndex((bb => bb.anchor === Qb))),
                              rb = (0, Yb.useRef)(null),
                              fb = (0, Yb.useRef)(!1);
                            (0, Yb.useEffect)((() => {
                              var bb, Qb;
                              const Yb = null === (bb = rb.current) || void 0 === bb ? void 0 : bb.closest(".DocsToc"),
                                Vb = null === (Qb = rb.current) || void 0 === Qb ? void 0 : Qb.querySelector(".DocsTimelineNotch.Active");
                              if (!Yb || !Vb) return;
                              let Hb = 0;
                              if (Sb === Lb.length - 1) Hb = Yb.scrollHeight;
                              else if (Sb > 0) {
                                const bb = Yb.getBoundingClientRect(),
                                  Lb = Vb.getBoundingClientRect();
                                Hb = Yb.scrollTop + Lb.top + Lb.height / 2 - (bb.top + Yb.clientHeight / 2)
                              }
                              Yb.scrollTo({
                                top: Hb,
                                behavior: fb.current ? "smooth" : "auto"
                              }), fb.current = !0
                            }), [Sb, Lb.length]);
                            const mb = [];
                            return Lb.forEach(((bb, Lb) => {
                              var Qb, Yb, Vb;
                              const Hb = function(bb) {
                                  const Lb = bb.trim().match(xH);
                                  return Lb ? {
                                    day: Lb[1],
                                    month: `${Lb[2]} ${Lb[3]}`
                                  } : null
                                }(bb.text),
                                Sb = null !== (Qb = null === Hb || void 0 === Hb ? void 0 : Hb.month) && void 0 !== Qb ? Qb : null;
                              null !== Sb && (null === (Yb = mb.at(-1)) || void 0 === Yb ? void 0 : Yb.month) === Sb || mb.push({
                                month: Sb,
                                entries: []
                              }), mb.at(-1).entries.push({
                                entry: bb,
                                day: null !== (Vb = null === Hb || void 0 === Hb ? void 0 : Hb.day) && void 0 !== Vb ? Vb : null,
                                index: Lb
                              })
                            })), (0, Gb.jsx)("ol", {
                              ref: rb,
                              className: "DocsTimeline",
                              children: mb.map((bb => {
                                let {
                                  month: Lb,
                                  entries: Qb
                                } = bb;
                                return (0, Gb.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Lb && (0, Gb.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Lb
                                  }), (0, Gb.jsx)("ol", {
                                    children: Qb.map((bb => {
                                      let {
                                        entry: Lb,
                                        day: Qb,
                                        index: Yb
                                      } = bb;
                                      return (0, Gb.jsx)("li", {
                                        className: Hb()("DocsTimelineNotch", {
                                          Passed: Yb < Sb,
                                          Active: Yb === Sb
                                        }),
                                        children: (0, Gb.jsx)(zH, {
                                          entry: Lb,
                                          isActive: Yb === Sb,
                                          onNavigate: Vb,
                                          label: Lb.text,
                                          children: (0, Gb.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Qb && void 0 !== Qb ? Qb : Lb.text
                                          })
                                        })
                                      }, Lb.anchor)
                                    }))
                                  })]
                                }, Qb[0].entry.anchor)
                              }))
                            })
                          }

                          function gH(bb) {
                            let {
                              isChangelog: Lb,
                              toc: Qb,
                              activeAnchor: Yb,
                              onNavigate: Vb
                            } = bb;
                            return 0 === Qb.length ? null : (0, Gb.jsxs)(Gb.Fragment, {
                              children: [(0, Gb.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Lb ? "Updates" : "On this page"
                              }), Lb ? (0, Gb.jsx)(PH, {
                                toc: Qb,
                                activeAnchor: Yb,
                                onNavigate: Vb
                              }) : (0, Gb.jsx)("ul", {
                                children: Qb.map((bb => (0, Gb.jsx)("li", {
                                  children: (0, Gb.jsx)(zH, {
                                    entry: bb,
                                    isActive: bb.anchor === Yb,
                                    onNavigate: Vb,
                                    children: bb.text.replace(/`/g, "")
                                  })
                                }, bb.anchor)))
                              })]
                            })
                          }
                          const JH = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            eH = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            KH = 20,
                            pH = 10,
                            MH = 40,
                            oH = 120;
                          let jH;

                          function IH(bb) {
                            const Lb = bb.gallery;
                            if (!Lb) return [];
                            if (kQ(Lb)) return function(bb) {
                              return aQ(bb).entries.map((bb => bb.name))
                            }(Lb).map((Qb => ({
                              page: bb,
                              anchor: oQ(Lb, Qb),
                              title: Qb,
                              kind: eH[Lb],
                              text: "",
                              listedUnder: bb.title
                            })));
                            const Qb = Cb(bb);
                            return (0, Pb.x)(Qb).flatMap((Yb => {
                              const Vb = Yb.heading ? `${bb.title} \u203a ${Yb.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : bb.title;
                              return IQ(Lb, Qb, Yb.blocks).flatMap((Qb => "names" !== Qb.kind ? [] : Qb.names.map((Yb => {
                                const Hb = Qb.isSongs ? "Song" : eH[Lb];
                                return {
                                  page: bb,
                                  anchor: Yb.anchor,
                                  title: Yb.name,
                                  kind: Hb,
                                  text: "",
                                  listedUnder: Vb
                                }
                              }))))
                            }))
                          }

                          function EH(bb, Lb, Qb) {
                            const Yb = bb.title.toLowerCase();
                            let Vb = 0;
                            if (Yb === Lb) Vb = 100;
                            else if (Yb.startsWith(Lb)) Vb = 80;
                            else if (Yb.includes(Lb)) Vb = 60;
                            else if (Qb.every((bb => Yb.includes(bb)))) Vb = 45;
                            else {
                              if (!bb.text.toLowerCase().includes(Lb)) return 0;
                              Vb = 20
                            }
                            return Vb - Math.min(Yb.length / 10, 9) + ("Page" === bb.kind ? 8 : "Method" === bb.kind ? 3 : 0) - (bb.listedUnder ? KH : 0)
                          }

                          function OH(bb, Lb) {
                            const Qb = bb.toLowerCase().indexOf(Lb),
                              Yb = Math.max(0, Qb - oH / 3);
                            return `${Yb>0?"\u2026":""}${bb.slice(Yb,Yb+oH)}${Yb+oH<bb.length?"\u2026":""}`
                          }

                          function BH(bb) {
                            let {
                              text: Lb,
                              query: Qb
                            } = bb;
                            const Yb = Qb ? Lb.toLowerCase().indexOf(Qb) : -1;
                            return -1 === Yb ? (0, Gb.jsx)(Gb.Fragment, {
                              children: Lb
                            }) : (0, Gb.jsxs)(Gb.Fragment, {
                              children: [Lb.slice(0, Yb), (0, Gb.jsx)("mark", {
                                children: Lb.slice(Yb, Yb + Qb.length)
                              }), Lb.slice(Yb + Qb.length)]
                            })
                          }

                          function hH(bb) {
                            let {
                              basePath: Lb,
                              onClose: Qb
                            } = bb;
                            const Vb = (0, rb.y)(),
                              [Sb, fb] = (0, Yb.useState)(""),
                              [mb, Ab] = (0, Yb.useState)(0),
                              Fb = (0, Yb.useRef)(null),
                              wb = (0, Yb.useRef)(null),
                              Xb = Sb.trim().toLowerCase(),
                              Tb = (0, Yb.useMemo)((() => {
                                const bb = (jH || (jH = Ob.flatMap((bb => {
                                  const Lb = Cb(bb);
                                  return [{
                                    page: bb,
                                    anchor: "",
                                    title: bb.title,
                                    kind: "Page",
                                    text: bb.summary
                                  }, ...Lb.sections.flatMap((Lb => {
                                    const Qb = Lb.blocks.filter((bb => "paragraph" === bb.kind)).map(Pb.j).join(" ").replace(/[`*]/g, ""),
                                      Yb = {
                                        page: bb,
                                        anchor: Lb.heading.anchor,
                                        title: Lb.heading.text.replace(/`/g, ""),
                                        kind: JH[bb.layout],
                                        text: Qb
                                      },
                                      Vb = Lb.blocks.flatMap((Lb => "article" === bb.layout && "heading" === Lb.kind && 3 === Lb.level ? [{
                                        page: bb,
                                        anchor: Lb.anchor,
                                        title: Lb.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: Yb.title
                                      }] : []));
                                    return [Yb, ...Vb]
                                  })), ...IH(bb)]
                                }))), jH);
                                if (!Xb) return bb.filter((bb => "Page" === bb.kind));
                                const Lb = Xb.split(/\s+/);
                                let Qb = 0;
                                return bb.map((bb => ({
                                  entry: bb,
                                  score: EH(bb, Xb, Lb)
                                }))).filter((bb => bb.score > 0)).sort(((bb, Lb) => Lb.score - bb.score)).filter((bb => !bb.entry.listedUnder || (Qb++, Qb <= pH))).slice(0, MH).map((bb => bb.entry))
                              }), [Xb]);
                            (0, Yb.useEffect)((() => {
                              Ab(0)
                            }), [Xb]), (0, Yb.useEffect)((() => {
                              const bb = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === bb || void 0 === bb || bb.focus()
                              }
                            }), []), (0, Yb.useEffect)((() => {
                              var bb, Lb;
                              null === (bb = Fb.current) || void 0 === bb || null === (Lb = bb.querySelector(".Active")) || void 0 === Lb || Lb.scrollIntoView({
                                block: "nearest"
                              })
                            }), [mb]);
                            const ib = bb => {
                              Vb(yb(Lb, bb.page, bb.anchor)), Qb()
                            };
                            return (0, Gb.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: bb => {
                                bb.target === bb.currentTarget && Qb()
                              },
                              children: (0, Gb.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: bb => {
                                  bb.target !== wb.current && bb.preventDefault()
                                },
                                onKeyDown: bb => {
                                  if ("Escape" === bb.key) Qb();
                                  else if ("Tab" === bb.key) {
                                    var Lb;
                                    bb.preventDefault(), null === (Lb = wb.current) || void 0 === Lb || Lb.focus()
                                  }
                                },
                                children: [(0, Gb.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Gb.jsx)(kb, {
                                    name: "magnifying-glass"
                                  }), (0, Gb.jsx)("input", {
                                    ref: wb,
                                    autoFocus: !0,
                                    value: Sb,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Tb.length > 0 ? `DocsSearchResult-${mb}` : void 0,
                                    onChange: bb => {
                                      fb(bb.target.value)
                                    },
                                    onKeyDown: bb => {
                                      if ("ArrowDown" === bb.key || "ArrowUp" === bb.key) {
                                        bb.preventDefault();
                                        const Lb = "ArrowDown" === bb.key ? 1 : -1;
                                        Ab((mb + Lb + Tb.length) % Math.max(Tb.length, 1))
                                      } else "Enter" === bb.key && Tb[mb] && ib(Tb[mb])
                                    }
                                  }), (0, Gb.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Gb.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Fb,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Xb && (0, Gb.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Tb.map(((bb, Lb) => {
                                    var Qb;
                                    return (0, Gb.jsxs)("li", {
                                      id: `DocsSearchResult-${Lb}`,
                                      role: "option",
                                      "aria-selected": Lb === mb,
                                      className: Hb()("DocsSearchResult", {
                                        Active: Lb === mb
                                      }),
                                      onMouseMove: () => {
                                        Ab(Lb)
                                      },
                                      onClick: () => {
                                        ib(bb)
                                      },
                                      children: [(0, Gb.jsx)(kb, {
                                        name: bb.page.icon
                                      }), (0, Gb.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Gb.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Gb.jsx)(BH, {
                                            text: bb.title,
                                            query: Xb
                                          })
                                        }), bb.text && (0, Gb.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Gb.jsx)(BH, {
                                            text: OH(bb.text, Xb),
                                            query: Xb
                                          })
                                        })]
                                      }), (0, Gb.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === bb.kind ? "Page" : null !== (Qb = bb.listedUnder) && void 0 !== Qb ? Qb : `${bb.kind} \xb7 ${bb.page.title}`
                                      })]
                                    }, `${bb.page.id}#${bb.anchor}`)
                                  })), Xb && 0 === Tb.length && (0, Gb.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Sb, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function tH(bb, Lb) {
                            if (Lb < 10) return `${bb.toFixed(1)}s`;
                            const Qb = Math.floor(bb);
                            return `${Math.floor(Qb/60)}:${String(Qb%60).padStart(2,"0")}`
                          }

                          function CH() {
                            const bb = AY((bb => bb.track)),
                              Lb = AY((bb => bb.volume)),
                              [Qb, Vb] = (0, Yb.useState)(0),
                              Sb = (0, Yb.useRef)(LY);
                            if ((0, Yb.useEffect)((() => {
                                if (!bb) return;
                                if (Vb(GY()), "playing" !== bb.status) return;
                                let Lb = 0;
                                const Qb = () => {
                                  Vb(GY()), Lb = requestAnimationFrame(Qb)
                                };
                                return Lb = requestAnimationFrame(Qb), () => {
                                  cancelAnimationFrame(Lb)
                                }
                              }), [bb]), !bb) return null;
                            const rb = "paused" !== bb.status,
                              fb = Math.min(Qb, bb.duration);
                            return (0, Gb.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Gb.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Gb.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": rb ? `Pause ${bb.name}` : `Play ${bb.name}`,
                                  onClick: XY,
                                  children: (0, Gb.jsx)(kb, {
                                    name: rb ? "pause" : "play"
                                  })
                                }), (0, Gb.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Gb.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Gb.jsx)("code", {
                                      children: bb.name
                                    }), (0, Gb.jsx)("span", {
                                      children: bb.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Gb.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Gb.jsx)("span", {
                                      children: tH(fb, bb.duration)
                                    }), (0, Gb.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: bb.duration || 1,
                                      step: .01,
                                      value: fb,
                                      disabled: 0 === bb.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${tH(fb,bb.duration)} of ${tH(bb.duration,bb.duration)}`,
                                      onChange: bb => {
                                        const Lb = Number(bb.target.value);
                                        ! function(bb) {
                                          var Lb;
                                          SY = bb, null === (Lb = VY) || void 0 === Lb || Lb.seek(bb)
                                        }(Lb), Vb(Lb)
                                      }
                                    }), (0, Gb.jsx)("span", {
                                      children: bb.duration > 0 ? tH(bb.duration, bb.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Gb.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Gb.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Lb ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Lb ? TY(Sb.current) : (Sb.current = Lb, TY(0))
                                    },
                                    children: (0, Gb.jsx)(kb, {
                                      name: "volume",
                                      className: Hb()({
                                        Muted: 0 === Lb
                                      })
                                    })
                                  }), (0, Gb.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Lb,
                                    "aria-label": "Volume",
                                    onChange: bb => {
                                      TY(Number(bb.target.value))
                                    }
                                  })]
                                }), (0, Gb.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Lb;
                                    null === (Lb = document.querySelector(`[data-docs-track="${CSS.escape(QY(bb.name,bb.isSong))}"]`)) || void 0 === Lb || Lb.focus(), kY()
                                  },
                                  children: (0, Gb.jsx)(kb, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var qH = Qb(40);
                          const uH = "docsTheme",
                            cH = window.matchMedia("(prefers-color-scheme: light)");

                          function yH(bb) {
                            let {
                              theme: Lb,
                              onChange: Qb
                            } = bb;
                            const Yb = "dark" === Lb ? "light" : "dark";
                            return (0, Gb.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Yb} theme`,
                              title: `Switch to ${Yb} theme`,
                              onClick: () => {
                                Qb(Yb)
                              },
                              children: (0, Gb.jsx)(kb, {
                                name: "dark" === Lb ? "moon" : "sun"
                              })
                            })
                          }
                          const WH = "https://github.com/Bloxdy/code-api",
                            DH = "https://discord.gg/playbloxd",
                            UH = 180,
                            ZH = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function nH(bb) {
                            let {
                              basePath: Lb,
                              activePageId: Qb,
                              onNavigate: Yb
                            } = bb;
                            return (0, Gb.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Bb.map((bb => (0, Gb.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Gb.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: bb.title
                                }), bb.pageIds.map((bb => {
                                  var Vb;
                                  const rb = hb(bb);
                                  return (0, Gb.jsxs)(Sb.c, {
                                    to: yb(Lb, rb),
                                    className: Hb()("DocsNavLink", {
                                      Active: rb.id === Qb
                                    }),
                                    "aria-current": rb.id === Qb ? "page" : void 0,
                                    onClick: Yb,
                                    children: [(0, Gb.jsx)(kb, {
                                      name: rb.icon
                                    }), (0, Gb.jsx)("span", {
                                      children: null !== (Vb = rb.navTitle) && void 0 !== Vb ? Vb : rb.title
                                    })]
                                  }, rb.id)
                                }))]
                              }, bb.title)))
                            })
                          }

                          function vH(bb) {
                            let {
                              basePath: Lb,
                              pageId: Qb
                            } = bb;
                            const Yb = Bb.flatMap((bb => bb.pageIds)),
                              Vb = Yb.indexOf(Qb),
                              Hb = Vb > 0 ? hb(Yb[Vb - 1]) : null,
                              rb = Vb < Yb.length - 1 ? hb(Yb[Vb + 1]) : null;
                            return (0, Gb.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Hb ? (0, Gb.jsxs)(Sb.c, {
                                className: "DocsPagerLink Previous",
                                to: yb(Lb, Hb),
                                children: [(0, Gb.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Gb.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Hb.title
                                })]
                              }) : (0, Gb.jsx)("span", {}), rb && (0, Gb.jsxs)(Sb.c, {
                                className: "DocsPagerLink Next",
                                to: yb(Lb, rb),
                                children: [(0, Gb.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Gb.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: rb.title
                                })]
                              })]
                            })
                          }

                          function RH(bb) {
                            let {
                              basePath: Lb,
                              embedded: Qb = !1
                            } = bb;
                            const {
                              pageSlug: Vb = ""
                            } = (0, rb.B)(), mb = (0, rb.v)(), Ab = (0, rb.y)(), Fb = (wb = Vb, Ob.find((bb => bb.slug === wb)));
                            var wb;
                            const [Xb, Tb] = function() {
                              const [bb, Lb] = (0, Yb.useState)((() => {
                                const bb = qH.j.getItem(uH);
                                return "dark" === bb || "light" === bb ? bb : null
                              })), [Qb, Vb] = (0, Yb.useState)(cH.matches ? "light" : "dark");
                              return (0, Yb.useEffect)((() => {
                                const bb = () => {
                                  Vb(cH.matches ? "light" : "dark")
                                };
                                return cH.addEventListener("change", bb), () => {
                                  cH.removeEventListener("change", bb)
                                }
                              }), []), [null !== bb && void 0 !== bb ? bb : Qb, bb => {
                                qH.j.setItem(uH, bb), Lb(bb)
                              }]
                            }(), [ib, ab] = (0, Yb.useState)(null), [lb, Nb] = (0, Yb.useState)(!1), [sb, xb] = (0, Yb.useState)(!1), [zb, gb] = (0, Yb.useState)([]), Jb = function(bb, Lb) {
                              const [Qb, Vb] = (0, Yb.useState)("");
                              return (0, Yb.useEffect)((() => {
                                if (!Lb) return;
                                let Qb = 0;
                                const Yb = () => {
                                    var Yb, Hb;
                                    Qb = 0;
                                    const Sb = Lb.getBoundingClientRect().top + UH;
                                    let rb = null !== (Yb = null === (Hb = bb[0]) || void 0 === Hb ? void 0 : Hb.anchor) && void 0 !== Yb ? Yb : "";
                                    for (const Lb of bb) {
                                      const bb = document.getElementById(Lb.anchor);
                                      bb && bb.getBoundingClientRect().top <= Sb && (rb = Lb.anchor)
                                    }
                                    Lb.scrollTop + Lb.clientHeight >= Lb.scrollHeight - 2 && Lb.scrollTop > 0 && bb.length > 0 && (rb = bb[bb.length - 1].anchor), Vb(rb)
                                  },
                                  Hb = () => {
                                    Qb || (Qb = requestAnimationFrame(Yb))
                                  };
                                return Yb(), Lb.addEventListener("scroll", Hb, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Qb), Lb.removeEventListener("scroll", Hb)
                                }
                              }), [bb, Lb]), Qb
                            }(zb, ib), eb = "" === Vb && mb.hash ? function(bb) {
                              const Lb = (0, Pb.s)(bb);
                              if (qb(hb("welcome"), Lb)) return null;
                              const Qb = Object.hasOwn(cb, Lb) ? cb[Lb] : null;
                              if (Qb) return {
                                page: hb(Qb.pageId),
                                anchor: Qb.anchor
                              };
                              const Yb = hb("readme");
                              return qb(Yb, Lb) ? {
                                page: Yb,
                                anchor: Lb
                              } : ub(`#${Lb}`)
                            }(mb.hash) : null;
                            (0, Yb.useEffect)((() => (fb.c.set({
                              musicOnFromPage: !1
                            }), () => {
                              fb.c.set({
                                musicOnFromPage: !0
                              }), kY()
                            })), []), (0, Yb.useEffect)((() => {
                              const bb = bb => {
                                const Lb = bb.target;
                                if (Lb.closest(".DocsTextDialog")) return;
                                const Qb = Lb.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Lb.tagName);
                                "k" === bb.key && (bb.metaKey || bb.ctrlKey) || "/" === bb.key && !Qb ? (bb.preventDefault(), xb(!0)) : "Escape" === bb.key && Nb(!1)
                              };
                              return window.addEventListener("keydown", bb), () => {
                                window.removeEventListener("keydown", bb)
                              }
                            }), []);
                            const Kb = (0, Yb.useRef)(null);
                            (0, Yb.useLayoutEffect)((() => {
                              var bb, Lb;
                              if (!ib) return;
                              const Qb = Kb.current === mb.pathname;
                              Kb.current = mb.pathname;
                              const Yb = (0, Pb.s)(mb.hash),
                                Vb = Yb ? document.getElementById(Yb) : null;
                              if (null === (bb = ib.querySelector(".DocsTargeted")) || void 0 === bb || bb.classList.remove("DocsTargeted"), null === Vb || void 0 === Vb || null === (Lb = Vb.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Lb || Lb.classList.add("DocsTargeted"), Vb) {
                                var Hb;
                                const bb = Vb.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Hb = Vb.closest(".DocsChangelogEntry")) && void 0 !== Hb ? Hb : Vb).scrollIntoView({
                                  block: bb ? "center" : "start",
                                  behavior: Qb ? "smooth" : "auto"
                                })
                              } else Qb || ib.scrollTo({
                                top: 0
                              })
                            }), [ib, mb.pathname, mb.hash, mb.key]);
                            const pb = (0, Yb.useCallback)((() => {
                                Nb(!1)
                              }), []),
                              Mb = (0, Yb.useCallback)((bb => {
                                Ab({
                                  hash: bb
                                })
                              }), [Ab]);
                            if (eb) return (0, Gb.jsx)(rb.d, {
                              replace: !0,
                              to: yb(Lb, eb.page, eb.anchor)
                            });
                            if (!Fb) return (0, Gb.jsx)(rb.d, {
                              replace: !0,
                              to: Lb
                            });
                            const ob = Qb ? "div" : "main";
                            return (0, Gb.jsx)(GL.Provider, {
                              value: Lb,
                              children: (0, Gb.jsx)(TL.Provider, {
                                value: ib,
                                children: (0, Gb.jsxs)("div", {
                                  ref: ab,
                                  className: Hb()("DocsSite", {
                                    Embedded: Qb,
                                    NavOpen: lb
                                  }),
                                  "data-theme": Xb,
                                  children: [(0, Gb.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Gb.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": lb ? "Close menu" : "Open menu",
                                      "aria-expanded": lb,
                                      onClick: () => {
                                        Nb(!lb)
                                      },
                                      children: (0, Gb.jsx)(kb, {
                                        name: lb ? "cross" : "menu"
                                      })
                                    }), (0, Gb.jsxs)(Sb.c, {
                                      to: Lb,
                                      className: "DocsBrand",
                                      children: [(0, Gb.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Gb.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Gb.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Gb.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        xb(!0)
                                      },
                                      children: [(0, Gb.jsx)(kb, {
                                        name: "magnifying-glass"
                                      }), (0, Gb.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Gb.jsxs)("kbd", {
                                        children: [ZH ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Gb.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Gb.jsxs)("a", {
                                        href: DH,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Gb.jsx)(kb, {
                                          name: "discord"
                                        }), (0, Gb.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Gb.jsxs)("a", {
                                        href: WH,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Gb.jsx)(kb, {
                                          name: "external-link"
                                        }), (0, Gb.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Qb && (0, Gb.jsxs)(Sb.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Gb.jsx)(kb, {
                                          name: "play"
                                        }), (0, Gb.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Gb.jsx)(yH, {
                                        theme: Xb,
                                        onChange: Tb
                                      })]
                                    })]
                                  }), (0, Gb.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Gb.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Gb.jsx)(nH, {
                                        basePath: Lb,
                                        activePageId: Fb.id,
                                        onNavigate: pb
                                      })
                                    }), (0, Gb.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: pb
                                    }), (0, Gb.jsxs)(ob, {
                                      className: "DocsMain",
                                      children: [(0, Gb.jsx)(sH, {
                                        page: Fb,
                                        onTocChange: gb
                                      }, Fb.id), (0, Gb.jsx)(vH, {
                                        basePath: Lb,
                                        pageId: Fb.id
                                      })]
                                    }), (0, Gb.jsx)("aside", {
                                      className: Hb()("DocsToc", {
                                        Timeline: "changelog" === Fb.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Gb.jsx)(gH, {
                                        isChangelog: "changelog" === Fb.layout,
                                        toc: zb,
                                        activeAnchor: Jb,
                                        onNavigate: Mb
                                      })
                                    })]
                                  }), (0, Gb.jsx)(CH, {}), sb && (0, Gb.jsx)(hH, {
                                    basePath: Lb,
                                    onClose: () => {
                                      xb(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6864: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            e: () => rb
                          });
                          var Yb = Qb(73),
                            Vb = Qb(430),
                            Hb = Qb(2556),
                            Sb = Qb(1569);

                          function rb(bb) {
                            let {
                              text: Lb
                            } = bb;
                            const Qb = [];
                            let rb = "";
                            return (0, Vb.lc)(Lb).forEach(((bb, Lb) => {
                              if ("string" === typeof bb || !(0, Hb.g)(bb.icon)) return void(rb += "string" === typeof bb ? bb : bb.icon);
                              const Vb = Math.max(0, rb.trimEnd().search(/\S{1,12}$/));
                              Qb.push((0, Sb.jsxs)(Yb.Fragment, {
                                children: [rb.slice(0, Vb), (0, Sb.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [rb.slice(Vb), (0, Sb.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": bb.icon,
                                    children: (0, Sb.jsx)(Hb.c, {
                                      itemName: bb.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, Lb)), rb = ""
                            })), Qb.push(rb), (0, Sb.jsx)(Sb.Fragment, {
                              children: Qb
                            })
                          }
                        }, 6793: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            f: () => ab,
                            b: () => ib
                          });
                          var Yb = Qb(73),
                            Vb = Qb(1804),
                            Hb = Qb(2367),
                            Sb = Qb(6796),
                            rb = Qb(1569);
                          const fb = (0, Yb.memo)((function(bb) {
                            let {
                              initialParameters: Lb
                            } = bb;
                            const Qb = (0, Yb.useRef)(null),
                              Vb = (0, Yb.useRef)(null),
                              fb = (0, Yb.useRef)(0),
                              mb = (0, Yb.useRef)(null),
                              Ab = Lb.description,
                              Fb = Lb.fQ,
                              {
                                scale: wb,
                                rotation: Xb
                              } = null !== Lb && void 0 !== Lb ? Lb : {},
                              Gb = (0, Sb.e)();
                            return (0, Yb.useEffect)((() => {
                              const bb = Gb.onFrame((() => {
                                const bb = Gb.getState();
                                if (!bb.isActive || !Qb.current || !Vb.current) return;
                                const Lb = bb.state;
                                if (Qb.current.value = Lb.progress, Lb.clickCount > fb.current) {
                                  fb.current = Lb.clickCount;
                                  const bb = Vb.current;
                                  bb.classList.add("pulse"), mb.current = setTimeout((() => {
                                    bb.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(mb.current), bb()
                              }
                            }), [Gb]), (0, rb.jsx)(rb.Fragment, {
                              children: (0, rb.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== wb && {
                                    "--scale": wb
                                  },
                                  ...null !== Xb && {
                                    "--rotation": `${Xb}deg`
                                  }
                                },
                                children: [(0, rb.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: Qb
                                }), (0, rb.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: Vb,
                                  children: (0, rb.jsx)(Hb.d, {
                                    text: [{
                                      icon: Fb
                                    }]
                                  })
                                }), (0, rb.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, rb.jsx)(Hb.d, {
                                    text: Ab
                                  })
                                })]
                              })
                            })
                          }));
                          var mb = Qb(1385),
                            Ab = Qb.n(mb);
                          const Fb = 2 * Math.PI * 90,
                            wb = (0, Yb.memo)((function(bb) {
                              let {
                                initialParameters: Lb
                              } = bb;
                              const Qb = (0, Yb.useRef)(null),
                                Vb = (0, Yb.useRef)(null),
                                fb = (0, Yb.useRef)(null),
                                mb = Lb.label,
                                wb = Lb.icon,
                                Xb = Lb.FQ,
                                {
                                  scale: Gb,
                                  rotation: Tb,
                                  wQ: kb
                                } = null !== Lb && void 0 !== Lb ? Lb : {},
                                ib = (0, Sb.e)();
                              return (0, Yb.useEffect)((() => {
                                const bb = ib.onFrame((() => {
                                  var bb, Lb;
                                  const Yb = ib.getState();
                                  if (!Yb.isActive || !Vb.current) return;
                                  const Hb = Yb.state,
                                    Sb = null !== (bb = Hb.timeRemaining) && void 0 !== bb ? bb : 0,
                                    rb = null !== (Lb = Hb.AQ) && void 0 !== Lb ? Lb : 1,
                                    mb = Fb * (1 - Sb / rb);
                                  Vb.current.style.strokeDashoffset = `${mb}`, Qb.current && (Qb.current.style.opacity = Sb > 0 ? "1" : "0"), fb.current && Xb && (fb.current.textContent = `${(Sb/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  bb()
                                }
                              }), [ib, Xb]), (0, rb.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: Qb,
                                style: {
                                  ...null !== Gb && {
                                    "--scale": Gb
                                  },
                                  ...null !== Tb && {
                                    "--rotation": `${Tb}deg`
                                  }
                                },
                                children: [(0, rb.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, rb.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, rb.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, rb.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: Fb,
                                      ref: Vb
                                    })]
                                  }), (0, rb.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, rb.jsx)(Hb.d, {
                                      text: [{
                                        icon: wb
                                      }],
                                      className: Ab()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: kb
                                      })
                                    })
                                  })]
                                }), (0, rb.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, rb.jsx)(Hb.d, {
                                    text: mb,
                                    className: "QTETimedClickLabelText"
                                  }), Xb && (0, rb.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: fb
                                  })]
                                })]
                              })
                            })),
                            Xb = (0, Yb.memo)((function(bb) {
                              let {
                                initialParameters: Lb
                              } = bb;
                              const Qb = (0, Yb.useRef)(null),
                                Vb = (0, Yb.useRef)(null),
                                fb = (0, Yb.useRef)(null),
                                mb = (0, Yb.useRef)(!1),
                                Ab = Lb.description,
                                Fb = null === Lb || void 0 === Lb ? void 0 : Lb.icon,
                                wb = (0, Sb.e)();
                              return (0, Yb.useEffect)((() => {
                                const bb = wb.onFrame((() => {
                                  const bb = wb.getState();
                                  if (!bb.isActive) return;
                                  const Lb = bb.state;
                                  if (Qb.current) {
                                    const bb = 100 * (Lb.catchZonePosition - Lb.TQ / 2);
                                    Qb.current.style.left = `${bb}%`, Qb.current.style.width = 100 * Lb.TQ + "%", Lb.isCatching !== mb.current && (mb.current = Lb.isCatching, Lb.isCatching ? Qb.current.classList.add("catching") : Qb.current.classList.remove("catching"))
                                  }
                                  Vb.current && (Vb.current.style.left = 100 * Lb.moverPosition + "%"), fb.current && (fb.current.value = Lb.progress)
                                }));
                                return () => {
                                  bb()
                                }
                              }), [wb]), (0, rb.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, rb.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, rb.jsx)(Hb.d, {
                                    text: Ab
                                  })
                                }), (0, rb.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: fb
                                }), (0, rb.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, rb.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: Qb
                                  }), (0, rb.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: Vb,
                                    children: (0, rb.jsx)("span", {
                                      children: Fb && (0, rb.jsx)(Hb.d, {
                                        text: [{
                                          icon: Fb,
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
                          var Gb = Qb(745);
                          const Tb = (0, Yb.memo)((function(bb) {
                              let {
                                initialParameters: Lb
                              } = bb;
                              const Qb = (0, Yb.useRef)(null),
                                Vb = Lb.label,
                                fb = Lb.xQ,
                                {
                                  icon: mb,
                                  scale: Ab,
                                  rotation: Fb
                                } = null !== Lb && void 0 !== Lb ? Lb : {},
                                wb = 100 * (.5 - fb / 2),
                                Xb = 100 * fb,
                                Tb = (0, Sb.e)();
                              return (0, Yb.useEffect)((() => {
                                const bb = Tb.onFrame((() => {
                                  const bb = Tb.getState();
                                  if (!bb.isActive || !Qb.current) return;
                                  const Lb = bb.state;
                                  Qb.current.style.left = 100 * Lb.markerPosition + "%"
                                }));
                                return () => {
                                  bb()
                                }
                              }), [Tb]), (0, rb.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, Gb.I)(Ab) && {
                                    "--scale": Ab
                                  },
                                  ...!(0, Gb.I)(Fb) && {
                                    "--rotation": `${Fb}deg`
                                  }
                                },
                                children: [mb && (0, rb.jsx)(Hb.d, {
                                  text: [{
                                    icon: mb
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, rb.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, rb.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${wb}%`,
                                      width: `${Xb}%`
                                    }
                                  }), (0, rb.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: Qb
                                  })]
                                }), (0, rb.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, rb.jsx)(Hb.d, {
                                    text: Vb
                                  })
                                })]
                              })
                            })),
                            kb = (0, Yb.memo)((function(bb) {
                              let {
                                initialParameters: Lb
                              } = bb;
                              const Qb = (0, Yb.useRef)(null),
                                [Vb, fb] = (0, Yb.useState)((() => new Array(Lb.gQ).fill("pending"))),
                                [mb, Ab] = (0, Yb.useState)((() => {
                                  const bb = Lb.KQ;
                                  return (0, Gb.I)(bb) || bb <= 0 ? [] : new Array(bb).fill("pending")
                                })),
                                Fb = Lb.label,
                                {
                                  icon: wb
                                } = Lb,
                                Xb = (0, Yb.useRef)(0),
                                Tb = (0, Yb.useRef)(0),
                                kb = (0, Yb.useRef)([]),
                                ib = (0, Sb.e)();
                              return (0, Yb.useEffect)((() => {
                                const bb = ib.onFrame((() => {
                                  const bb = ib.getState();
                                  if (!bb.isActive || !Qb.current) return;
                                  const Lb = bb.state,
                                    Yb = 30 + 60 * Lb.outerCircleProgress;
                                  if (Qb.current.setAttribute("r", String(Yb)), !0 === Lb.lastClickResult && Lb.successes > Xb.current) {
                                    Qb.current.classList.remove("QTERhythmClickOuterCircle--miss"), Qb.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const bb = setTimeout((() => {
                                      var bb;
                                      null === (bb = Qb.current) || void 0 === bb || bb.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    kb.current.push(bb)
                                  } else if (!1 === Lb.lastClickResult && Lb.misses > Tb.current) {
                                    Qb.current.classList.remove("QTERhythmClickOuterCircle--hit"), Qb.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const bb = setTimeout((() => {
                                      var bb;
                                      null === (bb = Qb.current) || void 0 === bb || bb.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    kb.current.push(bb)
                                  }
                                  Lb.successes === Xb.current && Lb.misses === Tb.current || (Xb.current = Lb.successes, Tb.current = Lb.misses, fb((bb => {
                                    const Qb = [...bb];
                                    for (let Yb = 0; Yb < Lb.gQ; Yb++) Qb[Yb] = Yb < Lb.successes ? "success" : "pending";
                                    return Qb
                                  })), Ab((bb => {
                                    if (0 === bb.length) return bb;
                                    const Qb = [...bb];
                                    for (let Yb = 0; Yb < Qb.length; Yb++) Qb[Yb] = Yb < Lb.misses ? "miss" : "pending";
                                    return Qb
                                  })))
                                }));
                                return () => {
                                  bb();
                                  for (const bb of kb.current) clearTimeout(bb);
                                  kb.current = []
                                }
                              }), [ib]), (0, rb.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, rb.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Vb.map(((bb, Lb) => (0, rb.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === bb ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, Lb)))
                                }), (0, rb.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, rb.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, rb.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, rb.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: Qb
                                    })]
                                  }), wb && (0, rb.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, rb.jsx)(Hb.d, {
                                      text: [{
                                        icon: wb
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), mb.length > 0 && (0, rb.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: mb.map(((bb, Lb) => (0, rb.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === bb ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, Lb)))
                                }), (0, rb.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, rb.jsx)(Hb.d, {
                                    text: Fb
                                  })
                                })]
                              })
                            }));

                          function ib(bb) {
                            let {
                              qte: Lb
                            } = bb;
                            switch (Lb.type) {
                              case "progressBar":
                                return (0, rb.jsx)(fb, {
                                  initialParameters: Lb.parameters
                                });
                              case "timedClick":
                                return (0, rb.jsx)(wb, {
                                  initialParameters: Lb.parameters
                                });
                              case "gravityBar":
                                return (0, rb.jsx)(Xb, {
                                  initialParameters: Lb.parameters
                                });
                              case "precisionBar":
                                return (0, rb.jsx)(Tb, {
                                  initialParameters: Lb.parameters
                                });
                              case "rhythmClick":
                                return (0, rb.jsx)(kb, {
                                  initialParameters: Lb.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const ab = (0, Yb.memo)((function() {
                            const [bb, Lb] = (0, Yb.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, Vb.d)("qteStateUpdated", (bb => {
                              Lb(bb)
                            })), bb.isActive && bb.type ? (0, rb.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, rb.jsx)(ib, {
                                qte: bb
                              })
                            }) : null
                          }))
                        }, 6796: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            c: () => rb,
                            e: () => fb
                          });
                          var Yb = Qb(73),
                            Vb = Qb(1589),
                            Hb = Qb(6799);
                          const Sb = {
                              getState: () => Hb.b.getCurrentState(),
                              onFrame: Vb.X
                            },
                            rb = (0, Yb.createContext)(Sb);

                          function fb() {
                            return (0, Yb.useContext)(rb)
                          }
                        }, 6870: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            e: () => Ib,
                            h: () => jb
                          });
                          var Yb = Qb(6878),
                            Vb = Qb(430);
                          const Hb = 120,
                            Sb = 260,
                            rb = 1.15,
                            fb = 1.2,
                            mb = 2,
                            Ab = 1.08,
                            Fb = .8,
                            wb = .95,
                            Xb = 8,
                            Gb = "[\"')\\]\u300d\u300f\uff09]*",
                            Tb = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Gb}$`),
                            kb = new RegExp(`[?\uff1f]${Gb}$`),
                            ib = new RegExp(`[!\uff01]${Gb}$`),
                            ab = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            lb = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            Nb = new RegExp(`[${lb}]`),
                            sb = new RegExp(`[${lb}]|[^${lb}]+`, "g"),
                            xb = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function zb(bb) {
                            let Lb = 2166136261;
                            for (let Qb = 0; Qb < bb.length; Qb++) Lb ^= bb.charCodeAt(Qb), Lb = Math.imul(Lb, 16777619);
                            return (Lb >>> 0) / 4294967295 * 2 - 1
                          }

                          function Pb(bb) {
                            var Lb;
                            if (Nb.test(bb)) return 1;
                            const Qb = bb.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              Yb = Qb.replace(/[^0-9]/g, "");
                            if (Yb.length > 0 && !/\p{L}/u.test(Qb)) return Math.min(Yb.length, 4);
                            const Vb = null !== (Lb = Qb.match(xb)) && void 0 !== Lb ? Lb : [];
                            if (0 === Vb.length) {
                              var Hb, Sb;
                              const bb = null !== (Hb = null === (Sb = Qb.match(/\p{L}/gu)) || void 0 === Sb ? void 0 : Sb.length) && void 0 !== Hb ? Hb : 0;
                              return 0 === bb ? 0 : Math.min(Math.max(1, Math.round(bb / 2.5)), Xb)
                            }
                            const rb = Qb.replace(/[^\p{L}]/gu, ""),
                              fb = Vb.length > 1 && "e" === Vb.at(-1) && rb.endsWith("e") && !rb.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(bb.replace(/[^\p{L}]/gu, ""));
                            return Math.min(Vb.length - (fb ? 1 : 0), Xb)
                          }

                          function gb(bb) {
                            return bb.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function Jb(bb) {
                            const Lb = bb.replace(/[^\p{L}]/gu, "");
                            return Lb.length >= 2 && Lb === Lb.toUpperCase() && Lb !== Lb.toLowerCase()
                          }

                          function eb(bb, Lb) {
                            var Qb;
                            const Xb = Lb && (0, Yb.l)(Lb),
                              Gb = null !== (Qb = null === Xb || void 0 === Xb ? void 0 : Xb.syllableMs) && void 0 !== Qb ? Qb : Yb.e,
                              lb = function(bb) {
                                const Lb = [];
                                for (const Yb of (0, Vb.lc)(bb))
                                  if ("string" === typeof Yb)
                                    for (const bb of Yb.split(/(\s+)/)) {
                                      if ("" === bb) continue;
                                      if (/^\s+$/.test(bb)) {
                                        Lb.push({
                                          kind: "space",
                                          text: bb
                                        });
                                        continue
                                      }
                                      if (!Nb.test(bb)) {
                                        Lb.push({
                                          kind: "word",
                                          text: bb,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let Yb = !0;
                                      for (const Vb of null !== (Qb = bb.match(sb)) && void 0 !== Qb ? Qb : []) {
                                        var Qb;
                                        const bb = Lb.at(-1);
                                        Yb || "word" !== (null === bb || void 0 === bb ? void 0 : bb.kind) || Nb.test(Vb) || /[\p{L}\p{N}]/u.test(Vb) ? (Yb || Lb.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), Lb.push({
                                          kind: "word",
                                          text: Vb,
                                          delayMs: 0
                                        }), Yb = !1) : bb.text += Vb
                                      }
                                    } else Lb.push({
                                      kind: "icon",
                                      text: Yb.icon,
                                      delayMs: 0
                                    });
                                return Lb
                              }(bb),
                              xb = [];
                            let eb = [];
                            for (const Yb of lb) "space" !== Yb.kind && (eb.push(Yb), Tb.test(Yb.text) && (xb.push(eb), eb = []));
                            xb.push(eb);
                            const Kb = [];
                            let pb = 0;
                            for (const Yb of xb) {
                              var Mb, ob;
                              const bb = null !== (Mb = null === (ob = Yb.at(-1)) || void 0 === ob ? void 0 : ob.text) && void 0 !== Mb ? Mb : "",
                                Lb = kb.test(bb),
                                Qb = ib.test(bb),
                                Vb = Yb.map((bb => "word" === bb.kind ? Pb(bb.text) : 1)),
                                lb = Vb.findLastIndex((bb => bb > 0));
                              for (const [kb, ib] of Yb.entries()) {
                                const bb = "word" === ib.kind,
                                  Yb = Vb[kb];
                                ib.delayMs = pb;
                                for (let Vb = 0; Xb && Vb < Yb; Vb++) {
                                  const {
                                    intonation: Hb
                                  } = Xb;
                                  let Sb = lb > 0 ? -Hb.declineSemitones * (kb / lb) : 0;
                                  Sb += zb(`${gb(ib.text)}|${Vb}`) * Hb.variationSemitones;
                                  const Tb = Math.min(1, Hb.variationSemitones);
                                  let ab = Xb.glideSemitones,
                                    Nb = 1;
                                  Qb && (Sb += Hb.exclaimLiftSemitones, Nb *= rb), Lb && kb === lb && (Sb += Hb.questionRiseSemitones * (Yb > 1 ? .5 + .5 * Vb / (Yb - 1) : 1), Vb === Yb - 1 && (ab = Math.abs(ab) + Hb.questionRiseSemitones / 2)), bb && Jb(ib.text) && (Sb += mb * Tb, Nb *= fb), Yb > 1 && 0 === Vb && (Sb += Fb * Tb, Nb *= Ab), Kb.push({
                                    atMs: pb + Vb * Gb,
                                    semitones: Sb,
                                    glideSemitones: ab,
                                    durationMs: Vb < Yb - 1 ? Math.min(Xb.durationMs, Gb * wb) : Xb.durationMs,
                                    level: Nb
                                  })
                                }
                                pb += Yb * Gb + (Tb.test(ib.text) ? Sb : ab.test(ib.text) ? Hb : 0)
                              }
                            }
                            return {
                              pieces: lb.map((bb => "space" === bb.kind ? bb : "icon" === bb.kind ? {
                                kind: "icon",
                                icon: bb.text,
                                delayMs: bb.delayMs
                              } : {
                                kind: "word",
                                text: bb.text,
                                delayMs: bb.delayMs
                              })),
                              blips: Kb
                            }
                          }
                          var Kb = Qb(1477),
                            pb = Qb(1518),
                            Mb = Qb(2421);

                          function ob(bb) {
                            if ("string" === typeof bb) return bb;
                            const Lb = pb.f.get().getCurrentLanguageCode();
                            return (0, Kb.w)(Lb, bb.translationKey, (0, Kb.t)(bb.params, Mb.c.shown))
                          }

                          function jb(bb) {
                            const Lb = void 0 === bb.voice ? null : (0, Yb.o)(bb.voice),
                              Qb = Lb && (0, Yb.l)(Lb);
                            return {
                              plan: eb(ob(bb.line), Qb),
                              synth: Qb
                            }
                          }

                          function Ib(bb) {
                            const Lb = [];
                            let Qb = [];
                            for (const [Vb, Hb] of bb.entries()) {
                              var Yb;
                              "space" === Hb.kind && (" " !== Hb.text || "icon" !== (null === (Yb = bb[Vb + 1]) || void 0 === Yb ? void 0 : Yb.kind)) ? (Qb.length > 0 && Lb.push(Qb), Lb.push([Hb]), Qb = []) : Qb.push(Hb)
                            }
                            return Qb.length > 0 && Lb.push(Qb), Lb
                          }
                        }, 6885: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            b: () => Ab,
                            c: () => Fb
                          });
                          var Yb = Qb(6887),
                            Vb = Qb(23);
                          const Hb = .25,
                            Sb = .85,
                            rb = .02,
                            fb = .01;

                          function mb(bb, Lb, Qb, Yb, Vb, Hb, rb) {
                            const {
                              waveform: fb,
                              pitchHz: mb,
                              attackMs: Ab,
                              releaseMs: Fb,
                              lowpassHz: wb
                            } = Qb, Xb = Vb + Yb.durationMs / 1e3, Gb = mb * 2 ** (Yb.semitones / 12), Tb = bb.createOscillator();
                            Tb.type = fb, Tb.frequency.setValueAtTime(Gb, Vb), Tb.frequency.exponentialRampToValueAtTime(Gb * 2 ** (Yb.glideSemitones / 12), Xb);
                            const kb = Vb + Math.min(Ab, Yb.durationMs) / 1e3,
                              ib = bb.createGain();
                            ib.gain.setValueAtTime(0, Vb), ib.gain.linearRampToValueAtTime(Hb, kb), ib.gain.linearRampToValueAtTime(Hb * Sb, Math.max(kb, Xb - Fb / 1e3)), ib.gain.linearRampToValueAtTime(0, Xb);
                            const ab = [Tb];
                            if (null !== wb) {
                              const Lb = bb.createBiquadFilter();
                              Lb.type = "lowpass", Lb.frequency.value = wb, ab.push(Lb)
                            }
                            ab.push(ib, Lb);
                            for (let Sb = 1; Sb < ab.length; Sb++) ab[Sb - 1].connect(ab[Sb]);
                            return Tb.onended = () => {
                              for (const bb of ab.slice(0, -1)) bb.disconnect();
                              rb()
                            }, Tb.start(Vb), Tb.stop(Xb), Tb
                          }

                          function Ab(bb, Lb, Qb, Yb, Vb, Sb) {
                            if (0 === Yb.length) return Sb(), () => {};
                            const Ab = Hb * Qb.volume * Vb,
                              Fb = bb.createGain();
                            Fb.connect(Lb);
                            const wb = bb.currentTime + rb,
                              Xb = new Set;
                            for (const Hb of Yb) {
                              const Lb = mb(bb, Fb, Qb, Hb, wb + Hb.atMs / 1e3, Ab * Hb.level, (() => {
                                Xb.delete(Lb), 0 === Xb.size && (Fb.disconnect(), Sb())
                              }));
                              Xb.add(Lb)
                            }
                            return () => {
                              const Lb = bb.currentTime;
                              Fb.gain.setTargetAtTime(0, Lb, fb);
                              for (const bb of Xb) try {
                                bb.stop(Lb + 5 * fb)
                              } catch {}
                            }
                          }

                          function Fb(bb, Lb) {
                            var Qb;
                            const Hb = Yb.Howler.ctx,
                              Sb = Yb.Howler.masterGain;
                            if (!Hb || !Sb || !Vb.c.get("soundOnFromAd")) return () => {};
                            const rb = Yb.Howler;
                            return null === (Qb = rb._autoResume) || void 0 === Qb || Qb.call(rb), Ab(Hb, Sb, bb, Lb, Vb.c.get("soundVolume"), (() => {
                              var bb;
                              null === (bb = rb._autoSuspend) || void 0 === bb || bb.call(rb)
                            }))
                          }
                        }, 6850: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            d: () => rb,
                            g: () => Vb,
                            j: () => fb,
                            m: () => Sb,
                            p: () => Hb
                          });
                          var Yb = Qb(6841);
                          const Vb = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Hb = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Sb = `${Yb.k} lists every page of the Bloxd Code API docs.`;

                          function rb(bb, Lb) {
                            return `${bb.url}${encodeURIComponent(Lb.toWellFormed())}`
                          }

                          function fb(bb) {
                            const Lb = rb(Vb, bb);
                            return Lb.length <= 3e4 ? {
                              url: Lb,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Vb.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6853: (bb, Lb, Qb) => {
                          function Yb(bb) {
                            return `#${[0,1,2].map((Lb=>Math.round(Math.min(255,Math.max(0,bb[Lb]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Vb(bb) {
                            return [parseInt(bb.slice(1, 3), 16), parseInt(bb.slice(3, 5), 16), parseInt(bb.slice(5, 7), 16)]
                          }
                          Qb.d(Lb, {
                            b: () => Vb,
                            c: () => Yb
                          })
                        }, 6887: (bb, Lb, Qb) => {
                          Qb.r(Lb), Qb.d(Lb, {
                            Howl: () => Vb.Howl,
                            Howler: () => Vb.Howler,
                            howlerOutput: () => fb,
                            howlerResumed: () => zb,
                            musicOutput: () => Nb,
                            readyAudioContext: () => gb,
                            resumeHowler: () => xb,
                            whenAudioOutput: () => kb
                          });
                          var Yb, Vb = Qb(6896),
                            Hb = Qb(5503),
                            Sb = Qb(6276);
                          const rb = Vb.Howler,
                            fb = rb;

                          function mb() {
                            var bb, Lb;
                            if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
                            const Qb = navigator.audioSession;
                            let Yb;
                            "auto" === (null === Qb || void 0 === Qb ? void 0 : Qb.type) && (Qb.type = "ambient");
                            try {
                              Yb = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Vb = Yb.createGain();
                            Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
                          }
                          rb._mobileUnloaded = !0;
                          const Ab = rb.volume.bind(Vb.Howler);
                          rb.volume = function() {
                            return mb(), Ab(...arguments)
                          };
                          const Fb = rb.mute.bind(Vb.Howler);
                          rb.mute = bb => (mb(), Fb(bb));
                          const wb = Vb.Howl.prototype,
                            Xb = wb.init;
                          wb.init = function(bb) {
                            return mb(), Xb.call(this, bb)
                          };
                          let Gb = [];
                          const Tb = rb._setup;

                          function kb(bb) {
                            rb.ctx && rb.masterGain ? bb() : Gb.push(bb)
                          }

                          function ib() {
                            for (; rb._html5AudioPool.length < rb.html5PoolSize;) {
                              const bb = new Audio;
                              bb._unlocked = !0, rb._releaseHtml5Audio(bb)
                            }
                            for (const Lb of rb._howls)
                              if (!Lb._webAudio)
                                for (const Qb of Lb._getSoundIds()) {
                                  var bb;
                                  const Yb = null === (bb = Lb._soundById(Qb)) || void 0 === bb ? void 0 : bb._node;
                                  Yb && !Yb._unlocked && (Yb._unlocked = !0, Yb.load())
                                }
                          }
                          rb._setup = function() {
                            if (null === Tb || void 0 === Tb || Tb.call(this), rb.ctx && rb.masterGain && Gb.length > 0) {
                              const Lb = Gb;
                              Gb = [];
                              for (const Qb of Lb) try {
                                Qb()
                              } catch (bb) {
                                console.error("Audio output waiter failed", bb)
                              }
                            }
                          }, (0, Sb.g)() && (rb._unlockAudio = () => {
                            const bb = rb.ctx;
                            if (rb._audioUnlocked || !bb) return;
                            rb.autoUnlock = !1;
                            const Lb = bb.createBuffer(1, 1, 22050);
                            rb._scratchBuffer = Lb;
                            const Qb = new AbortController;
                            let Yb = "afterPaint";
                            const Vb = () => {
                                var Yb;
                                if (rb._audioUnlocked) return;
                                null === (Yb = rb._autoResume) || void 0 === Yb || Yb.call(rb);
                                const Vb = bb.createBufferSource();
                                Vb.buffer = Lb, Vb.connect(bb.destination), Vb.start(0), bb.resume().catch((() => {})), Vb.onended = () => {
                                  Vb.disconnect(0), rb._audioUnlocked = !0, Qb.abort();
                                  for (const bb of rb._howls) bb._emit("unlock")
                                }
                              },
                              fb = () => {
                                ib(), Vb()
                              },
                              mb = Lb => {
                                if (ib(), "inTap" === Yb) {
                                  if ("running" === bb.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Vb()
                                } else "afterPaint" === Yb && (Yb = "queued", (0, Hb.e)(Lb.timeStamp, (() => {
                                  Yb = "inTap", Vb()
                                })))
                              };
                            for (const Hb of ["touchstart", "touchend"]) document.addEventListener(Hb, fb, {
                              capture: !0,
                              signal: Qb.signal
                            });
                            for (const Hb of Sb.b) document.addEventListener(Hb, mb, {
                              capture: !0,
                              signal: Qb.signal
                            })
                          });
                          let ab = 0;
                          const lb = null === (Yb = rb._autoSuspend) || void 0 === Yb ? void 0 : Yb.bind(Vb.Howler);

                          function Nb() {
                            gb();
                            const {
                              ctx: bb,
                              masterGain: Lb
                            } = rb;
                            return bb && Lb ? {
                              ctx: bb,
                              destination: Lb,
                              holdAwake: bb => {
                                var Lb, Qb;
                                (ab += bb ? 1 : -1, bb) ? null === (Lb = rb._autoResume) || void 0 === Lb || Lb.call(rb): null === (Qb = rb._autoSuspend) || void 0 === Qb || Qb.call(rb)
                              },
                              sleep: () => {
                                var Lb;
                                if (ab > 0 || "suspending" === rb.state || "running" !== bb.state) return;
                                sb(), null === (Lb = rb._autoSuspend) || void 0 === Lb || Lb.call(rb);
                                const Qb = rb._suspendTimer;
                                if (null === Qb || void 0 === Qb) return;
                                clearTimeout(Qb), rb._suspendTimer = null, rb.state = "suspending";
                                const Yb = () => {
                                  var bb, Lb;
                                  (rb.state = "suspended", rb._resumeAfterSuspend) && (delete rb._resumeAfterSuspend, null === (bb = rb._autoResume) || void 0 === bb || bb.call(rb), null === (Lb = rb._autoSuspend) || void 0 === Lb || Lb.call(rb))
                                };
                                bb.suspend().then(Yb, Yb)
                              },
                              wake: xb
                            } : null
                          }

                          function sb() {
                            rb._suspendTimer && (clearTimeout(rb._suspendTimer), rb._suspendTimer = null)
                          }

                          function xb() {
                            const bb = rb.ctx;
                            if (bb && "running" !== bb.state) {
                              if ("suspending" === rb.state) return rb._resumeAfterSuspend = !0, void bb.resume().catch((() => {}));
                              sb(), bb.resume().then(Pb, (() => {}))
                            }
                          }

                          function zb() {
                            "suspending" !== rb.state ? Pb() : rb._resumeAfterSuspend = !0
                          }

                          function Pb() {
                            var bb;
                            rb.state = "running";
                            for (const Lb of rb._howls) Lb._emit("resume");
                            null === (bb = rb._autoSuspend) || void 0 === bb || bb.call(rb)
                          }

                          function gb() {
                            var bb;
                            (rb.volume(), rb.ctx && rb.autoUnlock) && (null === (bb = rb._unlockAudio) || void 0 === bb || bb.call(rb))
                          }
                          lb && (rb._autoSuspend = () => ab > 0 ? Vb.Howler : lb())
                        }, 6780: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            C: () => wb,
                            c: () => Yb,
                            g: () => Sb,
                            j: () => kb,
                            l: () => Tb,
                            o: () => rb,
                            s: () => Vb,
                            v: () => Hb,
                            x: () => Gb,
                            z: () => Xb
                          });
                          const Yb = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function Vb(bb) {
                            try {
                              return decodeURIComponent(bb.slice(1))
                            } catch {
                              return bb.slice(1)
                            }
                          }

                          function Hb(bb) {
                            return bb.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Sb = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Yb.source}`, "g");

                          function rb(bb, Lb) {
                            return 2 === bb.length ? Lb.replace(/^ (.*) $/, "$1") : Lb
                          }

                          function fb(bb) {
                            return "" === bb.trim()
                          }

                          function mb(bb) {
                            const Lb = [];
                            for (const Qb of bb.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Lb.length > 0 && Lb[Lb.length - 1].endsWith("\\") ? Lb[Lb.length - 1] += `|${Qb}` : Lb.push(Qb);
                            return Lb.map((bb => bb.trim().replaceAll("\\|", "|")))
                          }
                          const Ab = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Fb(bb) {
                            const Lb = [],
                              Qb = [{
                                indent: -1,
                                items: Lb
                              }];
                            let Yb = null;
                            for (const Vb of bb) {
                              const bb = Vb.match(Ab);
                              if (!bb) {
                                Yb && (Yb.text += ` ${Vb.trim()}`);
                                continue
                              }
                              const Lb = bb[1].replace(/\t/g, "  ").length;
                              for (; Lb <= Qb[Qb.length - 1].indent;) Qb.pop();
                              Yb = {
                                text: bb[3].trim(),
                                children: []
                              }, Qb[Qb.length - 1].items.push(Yb), Qb.push({
                                indent: Lb,
                                items: Yb.children
                              })
                            }
                            return Lb
                          }

                          function wb(bb) {
                            const Lb = bb.replace(/\r\n/g, "\n").split("\n"),
                              Qb = [];
                            let Yb = 0;
                            for (; Yb < Lb.length;) {
                              const bb = Lb[Yb];
                              if (fb(bb)) {
                                Yb++;
                                continue
                              }
                              const Vb = bb.match(/^\s*```\s*(\w*)\s*$/);
                              if (Vb) {
                                const bb = [];
                                for (Yb++; Yb < Lb.length && !/^\s*```\s*$/.test(Lb[Yb]);) bb.push(Lb[Yb]), Yb++;
                                Yb++, Qb.push({
                                  kind: "code",
                                  lang: Vb[1] || "text",
                                  code: bb.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Sb = bb.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Sb) {
                                const bb = Sb[2].trim();
                                Qb.push({
                                  kind: "heading",
                                  level: Sb[1].length,
                                  text: bb,
                                  anchor: Hb(bb)
                                }), Yb++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(bb)) {
                                Qb.push({
                                  kind: "rule"
                                }), Yb++;
                                continue
                              }
                              if (bb.trim().startsWith("|") && Yb + 1 < Lb.length && /^\s*\|[\s:|-]+\|\s*$/.test(Lb[Yb + 1])) {
                                const Vb = mb(bb),
                                  Hb = [];
                                for (Yb += 2; Yb < Lb.length && Lb[Yb].trim().startsWith("|");) Hb.push(mb(Lb[Yb])), Yb++;
                                Qb.push({
                                  kind: "table",
                                  header: Vb,
                                  rows: Hb
                                });
                                continue
                              }
                              if (bb.startsWith(">")) {
                                const bb = [];
                                for (; Yb < Lb.length && Lb[Yb].startsWith(">");) bb.push(Lb[Yb].replace(/^>\s?/, "")), Yb++;
                                Qb.push({
                                  kind: "quote",
                                  blocks: wb(bb.join("\n"))
                                });
                                continue
                              }
                              if (Ab.test(bb)) {
                                const Vb = [],
                                  Hb = /^\s*\d+\./.test(bb);
                                for (; Yb < Lb.length && !fb(Lb[Yb]) && (Ab.test(Lb[Yb]) || /^\s+\S/.test(Lb[Yb]));) Vb.push(Lb[Yb]), Yb++;
                                Qb.push({
                                  kind: "list",
                                  ordered: Hb,
                                  items: Fb(Vb)
                                });
                                continue
                              }
                              const rb = [];
                              for (; Yb < Lb.length && !fb(Lb[Yb]) && !/^\s*```/.test(Lb[Yb]) && !/^#{1,6}\s/.test(Lb[Yb]) && !Lb[Yb].startsWith(">") && !Ab.test(Lb[Yb]) && (!Lb[Yb].trim().startsWith("|") || 0 !== rb.length);) rb.push(Lb[Yb].trim()), Yb++;
                              0 === rb.length && (rb.push(Lb[Yb].trim()), Yb++), Qb.push({
                                kind: "paragraph",
                                text: rb.join(" ")
                              })
                            }
                            return Qb
                          }

                          function Xb(bb) {
                            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const Qb = wb(bb);
                            let Yb = "";
                            const Vb = [],
                              Hb = [],
                              Sb = new Map;
                            for (const mb of Qb) {
                              if ("heading" === mb.kind) {
                                var rb;
                                const bb = (null !== (rb = Sb.get(mb.anchor)) && void 0 !== rb ? rb : 0) + 1;
                                Sb.set(mb.anchor, bb), bb > 1 && (mb.anchor = `${mb.anchor}-${bb}`)
                              }
                              if ("heading" === mb.kind && 1 === mb.level && !Yb) {
                                Yb = mb.text;
                                continue
                              }
                              if ("heading" === mb.kind && mb.level <= Lb) {
                                Hb.push({
                                  heading: mb,
                                  blocks: []
                                });
                                continue
                              }
                              const bb = Hb.at(-1);
                              bb ? bb.blocks.push(mb) : Vb.push(mb)
                            }
                            const fb = bb => {
                              for (;
                                "rule" === (null === (Lb = bb.at(-1)) || void 0 === Lb ? void 0 : Lb.kind);) {
                                var Lb;
                                bb.pop()
                              }
                            };
                            fb(Vb);
                            for (const mb of Hb) fb(mb.blocks);
                            return {
                              title: Yb,
                              intro: Vb,
                              sections: Hb
                            }
                          }

                          function Gb(bb) {
                            return [{
                              heading: null,
                              blocks: bb.intro
                            }, ...bb.sections.map((bb => ({
                              heading: bb.heading,
                              blocks: bb.blocks
                            })))]
                          }

                          function Tb(bb) {
                            return bb.flatMap((bb => "code" === bb.kind ? [bb] : "quote" === bb.kind ? Tb(bb.blocks) : []))
                          }

                          function kb(bb) {
                            switch (bb.kind) {
                              case "heading":
                              case "paragraph":
                                return bb.text;
                              case "code":
                                return bb.code;
                              case "table":
                                return [bb.header, ...bb.rows].map((bb => bb.join(" "))).join(" ");
                              case "list": {
                                const Lb = bb => bb.map((bb => `${bb.text} ${Lb(bb.children)}`)).join(" ");
                                return Lb(bb.items)
                              }
                              case "quote":
                                return bb.blocks.map(kb).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6841: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            e: () => Vb,
                            g: () => fb,
                            h: () => Hb,
                            k: () => Sb,
                            l: () => rb,
                            o: () => kb,
                            q: () => Ab,
                            s: () => Fb,
                            w: () => Tb,
                            z: () => Xb
                          });
                          var Yb = Qb(782);
                          const Vb = 24e3,
                            Hb = "/docs/llms.txt",
                            Sb = `${Yb.e}${Hb}`,
                            rb = "/llms.txt",
                            fb = "/docs/llms-full.txt";

                          function mb(bb) {
                            return bb || "index"
                          }

                          function Ab(bb) {
                            return `/docs/${mb(bb)}.md`
                          }

                          function Fb(bb, Lb) {
                            return `/docs/${mb(bb)}/${Lb+1}.md`
                          }
                          const wb = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function Xb(bb) {
                            const Lb = wb.exec(bb);
                            return null === Lb ? null : {
                              name: Lb[1],
                              part: void 0 === Lb[2] ? null : Number(Lb[2])
                            }
                          }
                          const Gb = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function Tb(bb) {
                            const Lb = Gb.exec(bb);
                            if (null === Lb) return null;
                            const [, Qb = "", Yb] = Lb;
                            return void 0 === Yb ? Ab(Qb) : Fb(Qb, Number(Yb) - 1)
                          }

                          function kb(bb) {
                            return `/docsHtml/${mb(bb)}.html`
                          }
                        }, 6900: (bb, Lb, Qb) => {
                          function Yb(bb) {
                            return {
                              notAfter: bb
                            }
                          }
                          Qb.d(Lb, {
                            e: () => fb,
                            i: () => mb,
                            k: () => rb,
                            m: () => Yb,
                            p: () => Vb,
                            s: () => Hb,
                            w: () => Sb,
                            y: () => Ab,
                            z: () => Fb
                          });
                          const Vb = Yb("\\w$."),
                            Hb = Yb("\\w.,");

                          function Sb(bb) {
                            return Lb => fb(Lb, bb)
                          }

                          function rb(bb) {
                            return Lb => !bb.test(Lb.input.slice(0, Lb.index))
                          }

                          function fb(bb, Lb) {
                            return bb.index > 0 && new RegExp(`[${Lb}]`).test(bb.input[bb.index - 1])
                          }

                          function mb(bb, Lb, Qb) {
                            return function(bb) {
                              return void 0 !== bb && "function" !== typeof bb
                            }(Qb) ? function(bb, Lb, Qb) {
                              const Yb = Lb.flags.replace(/[gy]/g, ""),
                                Vb = new RegExp(`[^${Qb}](?:${Lb.source})`, `${Yb}g`),
                                Hb = [],
                                Sb = Qb => {
                                  const Yb = Qb.index + Qb[0].length;
                                  return ("" === Qb[0] ? wb(bb, Lb, Yb) : Yb) - 1
                                },
                                rb = new RegExp(`(?:${Lb.source})`, `${Yb}y`).exec(bb);
                              if (rb) {
                                if (Hb.push(rb), !Lb.global) return Hb;
                                Vb.lastIndex = Sb(rb)
                              }
                              for (let fb = Vb.exec(bb); fb; fb = Vb.exec(bb)) {
                                const Qb = wb(bb, Lb, fb.index) - fb.index;
                                if (fb[0] = fb[0].slice(Qb), fb.index += Qb, Hb.push(fb), !Lb.global) break;
                                Vb.lastIndex = Sb(fb)
                              }
                              return Hb
                            }(bb, Lb, Qb.notAfter) : function(bb, Lb, Qb) {
                              const Yb = new RegExp(Lb.source, `${Lb.flags.replace(/[gy]/g,"")}g`),
                                Vb = [];
                              for (let Hb = Yb.exec(bb); Hb; Hb = Yb.exec(bb))
                                if (!Qb || Qb(Hb)) {
                                  if (Vb.push(Hb), !Lb.global) break;
                                  "" === Hb[0] && (Yb.lastIndex = wb(bb, Lb, Yb.lastIndex))
                                } else Yb.lastIndex = wb(bb, Lb, Hb.index);
                              return Vb
                            }(bb, Lb, Qb)
                          }

                          function Ab(bb, Lb, Qb, Yb) {
                            let Vb = "",
                              Hb = 0;
                            for (const Sb of mb(bb, Lb, Qb)) Vb += bb.slice(Hb, Sb.index) + Yb(Sb), Hb = Sb.index + Sb[0].length;
                            return Vb + bb.slice(Hb)
                          }

                          function Fb(bb, Lb, Qb) {
                            const Yb = [];
                            let Vb = 0;
                            for (const Hb of mb(bb, Lb, Qb)) Yb.push(bb.slice(Vb, Hb.index)), Vb = Hb.index + Hb[0].length;
                            return [...Yb, bb.slice(Vb)]
                          }

                          function wb(bb, Lb, Qb) {
                            var Yb;
                            return Qb + (Lb.unicode && (null !== (Yb = bb.codePointAt(Qb)) && void 0 !== Yb ? Yb : 0) > 65535 ? 2 : 1)
                          }
                        }, 6878: (bb, Lb, Qb) => {
                          Qb.d(Lb, {
                            e: () => Vb,
                            g: () => Yb,
                            k: () => Hb,
                            l: () => fb,
                            o: () => Sb
                          });
                          const Yb = ["sine", "triangle", "square", "sawtooth"],
                            Vb = 55,
                            Hb = {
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

                          function Sb(bb) {
                            return "string" !== typeof bb ? bb : Object.hasOwn(Hb, bb) ? Hb[bb] : null
                          }

                          function rb(bb, Lb, Qb) {
                            return Math.min(Qb, Math.max(Lb, bb))
                          }

                          function fb(bb) {
                            const Lb = rb(bb.durationMs, 10, 500),
                              Qb = rb(bb.attackMs, 0, Lb),
                              {
                                intonation: Vb
                              } = bb;
                            return {
                              waveform: Yb.includes(bb.waveform) ? bb.waveform : "sine",
                              pitchHz: rb(bb.pitchHz, 20, 4e3),
                              glideSemitones: rb(bb.glideSemitones, -24, 24),
                              durationMs: Lb,
                              attackMs: Qb,
                              releaseMs: rb(bb.releaseMs, 0, Lb - Qb),
                              lowpassHz: null === bb.lowpassHz ? null : rb(bb.lowpassHz, 20, 2e4),
                              volume: rb(bb.volume, 0, 2),
                              intonation: {
                                variationSemitones: rb(Vb.variationSemitones, 0, 6),
                                declineSemitones: rb(Vb.declineSemitones, 0, 12),
                                questionRiseSemitones: rb(Vb.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: rb(Vb.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: rb(bb.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const bb in modules) Object.freeze(modules[bb]);