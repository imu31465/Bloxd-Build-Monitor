export const id = 104;
export const ids = [104, 120];
export const modules = {
    6555: (ss, Ms, qs) => {
      qs.d(Ms, {
        b: () => is,
        e: () => Ds
      });
      var Ps = qs(1345),
        as = qs.n(Ps),
        Ys = qs(60),
        bs = qs(1467),
        gs = qs(6558),
        vs = qs(2334),
        Fs = qs(3819),
        zs = qs(6562),
        Xs = qs(1552);
      const ds = new WeakMap;
      let os = 0;

      function Bs(ss) {
        let Ms = ds.get(ss);
        return void 0 === Ms && (Ms = os++, ds.set(ss, Ms)), Ms
      }

      function Os(ss) {
        let {
          piece: Ms
        } = ss;
        return "space" === Ms.kind ? (0, Xs.jsx)(Xs.Fragment, {
          children: Ms.text
        }) : (0, Xs.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${Ms.delayMs}ms`
          },
          children: (0, Xs.jsx)(gs.c, {
            text: "icon" === Ms.kind ? `[[${Ms.icon}]]` : Ms.text
          })
        })
      }

      function is(ss) {
        let {
          display: Ms
        } = ss;
        const {
          selectedLanguage: qs
        } = (0, bs.H)(), Ps = (0, Ys.useMemo)((() => (0, zs.b)((0, zs.e)(Ms).plan.pieces)), [Ms, qs.code]);
        return (0, Xs.jsxs)("div", {
          className: as()("Dialogue", {
            DialogueAnimateIn: !1 !== Ms.animateIn
          }),
          children: [Ms.speakerName && (0, Xs.jsx)(vs.c, {
            text: Ms.speakerName,
            className: "DialogueSpeaker"
          }), (0, Xs.jsx)("p", {
            className: "DialogueLine",
            children: Ps.map(((ss, Ms) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, Xs.jsx)("span", {
              className: "DialogueGlue",
              children: ss.map(((ss, Ms) => (0, Xs.jsx)(Os, {
                piece: ss
              }, Ms)))
            }, Ms)))
          })]
        })
      }
      const Ds = (0, Ys.memo)((function() {
        const ss = (0, Fs.i)("dialogue");
        return (0, Xs.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: ss && (0, Xs.jsx)(is, {
            display: ss
          }, Bs(ss))
        })
      }))
    },
    6426: (ss, Ms, qs) => {
        qs.r(Ms), qs.d(Ms, {
          default: () => Mb
        });
        var Ps = qs(60),
          as = qs(1345),
          Ys = qs.n(as),
          bs = qs(1858),
          gs = qs(1867),
          vs = qs(25),
          Fs = qs(74),
          zs = qs(6434),
          Xs = qs(6441),
          ds = qs(6444),
          os = qs(5649),
          Bs = qs(1552);
        const Os = "/textures/docs/icons";

        function is(ss) {
          let {
            name: Ms,
            isTinted: qs,
            className: Ps,
            style: as
          } = ss;
          const bs = `${Os}/${Ms}.png`;
          return qs ? (0, Bs.jsxs)("span", {
            className: Ys()("DocsPixelIcon", "Tinted", Ps),
            "aria-hidden": "true",
            style: as,
            children: [(0, Bs.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${bs}")`,
                WebkitMaskImage: `url("${bs}")`
              }
            }), (0, Bs.jsx)("img", {
              src: bs,
              alt: ""
            })]
          }) : (0, Bs.jsx)("img", {
            className: Ys()("DocsPixelIcon", Ps),
            src: bs,
            alt: "",
            "aria-hidden": "true",
            style: as
          })
        }
        const Ds = 1500;

        function ts() {
          const [ss, Ms] = (0, Ps.useState)(null);
          (0, Ps.useEffect)((() => {
            if (null === ss) return;
            const qs = setTimeout((() => {
              Ms(null)
            }), Ds);
            return () => {
              clearTimeout(qs)
            }
          }), [ss]);
          return [ss, ss => {
            (0, os.d)(ss).then((() => {
              Ms({
                text: ss,
                failed: !1
              })
            }), (qs => {
              console.error("Could not copy to the clipboard", qs), Ms({
                text: ss,
                failed: !0
              })
            }))
          }]
        }

        function Gs(ss) {
          let {
            text: Ms,
            label: qs,
            className: Ps
          } = ss;
          const [as, bs] = ts(), gs = !1 === (null === as || void 0 === as ? void 0 : as.failed);
          return (0, Bs.jsxs)("button", {
            type: "button",
            className: Ys()("DocsCopyButton", Ps, {
              Copied: gs
            }),
            title: "Copy to clipboard",
            "aria-label": qs ? void 0 : `Copy ${Ms}`,
            onClick: ss => {
              ss.stopPropagation(), bs(Ms)
            },
            children: [(0, Bs.jsx)(is, {
              name: gs ? "check" : "copy"
            }), qs && (0, Bs.jsx)("span", {
              children: gs ? "Copied" : null !== as && void 0 !== as && as.failed ? "Copy failed" : qs
            })]
          })
        }
        zs.d.registerLanguage("javascript", Xs.b), zs.d.registerLanguage("typescript", ds.e);
        const Zs = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          Us = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Qs = 24;

        function Ws(ss) {
          let {
            code: Ms,
            lang: qs,
            compact: as = !1
          } = ss;
          const bs = (0, Ps.useMemo)((() => function(ss, Ms) {
              const qs = Zs[Ms];
              return qs ? zs.d.highlight(ss, {
                language: qs
              }).value : ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Ms, qs)), [Ms, qs]),
            gs = Ms.split("\n").length,
            vs = !as && gs > Qs + 6,
            [Fs, Xs] = (0, Ps.useState)(!1),
            ds = Zs[qs];
          return (0, Bs.jsxs)("div", {
            className: Ys()("DocsCodeBlock", {
              Compact: as,
              Collapsed: vs && !Fs
            }),
            children: [!as && (0, Bs.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Bs.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: ds ? Us[ds] : "Text"
              }), (0, Bs.jsx)(Gs, {
                text: Ms,
                label: "Copy"
              })]
            }), (0, Bs.jsx)("pre", {
              children: (0, Bs.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: bs
                }
              })
            }), vs && (0, Bs.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Fs,
              onClick: () => {
                Xs(!Fs)
              },
              children: [(0, Bs.jsx)(is, {
                name: Fs ? "chevron-up" : "chevron-down"
              }), Fs ? "Show less" : `Show all ${gs} lines`]
            })]
          })
        }
        var Es = qs(6467);
        var cs = qs(6448);
        const Ss = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function ps(ss) {
          const Ms = new Map;
          let qs, Ps = [],
            as = !1;
          const Ys = () => {
            qs && Ms.set(qs.name, qs.lines.join("\n").trimEnd())
          };
          for (const bs of ss.split("\n")) {
            const ss = bs.match(Ss);
            as || bs.startsWith("/*") ? (as || (Ys(), qs = void 0), Ps.push(bs), as = !bs.includes("*/")) : ss ? (Ys(), qs = {
              name: ss[1],
              lines: [...Ps, bs]
            }, Ps = []) : qs && (bs.startsWith(" ") || bs.startsWith("\t") || /^[}\])|]/.test(bs)) ? qs.lines.push(bs) : qs && "" !== bs.trim() && (Ys(), qs = void 0)
          }
          return Ys(), Ms
        }

        function Hs(ss) {
          return "methods" === ss || "callbacks" === ss || "settings" === ss
        }
        const Ks = {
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
              setterSnippet: (ss, Ms) => `api.setClientOption(playerId, "${ss}", ${Ms})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ss, Ms) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ss}", ${Ms})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ss, Ms) => `api.setMobSetting(mobId, "${ss}", ${Ms})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ss, Ms) => `api.setVehicleSetting(vehicleId, "${ss}", ${Ms})`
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
          ns = {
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

        function Is(ss) {
          return ss.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function ks(ss) {
          let Ms = !1;
          return ss.split("\n").map((ss => (ss.startsWith("```") && (Ms = !Ms), !Ms && /^#{3,} /.test(ss) ? ss.slice(1) : ss))).join("\n")
        }

        function xs(ss) {
          return "readme" === ss ? "getting-started" : Is(ss)
        }
        const Ls = "## Glossary of Referenced Types";
        const Ts = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...cs.e.flatMap((ss => {
            const Ms = {
              id: ss.id,
              slug: xs(ss.id),
              title: ss.title,
              markdown: ss.content,
              ...Ks[ss.id]
            };
            if ("readme" === ss.id) return function(ss) {
              const Ms = ss.markdown.indexOf(Ls),
                qs = ss.markdown.indexOf("\n```", Ms),
                Ps = ss.markdown.indexOf("\n```", qs + 1);
              if (-1 === Ms || -1 === qs || -1 === Ps) throw new Error(`Getting started has no "${Ls}" section with a code block`);
              const as = ss.markdown.slice(Ms + 31, qs).trim(),
                Ys = [...ps(ss.markdown.slice(ss.markdown.indexOf("\n", qs + 1) + 1, Ps))].map((ss => {
                  let [Ms, qs] = ss;
                  return `## ${Ms}\n\n\`\`\`ts\n${qs}\n\`\`\`\n`
                })),
                bs = ss.markdown.slice(ss.markdown.indexOf("\n", Ps + 1) + 1);
              return [{
                ...ss,
                markdown: `${ss.markdown.slice(0,Ms)}${bs}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${as}\n\n${Ys.join("\n")}`
              }]
            }(Ms);
            if ("howTo" === ss.id) {
              const {
                parent: ss,
                guides: qs
              } = function(ss) {
                const [Ms, ...qs] = ss.markdown.split(/^(?=## )/m), Ps = [Ms], as = [];
                for (const bs of qs) {
                  var Ys;
                  const Ms = bs.indexOf("\n"),
                    qs = bs.slice(3, Ms).trim(),
                    gs = bs.slice(Ms + 1);
                  if (!gs.includes("```")) {
                    Ps.push(bs);
                    continue
                  }
                  const vs = null !== (Ys = ns[qs]) && void 0 !== Ys ? Ys : {
                    icon: "lightbulb",
                    summary: `How to use ${qs.toLowerCase()} in World Code.`
                  };
                  as.push({
                    id: `${ss.id}${qs.split(/[^A-Za-z0-9]+/).map((ss=>ss.charAt(0).toUpperCase()+ss.slice(1))).join("")}`,
                    slug: `${ss.slug}-${Is(qs)}`,
                    title: qs,
                    layout: "article",
                    sourceAnchor: (0, Es.r)(qs),
                    markdown: `# ${qs}\n\n${ks(gs)}`,
                    ...vs
                  })
                }
                return {
                  parent: {
                    ...ss,
                    markdown: Ps.join(""),
                    childPageIds: as.map((ss => ss.id))
                  },
                  guides: as
                }
              }(Ms);
              return [ss, ...qs]
            }
            return [Ms]
          }))],
          ls = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Ts.filter((ss => void 0 !== ss.sourceAnchor)).map((ss => ss.id))]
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

        function As(ss) {
          return Ts.find((Ms => Ms.id === ss))
        }
        const fs = new Map;

        function Rs(ss) {
          let Ms = fs.get(ss.id);
          return Ms || (Ms = (0, Es.w)(ss.markdown, "changelog" === ss.layout ? 3 : 2), fs.set(ss.id, Ms)), Ms
        }

        function ys(ss, Ms) {
          return Rs(ss).sections.some((ss => ss.heading.anchor === Ms || ss.blocks.some((ss => "heading" === ss.kind && ss.anchor === Ms))))
        }

        function Cs(ss) {
          const [Ms, ...qs] = ss.replace(/^#/, "").split("-"), Ps = Ts.find((ss => ss.id === Ms));
          if (!Ps) return null;
          const as = qs.length > 0 ? (0, Es.r)(qs.join("-")) : "";
          for (const bs of null !== (Ys = Ps.childPageIds) && void 0 !== Ys ? Ys : []) {
            var Ys;
            const ss = As(bs);
            if (ss.sourceAnchor === as) return {
              page: ss,
              anchor: ""
            };
            if (ys(ss, as)) return {
              page: ss,
              anchor: as
            }
          }
          return {
            page: Ps,
            anchor: as
          }
        }
        const es = {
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

        function hs(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Ps = Ms.slug ? `${ss}/${Ms.slug}` : ss;
          return qs ? `${Ps}#${qs}` : Ps
        }
        var Ns = qs(6472);
        const us = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Vs = new Set(["GameApi", "Console", "_TypeOf"]),
          ws = 4;

        function rs(ss) {
          let Ms = ss.length;
          for (; Ms > 0 && "" === ss[Ms - 1].trim();) Ms--;
          return ss.slice(0, Ms)
        }

        function ms(ss) {
          var Ms;
          const qs = rs(ss);
          if (null === (Ms = qs.at(-1)) || void 0 === Ms || !Ms.trimEnd().endsWith("*/")) return {
            lines: qs,
            doc: ""
          };
          const Ps = qs.findLastIndex((ss => ss.startsWith("/**")));
          return -1 === Ps ? {
            lines: qs,
            doc: ""
          } : {
            lines: rs(qs.slice(0, Ps)),
            doc: qs.slice(Ps).join("\n")
          }
        }

        function sM(ss) {
          var Ms;
          const qs = ss.split("\n"),
            Ps = qs.flatMap(((ss, Ms) => us.test(ss) ? [Ms] : []));
          let as = ms(qs.slice(0, null !== (Ms = Ps[0]) && void 0 !== Ms ? Ms : qs.length)).doc;
          return Ps.map(((ss, Ms) => {
            var Ys;
            const bs = ms(qs.slice(ss, null !== (Ys = Ps[Ms + 1]) && void 0 !== Ys ? Ys : qs.length)),
              gs = {
                name: qs[ss].match(us)[1],
                doc: as,
                lines: bs.lines
              };
            return as = bs.doc, gs
          }))
        }

        function MM(ss) {
          var Ms;
          const qs = ss.match(/^readonly \[([\s\S]*)\]$/);
          return qs ? null !== (Ms = qs[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Ms ? Ms : [] : null
        }

        function qM(ss) {
          if (!ss.startsWith("{") || !ss.endsWith("}")) return null;
          const Ms = {
              keys: [],
              values: []
            },
            qs = ss => {
              const qs = ss.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              qs && (Ms.keys.push(qs[1].startsWith('"') ? qs[1] : `"${qs[1]}"`), Ms.values.push(qs[2].trim()))
            };
          let Ps = 0,
            as = "";
          for (const Ys of ss.slice(1, -1)) "{[(".includes(Ys) ? Ps++ : "}])".includes(Ys) && Ps--, ";" === Ys && 0 === Ps ? (qs(as), as = "") : as += Ys;
          return qs(as), Ms
        }

        function PM(ss) {
          return ss.length > ws ? `\n\t| ${ss.join("\n\t| ")}` : ss.join(" | ")
        }

        function aM(ss, Ms) {
          const qs = function(ss, Ms) {
            return ss.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ss, qs) => {
              var Ps;
              const as = null === (Ps = Ms.get(qs)) || void 0 === Ps ? void 0 : Ps.object;
              return as ? PM(as.values) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ss, qs) => {
              var Ps, as;
              const Ys = null === (Ps = Ms.get(qs)) || void 0 === Ps || null === (as = Ps.object) || void 0 === as ? void 0 : as.values.map(MM);
              return null !== Ys && void 0 !== Ys && Ys.every((ss => null !== ss)) ? PM([...new Set(Ys.flat())]) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ss, qs) => {
              var Ps;
              const as = null === (Ps = Ms.get(qs)) || void 0 === Ps ? void 0 : Ps.members;
              return as ? PM(as) : ss
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ss, qs) => {
              var Ps;
              const as = null === (Ps = Ms.get(qs)) || void 0 === Ps ? void 0 : Ps.object;
              return as ? PM(as.keys) : ss
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ss, qs) => {
              var Ps, as;
              return null !== (Ps = null === (as = Ms.get(qs)) || void 0 === as ? void 0 : as.text) && void 0 !== Ps ? Ps : ss
            }))
          }(ss.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Ms);
          return [ss.doc, qs].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function YM(ss) {
          const Ms = sM(ss),
            qs = function(ss) {
              const Ms = new Map,
                qs = ss.find((ss => "_TypeOf" === ss.name));
              let Ps = null;
              const as = () => {
                if (Ps) {
                  const ss = Ps.lines.join("\n");
                  Ms.set(Ps.name, {
                    text: ss,
                    members: MM(ss),
                    object: qM(ss)
                  })
                }
              };
              for (const Ys of qs.lines.slice(1, -1)) {
                const ss = Ys.match(/^\t([\w$]+): (.+)$/);
                ss ? (as(), Ps = {
                  name: ss[1],
                  lines: [ss[2]]
                }) : Ps && Ps.lines.push(Ys.replace(/^\t/, ""))
              }
              return as(), Ms
            }(Ms),
            Ps = new Map;
          for (const as of Ms) Vs.has(as.name) || Ps.has(as.name) || Ps.set(as.name, aM(as, qs));
          return Ps
        }
        let bM, gM, vM;

        function FM() {
          return gM ??= function(ss) {
            const Ms = sM(ss).find((ss => "GameApi" === ss.name)),
              qs = new Map,
              Ps = Ms.lines;
            for (let Ys = 0; Ys < Ps.length; Ys++) {
              var as;
              if (!Ps[Ys].trimStart().startsWith("/**")) continue;
              const ss = Ys;
              for (; Ys < Ps.length && !Ps[Ys].includes("*/");) Ys++;
              const Ms = null === (as = Ps[Ys + 1]) || void 0 === as ? void 0 : as.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Ms) continue;
              let bs = null;
              const gs = [];
              let vs = "description",
                Fs = !1;
              for (const qs of Ps.slice(ss, Ys + 1).join("\n").split("\n").map((ss => ss.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ss = qs.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ss ? (bs = ss[1].trim(), vs = "deprecation") : qs.startsWith("@") ? (vs = "otherTag", Fs = !0) : "" === qs.trim() ? Fs || (vs = "description", gs.push(qs)) : "deprecation" !== vs || /^[A-Z]/.test(qs.trim()) ? "otherTag" !== vs && (vs = "description", gs.push(qs)) : bs = `${bs} ${qs.trim()}`.trim()
              }
              qs.set(Ms[1], {
                deprecation: bs,
                description: gs.join("\n").trim()
              })
            }
            return qs
          }(Ns.default), gM
        }

        function zM() {
          if (!vM) {
            vM = new Map;
            for (const ss of Ts) {
              const Ms = (0, Es.t)(Rs(ss)).flatMap((ss => ss.blocks));
              for (const ss of (0, Es.l)(Ms))
                if ("ts" === ss.lang || "typescript" === ss.lang)
                  for (const [Ms, qs] of ps(ss.code)) vM.set(Ms, qs)
            }
            for (const [ss, Ms] of(bM ??= YM(Ns.default), bM)) vM.has(ss) || vM.set(ss, Ms)
          }
          return vM
        }
        const XM = {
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
        let dM;

        function oM() {
          if (!dM) {
            dM = new Map;
            for (const ss of Ts)
              if (Hs(ss.layout))
                for (const Ms of Rs(ss).sections) dM.has(Ms.heading.text) || dM.set(Ms.heading.text, {
                  pageId: ss.id,
                  anchor: Ms.heading.anchor
                })
          }
          return dM
        }

        function BM(ss) {
          const Ms = ss.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Ms ? oM().get(Ms[1]) : void 0
        }
        var OM = qs(1550);
        const JM = (0, Ps.createContext)("/docs"),
          iM = (0, Ps.createContext)(null),
          DM = (0, Ps.createContext)(!1),
          tM = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function GM(ss) {
          const Ms = ss.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Ms ? Ms[1] : null
        }

        function ZM(ss) {
          let {
            colour: Ms
          } = ss;
          return (0, Bs.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Ms
            },
            "aria-hidden": "true"
          })
        }

        function UM(ss) {
          const Ms = [];
          let qs = 0;
          for (const Ps of ss.matchAll(tM)) Ms.push(ss.slice(qs, Ps.index), (0, Bs.jsx)(ZM, {
            colour: Ps[0]
          }), Ps[0]), qs = Ps.index + Ps[0].length;
          return Ms.push(ss.slice(qs)), Ms
        }

        function QM(ss) {
          let {
            href: Ms,
            children: qs
          } = ss;
          const as = (0, Ps.useContext)(JM);
          if (Ms.startsWith("#")) {
            const ss = Cs(Ms);
            if (ss) return (0, Bs.jsx)(bs.e, {
              to: hs(as, ss.page, ss.anchor),
              children: (0, Bs.jsx)(DM.Provider, {
                value: !0,
                children: qs
              })
            })
          }
          return (0, Bs.jsx)("a", {
            href: Ms,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Bs.jsx)(DM.Provider, {
              value: !0,
              children: qs
            })
          })
        }

        function WM(ss) {
          let {
            code: Ms
          } = ss;
          const qs = (0, Ps.useContext)(JM);
          if ((0, Ps.useContext)(DM)) return (0, Bs.jsx)("code", {
            className: "DocsInlineCode",
            children: Ms
          });
          if (zM().has(Ms)) return (0, Bs.jsx)(pM, {
            type: Ms
          });
          const as = BM(Ms);
          if (as) return (0, Bs.jsx)(bs.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: hs(qs, As(as.pageId), as.anchor),
            children: Ms
          });
          const Ys = GM(Ms);
          return (0, Bs.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Ys && (0, Bs.jsx)(ZM, {
              colour: Ys
            }), Ms]
          })
        }

        function EM(ss) {
          let {
            text: Ms
          } = ss;
          const qs = [];
          let as = 0;
          for (const Ps of Ms.matchAll(Es.h)) {
            Ps.index > as && qs.push(...UM(Ms.slice(as, Ps.index)));
            const [, ss, Ys, bs, gs, vs] = Ps;
            ss ? qs.push((0, Bs.jsx)(WM, {
              code: (0, Es.o)(ss, Ys)
            })) : bs ? qs.push((0, Bs.jsx)("strong", {
              children: (0, Bs.jsx)(EM, {
                text: bs
              })
            })) : qs.push((0, Bs.jsx)(QM, {
              href: vs,
              children: (0, Bs.jsx)(EM, {
                text: gs
              })
            })), as = Ps.index + Ps[0].length
          }
          return as < Ms.length && qs.push(...UM(Ms.slice(as))), (0, Bs.jsx)(Bs.Fragment, {
            children: qs.map(((ss, Ms) => (0, Bs.jsx)(Ps.Fragment, {
              children: ss
            }, Ms)))
          })
        }
        const cM = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          SM = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function pM(ss) {
          let {
            type: Ms
          } = ss;
          const qs = zM(),
            as = [];
          for (const Ps of Ms.trim().matchAll(cM)) {
            const [ss, Ms, Ys, bs, gs] = Ps;
            Ms ? as.push((0, Bs.jsx)("span", {
              className: "DocsTypeString",
              children: ss
            })) : Ys && qs.has(Ys) ? as.push((0, Bs.jsx)(IM, {
              name: Ys,
              definition: qs.get(Ys)
            })) : Ys ? as.push((0, Bs.jsx)("span", {
              className: SM.has(Ys) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ss
            })) : bs ? as.push((0, Bs.jsx)("span", {
              className: "DocsTypeNumber",
              children: ss
            })) : gs ? as.push(" ") : as.push((0, Bs.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ss
            }))
          }
          return (0, Bs.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: as.map(((ss, Ms) => (0, Bs.jsx)(Ps.Fragment, {
              children: ss
            }, Ms)))
          })
        }
        const HM = 480,
          KM = 6;
        let nM = 0;

        function IM(ss) {
          let {
            name: Ms,
            definition: qs
          } = ss;
          const as = (0, Ps.useContext)(JM),
            Ys = XM[Ms],
            gs = (0, Ps.useRef)(null),
            vs = (0, Ps.useRef)(null),
            zs = (0, Ps.useRef)(null),
            [Xs, ds] = (0, Ps.useState)(!1),
            [os, Os] = (0, Ps.useState)(null),
            Ds = (0, Ps.useRef)(),
            ts = (0, Ps.useContext)(iM),
            [Gs] = (0, Ps.useState)((() => "DocsTypePopover-" + nM++)),
            Zs = () => {
              clearTimeout(Ds.current), ds(!0)
            },
            Us = () => {
              clearTimeout(Ds.current), Ds.current = setTimeout((() => {
                ds(!1)
              }), 120)
            };
          return (0, Ps.useEffect)((() => {
            if (!Xs) return;
            const ss = ss => {
              if ("Escape" === ss.key) {
                var Ms, qs;
                if (null !== (Ms = vs.current) && void 0 !== Ms && Ms.contains(document.activeElement)) null === (qs = gs.current) || void 0 === qs || qs.focus();
                ds(!1)
              }
            };
            return document.addEventListener("keydown", ss), () => {
              document.removeEventListener("keydown", ss)
            }
          }), [Xs]), (0, Ps.useEffect)((() => () => {
            clearTimeout(Ds.current)
          }), []), (0, Ps.useLayoutEffect)((() => {
            if (!Xs || !gs.current || !vs.current) return void Os(null);
            const ss = gs.current.getBoundingClientRect(),
              Ms = vs.current.offsetHeight,
              qs = Math.min(HM, window.innerWidth - 32),
              Ps = Math.min(Math.max(16, ss.left), window.innerWidth - qs - 16),
              as = ss.bottom + KM + Ms < window.innerHeight;
            Os({
              left: Ps,
              top: as ? ss.bottom + KM : Math.max(16, ss.top - KM - Ms)
            })
          }), [Xs]), (0, Bs.jsxs)(Bs.Fragment, {
            children: [(0, Bs.jsx)("button", {
              type: "button",
              ref: gs,
              className: "DocsTypeLink",
              "aria-expanded": Xs,
              "aria-describedby": Xs ? Gs : void 0,
              onMouseEnter: Zs,
              onMouseLeave: Us,
              onFocus: Zs,
              onBlur: Us,
              onKeyDown: ss => {
                "Tab" === ss.key && !ss.shiftKey && zs.current && (ss.preventDefault(), zs.current.focus())
              },
              onClick: Zs,
              children: Ms
            }), Xs && (0, Fs.createPortal)((0, Bs.jsxs)("span", {
              ref: vs,
              id: Gs,
              className: "DocsTypePopover",
              role: "tooltip",
              style: os ? {
                left: os.left,
                top: os.top,
                maxWidth: HM
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Zs,
              onMouseLeave: Us,
              onFocus: Zs,
              onBlur: Us,
              children: [(0, Bs.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Bs.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Ms
                }), Ys && (0, Bs.jsxs)(bs.e, {
                  ref: zs,
                  className: "DocsTypePopoverLink",
                  to: hs(as, As(Ys)),
                  onClick: () => {
                    ds(!1)
                  },
                  onKeyDown: ss => {
                    if ("Tab" === ss.key) {
                      var Ms;
                      if (ss.preventDefault(), ss.shiftKey || !gs.current || ! function(ss, Ms) {
                          const qs = [...document.querySelectorAll(OM.b)],
                            Ps = qs.slice(qs.indexOf(ss) + 1).find((ss => ss.getClientRects().length > 0 && !(null !== Ms && void 0 !== Ms && Ms.contains(ss))));
                          return null === Ps || void 0 === Ps || Ps.focus(), void 0 !== Ps
                        }(gs.current, vs.current)) null === (Ms = gs.current) || void 0 === Ms || Ms.focus();
                      ss.shiftKey || ds(!1)
                    }
                  },
                  children: [As(Ys).title, (0, Bs.jsx)(is, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Bs.jsx)(Ws, {
                lang: "ts",
                code: qs,
                compact: !0
              })]
            }), null !== ts && void 0 !== ts ? ts : document.body)]
          })
        }
        var kM = qs(902),
          xM = qs(6479),
          LM = qs(6487),
          TM = qs(6492);
        const lM = {
          progressBar: {
            iq: 30,
            Dq: .075,
            tq: 5,
            Gq: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Zq: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Qq: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Wq: !0,
            scale: 3,
            rotation: 15,
            Eq: !1
          },
          gravityBar: {
            iq: 30,
            Sq: .25,
            Hq: 3,
            Kq: .8,
            gravity: 1,
            nq: 1.5,
            Iq: 8,
            kq: 4,
            Gq: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Lq: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            lq: 5,
            Aq: 1200,
            fq: .15,
            Rq: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var AM = qs(436),
          fM = qs(2359);

        function RM(ss) {
          return ss.startsWith("fa-")
        }
        const yM = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          CM = {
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

        function eM(ss) {
          return "string" === typeof ss ? "text" : "entityName" in ss || "translationKey" in ss ? "other" : (0, AM.Db)(ss) ? "progressBar" : (0, AM.Bb)(ss) ? "keyBinding" : "icon" in ss ? "icon" : "str" in ss && "string" === typeof ss.str ? "text" : "other"
        }
        const hM = [{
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
          NM = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...hM],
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
                options: fM.h
              },
              isRequired: !0
            }, ...hM],
            other: []
          };

        function uM(ss) {
          return "string" === typeof ss ? {
            str: ss
          } : ss
        }

        function VM(ss, Ms) {
          let qs = uM(ss);
          for (const Ps of Ms) qs = qs && "object" === typeof qs ? qs[Ps] : void 0;
          return qs
        }

        function wM(ss, Ms, qs) {
          const Ps = (ss, as) => {
            var Ys;
            const bs = Ms[as],
              gs = {
                ...ss
              };
            if (as === Ms.length - 1) return void 0 === qs ? delete gs[bs] : gs[bs] = qs, gs;
            const vs = Ps(null !== (Ys = ss[bs]) && void 0 !== Ys ? Ys : {}, as + 1);
            return 0 === Object.keys(vs).length ? delete gs[bs] : gs[bs] = vs, gs
          };
          return function(ss) {
            const Ms = Object.keys(ss);
            return "string" === typeof ss.str && 1 === Ms.length ? ss.str : ss
          }(Ps(uM(ss), 0))
        }

        function rM(ss, Ms) {
          const qs = eM(ss),
            Ps = NM[qs].find((ss => ss.path.join(".") === Ms.join("."))),
            as = null !== Ps && void 0 !== Ps && Ps.isRequired && "other" !== qs ? VM(CM[qs], Ms) : void 0;
          return wM(ss, Ms, as)
        }

        function jM(ss) {
          switch (eM(ss)) {
            case "text":
              return String(VM(ss, ["str"]));
            case "icon":
              return String(VM(ss, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(VM(ss,["progress"])))}%`;
            case "keyBinding":
              return String(VM(ss, ["action"]));
            case "other":
              return JSON.stringify(ss)
          }
        }
        const mM = /^[A-Za-z_$][\w$]*$/;

        function sq(ss) {
          if (Array.isArray(ss)) return `[${ss.map(sq).join(", ")}]`;
          if (ss && "object" === typeof ss) {
            const Ms = Object.entries(ss).map((ss => {
              let [Ms, qs] = ss;
              return `${mM.test(Ms)?Ms:JSON.stringify(Ms)}: ${sq(qs)}`
            }));
            return 0 === Ms.length ? "{}" : `{ ${Ms.join(", ")} }`
          }
          return JSON.stringify(ss)
        }

        function Mq(ss) {
          const Ms = ss.map(sq),
            qs = `[${Ms.join(", ")}]`;
          return qs.length <= 60 ? qs : `[\n${Ms.map((ss=>`    ${ss},`)).join("\n")}\n]`
        }
        const qq = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Pq(ss) {
          let Ms = "";
          for (let as = 0; as < ss.length; as++) {
            const Ys = ss[as];
            if ("\\" === Ys) {
              var qs;
              const Ps = null !== (qs = ss[as + 1]) && void 0 !== qs ? qs : "";
              Ms += "'" === Ps ? "'" : Ys + Ps, as++
            } else if ('"' === Ys) Ms += '\\"';
            else {
              var Ps;
              Ms += null !== (Ps = qq[Ys]) && void 0 !== Ps ? Ps : Ys
            }
          }
          return `"${Ms}"`
        }

        function aq(ss) {
          if ("string" === typeof ss) return !0;
          if (!ss || "object" !== typeof ss || Array.isArray(ss)) return !1;
          const Ms = ss;
          return "ProgressBar" === Ms.type ? "number" === typeof Ms.progress : "StyledKeyBinding" === Ms.type ? fM.h.includes(Ms.action) : "string" === typeof Ms.icon || "string" === typeof Ms.str || "string" === typeof Ms.entityName || "string" === typeof Ms.translationKey
        }

        function Yq(ss) {
          let Ms;
          try {
            Ms = function(ss) {
              let Ms = "",
                qs = "",
                Ps = 0;
              const as = () => {
                Ms += qs.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), qs = ""
              };
              for (; Ps < ss.length;) {
                const Ys = ss.slice(Ps).search(/["'`]|\/\//);
                if (-1 === Ys) {
                  qs += ss.slice(Ps);
                  break
                }
                qs += ss.slice(Ps, Ps + Ys);
                const bs = Ps + Ys,
                  gs = ss[bs];
                if ("/" === gs) {
                  const Ms = ss.indexOf("\n", bs);
                  Ps = -1 === Ms ? ss.length : Ms;
                  continue
                }
                if (as(), "`" === gs) throw new Error("Use quotes rather than template strings.");
                let vs = bs + 1;
                for (; vs < ss.length && ss[vs] !== gs;) vs += "\\" === ss[vs] ? 2 : 1;
                if (vs >= ss.length) throw new Error("A string is missing its closing quote.");
                const Fs = ss.slice(bs + 1, vs);
                Ms += Pq(Fs), Ps = vs + 1
              }
              return as(), JSON.parse(Ms)
            }(ss.trim())
          } catch (Ps) {
            return {
              parts: null,
              error: Ps instanceof SyntaxError ? "This isn't a valid array yet." : Ps.message
            }
          }
          if (!Array.isArray(Ms)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const qs = Ms.findIndex((ss => !aq(ss)));
          return -1 !== qs ? {
            parts: null,
            error: `Part ${qs+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Ms,
            error: null
          }
        }
        const bq = 1 / kM.f.clientTicksPerSecond,
          gq = 700,
          vq = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Fq = {
            progressBar: lM.progressBar.Zq,
            timedClick: lM.timedClick.icon,
            gravityBar: lM.gravityBar.icon,
            precisionBar: lM.precisionBar.icon,
            rhythmClick: lM.rhythmClick.icon
          };

        function zq(ss) {
          let {
            type: Ms
          } = ss;
          const [qs, as] = (0, Ps.useState)("ready"), [bs, gs] = (0, Ps.useState)(1), [vs, Fs] = (0, Ps.useState)(!0), zs = (0, Ps.useRef)(null), Xs = (0, Ps.useRef)(null), ds = (0, Ps.useRef)(null), os = (0, Ps.useRef)(new Set), Os = (0, Ps.useRef)(!1), Ds = Fq[Ms], ts = (0, Ps.useMemo)((() => ({
            getState: () => {
              var ss, Ms;
              return null !== (ss = null === (Ms = ds.current) || void 0 === Ms ? void 0 : Ms.getState()) && void 0 !== ss ? ss : vq
            },
            onFrame: ss => (os.current.add(ss), () => {
              os.current.delete(ss)
            })
          })), []);
          (0, Ps.useEffect)((() => {
            const ss = zs.current,
              Ms = Xs.current;
            if (!ss || !Ms) return;
            const qs = new ResizeObserver((() => {
              gs(ss.clientWidth / Math.max(1, Ms.offsetWidth))
            }));
            return qs.observe(ss), () => {
              qs.disconnect()
            }
          }), []), (0, Ps.useEffect)((() => {
            var ss;
            if ("playing" !== qs) return;
            let Ps = !1;
            const Ys = new TM.f[Ms](lM[Ms], (ss => {
              Ps = !0, Fs(!1), as(ss ? "succeeded" : "failed")
            }), (() => {}));
            ds.current = Ys;
            let bs = 0,
              gs = performance.now(),
              vs = requestAnimationFrame((function ss(Ms) {
                for (bs += Math.min(.25, (Ms - gs) / 1e3), gs = Ms; bs >= bq && !Ps;) bs -= bq, Ys.handleTick(bq);
                for (const qs of os.current) qs();
                Ps || (vs = requestAnimationFrame(ss))
              }));
            return null === (ss = zs.current) || void 0 === ss || ss.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(vs), Ys.tearDown(), ds.current = null, Os.current = !1
            }
          }), [qs, Ms]), (0, Ps.useEffect)((() => {
            if (vs) return;
            const ss = setTimeout((() => {
              Fs(!0)
            }), gq);
            return () => {
              clearTimeout(ss)
            }
          }), [vs]);
          const Gs = ss => {
            var Ms;
            "playing" === qs && Os.current !== ss && (Os.current = ss, null === (Ms = ds.current) || void 0 === Ms || Ms.handleMouseInput(ss))
          };
          return (0, Bs.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Bs.jsxs)("div", {
              ref: zs,
              className: Ys()("DocsQteStage", {
                Playing: "playing" === qs
              }),
              tabIndex: "playing" === qs ? 0 : -1,
              role: "playing" === qs ? "button" : void 0,
              "aria-label": "playing" === qs ? `${Ms} quick time event: click or press Space` : void 0,
              onPointerDown: ss => {
                0 === ss.button && Gs(!0)
              },
              onPointerUp: () => {
                Gs(!1)
              },
              onPointerLeave: () => {
                Gs(!1)
              },
              onPointerCancel: () => {
                Gs(!1)
              },
              onKeyDown: ss => {
                "playing" !== qs || " " !== ss.key && "Enter" !== ss.key || (ss.preventDefault(), Gs(!0))
              },
              onKeyUp: ss => {
                "playing" !== qs || " " !== ss.key && "Enter" !== ss.key || Gs(!1)
              },
              children: [(0, Bs.jsx)("div", {
                ref: Xs,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${bs})`
                },
                children: "playing" === qs && (0, Bs.jsx)(LM.c.Provider, {
                  value: ts,
                  children: (0, Bs.jsx)(xM.d, {
                    qte: {
                      type: Ms,
                      parameters: lM[Ms]
                    }
                  })
                })
              }), "playing" !== qs && (0, Bs.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== qs && (0, Bs.jsxs)("div", {
                  className: Ys()("DocsQteResult", "succeeded" === qs ? "Succeeded" : "Failed"),
                  children: [(0, Bs.jsx)(is, {
                    name: "succeeded" === qs ? "check" : "cross",
                    isTinted: !0
                  }), (0, Bs.jsx)("span", {
                    children: "succeeded" === qs ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Bs.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !vs,
                  onClick: () => {
                    as("playing")
                  },
                  children: [(0, Bs.jsx)(is, {
                    name: "ready" === qs ? "play" : "replay"
                  }), (0, Bs.jsx)("span", {
                    children: "ready" === qs ? `Try ${Ms}` : "Play again"
                  })]
                })]
              })]
            }), Ds && !RM(Ds) && (0, Bs.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Bs.jsx)("code", {
                children: Ds
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Xq(ss) {
          let {
            level: Ms,
            text: qs,
            anchor: Ps,
            className: as
          } = ss;
          const bs = `h${Math.min(Ms,6)}`;
          return (0, Bs.jsxs)(bs, {
                id: Ps,
                className: Ys()("DocsHeading", as),
                children: [(0, Bs.jsx)(EM, {
                      text: qs
                    }), (0, Bs.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Ps}`,
                        "aria-label": `Link to ${qs.replace(/`/g,"")}`,children:"#"})]})}function dq(ss){let{items:Ms,ordered:qs}=ss;const Ps=qs?"ol":"ul";return(0,Bs.jsx)(Ps,{className:"DocsList",children:Ms.map(((ss,Ms)=>(0,Bs.jsxs)("li",{children:[(0,Bs.jsx)(EM,{text:ss.text}),ss.children.length>0&&(0,Bs.jsx)(dq,{items:ss.children,ordered:qs})]},Ms)))})}function oq(ss){const Ms=ss[0],qs="paragraph"===(null===Ms||void 0===Ms?void 0:Ms.kind)?Ms.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(qs)?"warning":/^\*\*(tip|prefer)/.test(qs)?"tip":"note"}function Bq(ss){let{block:Ms}=ss;switch(Ms.kind){case"heading":return(0,Bs.jsx)(Xq,{level:Ms.level,text:Ms.text,anchor:Ms.anchor});case"paragraph":return(0,Bs.jsx)("p",{children:(0,Bs.jsx)(EM,{text:Ms.text})});case"code":{const ss="ts"===Ms.lang?function(ss){const Ms=ss.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Ms&&Object.hasOwn(lM,Ms[1])?Ms[1]:null}(Ms.code):null;return(0,Bs.jsxs)(Bs.Fragment,{children:[(0,Bs.jsx)(Ws,{code:Ms.code,lang:Ms.lang}),ss&&(0,Bs.jsx)(zq,{type:ss})]})}case"table":return(0,Bs.jsx)("div",{className:"DocsTableScroll",children:(0,Bs.jsxs)("table",{className:"DocsTable",children:[(0,Bs.jsx)("thead",{children:(0,Bs.jsx)("tr",{children:Ms.header.map(((ss,Ms)=>(0,Bs.jsx)("th",{children:(0,Bs.jsx)(EM,{text:ss})},Ms)))})}),(0,Bs.jsx)("tbody",{children:Ms.rows.map(((ss,Ms)=>(0,Bs.jsx)("tr",{children:ss.map(((ss,Ms)=>(0,Bs.jsx)("td",{children:(0,Bs.jsx)(EM,{text:ss})},Ms)))},Ms)))})]})});case"list":return(0,Bs.jsx)(dq,{items:Ms.items,ordered:Ms.ordered});case"quote":return(0,Bs.jsx)("aside",{className:Ys()("DocsCallout",oq(Ms.blocks)),children:(0,Bs.jsx)(Oq,{blocks:Ms.blocks})});case"rule":return(0,Bs.jsx)("hr",{className:"DocsRule"})}}function Oq(ss){let{blocks:Ms}=ss;return(0,Bs.jsx)(Bs.Fragment,{children:Ms.map(((ss,Ms)=>(0,Bs.jsx)(Bq,{block:ss},Ms)))})}var Jq=qs(6456),iq=qs(6465);function Dq(ss){return"blocks"===ss||"items"===ss}const tq=new Map;function Gq(ss){let Ms=tq.get(ss);return Ms||(Ms=function(ss){const Ms={entries:[],legend:[],notes:[],examples:[]};let qs=!1;for(const Ys of ss.split(/\r?\n/).slice(1)){if(Ys.startsWith("#")){const ss=Ys.replace(/^# ?/,""),Ps=ss.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Ps?Ms.legend.push({code:Ps[1],meaning:Ps[2],usage:Ps[3].trim()}):/^Examples:/.test(ss.trim())?qs=!0:qs&&ss.trim()?Ms.examples.push(ss.trim()):ss.trim()&&!/^\s/.test(ss)&&Ms.notes.push(ss.trim());continue}const ss=Ys.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Ps,as;ss&&Ms.entries.push({name:ss[1],variants:null!==(Ps=null===(as=ss[2])||void 0===as?void 0:as.split(","))&&void 0!==Ps?Ps:[]})}return Ms}("blocks"===ss?Jq:iq),tq.set(ss,Ms)),Ms}function Zq(ss){let{className:Ms,value:qs,placeholder:Ps,label:as,onChange:Ys,count:bs,children:gs}=ss;return(0,Bs.jsxs)("div",{className:Ms,children:[(0,Bs.jsx)(is,{name:"magnifying-glass"}),(0,Bs.jsx)("input",{type:"search",value:qs,placeholder:Ps,"aria-label":as,onChange:ss=>{Ys(ss.target.value)}}),gs,bs&&(0,Bs.jsxs)("span",{className:"DocsFilterCount",children:[bs.visible," of ",bs.total]})]})}var Uq=qs(1713);function Qq(ss){const Ms=ss.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Ms?Ms[2]:null}function Wq(ss){return"paragraph"===ss.kind&&""===ss.text.trim()}function Eq(ss){const Ms={name:ss.heading.text,description:[],params:[],returns:null};let qs="description";for(const as of ss.blocks)if(!Wq(as))if("heading"===as.kind&&/^Parameters:?$/.test(as.text))qs="params";else if("heading"===as.kind&&/^Returns:?$/.test(as.text))qs="returns",Ms.returns={type:"",description:[]};else if("params"!==qs||"table"!==as.kind){if("returns"===qs&&"paragraph"===as.kind&&""===Ms.returns.type){const ss=Qq(as.text);if(null!==ss){Ms.returns.type=ss.replaceAll("\\|","|");continue}}"returns"===qs?Ms.returns.description.push(as):Ms.description.push(as)}else for(const[ss,qs,Ys]of as.rows){var Ps;Ms.params.push({name:ss,type:null!==(Ps=Qq(qs))&&void 0!==Ps?Ps:qs,description:null!==Ys&&void 0!==Ys?Ys:""})}return Ms}const cq=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Sq(ss){return ss.filter((ss=>!Wq(ss)))}const pq=/^[\w][\w .'&!:()-]*$/,Hq=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Kq(ss){var Ms;if("code"===ss.kind&&"text"===ss.lang){const Ms=ss.code.split("\n").map((ss=>ss.trim())).filter(Boolean);return Ms.length>0&&Ms.every((ss=>pq.test(ss)))?Ms.map((ss=>({name:ss}))):null}return"paragraph"===ss.kind&&Hq.test(ss.text.trim())?[...ss.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ss => ss[1].split(/,\s*/).map((ss => ({
                              name: ss.trim()
                            }))))): "table" === ss.kind && null !== (Ms = ss.header[0]) && void 0 !== Ms && Ms.startsWith("Song") ? ss.rows.map((ss => {
                              let [Ms, qs] = ss;
                              return {
                                name: Ms.replace(/`/g, ""),
                                caption: qs
                              }
                            })) : null
                          }

                          function nq(ss) {
                            const Ms = [];
                            for (const qs of ss) {
                              const ss = Kq(qs),
                                Ps = Ms.at(-1),
                                as = "table" === qs.kind;
                              ss ? "names" === (null === Ps || void 0 === Ps ? void 0 : Ps.kind) && Ps.isSongs === as ? Ps.names.push(...ss) : Ms.push({
                                kind: "names",
                                names: ss,
                                isSongs: as
                              }) : Ms.push({
                                kind: "block",
                                block: qs
                              })
                            }
                            return Ms
                          }
                          const Iq = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function kq(ss, Ms) {
                            return `${Iq[ss]}-${(0,Es.r)(Ms)}`
                          }
                          const xq = new WeakMap;

                          function Lq(ss, Ms, qs) {
                            let Ps = xq.get(Ms);
                            if (!Ps) {
                              Ps = new Map;
                              const qs = new Set;
                              for (const as of(0, Es.t)(Ms)) {
                                const Ms = nq(Sq(as.blocks)).map((Ms => {
                                  if ("block" === Ms.kind) return Ms;
                                  return {
                                    kind: "names",
                                    names: Ms.names.map((Ms => {
                                      var Ps, Ys;
                                      const bs = kq(ss, Ms.name);
                                      let gs = bs;
                                      for (let ss = 2; qs.has(gs); ss++) gs = `${bs}-${ss}`;
                                      return qs.add(gs), {
                                        ...Ms,
                                        anchor: gs,
                                        heading: null !== (Ps = null === (Ys = as.heading) || void 0 === Ys ? void 0 : Ys.text) && void 0 !== Ps ? Ps : ""
                                      }
                                    })),
                                    isSongs: Ms.isSongs
                                  }
                                }));
                                Ps.set(as.blocks, Ms)
                              }
                              xq.set(Ms, Ps)
                            }
                            const as = Ps.get(qs);
                            if (!as) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return as
                          }
                          const Tq = "/textures/docs/skinPreviews",
                            lq = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Aq = qs(3360),
                            fq = qs(3373);

                          function Rq(ss) {
                            return Object.hasOwn(Aq.f, ss) ? Aq.f[ss] : null
                          }
                          const yq = {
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
                            blendMode: fq.c.Standard
                          };

                          function Cq(ss, Ms, qs) {
                            return Ms + (qs - Ms) * ss()
                          }

                          function eq(ss, Ms, qs) {
                            return ss + (Ms - ss) * qs
                          }

                          function hq(ss) {
                            return ss.length > 0 && "timeFraction" in ss[0]
                          }

                          function Nq(ss, Ms) {
                            if (0 === ss.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!hq(ss.colorGradients)) {
                              const qs = ss.colorGradients,
                                {
                                  color: Ps
                                } = qs[Math.floor(Ms() * qs.length) % qs.length];
                              return [{
                                at: 0,
                                colour: [Ps[0] / 255, Ps[1] / 255, Ps[2] / 255, 1]
                              }]
                            }
                            return [...ss.colorGradients].sort(((ss, Ms) => ss.timeFraction - Ms.timeFraction)).map((ss => {
                              var qs, Ps, as;
                              const Ys = ss.minColor,
                                bs = null !== (qs = ss.maxColor) && void 0 !== qs ? qs : Ys,
                                gs = Ms(),
                                vs = [eq(Ys[0], bs[0], gs) / 255, eq(Ys[1], bs[1], gs) / 255, eq(Ys[2], bs[2], gs) / 255, eq(null !== (Ps = Ys[3]) && void 0 !== Ps ? Ps : 1, null !== (as = bs[3]) && void 0 !== as ? as : 1, gs)];
                              return {
                                at: ss.timeFraction,
                                colour: vs
                              }
                            }))
                          }

                          function uq(ss, Ms, qs, Ps) {
                            const as = Cq(Ps, ss.minEmitPower, ss.maxEmitPower),
                              Ys = Ms => Cq(Ps, Math.min(ss.dir1[Ms], ss.dir2[Ms]), Math.max(ss.dir1[Ms], ss.dir2[Ms])) * as,
                              bs = [...ss.velocityGradients].sort(((ss, Ms) => ss.timeFraction - Ms.timeFraction)).map((ss => ({
                                at: ss.timeFraction,
                                factor: Cq(Ps, ss.factor, ss.factor2)
                              })));
                            return {
                              pos: [Cq(Ps, Ms[0], qs[0]), Cq(Ps, Ms[1], qs[1]), Cq(Ps, Ms[2], qs[2])],
                              dir: [Ys(0), Ys(1), Ys(2)],
                              age: 0,
                              life: Cq(Ps, ss.minLifeTime, ss.maxLifeTime),
                              size: Cq(Ps, ss.minSize, ss.maxSize),
                              colours: Nq(ss, Ps),
                              velocityFactors: bs
                            }
                          }

                          function Vq(ss, Ms, qs, Ps) {
                            if (Ms < ss[0].at) return qs(Math.min(1, ss.length - 1));
                            for (let as = 0; as < ss.length - 1; as++)
                              if (Ms <= ss[as + 1].at) {
                                const Ys = ss[as + 1].at - ss[as].at;
                                return Ps(qs(as), qs(as + 1), Ys > 0 ? (Ms - ss[as].at) / Ys : 1)
                              } return qs(ss.length - 1)
                          }

                          function wq(ss) {
                            return Vq(ss.colours, ss.age / ss.life, (Ms => ss.colours[Ms].colour), ((ss, Ms, qs) => [eq(ss[0], Ms[0], qs), eq(ss[1], Ms[1], qs), eq(ss[2], Ms[2], qs), eq(ss[3], Ms[3], qs)]))
                          }

                          function rq(ss, Ms, qs) {
                            if (ss.age += qs, ss.age >= ss.life) return !1;
                            const Ps = function(ss) {
                              return 0 === ss.velocityFactors.length ? 1 : Vq(ss.velocityFactors, ss.age / ss.life, (Ms => ss.velocityFactors[Ms].factor), eq)
                            }(ss) * qs;
                            for (let Ys = 0; Ys < 3; Ys++) {
                              var as;
                              ss.pos[Ys] += ss.dir[Ys] * Ps, ss.dir[Ys] += (null !== (as = Ms[Ys]) && void 0 !== as ? as : 0) * qs
                            }
                            return !0
                          }

                          function jq(ss) {
                            return String(Math.round(1e6 * ss) / 1e6)
                          }

                          function mq(ss) {
                            return `[${ss.map(jq).join(", ")}]`
                          }

                          function sP(ss, Ms) {
                            const qs = `${Ms}    `;
                            return `[\n${(hq(ss)?ss.map((ss=>{const Ms=[`${qs}    timeFraction: ${jq(ss.timeFraction)},`,`${qs}    minColor: ${mq(ss.minColor)},`];return ss.maxColor&&Ms.push(`${qs}    maxColor: ${mq(ss.maxColor)},`),`${qs}{\n${Ms.join("\n")}\n${qs}},`})):ss.map((ss=>`
                            $ {
                              qs
                            } {
                              color: $ {
                                mq(ss.color)
                              }
                            }, `))).join("\n")}\n${Ms}]`
                          }
                          const MP = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            qP = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const PP = .6;

                          function aP(ss, Ms) {
                            return `${Ms?"song":"sound"}:${ss}`
                          }
                          let YP = {
                              track: null,
                              volume: PP
                            },
                            bP = null,
                            gP = 0,
                            vP = 0;
                          const FP = new Set;

                          function zP(ss) {
                            YP = {
                              ...YP,
                              ...ss
                            }, FP.forEach((ss => {
                              ss()
                            }))
                          }

                          function XP(ss) {
                            YP.track && zP({
                              track: {
                                ...YP.track,
                                ...ss
                              }
                            })
                          }

                          function dP(ss) {
                            const [Ms, qs] = (0, Ps.useState)((() => ss(YP))), as = (0, Ps.useRef)(ss);
                            return as.current = ss, (0, Ps.useEffect)((() => {
                              const ss = () => {
                                qs((() => as.current(YP)))
                              };
                              return FP.add(ss), ss(), () => {
                                FP.delete(ss)
                              }
                            }), []), Ms
                          }

                          function oP() {
                            gP++;
                            const ss = bP;
                            bP = null, null === ss || void 0 === ss || ss.stop()
                          }

                          function BP(ss, Ms) {
                            let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            oP();
                            const as = gP,
                              {
                                track: Ys
                              } = YP,
                              bs = Ys && Ys.name === ss && Ys.isSong === Ms ? Ys.duration : 0;
                            vP = Ps, zP({
                              track: {
                                name: ss,
                                isSong: Ms,
                                status: "loading",
                                duration: bs
                              }
                            }), Promise.all([qs.e(280), qs.e(310)]).then((() => qs(43334))).then((qs => {
                              let {
                                playDocsSound: Ys
                              } = qs;
                              as === gP && (bP = Ys(ss, Ms, YP.volume, Ps, {
                                onPlay: ss => {
                                  as === gP && XP({
                                    status: "playing",
                                    duration: ss
                                  })
                                },
                                onEnd: ss => {
                                  var Ms, qs;
                                  as === gP && (bP = null, ss ? zP({
                                    track: null
                                  }) : (vP = null !== (Ms = null === (qs = YP.track) || void 0 === qs ? void 0 : qs.duration) && void 0 !== Ms ? Ms : 0, XP({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Ms => {
                              console.error(`Could not play docs sound ${ss}`, Ms), as === gP && zP({
                                track: null
                              })
                            }))
                          }

                          function OP() {
                            const {
                              track: ss
                            } = YP;
                            if (!ss) return;
                            if ("playing" === ss.status && bP) return vP = bP.wG(), bP.pause(), void XP({
                              status: "paused"
                            });
                            if ("loading" === ss.status) return oP(), void XP({
                              status: "paused"
                            });
                            if (bP) return void bP.resume();
                            const Ms = ss.duration > 0 && vP >= ss.duration - .05;
                            BP(ss.name, ss.isSong, Ms ? 0 : vP)
                          }

                          function JP() {
                            var ss;
                            return bP && "playing" === (null === (ss = YP.track) || void 0 === ss ? void 0 : ss.status) ? bP.wG() : vP
                          }

                          function iP(ss) {
                            var Ms;
                            null === (Ms = bP) || void 0 === Ms || Ms.setVolume(ss), zP({
                              volume: ss
                            })
                          }

                          function DP() {
                            oP(), vP = 0, zP({
                              track: null
                            })
                          }
                          const tP = (0, Ps.createContext)(null);
                          let GP = null;

                          function ZP() {
                            const [ss, Ms] = (0, Ps.useState)(null);
                            return (0, Ps.useEffect)((() => {
                              let ss = !1;
                              return GP ??= Promise.all([qs.e(92), qs.e(96), qs.e(93), qs.e(97), qs.e(94), qs.e(95), qs.e(224), qs.e(39), qs.e(285)]).then((() => qs(43328))), GP.then((qs => {
                                ss || Ms(qs)
                              }), (ss => {
                                console.error("Could not load the docs gallery's textures", ss), GP = null
                              })), () => {
                                ss = !0
                              }
                            }), []), ss
                          }
                          const UP = 24,
                            QP = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function WP(ss, Ms) {
                            const qs = "skins" === ss ? function(ss, Ms) {
                              const qs = lq.find((Ms => ss.startsWith(Ms.heading)));
                              return qs ? function(ss, Ms) {
                                return `${ss}-${Ms}`
                              }(qs.prefix, Ms) : null
                            }(Ms.heading, Ms.name) : null;
                            return null === qs ? null : `${Tq}/${qs}.webp`
                          }

                          function EP(ss) {
                            let {
                              kind: Ms,
                              entry: qs,
                              assets: as,
                              renderedUrl: bs
                            } = ss;
                            const {
                              name: gs
                            } = qs, [vs, Fs] = (0, Ps.useState)(!1);
                            if ("icons" === Ms && RM(gs)) return (0, Bs.jsx)(Uq.c, {
                              className: "DocsTileIcon",
                              name: gs
                            });
                            let zs = null;
                            var Xs;
                            if ("icons" === Ms) zs = null !== (Xs = null === as || void 0 === as ? void 0 : as.getIngameIconUrl(gs)) && void 0 !== Xs ? Xs : null;
                            else if ("particles" === Ms) {
                              var ds, os, Os;
                              zs = null !== (ds = null === as || void 0 === as ? void 0 : as.getParticleTextureUrl(null !== (os = null === (Os = Rq(gs)) || void 0 === Os ? void 0 : Os.texture) && void 0 !== os ? os : gs)) && void 0 !== ds ? ds : null
                            } else "skins" === Ms && (zs = null !== bs && void 0 !== bs ? bs : QP.test(gs) ? `/textures/charSkins/previews/${gs}_preview.png` : null);
                            return !zs || vs ? (0, Bs.jsx)(is, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Ms ? "person" : "image"
                            }) : (0, Bs.jsx)("img", {
                              className: Ys()("DocsTileImage", {
                                Pixelated: "skins" !== Ms
                              }),
                              src: zs,
                              srcSet: zs === bs ? `${zs} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${zs}`), Fs(!0)
                              }
                            })
                          }

                          function cP(ss) {
                            let {
                              entry: Ms,
                              isSong: qs
                            } = ss;
                            const Ps = dP((ss => {
                                let {
                                  track: Ps
                                } = ss;
                                return (null === Ps || void 0 === Ps ? void 0 : Ps.name) === Ms.name && Ps.isSong === qs ? Ps.status : null
                              })),
                              as = null !== Ps && "paused" !== Ps;
                            return (0, Bs.jsxs)("button", {
                              type: "button",
                              id: Ms.anchor,
                              className: Ys()("DocsSoundTile", {
                                Playing: as
                              }),
                              "data-docs-track": aP(Ms.name, qs),
                              "aria-label": as ? `Pause ${Ms.name}` : `Play ${Ms.name}`,
                              onClick: () => {
                                null !== Ps ? OP() : BP(Ms.name, qs)
                              },
                              children: [(0, Bs.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Bs.jsx)(is, {
                                  name: as ? "pause" : "play"
                                })
                              }), (0, Bs.jsx)("code", {
                                className: "DocsSoundName",
                                children: Ms.name
                              }), Ms.caption && (0, Bs.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Ms.caption
                              })]
                            })
                          }

                          function SP(ss) {
                            let {
                              kind: Ms,
                              names: qs,
                              isSongs: as
                            } = ss;
                            const bs = ZP(),
                              [gs, vs] = ts(),
                              Fs = !1 === (null === gs || void 0 === gs ? void 0 : gs.failed) ? gs.text : null,
                              zs = (0, Ps.useContext)(tP),
                              [Xs, ds] = (0, Ps.useState)(""),
                              os = Xs.trim().toLowerCase(),
                              Os = os ? qs.filter((ss => ss.name.toLowerCase().includes(os))) : qs;
                            return (0, Bs.jsxs)("div", {
                              className: "DocsGallery",
                              children: [qs.length > UP && (0, Bs.jsx)(Zq, {
                                className: "DocsGalleryFilter",
                                value: Xs,
                                placeholder: `Filter ${qs.length} names\u2026`,
                                label: "Filter names",
                                onChange: ds,
                                count: os ? {
                                  visible: Os.length,
                                  total: qs.length
                                } : null
                              }), (0, Bs.jsx)("div", {
                                className: Ys()("DocsGalleryGrid", `Kind-${Ms}`, {
                                  Songs: as
                                }),
                                children: Os.map((ss => {
                                  if ("sounds" === Ms) return (0, Bs.jsx)(cP, {
                                    entry: ss,
                                    isSong: as
                                  }, ss.anchor);
                                  if (zs && "particles" === Ms && Rq(ss.name)) return (0, Bs.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: Ys()("DocsTile Previewable", {
                                      Copied: Fs === ss.name
                                    }),
                                    title: `Play "${ss.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      zs(ss.name), vs(ss.name)
                                    },
                                    children: [(0, Bs.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Bs.jsx)(EP, {
                                        kind: Ms,
                                        entry: ss,
                                        assets: bs,
                                        renderedUrl: null
                                      }), (0, Bs.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Bs.jsx)(is, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Bs.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Fs === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor);
                                  const qs = WP(Ms, ss);
                                  return (0, Bs.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: Ys()("DocsTile", {
                                      Copied: Fs === ss.name
                                    }),
                                    title: `Copy "${ss.name}"`,
                                    onClick: () => {
                                      vs(ss.name)
                                    },
                                    children: [(0, Bs.jsx)("span", {
                                      className: Ys()("DocsTilePreview", {
                                        Rendered: null !== qs
                                      }),
                                      children: (0, Bs.jsx)(EP, {
                                        kind: Ms,
                                        entry: ss,
                                        assets: bs,
                                        renderedUrl: qs
                                      })
                                    }), (0, Bs.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Fs === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor)
                                }))
                              })]
                            })
                          }

                          function pP(ss) {
                            let {
                              kind: Ms,
                              content: qs,
                              blocks: Ps
                            } = ss;
                            return (0, Bs.jsx)(Bs.Fragment, {
                              children: Lq(Ms, qs, Ps).map(((ss, qs) => "block" === ss.kind ? (0, Bs.jsx)(Bq, {
                                block: ss.block
                              }, qs) : (0, Bs.jsx)(SP, {
                                kind: Ms,
                                names: ss.names,
                                isSongs: ss.isSongs
                              }, qs)))
                            })
                          }
                          const HP = [{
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

                          function KP(ss) {
                            let {
                              cards: Ms = HP,
                              label: qs = "Start here"
                            } = ss;
                            const as = (0, Ps.useContext)(JM);
                            return (0, Bs.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": qs,
                              children: Ms.map((ss => {
                                let {
                                  pageId: Ms,
                                  countNoun: qs
                                } = ss;
                                const Ps = As(Ms);
                                return (0, Bs.jsxs)(bs.e, {
                                  to: hs(as, Ps),
                                  className: "DocsLandingCard",
                                  children: [(0, Bs.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Bs.jsx)(is, {
                                      name: Ps.icon
                                    })
                                  }), (0, Bs.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Ps.title
                                  }), (0, Bs.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Ps.summary
                                  }), qs && (0, Bs.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Rs(Ps).sections.length, " ", qs]
                                  })]
                                }, Ms)
                              }))
                            })
                          }
                          const nP = 240;

                          function IP(ss) {
                            let {
                              faces: Ms
                            } = ss;
                            return (0, Bs.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Bs.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Ms.top}")`
                                }
                              }), (0, Bs.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Ms.left}")`
                                }
                              }), (0, Bs.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Ms.right}")`
                                }
                              })]
                            })
                          }

                          function kP(ss) {
                            let {
                              src: Ms
                            } = ss;
                            const [qs, as] = (0, Ps.useState)(!1);
                            return qs ? null : (0, Bs.jsx)("img", {
                              src: Ms,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Ms}`), as(!0)
                              }
                            })
                          }

                          function xP(ss) {
                            let {
                              kind: Ms
                            } = ss;
                            const qs = Gq(Ms),
                              as = ZP(),
                              bs = (0, gs.y)(),
                              [vs, Fs] = (0, Ps.useState)(""),
                              [zs, Xs] = (0, Ps.useState)(null),
                              [ds, os] = (0, Ps.useState)(nP),
                              [Os, Ds] = (0, Ps.useState)(null),
                              ts = (0, Ps.useRef)(null),
                              Zs = vs.trim().toLowerCase();
                            (0, Ps.useEffect)((() => {
                              const ss = (0, Es.q)(bs.hash),
                                Ps = qs.entries.find((qs => kq(Ms, qs.name) === ss));
                              if (Ps) ts.current = Ps.name, Fs(Ps.name), Xs(null), Ds(Ps.name);
                              else if (null !== ts.current) {
                                const ss = ts.current;
                                ts.current = null, Fs((Ms => Ms === ss ? "" : Ms)), Ds(null)
                              }
                            }), [qs, Ms, bs.hash, bs.key]), (0, Ps.useEffect)((() => {
                              var ss;
                              null !== Os && (null === (ss = document.getElementById(kq(Ms, Os))) || void 0 === ss || ss.scrollIntoView({
                                block: "center"
                              }))
                            }), [Ms, Os]);
                            const Us = qs.entries.filter((ss => (!Zs || ss.name.toLowerCase().includes(Zs)) && (!zs || ss.variants.includes(zs))));
                            return (0, Bs.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [qs.notes.length > 0 && (0, Bs.jsx)("div", {
                                className: "DocsProse",
                                children: qs.notes.map((ss => (0, Bs.jsx)("p", {
                                  children: ss
                                }, ss)))
                              }), qs.legend.length > 0 && (0, Bs.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Bs.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Bs.jsx)("thead", {
                                    children: (0, Bs.jsxs)("tr", {
                                      children: [(0, Bs.jsx)("th", {
                                        children: "Code"
                                      }), (0, Bs.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Bs.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Bs.jsx)("tbody", {
                                    children: qs.legend.map((ss => (0, Bs.jsxs)("tr", {
                                      children: [(0, Bs.jsx)("td", {
                                        children: (0, Bs.jsx)("button", {
                                          type: "button",
                                          className: Ys()("DocsVariantChip", {
                                            Active: zs === ss.code
                                          }),
                                          "aria-pressed": zs === ss.code,
                                          title: `Show only ${Ms} with ${ss.meaning} variants`,
                                          onClick: () => {
                                            Xs(zs === ss.code ? null : ss.code)
                                          },
                                          children: ss.code
                                        })
                                      }), (0, Bs.jsx)("td", {
                                        children: ss.meaning
                                      }), (0, Bs.jsx)("td", {
                                        children: (0, Bs.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ss.usage
                                        })
                                      })]
                                    }, ss.code)))
                                  })]
                                })
                              }), qs.examples.length > 0 && (0, Bs.jsx)(Ws, {
                                lang: "text",
                                code: qs.examples.join("\n")
                              }), (0, Bs.jsx)(Zq, {
                                className: "DocsFilterBar",
                                value: vs,
                                placeholder: `Search ${qs.entries.length} ${Ms}\u2026`,
                                label: `Search ${Ms}`,
                                onChange: ss => {
                                  Fs(ss), os(nP)
                                },
                                count: Zs || zs ? {
                                  visible: Us.length,
                                  total: qs.entries.length
                                } : null,
                                children: zs && (0, Bs.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Xs(null)
                                  },
                                  children: [zs, " ", (0, Bs.jsx)(is, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Bs.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Us.slice(0, ds).map((ss => {
                                  const qs = "blocks" === Ms ? null === as || void 0 === as ? void 0 : as.getBlockFaces(ss.name) : null,
                                    Ps = as && !qs ? as.getItemTextureUrl(ss.name) : null;
                                  return (0, Bs.jsxs)("div", {
                                    id: kq(Ms, ss.name),
                                    className: Ys()("DocsCatalogueTile", {
                                      Linked: ss.name === Os
                                    }),
                                    children: [(0, Bs.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [qs && (0, Bs.jsx)(IP, {
                                        faces: qs
                                      }), Ps && (0, Bs.jsx)(kP, {
                                        src: Ps
                                      })]
                                    }), (0, Bs.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ss.name
                                    }), ss.variants.length > 0 && (0, Bs.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ss.variants.map((ss => (0, Bs.jsx)("span", {
                                        children: ss
                                      }, ss)))
                                    }), (0, Bs.jsx)(Gs, {
                                      text: ss.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ss.name)
                                }))
                              }), Us.length > ds && (0, Bs.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  os(Us.length)
                                },
                                children: ["Show all ", Us.length]
                              }), 0 === Us.length && (0, Bs.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Ms, " match."]
                              })]
                            })
                          }
                          var LP = qs(6546),
                            TP = qs(791);
                          const lP = .95 * LP.c;

                          function AP(ss) {
                            return /^\s*```/.test(ss)
                          }

                          function fP(ss, Ms) {
                            const qs = [
                              []
                            ];
                            let Ps = !1;
                            for (const as of ss.split("\n")) !Ps && Ms(as) && qs.at(-1).length > 0 && qs.push([]), AP(as) && (Ps = !Ps), qs.at(-1).push(as);
                            return qs.map((ss => ss.join("\n").trim())).filter(Boolean)
                          }

                          function RP(ss, Ms) {
                            const qs = `${"#".repeat(Ms)} `,
                              Ps = [];
                            let as = !1;
                            for (const Ys of ss.split("\n")) AP(Ys) ? as = !as : !as && Ys.startsWith(qs) && Ps.push(Ys.slice(qs.length).trim());
                            return Ps
                          }

                          function yP(ss) {
                            return ss.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class CP {
                            constructor(ss, Ms) {
                              this.origin = Ms, this.pages = void 0, this.partPaths = new Map;
                              const qs = ss.map((ss => {
                                const Ms = Ms => this.resolveLinks(ss, Ms).length,
                                  qs = function(ss, Ms) {
                                    const qs = ss.map((ss => Ms(ss.markdown) + 2)),
                                      Ps = qs.reduce(((ss, Ms) => ss + Ms), 0),
                                      as = Ps / Math.ceil(Ps / lP),
                                      Ys = [];
                                    let bs = 0;
                                    return ss.forEach(((ss, Ms) => {
                                      const Ps = qs[Ms];
                                      (0 === Ys.length || bs + Ps > lP || bs + Ps / 2 > as) && (Ys.push([]), bs = 0), Ys.at(-1).push(ss), bs += Ps
                                    })), Ys
                                  }(function(ss, Ms) {
                                    return fP(ss, (ss => ss.startsWith("## "))).flatMap((ss => {
                                      var qs;
                                      const Ps = null !== (qs = RP(ss, 2)[0]) && void 0 !== qs ? qs : "";
                                      if (Ms(ss) <= lP) return [{
                                        markdown: ss,
                                        section: Ps
                                      }];
                                      let as = !1,
                                        Ys = "";
                                      return fP(ss, (ss => {
                                        const Ms = as && "" !== ss.trim();
                                        return as = "" === ss.trim(), Ms
                                      })).map((ss => {
                                        var Ms;
                                        const qs = RP(ss, 3),
                                          as = ss.startsWith("### ") ? qs[0] : Ys;
                                        return Ys = null !== (Ms = qs.at(-1)) && void 0 !== Ms ? Ms : Ys, {
                                          markdown: ss,
                                          section: Ps || as
                                        }
                                      }))
                                    }))
                                  }(yP(ss), Ms), Ms);
                                return {
                                  page: ss,
                                  groups: qs.length > 1 ? qs : []
                                }
                              }));
                              for (const {
                                  page: Ps,
                                  groups: as
                                }
                                of qs) as.forEach(((ss, Ms) => {
                                const qs = (0, LP.m)(Ps.slug, Ms);
                                for (const as of ss.flatMap((ss => [...RP(ss.markdown, 2), ...RP(ss.markdown, 3)]))) {
                                  const ss = `${Ps.id}#${(0,Es.r)(as)}`;
                                  this.partPaths.has(ss) || this.partPaths.set(ss, qs)
                                }
                              }));
                              this.pages = qs.map((ss => {
                                let {
                                  page: Ms,
                                  groups: qs
                                } = ss;
                                return {
                                  page: Ms,
                                  path: (0, LP.l)(Ms.slug),
                                  markdown: `# ${Ms.title}\n\n${this.resolveLinks(Ms,yP(Ms))}\n`,
                                  parts: qs.map(((ss, Ps) => this.renderPart(Ms, ss, Ps, qs.length)))
                                }
                              }))
                            }
                            url(ss) {
                              return `${this.origin}${ss}`
                            }
                            getPage(ss) {
                              return this.pages.find((Ms => Ms.page.id === ss))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ss => (ss.parts.length > 0 ? ss.parts : [{
                                path: ss.path,
                                label: "",
                                markdown: ss.markdown
                              }]).filter((ss => ss.markdown.length > LP.c))))
                            }
                            markdownUrl(ss, Ms) {
                              const qs = Ms && this.partPaths.get(`${ss.id}#${Ms}`) || (0, LP.l)(ss.slug);
                              return this.url(Ms ? `${qs}#${Ms}` : qs)
                            }
                            resolveLinks(ss, Ms) {
                              return Ms.replace(/\]\((#[^)]+)\)/g, ((Ms, qs) => {
                                var Ps;
                                const as = null !== (Ps = Cs(qs)) && void 0 !== Ps ? Ps : this.samePageTarget(ss, qs);
                                return as ? `](${this.markdownUrl(as.page,as.anchor)})` : Ms
                              }))
                            }
                            samePageTarget(ss, Ms) {
                              const qs = (0, Es.r)(Ms.slice(1));
                              return ys(ss, qs) ? {
                                page: ss,
                                anchor: qs
                              } : null
                            }
                            renderPart(ss, Ms, qs, Ps) {
                              const as = function(ss) {
                                  const Ms = ss.map((ss => ss.section)).filter(Boolean);
                                  if (0 === Ms.length) return "";
                                  const qs = Ms[0],
                                    Ps = Ms.at(-1);
                                  return qs === Ps ? qs : `${qs} to ${Ps}`
                                }(Ms),
                                Ys = Ms.map((ss => ss.markdown)).join("\n\n"),
                                bs = as ? `It covers ${as}. ` : "",
                                gs = `Part ${qs+1} of ${Ps} of [${ss.title}](${this.url((0,LP.l)(ss.slug))}). ${bs}[llms.txt](${this.url(LP.e)}) lists every part.`;
                              return {
                                path: (0, LP.m)(ss.slug, qs),
                                label: as,
                                markdown: `# ${ss.title}, part ${qs+1} of ${Ps}\n\n${gs}\n\n${this.resolveLinks(ss,Ys)}\n`
                              }
                            }
                            llmsTxt(ss) {
                              const Ms = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${eP(LP.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const qs of ls) {
                                Ms.push("", `## ${qs.title}`, "");
                                for (const ss of qs.pageIds) {
                                  const qs = this.getPage(ss),
                                    {
                                      page: Ps,
                                      parts: as
                                    } = qs,
                                    Ys = `About ${eP(qs.markdown.length)} tokens${as.length>0?`, in ${as.length} parts:`:"."}`;
                                  Ms.push(`- [${Ps.title}](${this.url(qs.path)}): ${Ps.summary} ${Ys}`), as.forEach(((ss, qs) => {
                                    Ms.push(`  - [Part ${qs+1}${ss.label?`: ${ss.label}`:""}](${this.url(ss.path)})`)
                                  }))
                                }
                              }
                              return Ms.push("", "## Optional", "", `- [Every page in one file](${this.url(LP.d)}): About ${eP(ss.length)} tokens, for a model with a large context window.`, ""), Ms.join("\n")
                            }
                            llmsFullTxt() {
                              return ls.flatMap((ss => ss.pageIds.map((ss => this.getPage(ss).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ss = this.llmsFullTxt(),
                                Ms = this.llmsTxt(ss),
                                qs = new Map([
                                  [LP.i, Ms],
                                  [LP.e, Ms],
                                  [LP.d, ss]
                                ]);
                              for (const Ps of this.pages) {
                                qs.set(Ps.path, Ps.markdown);
                                for (const ss of Ps.parts) qs.set(ss.path, ss.markdown)
                              }
                              return qs
                            }
                          }

                          function eP(ss) {
                            return `${Math.max(1,Math.round(ss/4e3))}K`
                          }
                          let hP = null;

                          function NP() {
                            return hP ??= new CP(Ts, TP.b), hP
                          }
                          var uP = qs(6553);
                          const VP = [uP.d, uP.g];

                          function wP(ss) {
                            return NP().getPage(ss.id).parts.length > 0 ? `Read ${LP.g}, then the parts of the Bloxd Code API's ${ss.title} page it lists, so I can ask questions about it.` : `Read ${TP.b}${(0,LP.l)(ss.slug)} so I can ask questions about it. ${uP.f}`
                          }

                          function rP(ss) {
                            let {
                              page: Ms
                            } = ss;
                            const [qs, Ps] = ts();
                            return (0, Bs.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Bs.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Ps(NP().getPage(Ms.id).markdown)
                                },
                                children: [(0, Bs.jsx)(is, {
                                  name: !1 === (null === qs || void 0 === qs ? void 0 : qs.failed) ? "check" : "copy"
                                }), (0, Bs.jsx)("span", {
                                  children: qs ? qs.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), VP.map((ss => (0, Bs.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, uP.c)(ss, wP(Ms)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Bs.jsx)(is, {
                                  name: "external-link"
                                }), (0, Bs.jsxs)("span", {
                                  children: ["Open in ", ss.name]
                                })]
                              }, ss.name)))]
                            })
                          }

                          function jP(ss) {
                            return `#${[0,1,2].map((Ms=>Math.round(Math.min(255,Math.max(0,ss[Ms]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function mP(ss) {
                            return [parseInt(ss.slice(1, 3), 16), parseInt(ss.slice(3, 5), 16), parseInt(ss.slice(5, 7), 16)]
                          }

                          function sa(ss) {
                            let {
                              label: Ms,
                              min: qs,
                              max: Ps,
                              step: as,
                              low: Ys,
                              high: bs,
                              onChange: gs
                            } = ss;
                            return (0, Bs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Bs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Bs.jsx)("span", {
                                  children: Ms
                                }), (0, Bs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Ys === bs ? Ys : `${Ys}\u2013${bs}`
                                })]
                              }), (0, Bs.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Bs.jsx)("input", {
                                  type: "range",
                                  min: qs,
                                  max: Ps,
                                  step: as,
                                  value: Math.min(Ps, Ys),
                                  "aria-label": `Minimum ${Ms.toLowerCase()}`,
                                  onChange: ss => {
                                    const Ms = Number(ss.target.value);
                                    gs(Ms, Math.max(Ms, bs))
                                  }
                                }), (0, Bs.jsx)("input", {
                                  type: "range",
                                  min: qs,
                                  max: Ps,
                                  step: as,
                                  value: Math.min(Ps, bs),
                                  "aria-label": `Maximum ${Ms.toLowerCase()}`,
                                  onChange: ss => {
                                    const Ms = Number(ss.target.value);
                                    gs(Math.min(Ms, Ys), Ms)
                                  }
                                })]
                              })]
                            })
                          }

                          function Ma(ss) {
                            let {
                              label: Ms,
                              min: qs,
                              max: Ps,
                              step: as,
                              value: Ys,
                              onChange: bs,
                              format: gs = String
                            } = ss;
                            return (0, Bs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Bs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Bs.jsx)("span", {
                                  children: Ms
                                }), (0, Bs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: gs(Ys)
                                })]
                              }), (0, Bs.jsx)("input", {
                                type: "range",
                                min: qs,
                                max: Ps,
                                step: as,
                                value: Math.min(Ps, Math.max(qs, Ys)),
                                "aria-label": Ms,
                                onChange: ss => {
                                  bs(Number(ss.target.value))
                                }
                              })]
                            })
                          }

                          function qa(ss) {
                            let {
                              opts: Ms,
                              onChange: qs
                            } = ss;
                            const Ps = Ms.colorGradients;
                            if (!hq(Ps)) return (0, Bs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Bs.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Bs.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Bs.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Ps.map(((ss, Ms) => (0, Bs.jsx)("input", {
                                  type: "color",
                                  value: jP(ss.color),
                                  "aria-label": `Colour ${Ms+1}`,
                                  onChange: ss => {
                                    const as = [...Ps];
                                    as[Ms] = {
                                      color: mP(ss.target.value)
                                    }, qs(as)
                                  }
                                }, Ms)))
                              })]
                            });
                            const as = (ss, Ms) => {
                              const as = [...Ps];
                              as[ss] = Ms, qs(as)
                            };
                            return (0, Bs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Bs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Bs.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Bs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Ps.map(((ss, Ms) => {
                                var qs;
                                const Ps = null !== (qs = ss.maxColor) && void 0 !== qs ? qs : ss.minColor;
                                return (0, Bs.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Bs.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ss.timeFraction), "%"]
                                  }), (0, Bs.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${jP(ss.minColor)}, ${jP(Ps)})`
                                    }
                                  }), (0, Bs.jsx)("input", {
                                    type: "color",
                                    value: jP(ss.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: qs => {
                                      as(Ms, {
                                        ...ss,
                                        minColor: [...mP(qs.target.value), ss.minColor[3]]
                                      })
                                    }
                                  }), (0, Bs.jsx)("input", {
                                    type: "color",
                                    value: jP(Ps),
                                    "aria-label": `Maximum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: qs => {
                                      as(Ms, {
                                        ...ss,
                                        maxColor: [...mP(qs.target.value), Ps[3]]
                                      })
                                    }
                                  })]
                                }, Ms)
                              }))]
                            })
                          }
                          const Pa = [-.5, -.5, -.5],
                            aa = [.5, .5, .5],
                            Ya = [0, 1, 2, 3, 4, 5, 6, 7].map((ss => [1 & ss ? aa[0] : Pa[0], 2 & ss ? aa[1] : Pa[1], 4 & ss ? aa[2] : Pa[2]]));class ba {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ss, Ms, qs, Ps) {
                              const as = Math.round(31 * Ms),
                                Ys = Math.round(31 * qs),
                                bs = Math.round(31 * Ps),
                                gs = `${as}|${Ys}|${bs}`;
                              let vs = this.tints.get(ss);
                              (!vs || vs.size > 2e3) && (vs = new Map, this.tints.set(ss, vs));
                              let Fs = vs.get(gs);
                              if (Fs) return Fs;
                              Fs = document.createElement("canvas"), Fs.width = ss.naturalWidth || 16, Fs.height = ss.naturalHeight || 16;
                              const zs = Fs.getContext("2d");
                              return zs ? (zs.imageSmoothingEnabled = !1, zs.drawImage(ss, 0, 0, Fs.width, Fs.height), zs.globalCompositeOperation = "multiply", zs.fillStyle = `rgb(${as/31*255}, ${Ys/31*255}, ${bs/31*255})`, zs.fillRect(0, 0, Fs.width, Fs.height), zs.globalCompositeOperation = "destination-in", zs.drawImage(ss, 0, 0, Fs.width, Fs.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), vs.set(gs, Fs), Fs
                            }
                          }

                          function ga(ss) {
                            let {
                              opts: Ms,
                              textureUrl: qs,
                              burst: as,
                              paused: Ys
                            } = ss;
                            const bs = (0, Ps.useRef)(null),
                              gs = (0, Ps.useRef)(Ms);
                            gs.current = Ms;
                            const vs = (0, Ps.useRef)(Ys);
                            vs.current = Ys;
                            const Fs = (0, Ps.useRef)(null),
                              zs = (0, Ps.useRef)(null),
                              Xs = (0, Ps.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ss) {
                                let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const qs = [-.5, -.5, -.5],
                                  Ps = [.5, .5, .5];
                                let as = .5;
                                for (let Ys = 0; Ys < 40; Ys++) {
                                  const Ys = uq(ss, qs, Ps, Ms),
                                    bs = Math.max(Ys.life / 30, .001);
                                  for (; rq(Ys, ss.gravity, bs);) as = Math.max(as, Math.hypot(Ys.pos[0], Ys.pos[1], Ys.pos[2]) + Ys.size / 2)
                                }
                                return as
                              }(Ms)))), [Ms]),
                              ds = (0, Ps.useRef)(Xs);
                            return ds.current = Xs, (0, Ps.useEffect)((() => {
                              if (Fs.current = null, !qs) return;
                              const ss = new Image;
                              let Ms = !1;
                              return ss.onload = () => {
                                Ms || (Fs.current = ss)
                              }, ss.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${qs}`)
                              }, ss.src = qs, () => {
                                Ms = !0
                              }
                            }), [qs]), (0, Ps.useEffect)((() => {
                              var ss;
                              null === (ss = zs.current) || void 0 === ss || ss.call(zs)
                            }), [Ms, as]), (0, Ps.useEffect)((() => {
                              const ss = bs.current,
                                Ms = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
                              if (!ss || !Ms) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const qs = new ba;
                              let Ps = [],
                                as = 0,
                                Ys = -.7,
                                Xs = ds.current,
                                os = performance.now(),
                                Bs = 0,
                                Os = !0,
                                is = null;
                              const Ds = () => {
                                const ss = gs.current,
                                  Ms = Math.min(400, Math.max(0, Math.ceil(ss.manualEmitCount)));
                                Ps = [];
                                for (let qs = 0; qs < Ms; qs++) Ps.push(uq(ss, Pa, aa, Math.random));
                                as = 0
                              };
                              zs.current = Ds, Ds();
                              const ts = bs => {
                                Bs = requestAnimationFrame(ts);
                                const zs = Math.min(.05, (bs - os) / 1e3);
                                if (os = bs, !Os) return;
                                const Gs = window.devicePixelRatio || 1,
                                  Zs = Math.round(ss.clientWidth * Gs),
                                  Us = Math.round(ss.clientHeight * Gs);
                                if (0 === Zs || 0 === Us) return;
                                ss.width === Zs && ss.height === Us || (ss.width = Zs, ss.height = Us);
                                const Qs = gs.current;
                                null === is && (Ys += .18 * zs), Xs += (ds.current - Xs) * Math.min(1, 4 * zs);
                                const Ws = .6 * zs;
                                Ps = Ps.filter((ss => rq(ss, Qs.gravity, Ws))), 0 !== Ps.length || vs.current || (as += zs, as > .6 && Ds());
                                const Es = function(ss, Ms, qs, Ps) {
                                  const as = 3.2 * Ps,
                                    Ys = .44 * Math.min(ss, Ms) * as / Ps,
                                    bs = Math.cos(qs),
                                    gs = Math.sin(qs),
                                    vs = Math.cos(.42),
                                    Fs = Math.sin(.42);
                                  return (qs, Ps, zs) => {
                                    const Xs = qs * gs + zs * bs,
                                      ds = as - (Ps * Fs + Xs * vs);
                                    if (ds < .05) return null;
                                    const os = Ys / ds;
                                    return {
                                      x: ss / 2 + (qs * bs - zs * gs) * os,
                                      y: Ms / 2 - (Ps * vs - Xs * Fs) * os,
                                      scale: os,
                                      depth: ds
                                    }
                                  }
                                }(Zs, Us, Ys, Xs);
                                ! function(ss, Ms, qs, Ps, as) {
                                  const Ys = ss.createLinearGradient(0, 0, 0, qs);
                                  Ys.addColorStop(0, "#23262d"), Ys.addColorStop(1, "#16181c"), ss.globalCompositeOperation = "source-over", ss.globalAlpha = 1, ss.fillStyle = Ys, ss.fillRect(0, 0, Ms, qs);
                                  const bs = (Ms, qs) => {
                                      const as = Ps(Ms[0], Ms[1], Ms[2]),
                                        Ys = Ps(qs[0], qs[1], qs[2]);
                                      as && Ys && (ss.beginPath(), ss.moveTo(as.x, as.y), ss.lineTo(Ys.x, Ys.y), ss.stroke())
                                    },
                                    gs = Math.ceil(as) + 1,
                                    vs = Pa[1];
                                  ss.lineWidth = 1, ss.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Fs = -gs; Fs <= gs; Fs++) bs([Fs + .5, vs, .5 - gs], [Fs + .5, vs, gs + .5]), bs([.5 - gs, vs, Fs + .5], [gs + .5, vs, Fs + .5]);
                                  ss.strokeStyle = "rgba(255, 255, 255, 0.28)", ss.setLineDash([4, 4]);
                                  for (const Fs of Ya)
                                    for (const ss of Ya) {
                                      const Ms = [0, 1, 2].filter((Ms => Fs[Ms] !== ss[Ms]));
                                      1 === Ms.length && Fs[Ms[0]] < ss[Ms[0]] && bs(Fs, ss)
                                    }
                                  ss.setLineDash([])
                                }(Ms, Zs, Us, Es, Xs);
                                const cs = Fs.current,
                                  Ss = Ps.map((ss => ({
                                    particle: ss,
                                    at: Es(ss.pos[0], ss.pos[1], ss.pos[2])
                                  }))).filter((ss => null !== ss.at)).sort(((ss, Ms) => Ms.at.depth - ss.at.depth));
                                Ms.imageSmoothingEnabled = !1;
                                for (const ss of function(ss) {
                                    switch (ss) {
                                      case fq.c.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case fq.c.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case fq.c.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case fq.c.MultiplyAdd:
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
                                  }(Qs.blendMode)) {
                                  Ms.globalCompositeOperation = ss.operation;
                                  for (const {
                                      particle: Ps,
                                      at: as
                                    }
                                    of Ss) {
                                    const [Ys, bs, gs, vs] = wq(Ps), Fs = Math.max(1, Ps.size * as.scale);
                                    Ms.globalAlpha = ss.usesAlpha ? Math.min(1, Math.max(0, vs)) : 1, cs ? Ms.drawImage(qs.get(cs, Ys, bs, gs), as.x - Fs / 2, as.y - Fs / 2, Fs, Fs) : (Ms.fillStyle = `rgb(${255*Ys}, ${255*bs}, ${255*gs})`, Ms.fillRect(as.x - Fs / 2, as.y - Fs / 2, Fs, Fs))
                                  }
                                }
                                Ms.globalCompositeOperation = "source-over", Ms.globalAlpha = 1
                              };
                              Bs = requestAnimationFrame(ts);
                              const Gs = new IntersectionObserver((ss => {
                                let [Ms] = ss;
                                Os = Ms.isIntersecting
                              }));
                              Gs.observe(ss);
                              const Zs = Ms => {
                                  is = Ms.clientX, ss.setPointerCapture(Ms.pointerId)
                                },
                                Us = ss => {
                                  null !== is && (Ys += .01 * (ss.clientX - is), is = ss.clientX)
                                },
                                Qs = () => {
                                  is = null
                                };
                              return ss.addEventListener("pointerdown", Zs), ss.addEventListener("pointermove", Us), ss.addEventListener("pointerup", Qs), ss.addEventListener("pointercancel", Qs), () => {
                                cancelAnimationFrame(Bs), Gs.disconnect(), zs.current = null, ss.removeEventListener("pointerdown", Zs), ss.removeEventListener("pointermove", Us), ss.removeEventListener("pointerup", Qs), ss.removeEventListener("pointercancel", Qs)
                              }
                            }), []), (0, Bs.jsx)("canvas", {
                              ref: bs,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Ms.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const va = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Fa = [{
                              mode: fq.c.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: fq.c.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: fq.c.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: fq.c.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: fq.c.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            za = (0, Ps.forwardRef)((function(ss, Ms) {
                              var qs, as;
                              let {
                                textures: bs
                              } = ss;
                              const gs = ZP(),
                                vs = (0, Ps.useRef)(null),
                                [Fs, zs] = (0, Ps.useState)(yq),
                                [Xs, ds] = (0, Ps.useState)("example"),
                                [os, Os] = (0, Ps.useState)(0),
                                [Ds, ts] = (0, Ps.useState)(!1),
                                Zs = ss => {
                                  const Ms = "example" === ss ? yq : Rq(ss);
                                  Ms && (zs(Ms), ds(ss))
                                };
                              (0, Ps.useImperativeHandle)(Ms, (() => ({
                                preview: ss => {
                                  var Ms;
                                  Zs(ss), null === (Ms = vs.current) || void 0 === Ms || Ms.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Us = ss => {
                                  zs({
                                    ...Fs,
                                    ...ss
                                  }), ds(null)
                                },
                                Qs = function(ss, Ms) {
                                  if (null !== Ms) return `${MP}    presetId: "${Ms}",\n${qP}\n})`;
                                  const qs = ss.velocityGradients.map((ss => `        {\n            timeFraction: ${jq(ss.timeFraction)},\n            factor: ${jq(ss.factor)},\n            factor2: ${jq(ss.factor2)},\n        },`)),
                                    Ps = [`    dir1: ${mq(ss.dir1)},`, `    dir2: ${mq(ss.dir2)},`, qP, `    texture: "${ss.texture}",`, `    minLifeTime: ${jq(ss.minLifeTime)},`, `    maxLifeTime: ${jq(ss.maxLifeTime)},`, `    minEmitPower: ${jq(ss.minEmitPower)},`, `    maxEmitPower: ${jq(ss.maxEmitPower)},`, `    minSize: ${jq(ss.minSize)},`, `    maxSize: ${jq(ss.maxSize)},`, `    manualEmitCount: ${jq(ss.manualEmitCount)},`, `    gravity: ${mq(ss.gravity)},`, `    colorGradients: ${sP(ss.colorGradients,"    ")},`, `    velocityGradients: ${qs.length>0?`[\n${qs.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${jq(ss.blendMode)},`];
                                  return void 0 !== ss.hideDist && Ps.push(`    hideDist: ${jq(ss.hideDist)},`), `${MP}${Ps.join("\n")}\n})`
                                }(Fs, null === Xs || "example" === Xs ? null : Xs),
                                Es = bs.includes(Fs.texture) ? bs : [...bs, Fs.texture];
                              return (0, Bs.jsxs)("section", {
                                ref: vs,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Bs.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Bs.jsxs)("div", {
                                    children: [(0, Bs.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Bs.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Bs.jsx)(Gs, {
                                    text: Qs,
                                    label: "Copy code"
                                  })]
                                }), (0, Bs.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Bs.jsx)("button", {
                                    type: "button",
                                    className: Ys()("DocsVariantChip", {
                                      Active: "example" === Xs
                                    }),
                                    onClick: () => {
                                      Zs("example")
                                    },
                                    children: "Example"
                                  }), va.filter((ss => null !== Rq(ss))).map((ss => (0, Bs.jsx)("button", {
                                    type: "button",
                                    className: Ys()("DocsVariantChip", {
                                      Active: Xs === ss
                                    }),
                                    onClick: () => {
                                      Zs(ss)
                                    },
                                    children: ss
                                  }, ss))), (0, Bs.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Xs && void 0 !== Xs ? Xs : "custom",
                                    "aria-label": "Preset",
                                    onChange: ss => {
                                      Zs(ss.target.value)
                                    },
                                    children: [(0, Bs.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Xs && (0, Bs.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Aq.b.map((ss => (0, Bs.jsx)("option", {
                                      value: ss,
                                      children: ss
                                    }, ss)))]
                                  })]
                                }), (0, Bs.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Bs.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Bs.jsx)(ga, {
                                      opts: Fs,
                                      textureUrl: null !== (qs = null === gs || void 0 === gs ? void 0 : gs.getParticleTextureUrl(Fs.texture)) && void 0 !== qs ? qs : null,
                                      burst: os,
                                      paused: Ds
                                    }), (0, Bs.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Bs.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Os(os + 1)
                                        },
                                        children: [(0, Bs.jsx)(is, {
                                          name: "replay"
                                        }), (0, Bs.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Bs.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Ds,
                                        onClick: () => {
                                          ts(!Ds)
                                        },
                                        children: [(0, Bs.jsx)(is, {
                                          name: Ds ? "play" : "pause"
                                        }), (0, Bs.jsx)("span", {
                                          children: Ds ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Bs.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Bs.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Bs.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Bs.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Bs.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Fs.texture
                                        })]
                                      }), (0, Bs.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Es.map((ss => {
                                          var Ms;
                                          const qs = null !== (Ms = null === gs || void 0 === gs ? void 0 : gs.getParticleTextureUrl(ss)) && void 0 !== Ms ? Ms : null;
                                          return (0, Bs.jsx)("button", {
                                            type: "button",
                                            className: Ys()("DocsParticleTexture", {
                                              Active: Fs.texture === ss
                                            }),
                                            title: ss,
                                            "aria-label": ss,
                                            "aria-pressed": Fs.texture === ss,
                                            onClick: () => {
                                              Us({
                                                texture: ss
                                              })
                                            },
                                            children: qs ? (0, Bs.jsx)("img", {
                                              src: qs,
                                              alt: ""
                                            }) : (0, Bs.jsx)(is, {
                                              name: "image"
                                            })
                                          }, ss)
                                        }))
                                      })]
                                    }), (0, Bs.jsx)(Ma, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Fs.manualEmitCount,
                                      onChange: ss => {
                                        Us({
                                          manualEmitCount: ss
                                        })
                                      }
                                    }), (0, Bs.jsx)(sa, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Fs.minLifeTime,
                                      high: Fs.maxLifeTime,
                                      onChange: (ss, Ms) => {
                                        Us({
                                          minLifeTime: ss,
                                          maxLifeTime: Ms
                                        })
                                      }
                                    }), (0, Bs.jsx)(sa, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Fs.minEmitPower,
                                      high: Fs.maxEmitPower,
                                      onChange: (ss, Ms) => {
                                        Us({
                                          minEmitPower: ss,
                                          maxEmitPower: Ms
                                        })
                                      }
                                    }), (0, Bs.jsx)(sa, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Fs.minSize,
                                      high: Fs.maxSize,
                                      onChange: (ss, Ms) => {
                                        Us({
                                          minSize: ss,
                                          maxSize: Ms
                                        })
                                      }
                                    }), (0, Bs.jsx)(Ma, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (as = Fs.gravity[1]) && void 0 !== as ? as : 0,
                                      onChange: ss => {
                                        var Ms, qs;
                                        Us({
                                          gravity: [null !== (Ms = Fs.gravity[0]) && void 0 !== Ms ? Ms : 0, ss, null !== (qs = Fs.gravity[2]) && void 0 !== qs ? qs : 0]
                                        })
                                      }
                                    }), (0, Bs.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Bs.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Bs.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Bs.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Fs.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ss => {
                                          Us({
                                            blendMode: Number(ss.target.value)
                                          })
                                        },
                                        children: Fa.map((ss => {
                                          let {
                                            mode: Ms,
                                            label: qs
                                          } = ss;
                                          return (0, Bs.jsx)("option", {
                                            value: Ms,
                                            children: qs
                                          }, Ms)
                                        }))
                                      })]
                                    }), (0, Bs.jsx)(qa, {
                                      opts: Fs,
                                      onChange: ss => {
                                        Us({
                                          colorGradients: ss
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Bs.jsx)(Ws, {
                                  code: Qs,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Xa = qs(5823),
                            da = qs(2334);

                          function oa(ss, Ms) {
                            return ss ? Xa.b.includes(Ms) ? ss.getIngameIconUrl(Ms) : ss.getItemIconUrl(Ms) : null
                          }

                          function Ba(ss) {
                            var Ms, qs, Ps;
                            let {
                              part: as,
                              assets: bs
                            } = ss;
                            const gs = oa(bs, as.icon),
                              vs = null !== (Ms = null === (qs = as.style) || void 0 === qs ? void 0 : qs.fontSize) && void 0 !== Ms ? Ms : "1.8em",
                              Fs = (0, AM.hc)(as.style);
                            return (0, Bs.jsxs)("span", {
                              className: Ys()("DocsBloxdTextIcon", {
                                Missing: !gs
                              }),
                              style: {
                                width: vs,
                                height: vs,
                                opacity: null === (Ps = as.style) || void 0 === Ps ? void 0 : Ps.opacity
                              },
                              title: gs ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [gs && Fs && (0, Bs.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Fs,
                                  maskImage: `url("${gs}")`,
                                  WebkitMaskImage: `url("${gs}")`
                                }
                              }), gs ? (0, Bs.jsx)("img", {
                                src: gs,
                                alt: "",
                                className: Ys()({
                                  Tinted: Fs
                                })
                              }) : (0, Bs.jsx)(is, {
                                name: "image"
                              })]
                            })
                          }

                          function Oa(ss) {
                            let {
                              parts: Ms,
                              className: qs
                            } = ss;
                            const Ps = ZP(),
                              as = [];
                            let bs = [];
                            const gs = ss => {
                              bs.length > 0 && (as.push((0, Bs.jsx)(da.c, {
                                text: bs
                              }, `run-${ss}`)), bs = [])
                            };
                            return Ms.forEach(((ss, Ms) => {
                              "icon" !== eM(ss) || RM(ss.icon) ? bs.push(ss) : (gs(Ms), as.push((0, Bs.jsx)(Ba, {
                                part: ss,
                                assets: Ps
                              }, `icon-${Ms}`)))
                            })), gs(Ms.length), (0, Bs.jsx)("div", {
                              className: Ys()("DocsStyledTextPreview", qs),
                              children: as
                            })
                          }
                          const Ja = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let ia = null;

                          function Da(ss) {
                            if (ia ??= document.createElement("canvas").getContext("2d"), !ia) return "#000000";
                            ia.fillStyle = "#000000", ia.fillStyle = ss;
                            const Ms = ia.fillStyle;
                            return Ms.startsWith("#") ? Ms : "#000000"
                          }

                          function ta(ss) {
                            let {
                              value: Ms,
                              label: qs,
                              onChange: Ps
                            } = ss;
                            return (0, Bs.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Bs.jsx)("input", {
                                type: "color",
                                value: Da(Ms),
                                "aria-label": `${qs} picker`,
                                onChange: ss => {
                                  Ps(ss.target.value)
                                }
                              }), (0, Bs.jsx)("input", {
                                type: "text",
                                value: Ms,
                                placeholder: "#ffb914 or gold",
                                "aria-label": qs,
                                spellCheck: !1,
                                onChange: ss => {
                                  Ps(ss.target.value)
                                }
                              })]
                            })
                          }

                          function Ga(ss) {
                            let {
                              value: Ms,
                              fontAwesomeIcons: qs,
                              onChange: as
                            } = ss;
                            const bs = ZP(),
                              [gs, vs] = (0, Ps.useState)(RM(Ms) ? "fontAwesome" : "bloxd"),
                              [Fs, zs] = (0, Ps.useState)(""),
                              Xs = Fs.trim().toLowerCase(),
                              ds = "bloxd" === gs ? Xa.b : qs,
                              os = Xs ? ds.filter((ss => ss.toLowerCase().includes(Xs))) : ds;
                            return (0, Bs.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Bs.jsx)("input", {
                                type: "text",
                                value: Ms,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ss => {
                                  as(ss.target.value)
                                }
                              }), (0, Bs.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Bs.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ss => (0, Bs.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": gs === ss,
                                    className: Ys()("DocsVariantChip", {
                                      Active: gs === ss
                                    }),
                                    onClick: () => {
                                      vs(ss)
                                    },
                                    children: "bloxd" === ss ? `Bloxd icons (${Xa.b.length})` : `Font Awesome (${qs.length})`
                                  }, ss))), (0, Bs.jsx)("input", {
                                    type: "search",
                                    value: Fs,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ss => {
                                      zs(ss.target.value)
                                    }
                                  })
                                ]
                              }), (0, Bs.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [os.map((ss => {
                                  const qs = "bloxd" === gs ? oa(bs, ss) : null;
                                  return (0, Bs.jsx)("button", {
                                    type: "button",
                                    title: ss,
                                    "aria-label": ss,
                                    "aria-pressed": ss === Ms,
                                    className: Ys()("DocsIconPickerOption", {
                                      Active: ss === Ms
                                    }),
                                    onClick: () => {
                                      as(ss)
                                    },
                                    children: "fontAwesome" === gs ? (0, Bs.jsx)(Uq.c, {
                                      name: ss
                                    }) : qs ? (0, Bs.jsx)("img", {
                                      src: qs,
                                      alt: ""
                                    }) : (0, Bs.jsx)(is, {
                                      name: "image"
                                    })
                                  }, ss)
                                })), 0 === os.length && (0, Bs.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Fs, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Za(ss) {
                            let {
                              property: Ms,
                              value: qs,
                              fontAwesomeIcons: Ps,
                              onChange: as
                            } = ss;
                            const {
                              field: Ys,
                              label: bs
                            } = Ms, gs = ss => "" !== ss || Ms.isRequired ? ss : void 0;
                            switch (Ys.kind) {
                              case "text":
                                return Ys.multiline ? (0, Bs.jsx)("textarea", {
                                  value: String(null !== qs && void 0 !== qs ? qs : ""),
                                  rows: 2,
                                  "aria-label": bs,
                                  onChange: ss => {
                                    as(ss.target.value)
                                  }
                                }) : (0, Bs.jsx)("input", {
                                  type: "text",
                                  value: String(null !== qs && void 0 !== qs ? qs : ""),
                                  "aria-label": bs,
                                  onChange: ss => {
                                    as(gs(ss.target.value))
                                  }
                                });
                              case "size":
                                return (0, Bs.jsx)("input", {
                                  type: "text",
                                  value: String(null !== qs && void 0 !== qs ? qs : ""),
                                  placeholder: Ms.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": bs,
                                  spellCheck: !1,
                                  onChange: ss => {
                                    as(gs(ss.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Bs.jsx)(ta, {
                                  value: String(null !== qs && void 0 !== qs ? qs : ""),
                                  label: bs,
                                  onChange: ss => {
                                    as(gs(ss))
                                  }
                                });
                              case "colours": {
                                const ss = Array.isArray(qs) ? qs : [],
                                  Ms = ss => {
                                    as(ss.length > 0 ? ss : void 0)
                                  };
                                return (0, Bs.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ss.map(((qs, Ps) => (0, Bs.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Bs.jsx)(ta, {
                                      value: qs,
                                      label: `${bs} ${Ps+1}`,
                                      onChange: qs => {
                                        Ms(ss.map(((ss, Ms) => Ms === Ps ? qs : ss)))
                                      }
                                    }), (0, Bs.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Ps+1}`,
                                      onClick: () => {
                                        Ms(ss.filter(((ss, Ms) => Ms !== Ps)))
                                      },
                                      children: (0, Bs.jsx)(is, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Ps))), (0, Bs.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var qs;
                                      Ms([...ss, null !== (qs = ss.at(-1)) && void 0 !== qs ? qs : "#ffffff"])
                                    },
                                    children: [(0, Bs.jsx)(is, {
                                      name: "plus"
                                    }), 0 === ss.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var vs;
                                const ss = "number" === typeof qs ? qs : Number(null !== (vs = Ms.defaultText) && void 0 !== vs ? vs : 0);
                                return (0, Bs.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Bs.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ss,
                                    "aria-label": bs,
                                    onChange: ss => {
                                      as(Number(ss.target.value))
                                    }
                                  }), (0, Bs.jsx)("output", {
                                    children: ss.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Bs.jsxs)("select", {
                                  value: String(null !== qs && void 0 !== qs ? qs : ""),
                                  "aria-label": bs,
                                  onChange: ss => {
                                    as(gs(ss.target.value))
                                  },
                                  children: [!Ms.isRequired && (0, Bs.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Ms.defaultText, ")"]
                                  }), Ys.options.map((ss => (0, Bs.jsx)("option", {
                                    value: ss,
                                    children: ss
                                  }, ss)))]
                                });
                              case "icon":
                                return (0, Bs.jsx)(Ga, {
                                  value: String(null !== qs && void 0 !== qs ? qs : ""),
                                  fontAwesomeIcons: Ps,
                                  onChange: as
                                })
                            }
                          }

                          function Ua(ss) {
                            let Ms;
                            try {
                              Ms = JSON.parse(ss)
                            } catch (qs) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${qs.message}`
                              }
                            }
                            return aq(Ms) ? {
                              part: Ms,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Qa(ss) {
                            let {
                              parts: Ms,
                              index: qs,
                              fontAwesomeIcons: as,
                              onChange: Ys,
                              Gy: bs,
                              onClose: gs
                            } = ss;
                            const vs = (0, Ps.useContext)(iM),
                              zs = (0, Ps.useRef)(null),
                              Xs = Ms[qs],
                              ds = eM(Xs),
                              [os, Os] = (0, Ps.useState)((() => JSON.stringify(Xs, null, 2))),
                              Ds = (0, Ps.useMemo)((() => "other" === ds ? Ua(os).error : null), [ds, os]);
                            (0, Ps.useEffect)((() => {
                              var ss;
                              null === (ss = zs.current) || void 0 === ss || ss.focus()
                            }), []);
                            const ts = (0, Bs.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && gs()
                              },
                              children: (0, Bs.jsxs)("div", {
                                ref: zs,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${qs+1}: ${yM[ds]}`,
                                tabIndex: -1,
                                onKeyDown: ss => {
                                  "Escape" === ss.key ? (ss.stopPropagation(), gs()) : "Tab" === ss.key && zs.current && function(ss, Ms) {
                                    const qs = Array.from(ss.querySelectorAll(OM.b)),
                                      Ps = qs[0],
                                      as = qs.at(-1);
                                    if (!Ps || !as) return;
                                    const Ys = document.activeElement;
                                    !Ms.shiftKey || Ys !== Ps && Ys !== ss ? Ms.shiftKey || Ys !== as || (Ms.preventDefault(), Ps.focus()) : (Ms.preventDefault(), as.focus())
                                  }(zs.current, ss)
                                },
                                children: [(0, Bs.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Bs.jsxs)("div", {
                                    children: [(0, Bs.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", qs + 1]
                                    }), (0, Bs.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: yM[ds]
                                    })]
                                  }), (0, Bs.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: gs,
                                    children: (0, Bs.jsx)(is, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Bs.jsx)(Oa, {
                                  parts: Ms,
                                  className: "DocsTextDialogPreview"
                                }), (0, Bs.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === ds ? (0, Bs.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Bs.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Bs.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: os,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ss => {
                                        Os(ss.target.value);
                                        const Ms = Ua(ss.target.value);
                                        null !== Ms.part && Ys(Ms.part)
                                      }
                                    }), Ds && (0, Bs.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Ds
                                    })]
                                  }) : NM[ds].map((ss => {
                                    const Ms = VM(Xs, ss.path),
                                      qs = ss.isRequired ? JSON.stringify(rM(Xs, ss.path)) === JSON.stringify(Xs) : void 0 === Ms;
                                    return (0, Bs.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Bs.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Bs.jsx)("span", {
                                          children: ss.label
                                        }), (0, Bs.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: qs,
                                          "aria-label": `Reset ${ss.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Ys(rM(Xs, ss.path))
                                          },
                                          children: [(0, Bs.jsx)(is, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Bs.jsx)(Za, {
                                        property: ss,
                                        value: Ms,
                                        fontAwesomeIcons: as,
                                        onChange: Ms => {
                                          Ys(wM(Xs, ss.path, Ms))
                                        }
                                      }), !ss.isRequired && (0, Bs.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ss.defaultText]
                                      })]
                                    }, ss.path.join("."))
                                  }))
                                }), (0, Bs.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Bs.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: bs,
                                    children: [(0, Bs.jsx)(is, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Bs.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: gs,
                                    children: "Done"
                                  })]
                                }), (0, Bs.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Ja.map((ss => (0, Bs.jsx)("option", {
                                    value: ss
                                  }, ss)))
                                })]
                              })
                            });
                            return vs ? (0, Fs.createPortal)(ts, vs) : ts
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
                            Ea = Object.keys(CM);

                          function ca(ss) {
                            let {
                              fontAwesomeIcons: Ms
                            } = ss;
                            const [qs, as] = (0, Ps.useState)(Wa[0].parts), [bs, gs] = (0, Ps.useState)((() => Mq(Wa[0].parts))), [vs, Fs] = (0, Ps.useState)(null), [zs, Xs] = (0, Ps.useState)(!1), [ds, os] = (0, Ps.useState)(null), [Os, Ds] = (0, Ps.useState)(!1), [ts, Gs] = (0, Ps.useState)(null), Zs = (0, Ps.useRef)(null), Us = Mq(qs);
                            (0, Ps.useLayoutEffect)((() => {
                              var ss;
                              if (!ts) return;
                              const Ms = ss => {
                                  var Ms;
                                  return null === (Ms = Zs.current) || void 0 === Ms ? void 0 : Ms.querySelector(`[data-focus-key="${ss}"]`)
                                },
                                qs = Ms(ts.key);
                              null === (ss = qs && !qs.disabled ? qs : Ms(ts.fallback)) || void 0 === ss || ss.focus(), Gs(null)
                            }), [ts]);
                            const Qs = ss => {
                                as(ss), gs(Mq(ss)), Fs(null)
                              },
                              Es = ss => {
                                Qs(qs.filter(((Ms, qs) => qs !== ss))), Gs({
                                  key: `edit-${Math.min(ss,qs.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              cs = (ss, Ms) => {
                                const Ps = [...qs],
                                  [as] = Ps.splice(ss, 1);
                                Ps.splice(ss + Ms, 0, as), Qs(Ps);
                                Gs({
                                  key: `${Ms<0?"up":"down"}-${ss+Ms}`,
                                  fallback: `edit-${ss+Ms}`
                                })
                              };
                            return (0, Bs.jsxs)("section", {
                              ref: Zs,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Bs.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Bs.jsxs)("div", {
                                  children: [(0, Bs.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Bs.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Bs.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Wa.map((ss => (0, Bs.jsx)("button", {
                                  type: "button",
                                  className: Ys()("DocsVariantChip", {
                                    Active: Us === Mq(ss.parts)
                                  }),
                                  onClick: () => {
                                    Qs(ss.parts)
                                  },
                                  children: ss.label
                                }, ss.label)))
                              }), (0, Bs.jsx)(Oa, {
                                parts: qs,
                                className: "DocsTextEditorPreview"
                              }), (0, Bs.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Bs.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Bs.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Bs.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [qs.map(((ss, Ms) => {
                                      const Ps = eM(ss);
                                      return (0, Bs.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Bs.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Ms}`,
                                          "aria-label": `Edit part ${Ms+1}, ${yM[Ps]}`,
                                          onClick: () => {
                                            os(Ms)
                                          },
                                          children: [(0, Bs.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: yM[Ps]
                                          }), (0, Bs.jsx)(Oa, {
                                            parts: [ss],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Ps && (0, Bs.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: jM(ss)
                                          })]
                                        }), (0, Bs.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Bs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Ms+1} up`,
                                            "data-focus-key": `up-${Ms}`,
                                            disabled: 0 === Ms,
                                            onClick: () => {
                                              cs(Ms, -1)
                                            },
                                            children: (0, Bs.jsx)(is, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Bs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Ms+1} down`,
                                            "data-focus-key": `down-${Ms}`,
                                            disabled: Ms === qs.length - 1,
                                            onClick: () => {
                                              cs(Ms, 1)
                                            },
                                            children: (0, Bs.jsx)(is, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Bs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Ms+1}`,
                                            onClick: () => {
                                              Es(Ms)
                                            },
                                            children: (0, Bs.jsx)(is, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Ms)
                                    })), 0 === qs.length && (0, Bs.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Bs.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ss => {
                                      "Escape" === ss.key && Os && (ss.stopPropagation(), Ds(!1), Gs({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Bs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Os,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Ds(!Os)
                                      },
                                      children: [(0, Bs.jsx)(is, {
                                        name: "plus"
                                      }), "Add a part", (0, Bs.jsx)(is, {
                                        name: Os ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Os && (0, Bs.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Ea.map((ss => (0, Bs.jsx)("li", {
                                        children: (0, Bs.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ss => {
                                              Qs([...qs, CM[ss]]), Ds(!1), os(qs.length)
                                            })(ss)
                                          },
                                          children: yM[ss]
                                        })
                                      }, ss)))
                                    })]
                                  })]
                                }), (0, Bs.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Bs.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Bs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": zs,
                                      onClick: () => {
                                        Xs(!zs)
                                      },
                                      children: [(0, Bs.jsx)(is, {
                                        name: zs ? "check" : "pencil"
                                      }), zs ? "Done" : "Edit"]
                                    })]
                                  }), zs ? (0, Bs.jsxs)(Bs.Fragment, {
                                    children: [(0, Bs.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: bs,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ss => {
                                        gs(ss.target.value);
                                        const Ms = Yq(ss.target.value);
                                        Fs(Ms.error), Ms.parts && as(Ms.parts)
                                      }
                                    }), vs && (0, Bs.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: vs
                                    })]
                                  }) : (0, Bs.jsx)(Ws, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Us})`
                                  })]
                                })]
                              }), null !== ds && ds < qs.length && (0, Bs.jsx)(Qa, {
                                parts: qs,
                                index: ds,
                                fontAwesomeIcons: Ms,
                                onChange: ss => {
                                  ((ss, Ms) => {
                                    Qs(qs.map(((qs, Ps) => Ps === ss ? Ms : qs)))
                                  })(ds, ss)
                                },
                                Gy: () => {
                                  Es(ds), os(null)
                                },
                                onClose: () => {
                                  os(null), Gs({
                                    key: `edit-${ds}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Sa = qs(6570),
                            pa = qs(6555),
                            Ha = qs(6562),
                            Ka = qs(6573);
                          const na = 40,
                            Ia = 800,
                            ka = 150,
                            xa = 8e3,
                            La = 2e3;

                          function Ta(ss, Ms) {
                            return 12 * Math.log2(Ms / ss)
                          }

                          function la(ss, Ms) {
                            return Math.round(ss * 2 ** (Ms / 12) * 10) / 10
                          }

                          function Aa(ss) {
                            return `${ss} ms`
                          }

                          function fa(ss) {
                            return `${ss} st`
                          }
                          const Ra = [{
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

                          function ya(ss) {
                            let {
                              synth: Ms,
                              onChange: qs
                            } = ss;
                            const Ps = (0, Sa.m)(Ms);
                            return (0, Bs.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Bs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Bs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Bs.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Bs.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Bs.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Bs.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Sa.g.map((ss => (0, Bs.jsx)("button", {
                                      type: "button",
                                      className: Ys()("DocsVariantChip", {
                                        Active: Ms.waveform === ss
                                      }),
                                      "aria-pressed": Ms.waveform === ss,
                                      onClick: () => {
                                        qs({
                                          waveform: ss
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  })]
                                }), (0, Bs.jsx)(Ma, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Ta(na, Ia),
                                  step: .1,
                                  value: Ta(na, Ms.pitchHz),
                                  format: () => `${Ms.pitchHz} Hz`,
                                  onChange: ss => {
                                    qs({
                                      pitchHz: la(na, ss)
                                    })
                                  }
                                }), (0, Bs.jsx)(Ma, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Ms.syllableMs,
                                  format: Aa,
                                  onChange: ss => {
                                    qs({
                                      syllableMs: ss
                                    })
                                  }
                                }), (0, Bs.jsx)(Ma, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Ms.volume,
                                  onChange: ss => {
                                    qs({
                                      volume: ss
                                    })
                                  }
                                })]
                              }), (0, Bs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Bs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Bs.jsx)(Ma, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Ms.durationMs,
                                  format: Aa,
                                  onChange: ss => {
                                    qs({
                                      durationMs: ss
                                    })
                                  }
                                }), (0, Bs.jsx)(Ma, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Ps.durationMs,
                                  step: 1,
                                  value: Ps.attackMs,
                                  format: Aa,
                                  onChange: ss => {
                                    qs({
                                      attackMs: ss
                                    })
                                  }
                                }), (0, Bs.jsx)(Ma, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Ps.durationMs - Ps.attackMs,
                                  step: 1,
                                  value: Ps.releaseMs,
                                  format: Aa,
                                  onChange: ss => {
                                    qs({
                                      releaseMs: ss
                                    })
                                  }
                                }), (0, Bs.jsx)(Ma, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Ms.glideSemitones,
                                  format: fa,
                                  onChange: ss => {
                                    qs({
                                      glideSemitones: ss
                                    })
                                  }
                                }), (0, Bs.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Bs.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Ms.lowpassHz,
                                    onChange: ss => {
                                      qs({
                                        lowpassHz: ss.target.checked ? La : null
                                      })
                                    }
                                  }), (0, Bs.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Ms.lowpassHz && (0, Bs.jsx)(Ma, {
                                  label: "Filter",
                                  min: 0,
                                  max: Ta(ka, xa),
                                  step: .1,
                                  value: Ta(ka, Ms.lowpassHz),
                                  format: () => `${Ms.lowpassHz} Hz`,
                                  onChange: ss => {
                                    qs({
                                      lowpassHz: la(ka, ss)
                                    })
                                  }
                                })]
                              }), (0, Bs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Bs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Ra.map((ss => {
                                  let {
                                    key: Ps,
                                    label: as,
                                    max: Ys
                                  } = ss;
                                  return (0, Bs.jsx)(Ma, {
                                    label: as,
                                    min: 0,
                                    max: Ys,
                                    step: .1,
                                    value: Ms.intonation[Ps],
                                    format: fa,
                                    onChange: ss => {
                                      qs({
                                        intonation: {
                                          ...Ms.intonation,
                                          [Ps]: ss
                                        }
                                      })
                                    }
                                  }, Ps)
                                }))]
                              })]
                            })
                          }
                          const Ca = Object.keys(Sa.j),
                            ea = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function ha(ss) {
                            var Ms;
                            const qs = JSON.stringify((0, Sa.m)(ss));
                            return null !== (Ms = Ca.find((ss => JSON.stringify((0, Sa.m)(Sa.j[ss])) === qs))) && void 0 !== Ms ? Ms : null
                          }

                          function Na(ss) {
                            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ss || null === ss) return JSON.stringify(ss);
                            return `{\n${Object.entries(ss).map((ss=>{let[qs,Ps]=ss;return`${Ms}    ${qs}: ${Na(Ps,`${Ms}    `)},`})).join("\n")}\n${Ms}}`
                          }

                          function ua(ss, Ms, qs) {
                            const Ps = ha(ss),
                              as = [`    line: ${JSON.stringify(Ms)},`];
                            return qs && as.push(`    speakerName: ${JSON.stringify(qs)},`), as.push("    voice,"), `const voice = ${Ps?JSON.stringify(Ps):Na((0,Sa.m)(ss))}\n\napi.setClientOption(playerId, "dialogue", {\n${as.join("\n")}\n})`
                          }
                          const Va = 400,
                            wa = 90;
                          let ra = null;

                          function ja(ss, Ms, qs) {
                            return ra ??= new AudioContext, ra.resume(), (0, Ka.e)(ra, ra.destination, ss, Ms, qs, (() => {}))
                          }

                          function ma() {
                            const [ss, Ms] = (0, Ps.useState)(Sa.j.regular), [qs, as] = (0, Ps.useState)(ea[0]), [bs, gs] = (0, Ps.useState)("Innkeeper"), [vs, Fs] = (0, Ps.useState)(0), zs = dP((ss => ss.volume)), Xs = (0, Ps.useRef)(null), ds = (0, Ps.useRef)(0), os = (0, Ps.useRef)(0), Os = () => {
                              var ss;
                              null === (ss = Xs.current) || void 0 === ss || ss.call(Xs), Xs.current = null
                            };
                            (0, Ps.useEffect)((() => () => {
                              var ss;
                              null === (ss = Xs.current) || void 0 === ss || ss.call(Xs), window.clearTimeout(ds.current)
                            }), []);
                            const Ds = (0, Ps.useMemo)((() => ({
                                line: qs,
                                speakerName: bs || void 0,
                                voice: ss
                              })), [qs, bs, ss]),
                              ts = (0, Ps.useRef)(Ds);
                            ts.current = Ds;
                            const Zs = ha(ss),
                              Us = ss => {
                                window.clearTimeout(ds.current), Os();
                                const {
                                  plan: Ms,
                                  synth: qs
                                } = (0, Ha.e)(ss);
                                qs && (Xs.current = ja(qs, Ms.blips, zs)), Fs((ss => ss + 1))
                              },
                              Qs = ua(ss, qs, bs);
                            return (0, Bs.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Bs.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Bs.jsxs)("div", {
                                  children: [(0, Bs.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Bs.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Bs.jsx)(Gs, {
                                  text: Qs,
                                  label: "Copy code"
                                })]
                              }), (0, Bs.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ca.map((ss => (0, Bs.jsx)("button", {
                                  type: "button",
                                  className: Ys()("DocsVariantChip", {
                                    Active: Zs === ss
                                  }),
                                  "aria-pressed": Zs === ss,
                                  onClick: () => {
                                    (ss => {
                                      const qs = Sa.j[ss];
                                      Ms(qs), Us({
                                        ...Ds,
                                        voice: qs
                                      })
                                    })(ss)
                                  },
                                  children: ss
                                }, ss))), !Zs && (0, Bs.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Bs.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Bs.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Bs.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Bs.jsx)(pa.b, {
                                      display: Ds
                                    }, vs)
                                  }), (0, Bs.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ss => {
                                      ss.preventDefault(), Us(Ds)
                                    },
                                    children: [(0, Bs.jsx)("input", {
                                      value: qs,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ss => {
                                        as(ss.target.value)
                                      }
                                    }), (0, Bs.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Bs.jsx)(is, {
                                        name: "play"
                                      }), (0, Bs.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Bs.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: ea.map((ss => (0, Bs.jsx)("button", {
                                      type: "button",
                                      className: Ys()("DocsVariantChip", {
                                        Active: qs === ss
                                      }),
                                      onClick: () => {
                                        var Ms;
                                        as(Ms = ss), Us({
                                          ...Ds,
                                          line: Ms
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  }), (0, Bs.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Bs.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Bs.jsx)("input", {
                                      value: bs,
                                      placeholder: "No name",
                                      onChange: ss => {
                                        gs(ss.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Bs.jsx)(ya, {
                                  synth: ss,
                                  onChange: qs => {
                                    const Ps = {
                                      ...ss,
                                      ...qs
                                    };
                                    Ms(Ps);
                                    const as = {
                                        ...Ds,
                                        voice: Ps
                                      },
                                      Ys = performance.now();
                                    if (Ys - os.current >= wa) {
                                      os.current = Ys, Os();
                                      const ss = (0, Ha.e)(as).plan.blips[0];
                                      ss && (Xs.current = ja((0, Sa.m)(Ps), [{
                                        ...ss,
                                        atMs: 0
                                      }], zs))
                                    }
                                    window.clearTimeout(ds.current), ds.current = window.setTimeout((() => {
                                      Us(ts.current)
                                    }), Va)
                                  }
                                })]
                              }), (0, Bs.jsx)(Ws, {
                                code: Qs,
                                lang: "ts"
                              })]
                            })
                          }
                          var sY = qs(6581);
                          const MY = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            qY = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            PY = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${qY}`, "g"), sY.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, sY.l]
                            ];

                          function aY(ss) {
                            return `${ss.pageId}#${ss.anchor}`
                          }
                          let YY, bY, gY;

                          function vY(ss) {
                            const Ms = (0, Es.k)(ss),
                              qs = new Set;
                            for (const [, , Ps] of Ms.matchAll(Es.d)) {
                              const ss = Ps.startsWith("#") ? Cs(Ps) : null,
                                Ms = ss ? aY({
                                  pageId: ss.page.id,
                                  anchor: ss.anchor
                                }) : null;
                              null !== Ms && (YY || (YY = new Set(Ts.flatMap((ss => Hs(ss.layout) ? Rs(ss).sections.map((Ms => aY({
                                pageId: ss.id,
                                anchor: Ms.heading.anchor
                              }))) : [])))), YY).has(Ms) && qs.add(Ms)
                            }
                            for (const [, , Ps] of Ms.matchAll(MY)) {
                              const ss = BM(Ps);
                              ss && qs.add(aY(ss))
                            }
                            return qs
                          }

                          function FY(ss, Ms) {
                            const qs = new Set,
                              Ps = function(ss) {
                                return ss.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ss);
                            for (const [, as] of Ps.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) qs.add(as);
                            for (const [as, Ys] of PY)
                              for (const [, ss] of(0, sY.h)(Ps, as, Ys)) Ms.has(ss) && qs.add(ss);
                            return qs
                          }

                          function zY(ss, Ms, qs, Ps) {
                            const as = ss.get(Ms);
                            as ? !Ps && as.some((ss => ss.pageId === qs.pageId)) || as.push(qs) : ss.set(Ms, [qs])
                          }
                          const XY = /^[A-Za-z_$][\w$]*$/;

                          function dY(ss) {
                            return XY.test(ss.name) ? ss.name : "options"
                          }

                          function oY(ss, Ms) {
                            const qs = ss.params.map(dY).join(", ");
                            return Ms ? `${ss.name} = (${qs}) => {\n\t\n}` : `api.${ss.name}(${qs})`
                          }

                          function BY(ss) {
                            let {
                              method: Ms,
                              isCallback: qs
                            } = ss;
                            return (0, Bs.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Bs.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [qs ? (0, Bs.jsxs)(Bs.Fragment, {
                                  children: [(0, Bs.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Ms.name
                                  }), (0, Bs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Bs.jsxs)(Bs.Fragment, {
                                  children: [(0, Bs.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Bs.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Ms.name
                                  }), (0, Bs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Ms.params.map(((ss, qs) => (0, Bs.jsxs)(Ps.Fragment, {
                                  children: [qs > 0 && (0, Bs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Bs.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Ms.name}-${dY(ss)}`,
                                    children: ss.name
                                  })]
                                }, ss.name))), (0, Bs.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: qs ? ") => " : ")"
                                }), qs && !Ms.returns && (0, Bs.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Ms.returns && Ms.returns.type && (0, Bs.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!qs && (0, Bs.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Bs.jsx)(pM, {
                                  type: Ms.returns.type
                                })]
                              })]
                            })
                          }

                          function OY(ss) {
                            let {
                              title: Ms,
                              references: qs
                            } = ss;
                            const as = (0, Ps.useContext)(JM);
                            return (0, Bs.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Bs.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Ms
                              }), qs.map((ss => (0, Bs.jsx)(bs.e, {
                                to: hs(as, As(ss.pageId), ss.anchor),
                                children: ss.label
                              }, `${ss.pageId}#${ss.anchor}`)))]
                            })
                          }

                          function JY(ss) {
                            var Ms, qs;
                            let {
                              pageId: Ps,
                              anchor: as
                            } = ss;
                            const Ys = aY({
                                pageId: Ps,
                                anchor: as
                              }),
                              bs = null !== (Ms = function() {
                                if (!gY) {
                                  gY = new Map;
                                  const Ps = new Set(Ts.filter((ss => "callbacks" === ss.layout)).flatMap((ss => Rs(ss).sections.map((ss => ss.heading.text)))));
                                  for (const as of Ts)
                                    if ("article" === as.layout || "snippets" === as.layout)
                                      for (const Ys of (0, Es.t)(Rs(as)))
                                        for (const {
                                            code: bs
                                          }
                                          of(0, Es.l)(Ys.blocks))
                                          for (const gs of FY(bs, Ps)) {
                                            const Ps = oM().get(gs);
                                            if (Ps) {
                                              var ss, Ms, qs;
                                              const bs = {
                                                pageId: as.id,
                                                anchor: null !== (ss = null === (Ms = Ys.heading) || void 0 === Ms ? void 0 : Ms.anchor) && void 0 !== ss ? ss : "",
                                                label: null !== (qs = as.navTitle) && void 0 !== qs ? qs : as.title
                                              };
                                              zY(gY, aY(Ps), bs, !1)
                                            }
                                          }
                                }
                                return gY
                              }().get(Ys)) && void 0 !== Ms ? Ms : [],
                              gs = null !== (qs = function() {
                                if (!bY) {
                                  bY = new Map;
                                  const ss = As("changelog");
                                  for (const Ms of Rs(ss).sections) {
                                    const qs = new Set(Ms.blocks.flatMap((ss => [...vY(ss)])));
                                    for (const Ps of qs) {
                                      const qs = {
                                        pageId: ss.id,
                                        anchor: Ms.heading.anchor,
                                        label: Ms.heading.text
                                      };
                                      zY(bY, Ps, qs, !0)
                                    }
                                  }
                                }
                                return bY
                              }().get(Ys)) && void 0 !== qs ? qs : [];
                            return 0 === bs.length && 0 === gs.length ? null : (0, Bs.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [bs.length > 0 && (0, Bs.jsx)(OY, {
                                title: "Used in",
                                references: bs
                              }), gs.length > 0 && (0, Bs.jsx)(OY, {
                                title: "Changelog",
                                references: gs
                              })]
                            })
                          }

                          function iY(ss) {
                            let {
                              method: Ms,
                              pageId: qs,
                              anchor: Ps,
                              isCallback: as
                            } = ss;
                            const Ys = as ? void 0 : FM().get(Ms.name),
                              bs = Ms.description.length > 0 || null === Ys || void 0 === Ys || !Ys.description ? Ms.description : (0, Es.x)(Ys.description);
                            return (0, Bs.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Bs.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Bs.jsx)(Xq, {
                                  level: 2,
                                  text: Ms.name,
                                  anchor: Ps,
                                  className: "DocsCardTitle"
                                }), (0, Bs.jsx)(Gs, {
                                  text: oY(Ms, as),
                                  label: as ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Bs.jsx)(BY, {
                                method: Ms,
                                isCallback: as
                              }), Ys && null !== Ys.deprecation && (0, Bs.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Bs.jsx)("strong", {
                                  children: "Deprecated"
                                }), Ys.deprecation && (0, Bs.jsxs)(Bs.Fragment, {
                                  children: [": ", (0, Bs.jsx)(EM, {
                                    text: (gs = Ys.deprecation, (0, sY.r)(gs, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, sY.k)("`\\w"), (ss => {
                                      let [Ms] = ss;
                                      return oM().has(Ms) ? `\`${Ms}\`` : Ms
                                    })))
                                  })]
                                })]
                              }), bs.length > 0 && (0, Bs.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Bs.jsx)(Oq, {
                                  blocks: bs
                                })
                              }), Ms.params.length > 0 && (0, Bs.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Bs.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Bs.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Ms.params.map((ss => (0, Bs.jsxs)("div", {
                                    id: `${Ms.name}-${dY(ss)}`,
                                    className: "DocsParam",
                                    children: [(0, Bs.jsxs)("dt", {
                                      children: [(0, Bs.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ss.name
                                      }), (0, Bs.jsx)(pM, {
                                        type: ss.type
                                      })]
                                    }), ss.description && (0, Bs.jsx)("dd", {
                                      children: (0, Bs.jsx)(EM, {
                                        text: ss.description
                                      })
                                    })]
                                  }, ss.name)))
                                })]
                              }), Ms.returns && (Ms.returns.type || Ms.returns.description.length > 0) && (0, Bs.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Bs.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Bs.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Ms.returns.type && (0, Bs.jsx)(pM, {
                                    type: Ms.returns.type
                                  }), Ms.returns.description.length > 0 && (0, Bs.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Bs.jsx)(Oq, {
                                      blocks: Ms.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Bs.jsx)(JY, {
                                pageId: qs,
                                anchor: Ps
                              })]
                            });
                            var gs
                          }

                          function DY(ss) {
                            var Ms;
                            return null !== ss.defaultValue && "undefined" !== ss.defaultValue ? ss.defaultValue : null !== (Ms = ss.example) && void 0 !== Ms ? Ms : "value"
                          }

                          function tY(ss) {
                            let {
                              setting: Ms,
                              pageId: qs,
                              anchor: Ps,
                              setterSnippet: as
                            } = ss;
                            const Ys = null === Ms.defaultValue ? null : GM(Ms.defaultValue);
                            return (0, Bs.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Bs.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Bs.jsx)(Xq, {
                                  level: 2,
                                  text: Ms.name,
                                  anchor: Ps,
                                  className: "DocsCardTitle"
                                }), (0, Bs.jsx)(Gs, {
                                  text: as(Ms.name, DY(Ms)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Bs.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Bs.jsxs)("div", {
                                  children: [(0, Bs.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Bs.jsx)("dd", {
                                    children: (0, Bs.jsx)(pM, {
                                      type: Ms.type
                                    })
                                  })]
                                }), null !== Ms.defaultValue && (0, Bs.jsxs)("div", {
                                  children: [(0, Bs.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Bs.jsx)("dd", {
                                    children: (0, Bs.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Ys && (0, Bs.jsx)(ZM, {
                                        colour: Ys
                                      }), Ms.defaultValue]
                                    })
                                  })]
                                }), null !== Ms.example && (0, Bs.jsxs)("div", {
                                  children: [(0, Bs.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Bs.jsx)("dd", {
                                    children: (0, Bs.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Ms.example
                                    })
                                  })]
                                })]
                              }), Ms.description.length > 0 && (0, Bs.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Bs.jsx)(Oq, {
                                  blocks: Ms.description
                                })
                              }), (0, Bs.jsx)(JY, {
                                pageId: qs,
                                anchor: Ps
                              })]
                            })
                          }

                          function GY(ss) {
                            let {
                              section: Ms
                            } = ss;
                            return (0, Bs.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Bs.jsx)(Xq, {
                                level: 2,
                                text: Ms.heading.text,
                                anchor: Ms.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Bs.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Bs.jsx)(Oq, {
                                  blocks: Ms.blocks
                                })
                              })]
                            })
                          }

                          function ZY(ss) {
                            let {
                              section: Ms
                            } = ss;
                            return (0, Bs.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Bs.jsx)(Xq, {
                                level: Ms.heading.level,
                                text: Ms.heading.text,
                                anchor: Ms.heading.anchor
                              }), (0, Bs.jsx)(Oq, {
                                blocks: Ms.blocks
                              })]
                            })
                          }
                          const UY = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function QY(ss) {
                            let {
                              page: Ms,
                              section: qs
                            } = ss;
                            if ("methods" === Ms.layout || "callbacks" === Ms.layout) return (0, Bs.jsx)(iY, {
                              method: Eq(qs),
                              pageId: Ms.id,
                              anchor: qs.heading.anchor,
                              isCallback: "callbacks" === Ms.layout
                            });
                            if ("settings" === Ms.layout) {
                              const ss = function(ss) {
                                const Ms = {
                                  name: ss.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Ps of ss.blocks) {
                                  var qs;
                                  if (Wq(Ps)) continue;
                                  const ss = "paragraph" === Ps.kind ? Ps.text.match(cq) : null;
                                  if (!ss) {
                                    Ms.description.push(Ps);
                                    continue
                                  }
                                  const as = null !== (qs = Qq(ss[2])) && void 0 !== qs ? qs : ss[2];
                                  "Type" === ss[1] ? Ms.type = as : "Default" === ss[1] ? Ms.defaultValue = as : "" !== as && (Ms.example = as)
                                }
                                return Ms.type ? Ms : null
                              }(qs);
                              if (ss) return (0, Bs.jsx)(tY, {
                                setting: ss,
                                pageId: Ms.id,
                                anchor: qs.heading.anchor,
                                setterSnippet: Ms.setterSnippet
                              })
                            }
                            return "snippets" === Ms.layout ? (0, Bs.jsx)(GY, {
                              section: qs
                            }) : "changelog" === Ms.layout ? (0, Bs.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Bs.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Bs.jsx)(Xq, {
                                  level: 2,
                                  text: qs.heading.text,
                                  anchor: qs.heading.anchor
                                })
                              }), (0, Bs.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Bs.jsx)(Oq, {
                                  blocks: Sq(qs.blocks)
                                })
                              })]
                            }) : Ms.gallery ? (0, Bs.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Bs.jsx)(Xq, {
                                level: qs.heading.level,
                                text: qs.heading.text,
                                anchor: qs.heading.anchor
                              }), (0, Bs.jsx)(pP, {
                                kind: Ms.gallery,
                                content: Rs(Ms),
                                blocks: qs.blocks
                              })]
                            }) : (0, Bs.jsx)(ZY, {
                              section: qs
                            })
                          }

                          function WY(ss) {
                            let {
                              page: Ms,
                              onTocChange: qs
                            } = ss;
                            const as = Rs(Ms),
                              [Ys, bs] = (0, Ps.useState)(""),
                              gs = "article" !== Ms.layout,
                              vs = Dq(Ms.gallery) ? Ms.gallery : null,
                              Fs = null !== vs,
                              zs = Ys.trim().toLowerCase(),
                              Xs = (0, Ps.useRef)(null),
                              ds = (0, Ps.useCallback)((ss => {
                                var Ms;
                                null === (Ms = Xs.current) || void 0 === Ms || Ms.preview(ss)
                              }), []),
                              os = (0, Ps.useMemo)((() => {
                                if (!Ms.hasParticlePlayground) return [];
                                const ss = nq(as.intro).find((ss => "names" === ss.kind && !ss.names.some((ss => null !== Rq(ss.name)))));
                                return "names" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.names.map((ss => ss.name)) : []
                              }), [Ms, as]),
                              Os = (0, Ps.useMemo)((() => {
                                if (!Ms.hasTextPlayground) return [];
                                const ss = as.sections.flatMap((ss => ss.blocks.flatMap((ss => {
                                  var Ms;
                                  return (null !== (Ms = Kq(ss)) && void 0 !== Ms ? Ms : []).flatMap((ss => RM(ss.name) ? [ss.name] : []))
                                }))));
                                return [...new Set(ss)]
                              }), [Ms, as]),
                              is = (0, Ps.useMemo)((() => zs ? as.sections.filter((ss => function(ss, Ms) {
                                return !!ss.heading.text.toLowerCase().includes(Ms) || ss.blocks.some((ss => (0, Es.k)(ss).toLowerCase().includes(Ms)))
                              }(ss, zs))) : as.sections), [as, zs]),
                              Ds = (0, Ps.useMemo)((() => function(ss, Ms) {
                                return "article" !== ss.layout ? Ms.map((ss => ({
                                  anchor: ss.heading.anchor,
                                  text: ss.heading.text,
                                  level: 2
                                }))) : Ms.flatMap((ss => {
                                  const Ms = ss.blocks.flatMap((ss => "heading" === ss.kind && 3 === ss.level ? [{
                                    anchor: ss.anchor,
                                    text: ss.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ss.heading.anchor,
                                    text: ss.heading.text,
                                    level: 2
                                  }, ...Ms]
                                }))
                              }(Ms, is)), [Ms, is]);
                            return (0, Ps.useEffect)((() => {
                              qs(Ds)
                            }), [Ds, qs]), (0, Bs.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Bs.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Bs.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: as.title || Ms.title
                                }), (0, Bs.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Ms.summary
                                }), (0, Bs.jsx)(rP, {
                                  page: Ms
                                }), gs && (0, Bs.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Bs.jsxs)("span", {
                                    children: [(0, Bs.jsx)("strong", {
                                      children: as.sections.length
                                    }), " ", UY[Ms.layout]]
                                  })
                                })]
                              }), "" === Ms.slug && (0, Bs.jsx)(KP, {}), vs && (0, Bs.jsx)(xP, {
                                kind: vs
                              }, vs), Ms.hasParticlePlayground && (0, Bs.jsx)(za, {
                                ref: Xs,
                                textures: os
                              }), !Fs && as.intro.length > 0 && (0, Bs.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Ms.gallery ? (0, Bs.jsx)(tP.Provider, {
                                  value: Ms.hasParticlePlayground ? ds : null,
                                  children: (0, Bs.jsx)(pP, {
                                    kind: Ms.gallery,
                                    content: as,
                                    blocks: as.intro
                                  })
                                }) : (0, Bs.jsx)(Oq, {
                                  blocks: Sq(as.intro)
                                })
                              }), Ms.hasTextPlayground && (0, Bs.jsx)(ca, {
                                fontAwesomeIcons: Os
                              }), Ms.hasVoicePlayground && (0, Bs.jsx)(ma, {}), Ms.childPageIds && (0, Bs.jsx)(KP, {
                                cards: Ms.childPageIds.map((ss => ({
                                  pageId: ss
                                }))),
                                label: Ms.title
                              }), gs && (0, Bs.jsx)(Zq, {
                                className: "DocsFilterBar",
                                value: Ys,
                                placeholder: `Filter ${as.sections.length} ${UY[Ms.layout]}\u2026`,
                                label: `Filter ${UY[Ms.layout]}`,
                                onChange: bs,
                                count: zs ? {
                                  visible: is.length,
                                  total: as.sections.length
                                } : null
                              }), !Fs && (0, Bs.jsxs)("div", {
                                className: `DocsSections Layout-${Ms.layout}`,
                                children: [is.map((ss => (0, Bs.jsx)(QY, {
                                  page: Ms,
                                  section: ss
                                }, ss.heading.anchor))), 0 === is.length && (0, Bs.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", UY[Ms.layout], " match \u201c", Ys, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const EY = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function cY(ss) {
                            let {
                              entry: Ms,
                              isActive: qs,
                              onNavigate: Ps,
                              label: as,
                              children: bs
                            } = ss;
                            return (0, Bs.jsx)("a", {
                              href: `#${Ms.anchor}`,
                              "aria-label": as,
                              className: Ys()(`Level${Ms.level}`, {
                                Active: qs
                              }),
                              "aria-current": qs ? "location" : void 0,
                              onClick: ss => {
                                ss.preventDefault(), Ps(Ms.anchor)
                              },
                              children: bs
                            })
                          }

                          function SY(ss) {
                            let {
                              toc: Ms,
                              activeAnchor: qs,
                              onNavigate: as
                            } = ss;
                            const bs = Math.max(0, Ms.findIndex((ss => ss.anchor === qs))),
                              gs = (0, Ps.useRef)(null),
                              vs = (0, Ps.useRef)(!1);
                            (0, Ps.useEffect)((() => {
                              var ss, qs;
                              const Ps = null === (ss = gs.current) || void 0 === ss ? void 0 : ss.closest(".DocsToc"),
                                as = null === (qs = gs.current) || void 0 === qs ? void 0 : qs.querySelector(".DocsTimelineNotch.Active");
                              if (!Ps || !as) return;
                              let Ys = 0;
                              if (bs === Ms.length - 1) Ys = Ps.scrollHeight;
                              else if (bs > 0) {
                                const ss = Ps.getBoundingClientRect(),
                                  Ms = as.getBoundingClientRect();
                                Ys = Ps.scrollTop + Ms.top + Ms.height / 2 - (ss.top + Ps.clientHeight / 2)
                              }
                              Ps.scrollTo({
                                top: Ys,
                                behavior: vs.current ? "smooth" : "auto"
                              }), vs.current = !0
                            }), [bs, Ms.length]);
                            const Fs = [];
                            return Ms.forEach(((ss, Ms) => {
                              var qs, Ps, as;
                              const Ys = function(ss) {
                                  const Ms = ss.trim().match(EY);
                                  return Ms ? {
                                    day: Ms[1],
                                    month: `${Ms[2]} ${Ms[3]}`
                                  } : null
                                }(ss.text),
                                bs = null !== (qs = null === Ys || void 0 === Ys ? void 0 : Ys.month) && void 0 !== qs ? qs : null;
                              null !== bs && (null === (Ps = Fs.at(-1)) || void 0 === Ps ? void 0 : Ps.month) === bs || Fs.push({
                                month: bs,
                                entries: []
                              }), Fs.at(-1).entries.push({
                                entry: ss,
                                day: null !== (as = null === Ys || void 0 === Ys ? void 0 : Ys.day) && void 0 !== as ? as : null,
                                index: Ms
                              })
                            })), (0, Bs.jsx)("ol", {
                              ref: gs,
                              className: "DocsTimeline",
                              children: Fs.map((ss => {
                                let {
                                  month: Ms,
                                  entries: qs
                                } = ss;
                                return (0, Bs.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Ms && (0, Bs.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Ms
                                  }), (0, Bs.jsx)("ol", {
                                    children: qs.map((ss => {
                                      let {
                                        entry: Ms,
                                        day: qs,
                                        index: Ps
                                      } = ss;
                                      return (0, Bs.jsx)("li", {
                                        className: Ys()("DocsTimelineNotch", {
                                          Passed: Ps < bs,
                                          Active: Ps === bs
                                        }),
                                        children: (0, Bs.jsx)(cY, {
                                          entry: Ms,
                                          isActive: Ps === bs,
                                          onNavigate: as,
                                          label: Ms.text,
                                          children: (0, Bs.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== qs && void 0 !== qs ? qs : Ms.text
                                          })
                                        })
                                      }, Ms.anchor)
                                    }))
                                  })]
                                }, qs[0].entry.anchor)
                              }))
                            })
                          }

                          function pY(ss) {
                            let {
                              isChangelog: Ms,
                              toc: qs,
                              activeAnchor: Ps,
                              onNavigate: as
                            } = ss;
                            return 0 === qs.length ? null : (0, Bs.jsxs)(Bs.Fragment, {
                              children: [(0, Bs.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Ms ? "Updates" : "On this page"
                              }), Ms ? (0, Bs.jsx)(SY, {
                                toc: qs,
                                activeAnchor: Ps,
                                onNavigate: as
                              }) : (0, Bs.jsx)("ul", {
                                children: qs.map((ss => (0, Bs.jsx)("li", {
                                  children: (0, Bs.jsx)(cY, {
                                    entry: ss,
                                    isActive: ss.anchor === Ps,
                                    onNavigate: as,
                                    children: ss.text.replace(/`/g, "")
                                  })
                                }, ss.anchor)))
                              })]
                            })
                          }
                          const HY = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            KY = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            nY = 20,
                            IY = 10,
                            kY = 40,
                            xY = 120;
                          let LY;

                          function TY(ss) {
                            const Ms = ss.gallery;
                            if (!Ms) return [];
                            if (Dq(Ms)) return function(ss) {
                              return Gq(ss).entries.map((ss => ss.name))
                            }(Ms).map((qs => ({
                              page: ss,
                              anchor: kq(Ms, qs),
                              title: qs,
                              kind: KY[Ms],
                              text: "",
                              listedUnder: ss.title
                            })));
                            const qs = Rs(ss);
                            return (0, Es.t)(qs).flatMap((Ps => {
                              const as = Ps.heading ? `${ss.title} \u203a ${Ps.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ss.title;
                              return Lq(Ms, qs, Ps.blocks).flatMap((qs => "names" !== qs.kind ? [] : qs.names.map((Ps => {
                                const Ys = qs.isSongs ? "Song" : KY[Ms];
                                return {
                                  page: ss,
                                  anchor: Ps.anchor,
                                  title: Ps.name,
                                  kind: Ys,
                                  text: "",
                                  listedUnder: as
                                }
                              }))))
                            }))
                          }

                          function lY(ss, Ms, qs) {
                            const Ps = ss.title.toLowerCase();
                            let as = 0;
                            if (Ps === Ms) as = 100;
                            else if (Ps.startsWith(Ms)) as = 80;
                            else if (Ps.includes(Ms)) as = 60;
                            else if (qs.every((ss => Ps.includes(ss)))) as = 45;
                            else {
                              if (!ss.text.toLowerCase().includes(Ms)) return 0;
                              as = 20
                            }
                            return as - Math.min(Ps.length / 10, 9) + ("Page" === ss.kind ? 8 : "Method" === ss.kind ? 3 : 0) - (ss.listedUnder ? nY : 0)
                          }

                          function AY(ss, Ms) {
                            const qs = ss.toLowerCase().indexOf(Ms),
                              Ps = Math.max(0, qs - xY / 3);
                            return `${Ps>0?"\u2026":""}${ss.slice(Ps,Ps+xY)}${Ps+xY<ss.length?"\u2026":""}`
                          }

                          function fY(ss) {
                            let {
                              text: Ms,
                              query: qs
                            } = ss;
                            const Ps = qs ? Ms.toLowerCase().indexOf(qs) : -1;
                            return -1 === Ps ? (0, Bs.jsx)(Bs.Fragment, {
                              children: Ms
                            }) : (0, Bs.jsxs)(Bs.Fragment, {
                              children: [Ms.slice(0, Ps), (0, Bs.jsx)("mark", {
                                children: Ms.slice(Ps, Ps + qs.length)
                              }), Ms.slice(Ps + qs.length)]
                            })
                          }

                          function RY(ss) {
                            let {
                              basePath: Ms,
                              onClose: qs
                            } = ss;
                            const as = (0, gs.B)(),
                              [bs, vs] = (0, Ps.useState)(""),
                              [Fs, zs] = (0, Ps.useState)(0),
                              Xs = (0, Ps.useRef)(null),
                              ds = (0, Ps.useRef)(null),
                              os = bs.trim().toLowerCase(),
                              Os = (0, Ps.useMemo)((() => {
                                const ss = (LY || (LY = Ts.flatMap((ss => {
                                  const Ms = Rs(ss);
                                  return [{
                                    page: ss,
                                    anchor: "",
                                    title: ss.title,
                                    kind: "Page",
                                    text: ss.summary
                                  }, ...Ms.sections.flatMap((Ms => {
                                    const qs = Ms.blocks.filter((ss => "paragraph" === ss.kind)).map(Es.k).join(" ").replace(/[`*]/g, ""),
                                      Ps = {
                                        page: ss,
                                        anchor: Ms.heading.anchor,
                                        title: Ms.heading.text.replace(/`/g, ""),
                                        kind: HY[ss.layout],
                                        text: qs
                                      },
                                      as = Ms.blocks.flatMap((Ms => "article" === ss.layout && "heading" === Ms.kind && 3 === Ms.level ? [{
                                        page: ss,
                                        anchor: Ms.anchor,
                                        title: Ms.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: Ps.title
                                      }] : []));
                                    return [Ps, ...as]
                                  })), ...TY(ss)]
                                }))), LY);
                                if (!os) return ss.filter((ss => "Page" === ss.kind));
                                const Ms = os.split(/\s+/);
                                let qs = 0;
                                return ss.map((ss => ({
                                  entry: ss,
                                  score: lY(ss, os, Ms)
                                }))).filter((ss => ss.score > 0)).sort(((ss, Ms) => Ms.score - ss.score)).filter((ss => !ss.entry.listedUnder || (qs++, qs <= IY))).slice(0, kY).map((ss => ss.entry))
                              }), [os]);
                            (0, Ps.useEffect)((() => {
                              zs(0)
                            }), [os]), (0, Ps.useEffect)((() => {
                              const ss = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ss || void 0 === ss || ss.focus()
                              }
                            }), []), (0, Ps.useEffect)((() => {
                              var ss, Ms;
                              null === (ss = Xs.current) || void 0 === ss || null === (Ms = ss.querySelector(".Active")) || void 0 === Ms || Ms.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Fs]);
                            const Ds = ss => {
                              as(hs(Ms, ss.page, ss.anchor)), qs()
                            };
                            return (0, Bs.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && qs()
                              },
                              children: (0, Bs.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ss => {
                                  ss.target !== ds.current && ss.preventDefault()
                                },
                                onKeyDown: ss => {
                                  if ("Escape" === ss.key) qs();
                                  else if ("Tab" === ss.key) {
                                    var Ms;
                                    ss.preventDefault(), null === (Ms = ds.current) || void 0 === Ms || Ms.focus()
                                  }
                                },
                                children: [(0, Bs.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Bs.jsx)(is, {
                                    name: "magnifying-glass"
                                  }), (0, Bs.jsx)("input", {
                                    ref: ds,
                                    autoFocus: !0,
                                    value: bs,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Os.length > 0 ? `DocsSearchResult-${Fs}` : void 0,
                                    onChange: ss => {
                                      vs(ss.target.value)
                                    },
                                    onKeyDown: ss => {
                                      if ("ArrowDown" === ss.key || "ArrowUp" === ss.key) {
                                        ss.preventDefault();
                                        const Ms = "ArrowDown" === ss.key ? 1 : -1;
                                        zs((Fs + Ms + Os.length) % Math.max(Os.length, 1))
                                      } else "Enter" === ss.key && Os[Fs] && Ds(Os[Fs])
                                    }
                                  }), (0, Bs.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Bs.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Xs,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!os && (0, Bs.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Os.map(((ss, Ms) => {
                                    var qs;
                                    return (0, Bs.jsxs)("li", {
                                      id: `DocsSearchResult-${Ms}`,
                                      role: "option",
                                      "aria-selected": Ms === Fs,
                                      className: Ys()("DocsSearchResult", {
                                        Active: Ms === Fs
                                      }),
                                      onMouseMove: () => {
                                        zs(Ms)
                                      },
                                      onClick: () => {
                                        Ds(ss)
                                      },
                                      children: [(0, Bs.jsx)(is, {
                                        name: ss.page.icon
                                      }), (0, Bs.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Bs.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Bs.jsx)(fY, {
                                            text: ss.title,
                                            query: os
                                          })
                                        }), ss.text && (0, Bs.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Bs.jsx)(fY, {
                                            text: AY(ss.text, os),
                                            query: os
                                          })
                                        })]
                                      }), (0, Bs.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ss.kind ? "Page" : null !== (qs = ss.listedUnder) && void 0 !== qs ? qs : `${ss.kind} \xb7 ${ss.page.title}`
                                      })]
                                    }, `${ss.page.id}#${ss.anchor}`)
                                  })), os && 0 === Os.length && (0, Bs.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", bs, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function yY(ss, Ms) {
                            if (Ms < 10) return `${ss.toFixed(1)}s`;
                            const qs = Math.floor(ss);
                            return `${Math.floor(qs/60)}:${String(qs%60).padStart(2,"0")}`
                          }

                          function CY() {
                            const ss = dP((ss => ss.track)),
                              Ms = dP((ss => ss.volume)),
                              [qs, as] = (0, Ps.useState)(0),
                              bs = (0, Ps.useRef)(PP);
                            if ((0, Ps.useEffect)((() => {
                                if (!ss) return;
                                if (as(JP()), "playing" !== ss.status) return;
                                let Ms = 0;
                                const qs = () => {
                                  as(JP()), Ms = requestAnimationFrame(qs)
                                };
                                return Ms = requestAnimationFrame(qs), () => {
                                  cancelAnimationFrame(Ms)
                                }
                              }), [ss]), !ss) return null;
                            const gs = "paused" !== ss.status,
                              vs = Math.min(qs, ss.duration);
                            return (0, Bs.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Bs.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Bs.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": gs ? `Pause ${ss.name}` : `Play ${ss.name}`,
                                  onClick: OP,
                                  children: (0, Bs.jsx)(is, {
                                    name: gs ? "pause" : "play"
                                  })
                                }), (0, Bs.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Bs.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Bs.jsx)("code", {
                                      children: ss.name
                                    }), (0, Bs.jsx)("span", {
                                      children: ss.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Bs.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Bs.jsx)("span", {
                                      children: yY(vs, ss.duration)
                                    }), (0, Bs.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ss.duration || 1,
                                      step: .01,
                                      value: vs,
                                      disabled: 0 === ss.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${yY(vs,ss.duration)} of ${yY(ss.duration,ss.duration)}`,
                                      onChange: ss => {
                                        const Ms = Number(ss.target.value);
                                        ! function(ss) {
                                          var Ms;
                                          vP = ss, null === (Ms = bP) || void 0 === Ms || Ms.seek(ss)
                                        }(Ms), as(Ms)
                                      }
                                    }), (0, Bs.jsx)("span", {
                                      children: ss.duration > 0 ? yY(ss.duration, ss.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Bs.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Bs.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Ms ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Ms ? iP(bs.current) : (bs.current = Ms, iP(0))
                                    },
                                    children: (0, Bs.jsx)(is, {
                                      name: "volume",
                                      className: Ys()({
                                        Muted: 0 === Ms
                                      })
                                    })
                                  }), (0, Bs.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Ms,
                                    "aria-label": "Volume",
                                    onChange: ss => {
                                      iP(Number(ss.target.value))
                                    }
                                  })]
                                }), (0, Bs.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Ms;
                                    null === (Ms = document.querySelector(`[data-docs-track="${CSS.escape(aP(ss.name,ss.isSong))}"]`)) || void 0 === Ms || Ms.focus(), DP()
                                  },
                                  children: (0, Bs.jsx)(is, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var eY = qs(36);
                          const hY = "docsTheme",
                            NY = window.matchMedia("(prefers-color-scheme: light)");

                          function uY(ss) {
                            let {
                              theme: Ms,
                              onChange: qs
                            } = ss;
                            const Ps = "dark" === Ms ? "light" : "dark";
                            return (0, Bs.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Ps} theme`,
                              title: `Switch to ${Ps} theme`,
                              onClick: () => {
                                qs(Ps)
                              },
                              children: (0, Bs.jsx)(is, {
                                name: "dark" === Ms ? "moon" : "sun"
                              })
                            })
                          }
                          const VY = "https://github.com/Bloxdy/code-api",
                            wY = "https://discord.gg/playbloxd",
                            rY = 180,
                            jY = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function mY(ss) {
                            let {
                              basePath: Ms,
                              activePageId: qs,
                              onNavigate: Ps
                            } = ss;
                            return (0, Bs.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: ls.map((ss => (0, Bs.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Bs.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ss.title
                                }), ss.pageIds.map((ss => {
                                  var as;
                                  const gs = As(ss);
                                  return (0, Bs.jsxs)(bs.e, {
                                    to: hs(Ms, gs),
                                    className: Ys()("DocsNavLink", {
                                      Active: gs.id === qs
                                    }),
                                    "aria-current": gs.id === qs ? "page" : void 0,
                                    onClick: Ps,
                                    children: [(0, Bs.jsx)(is, {
                                      name: gs.icon
                                    }), (0, Bs.jsx)("span", {
                                      children: null !== (as = gs.navTitle) && void 0 !== as ? as : gs.title
                                    })]
                                  }, gs.id)
                                }))]
                              }, ss.title)))
                            })
                          }

                          function sb(ss) {
                            let {
                              basePath: Ms,
                              pageId: qs
                            } = ss;
                            const Ps = ls.flatMap((ss => ss.pageIds)),
                              as = Ps.indexOf(qs),
                              Ys = as > 0 ? As(Ps[as - 1]) : null,
                              gs = as < Ps.length - 1 ? As(Ps[as + 1]) : null;
                            return (0, Bs.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Ys ? (0, Bs.jsxs)(bs.e, {
                                className: "DocsPagerLink Previous",
                                to: hs(Ms, Ys),
                                children: [(0, Bs.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Bs.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ys.title
                                })]
                              }) : (0, Bs.jsx)("span", {}), gs && (0, Bs.jsxs)(bs.e, {
                                className: "DocsPagerLink Next",
                                to: hs(Ms, gs),
                                children: [(0, Bs.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Bs.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: gs.title
                                })]
                              })]
                            })
                          }

                          function Mb(ss) {
                            let {
                              basePath: Ms,
                              embedded: qs = !1
                            } = ss;
                            const {
                              pageSlug: as = ""
                            } = (0, gs.G)(), Fs = (0, gs.y)(), zs = (0, gs.B)(), Xs = (ds = as, Ts.find((ss => ss.slug === ds)));
                            var ds;
                            const [os, Os] = function() {
                              const [ss, Ms] = (0, Ps.useState)((() => {
                                const ss = eY.h.getItem(hY);
                                return "dark" === ss || "light" === ss ? ss : null
                              })), [qs, as] = (0, Ps.useState)(NY.matches ? "light" : "dark");
                              return (0, Ps.useEffect)((() => {
                                const ss = () => {
                                  as(NY.matches ? "light" : "dark")
                                };
                                return NY.addEventListener("change", ss), () => {
                                  NY.removeEventListener("change", ss)
                                }
                              }), []), [null !== ss && void 0 !== ss ? ss : qs, ss => {
                                eY.h.setItem(hY, ss), Ms(ss)
                              }]
                            }(), [Ds, ts] = (0, Ps.useState)(null), [Gs, Zs] = (0, Ps.useState)(!1), [Us, Qs] = (0, Ps.useState)(!1), [Ws, cs] = (0, Ps.useState)([]), Ss = function(ss, Ms) {
                              const [qs, as] = (0, Ps.useState)("");
                              return (0, Ps.useEffect)((() => {
                                if (!Ms) return;
                                let qs = 0;
                                const Ps = () => {
                                    var Ps, Ys;
                                    qs = 0;
                                    const bs = Ms.getBoundingClientRect().top + rY;
                                    let gs = null !== (Ps = null === (Ys = ss[0]) || void 0 === Ys ? void 0 : Ys.anchor) && void 0 !== Ps ? Ps : "";
                                    for (const Ms of ss) {
                                      const ss = document.getElementById(Ms.anchor);
                                      ss && ss.getBoundingClientRect().top <= bs && (gs = Ms.anchor)
                                    }
                                    Ms.scrollTop + Ms.clientHeight >= Ms.scrollHeight - 2 && Ms.scrollTop > 0 && ss.length > 0 && (gs = ss[ss.length - 1].anchor), as(gs)
                                  },
                                  Ys = () => {
                                    qs || (qs = requestAnimationFrame(Ps))
                                  };
                                return Ps(), Ms.addEventListener("scroll", Ys, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(qs), Ms.removeEventListener("scroll", Ys)
                                }
                              }), [ss, Ms]), qs
                            }(Ws, Ds), ps = "" === as && Fs.hash ? function(ss) {
                              const Ms = (0, Es.q)(ss);
                              if (ys(As("welcome"), Ms)) return null;
                              const qs = Object.hasOwn(es, Ms) ? es[Ms] : null;
                              if (qs) return {
                                page: As(qs.pageId),
                                anchor: qs.anchor
                              };
                              const Ps = As("readme");
                              return ys(Ps, Ms) ? {
                                page: Ps,
                                anchor: Ms
                              } : Cs(`#${Ms}`)
                            }(Fs.hash) : null;
                            (0, Ps.useEffect)((() => (vs.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              vs.d.set({
                                musicOnFromPage: !0
                              }), DP()
                            })), []), (0, Ps.useEffect)((() => {
                              const ss = ss => {
                                const Ms = ss.target;
                                if (Ms.closest(".DocsTextDialog")) return;
                                const qs = Ms.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Ms.tagName);
                                "k" === ss.key && (ss.metaKey || ss.ctrlKey) || "/" === ss.key && !qs ? (ss.preventDefault(), Qs(!0)) : "Escape" === ss.key && Zs(!1)
                              };
                              return window.addEventListener("keydown", ss), () => {
                                window.removeEventListener("keydown", ss)
                              }
                            }), []);
                            const Hs = (0, Ps.useRef)(null);
                            (0, Ps.useLayoutEffect)((() => {
                              var ss, Ms;
                              if (!Ds) return;
                              const qs = Hs.current === Fs.pathname;
                              Hs.current = Fs.pathname;
                              const Ps = (0, Es.q)(Fs.hash),
                                as = Ps ? document.getElementById(Ps) : null;
                              if (null === (ss = Ds.querySelector(".DocsTargeted")) || void 0 === ss || ss.classList.remove("DocsTargeted"), null === as || void 0 === as || null === (Ms = as.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Ms || Ms.classList.add("DocsTargeted"), as) {
                                var Ys;
                                const ss = as.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Ys = as.closest(".DocsChangelogEntry")) && void 0 !== Ys ? Ys : as).scrollIntoView({
                                  block: ss ? "center" : "start",
                                  behavior: qs ? "smooth" : "auto"
                                })
                              } else qs || Ds.scrollTo({
                                top: 0
                              })
                            }), [Ds, Fs.pathname, Fs.hash, Fs.key]);
                            const Ks = (0, Ps.useCallback)((() => {
                                Zs(!1)
                              }), []),
                              ns = (0, Ps.useCallback)((ss => {
                                zs({
                                  hash: ss
                                })
                              }), [zs]);
                            if (ps) return (0, Bs.jsx)(gs.e, {
                              replace: !0,
                              to: hs(Ms, ps.page, ps.anchor)
                            });
                            if (!Xs) return (0, Bs.jsx)(gs.e, {
                              replace: !0,
                              to: Ms
                            });
                            const Is = qs ? "div" : "main";
                            return (0, Bs.jsx)(JM.Provider, {
                              value: Ms,
                              children: (0, Bs.jsx)(iM.Provider, {
                                value: Ds,
                                children: (0, Bs.jsxs)("div", {
                                  ref: ts,
                                  className: Ys()("DocsSite", {
                                    Embedded: qs,
                                    NavOpen: Gs
                                  }),
                                  "data-theme": os,
                                  children: [(0, Bs.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Bs.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Gs ? "Close menu" : "Open menu",
                                      "aria-expanded": Gs,
                                      onClick: () => {
                                        Zs(!Gs)
                                      },
                                      children: (0, Bs.jsx)(is, {
                                        name: Gs ? "cross" : "menu"
                                      })
                                    }), (0, Bs.jsxs)(bs.e, {
                                      to: Ms,
                                      className: "DocsBrand",
                                      children: [(0, Bs.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Bs.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Bs.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Bs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Qs(!0)
                                      },
                                      children: [(0, Bs.jsx)(is, {
                                        name: "magnifying-glass"
                                      }), (0, Bs.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Bs.jsxs)("kbd", {
                                        children: [jY ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Bs.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Bs.jsxs)("a", {
                                        href: wY,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Bs.jsx)(is, {
                                          name: "discord"
                                        }), (0, Bs.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Bs.jsxs)("a", {
                                        href: VY,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Bs.jsx)(is, {
                                          name: "external-link"
                                        }), (0, Bs.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !qs && (0, Bs.jsxs)(bs.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Bs.jsx)(is, {
                                          name: "play"
                                        }), (0, Bs.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Bs.jsx)(uY, {
                                        theme: os,
                                        onChange: Os
                                      })]
                                    })]
                                  }), (0, Bs.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Bs.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Bs.jsx)(mY, {
                                        basePath: Ms,
                                        activePageId: Xs.id,
                                        onNavigate: Ks
                                      })
                                    }), (0, Bs.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Ks
                                    }), (0, Bs.jsxs)(Is, {
                                      className: "DocsMain",
                                      children: [(0, Bs.jsx)(WY, {
                                        page: Xs,
                                        onTocChange: cs
                                      }, Xs.id), (0, Bs.jsx)(sb, {
                                        basePath: Ms,
                                        pageId: Xs.id
                                      })]
                                    }), (0, Bs.jsx)("aside", {
                                      className: Ys()("DocsToc", {
                                        Timeline: "changelog" === Xs.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Bs.jsx)(pY, {
                                        isChangelog: "changelog" === Xs.layout,
                                        toc: Ws,
                                        activeAnchor: Ss,
                                        onNavigate: ns
                                      })
                                    })]
                                  }), (0, Bs.jsx)(CY, {}), Us && (0, Bs.jsx)(RY, {
                                    basePath: Ms,
                                    onClose: () => {
                                      Qs(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6558: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            c: () => gs
                          });
                          var Ps = qs(60),
                            as = qs(436),
                            Ys = qs(2500),
                            bs = qs(1552);

                          function gs(ss) {
                            let {
                              text: Ms
                            } = ss;
                            const qs = [];
                            let gs = "";
                            return (0, as.qc)(Ms).forEach(((ss, Ms) => {
                              if ("string" === typeof ss || !(0, Ys.f)(ss.icon)) return void(gs += "string" === typeof ss ? ss : ss.icon);
                              const as = Math.max(0, gs.trimEnd().search(/\S{1,12}$/));
                              qs.push((0, bs.jsxs)(Ps.Fragment, {
                                children: [gs.slice(0, as), (0, bs.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [gs.slice(as), (0, bs.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": ss.icon,
                                    children: (0, bs.jsx)(Ys.b, {
                                      itemName: ss.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, Ms)), gs = ""
                            })), qs.push(gs), (0, bs.jsx)(bs.Fragment, {
                              children: qs
                            })
                          }
                        }, 6479: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            e: () => ts,
                            d: () => Ds
                          });
                          var Ps = qs(60),
                            as = qs(1777),
                            Ys = qs(2334),
                            bs = qs(6487),
                            gs = qs(1552);
                          const vs = (0, Ps.memo)((function(ss) {
                            let {
                              initialParameters: Ms
                            } = ss;
                            const qs = (0, Ps.useRef)(null),
                              as = (0, Ps.useRef)(null),
                              vs = (0, Ps.useRef)(0),
                              Fs = (0, Ps.useRef)(null),
                              zs = Ms.description,
                              Xs = Ms.Zq,
                              {
                                scale: ds,
                                rotation: os
                              } = null !== Ms && void 0 !== Ms ? Ms : {},
                              Bs = (0, bs.f)();
                            return (0, Ps.useEffect)((() => {
                              const ss = Bs.onFrame((() => {
                                const ss = Bs.getState();
                                if (!ss.isActive || !qs.current || !as.current) return;
                                const Ms = ss.state;
                                if (qs.current.value = Ms.progress, Ms.clickCount > vs.current) {
                                  vs.current = Ms.clickCount;
                                  const ss = as.current;
                                  ss.classList.add("pulse"), Fs.current = setTimeout((() => {
                                    ss.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(Fs.current), ss()
                              }
                            }), [Bs]), (0, gs.jsx)(gs.Fragment, {
                              children: (0, gs.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== ds && {
                                    "--scale": ds
                                  },
                                  ...null !== os && {
                                    "--rotation": `${os}deg`
                                  }
                                },
                                children: [(0, gs.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: qs
                                }), (0, gs.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: as,
                                  children: (0, gs.jsx)(Ys.c, {
                                    text: [{
                                      icon: Xs
                                    }]
                                  })
                                }), (0, gs.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, gs.jsx)(Ys.c, {
                                    text: zs
                                  })
                                })]
                              })
                            })
                          }));
                          var Fs = qs(1345),
                            zs = qs.n(Fs);
                          const Xs = 2 * Math.PI * 90,
                            ds = (0, Ps.memo)((function(ss) {
                              let {
                                initialParameters: Ms
                              } = ss;
                              const qs = (0, Ps.useRef)(null),
                                as = (0, Ps.useRef)(null),
                                vs = (0, Ps.useRef)(null),
                                Fs = Ms.label,
                                ds = Ms.icon,
                                os = Ms.Wq,
                                {
                                  scale: Bs,
                                  rotation: Os,
                                  Eq: is
                                } = null !== Ms && void 0 !== Ms ? Ms : {},
                                Ds = (0, bs.f)();
                              return (0, Ps.useEffect)((() => {
                                const ss = Ds.onFrame((() => {
                                  var ss, Ms;
                                  const Ps = Ds.getState();
                                  if (!Ps.isActive || !as.current) return;
                                  const Ys = Ps.state,
                                    bs = null !== (ss = Ys.timeRemaining) && void 0 !== ss ? ss : 0,
                                    gs = null !== (Ms = Ys.Qq) && void 0 !== Ms ? Ms : 1,
                                    Fs = Xs * (1 - bs / gs);
                                  as.current.style.strokeDashoffset = `${Fs}`, qs.current && (qs.current.style.opacity = bs > 0 ? "1" : "0"), vs.current && os && (vs.current.textContent = `${(bs/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Ds, os]), (0, gs.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: qs,
                                style: {
                                  ...null !== Bs && {
                                    "--scale": Bs
                                  },
                                  ...null !== Os && {
                                    "--rotation": `${Os}deg`
                                  }
                                },
                                children: [(0, gs.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, gs.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, gs.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, gs.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: Xs,
                                      ref: as
                                    })]
                                  }), (0, gs.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, gs.jsx)(Ys.c, {
                                      text: [{
                                        icon: ds
                                      }],
                                      className: zs()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: is
                                      })
                                    })
                                  })]
                                }), (0, gs.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, gs.jsx)(Ys.c, {
                                    text: Fs,
                                    className: "QTETimedClickLabelText"
                                  }), os && (0, gs.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: vs
                                  })]
                                })]
                              })
                            })),
                            os = (0, Ps.memo)((function(ss) {
                              let {
                                initialParameters: Ms
                              } = ss;
                              const qs = (0, Ps.useRef)(null),
                                as = (0, Ps.useRef)(null),
                                vs = (0, Ps.useRef)(null),
                                Fs = (0, Ps.useRef)(!1),
                                zs = Ms.description,
                                Xs = null === Ms || void 0 === Ms ? void 0 : Ms.icon,
                                ds = (0, bs.f)();
                              return (0, Ps.useEffect)((() => {
                                const ss = ds.onFrame((() => {
                                  const ss = ds.getState();
                                  if (!ss.isActive) return;
                                  const Ms = ss.state;
                                  if (qs.current) {
                                    const ss = 100 * (Ms.catchZonePosition - Ms.Sq / 2);
                                    qs.current.style.left = `${ss}%`, qs.current.style.width = 100 * Ms.Sq + "%", Ms.isCatching !== Fs.current && (Fs.current = Ms.isCatching, Ms.isCatching ? qs.current.classList.add("catching") : qs.current.classList.remove("catching"))
                                  }
                                  as.current && (as.current.style.left = 100 * Ms.moverPosition + "%"), vs.current && (vs.current.value = Ms.progress)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [ds]), (0, gs.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, gs.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, gs.jsx)(Ys.c, {
                                    text: zs
                                  })
                                }), (0, gs.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: vs
                                }), (0, gs.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, gs.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: qs
                                  }), (0, gs.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: as,
                                    children: (0, gs.jsx)("span", {
                                      children: Xs && (0, gs.jsx)(Ys.c, {
                                        text: [{
                                          icon: Xs,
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
                          var Bs = qs(766);
                          const Os = (0, Ps.memo)((function(ss) {
                              let {
                                initialParameters: Ms
                              } = ss;
                              const qs = (0, Ps.useRef)(null),
                                as = Ms.label,
                                vs = Ms.Lq,
                                {
                                  icon: Fs,
                                  scale: zs,
                                  rotation: Xs
                                } = null !== Ms && void 0 !== Ms ? Ms : {},
                                ds = 100 * (.5 - vs / 2),
                                os = 100 * vs,
                                Os = (0, bs.f)();
                              return (0, Ps.useEffect)((() => {
                                const ss = Os.onFrame((() => {
                                  const ss = Os.getState();
                                  if (!ss.isActive || !qs.current) return;
                                  const Ms = ss.state;
                                  qs.current.style.left = 100 * Ms.markerPosition + "%"
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Os]), (0, gs.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, Bs.F)(zs) && {
                                    "--scale": zs
                                  },
                                  ...!(0, Bs.F)(Xs) && {
                                    "--rotation": `${Xs}deg`
                                  }
                                },
                                children: [Fs && (0, gs.jsx)(Ys.c, {
                                  text: [{
                                    icon: Fs
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, gs.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, gs.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${ds}%`,
                                      width: `${os}%`
                                    }
                                  }), (0, gs.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: qs
                                  })]
                                }), (0, gs.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, gs.jsx)(Ys.c, {
                                    text: as
                                  })
                                })]
                              })
                            })),
                            is = (0, Ps.memo)((function(ss) {
                              let {
                                initialParameters: Ms
                              } = ss;
                              const qs = (0, Ps.useRef)(null),
                                [as, vs] = (0, Ps.useState)((() => new Array(Ms.lq).fill("pending"))),
                                [Fs, zs] = (0, Ps.useState)((() => {
                                  const ss = Ms.Rq;
                                  return (0, Bs.F)(ss) || ss <= 0 ? [] : new Array(ss).fill("pending")
                                })),
                                Xs = Ms.label,
                                {
                                  icon: ds
                                } = Ms,
                                os = (0, Ps.useRef)(0),
                                Os = (0, Ps.useRef)(0),
                                is = (0, Ps.useRef)([]),
                                Ds = (0, bs.f)();
                              return (0, Ps.useEffect)((() => {
                                const ss = Ds.onFrame((() => {
                                  const ss = Ds.getState();
                                  if (!ss.isActive || !qs.current) return;
                                  const Ms = ss.state,
                                    Ps = 30 + 60 * Ms.outerCircleProgress;
                                  if (qs.current.setAttribute("r", String(Ps)), !0 === Ms.lastClickResult && Ms.successes > os.current) {
                                    qs.current.classList.remove("QTERhythmClickOuterCircle--miss"), qs.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = qs.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    is.current.push(ss)
                                  } else if (!1 === Ms.lastClickResult && Ms.misses > Os.current) {
                                    qs.current.classList.remove("QTERhythmClickOuterCircle--hit"), qs.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = qs.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    is.current.push(ss)
                                  }
                                  Ms.successes === os.current && Ms.misses === Os.current || (os.current = Ms.successes, Os.current = Ms.misses, vs((ss => {
                                    const qs = [...ss];
                                    for (let Ps = 0; Ps < Ms.lq; Ps++) qs[Ps] = Ps < Ms.successes ? "success" : "pending";
                                    return qs
                                  })), zs((ss => {
                                    if (0 === ss.length) return ss;
                                    const qs = [...ss];
                                    for (let Ps = 0; Ps < qs.length; Ps++) qs[Ps] = Ps < Ms.misses ? "miss" : "pending";
                                    return qs
                                  })))
                                }));
                                return () => {
                                  ss();
                                  for (const ss of is.current) clearTimeout(ss);
                                  is.current = []
                                }
                              }), [Ds]), (0, gs.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, gs.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: as.map(((ss, Ms) => (0, gs.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === ss ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, Ms)))
                                }), (0, gs.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, gs.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, gs.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, gs.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: qs
                                    })]
                                  }), ds && (0, gs.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, gs.jsx)(Ys.c, {
                                      text: [{
                                        icon: ds
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), Fs.length > 0 && (0, gs.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Fs.map(((ss, Ms) => (0, gs.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === ss ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, Ms)))
                                }), (0, gs.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, gs.jsx)(Ys.c, {
                                    text: Xs
                                  })
                                })]
                              })
                            }));

                          function Ds(ss) {
                            let {
                              qte: Ms
                            } = ss;
                            switch (Ms.type) {
                              case "progressBar":
                                return (0, gs.jsx)(vs, {
                                  initialParameters: Ms.parameters
                                });
                              case "timedClick":
                                return (0, gs.jsx)(ds, {
                                  initialParameters: Ms.parameters
                                });
                              case "gravityBar":
                                return (0, gs.jsx)(os, {
                                  initialParameters: Ms.parameters
                                });
                              case "precisionBar":
                                return (0, gs.jsx)(Os, {
                                  initialParameters: Ms.parameters
                                });
                              case "rhythmClick":
                                return (0, gs.jsx)(is, {
                                  initialParameters: Ms.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const ts = (0, Ps.memo)((function() {
                            const [ss, Ms] = (0, Ps.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, as.f)("qteStateUpdated", (ss => {
                              Ms(ss)
                            })), ss.isActive && ss.type ? (0, gs.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, gs.jsx)(Ds, {
                                qte: ss
                              })
                            }) : null
                          }))
                        }, 6487: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            c: () => gs,
                            f: () => vs
                          });
                          var Ps = qs(60),
                            as = qs(1576),
                            Ys = qs(6492);
                          const bs = {
                              getState: () => Ys.d.getCurrentState(),
                              onFrame: as.I
                            },
                            gs = (0, Ps.createContext)(bs);

                          function vs() {
                            return (0, Ps.useContext)(gs)
                          }
                        }, 6562: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            b: () => xs,
                            e: () => ks
                          });
                          var Ps = qs(6570),
                            as = qs(436);
                          const Ys = 120,
                            bs = 260,
                            gs = 1.15,
                            vs = 1.2,
                            Fs = 2,
                            zs = 1.08,
                            Xs = .8,
                            ds = .95,
                            os = 8,
                            Bs = "[\"')\\]\u300d\u300f\uff09]*",
                            Os = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Bs}$`),
                            is = new RegExp(`[?\uff1f]${Bs}$`),
                            Ds = new RegExp(`[!\uff01]${Bs}$`),
                            ts = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            Gs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            Zs = new RegExp(`[${Gs}]`),
                            Us = new RegExp(`[${Gs}]|[^${Gs}]+`, "g"),
                            Qs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function Ws(ss) {
                            let Ms = 2166136261;
                            for (let qs = 0; qs < ss.length; qs++) Ms ^= ss.charCodeAt(qs), Ms = Math.imul(Ms, 16777619);
                            return (Ms >>> 0) / 4294967295 * 2 - 1
                          }

                          function Es(ss) {
                            var Ms;
                            if (Zs.test(ss)) return 1;
                            const qs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              Ps = qs.replace(/[^0-9]/g, "");
                            if (Ps.length > 0 && !/\p{L}/u.test(qs)) return Math.min(Ps.length, 4);
                            const as = null !== (Ms = qs.match(Qs)) && void 0 !== Ms ? Ms : [];
                            if (0 === as.length) {
                              var Ys, bs;
                              const ss = null !== (Ys = null === (bs = qs.match(/\p{L}/gu)) || void 0 === bs ? void 0 : bs.length) && void 0 !== Ys ? Ys : 0;
                              return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), os)
                            }
                            const gs = qs.replace(/[^\p{L}]/gu, ""),
                              vs = as.length > 1 && "e" === as.at(-1) && gs.endsWith("e") && !gs.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
                            return Math.min(as.length - (vs ? 1 : 0), os)
                          }

                          function cs(ss) {
                            return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function Ss(ss) {
                            const Ms = ss.replace(/[^\p{L}]/gu, "");
                            return Ms.length >= 2 && Ms === Ms.toUpperCase() && Ms !== Ms.toLowerCase()
                          }

                          function ps(ss, Ms) {
                            var qs;
                            const os = Ms && (0, Ps.m)(Ms),
                              Bs = null !== (qs = null === os || void 0 === os ? void 0 : os.syllableMs) && void 0 !== qs ? qs : Ps.e,
                              Gs = function(ss) {
                                const Ms = [];
                                for (const Ps of (0, as.qc)(ss))
                                  if ("string" === typeof Ps)
                                    for (const ss of Ps.split(/(\s+)/)) {
                                      if ("" === ss) continue;
                                      if (/^\s+$/.test(ss)) {
                                        Ms.push({
                                          kind: "space",
                                          text: ss
                                        });
                                        continue
                                      }
                                      if (!Zs.test(ss)) {
                                        Ms.push({
                                          kind: "word",
                                          text: ss,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let Ps = !0;
                                      for (const as of null !== (qs = ss.match(Us)) && void 0 !== qs ? qs : []) {
                                        var qs;
                                        const ss = Ms.at(-1);
                                        Ps || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || Zs.test(as) || /[\p{L}\p{N}]/u.test(as) ? (Ps || Ms.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), Ms.push({
                                          kind: "word",
                                          text: as,
                                          delayMs: 0
                                        }), Ps = !1) : ss.text += as
                                      }
                                    } else Ms.push({
                                      kind: "icon",
                                      text: Ps.icon,
                                      delayMs: 0
                                    });
                                return Ms
                              }(ss),
                              Qs = [];
                            let ps = [];
                            for (const Ps of Gs) "space" !== Ps.kind && (ps.push(Ps), Os.test(Ps.text) && (Qs.push(ps), ps = []));
                            Qs.push(ps);
                            const Hs = [];
                            let Ks = 0;
                            for (const Ps of Qs) {
                              var ns, Is;
                              const ss = null !== (ns = null === (Is = Ps.at(-1)) || void 0 === Is ? void 0 : Is.text) && void 0 !== ns ? ns : "",
                                Ms = is.test(ss),
                                qs = Ds.test(ss),
                                as = Ps.map((ss => "word" === ss.kind ? Es(ss.text) : 1)),
                                Gs = as.findLastIndex((ss => ss > 0));
                              for (const [is, Ds] of Ps.entries()) {
                                const ss = "word" === Ds.kind,
                                  Ps = as[is];
                                Ds.delayMs = Ks;
                                for (let as = 0; os && as < Ps; as++) {
                                  const {
                                    intonation: Ys
                                  } = os;
                                  let bs = Gs > 0 ? -Ys.declineSemitones * (is / Gs) : 0;
                                  bs += Ws(`${cs(Ds.text)}|${as}`) * Ys.variationSemitones;
                                  const Os = Math.min(1, Ys.variationSemitones);
                                  let ts = os.glideSemitones,
                                    Zs = 1;
                                  qs && (bs += Ys.exclaimLiftSemitones, Zs *= gs), Ms && is === Gs && (bs += Ys.questionRiseSemitones * (Ps > 1 ? .5 + .5 * as / (Ps - 1) : 1), as === Ps - 1 && (ts = Math.abs(ts) + Ys.questionRiseSemitones / 2)), ss && Ss(Ds.text) && (bs += Fs * Os, Zs *= vs), Ps > 1 && 0 === as && (bs += Xs * Os, Zs *= zs), Hs.push({
                                    atMs: Ks + as * Bs,
                                    semitones: bs,
                                    glideSemitones: ts,
                                    durationMs: as < Ps - 1 ? Math.min(os.durationMs, Bs * ds) : os.durationMs,
                                    level: Zs
                                  })
                                }
                                Ks += Ps * Bs + (Os.test(Ds.text) ? bs : ts.test(Ds.text) ? Ys : 0)
                              }
                            }
                            return {
                              pieces: Gs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
                                kind: "icon",
                                icon: ss.text,
                                delayMs: ss.delayMs
                              } : {
                                kind: "word",
                                text: ss.text,
                                delayMs: ss.delayMs
                              })),
                              blips: Hs
                            }
                          }
                          var Hs = qs(1467),
                            Ks = qs(1511),
                            ns = qs(2380);

                          function Is(ss) {
                            if ("string" === typeof ss) return ss;
                            const Ms = Ks.f.get().getCurrentLanguageCode();
                            return (0, Hs.w)(Ms, ss.translationKey, (0, Hs.t)(ss.params, ns.c.shown))
                          }

                          function ks(ss) {
                            const Ms = void 0 === ss.voice ? null : (0, Ps.q)(ss.voice),
                              qs = Ms && (0, Ps.m)(Ms);
                            return {
                              plan: ps(Is(ss.line), qs),
                              synth: qs
                            }
                          }

                          function xs(ss) {
                            const Ms = [];
                            let qs = [];
                            for (const [as, Ys] of ss.entries()) {
                              var Ps;
                              "space" === Ys.kind && (" " !== Ys.text || "icon" !== (null === (Ps = ss[as + 1]) || void 0 === Ps ? void 0 : Ps.kind)) ? (qs.length > 0 && Ms.push(qs), Ms.push([Ys]), qs = []) : qs.push(Ys)
                            }
                            return qs.length > 0 && Ms.push(qs), Ms
                          }
                        }, 6573: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            e: () => zs,
                            f: () => Xs
                          });
                          var Ps = qs(6575),
                            as = qs(25);
                          const Ys = .25,
                            bs = .85,
                            gs = .02,
                            vs = .01;

                          function Fs(ss, Ms, qs, Ps, as, Ys, gs) {
                            const {
                              waveform: vs,
                              pitchHz: Fs,
                              attackMs: zs,
                              releaseMs: Xs,
                              lowpassHz: ds
                            } = qs, os = as + Ps.durationMs / 1e3, Bs = Fs * 2 ** (Ps.semitones / 12), Os = ss.createOscillator();
                            Os.type = vs, Os.frequency.setValueAtTime(Bs, as), Os.frequency.exponentialRampToValueAtTime(Bs * 2 ** (Ps.glideSemitones / 12), os);
                            const is = as + Math.min(zs, Ps.durationMs) / 1e3,
                              Ds = ss.createGain();
                            Ds.gain.setValueAtTime(0, as), Ds.gain.linearRampToValueAtTime(Ys, is), Ds.gain.linearRampToValueAtTime(Ys * bs, Math.max(is, os - Xs / 1e3)), Ds.gain.linearRampToValueAtTime(0, os);
                            const ts = [Os];
                            if (null !== ds) {
                              const Ms = ss.createBiquadFilter();
                              Ms.type = "lowpass", Ms.frequency.value = ds, ts.push(Ms)
                            }
                            ts.push(Ds, Ms);
                            for (let bs = 1; bs < ts.length; bs++) ts[bs - 1].connect(ts[bs]);
                            return Os.onended = () => {
                              for (const ss of ts.slice(0, -1)) ss.disconnect();
                              gs()
                            }, Os.start(as), Os.stop(os), Os
                          }

                          function zs(ss, Ms, qs, Ps, as, bs) {
                            if (0 === Ps.length) return bs(), () => {};
                            const zs = Ys * qs.volume * as,
                              Xs = ss.createGain();
                            Xs.connect(Ms);
                            const ds = ss.currentTime + gs,
                              os = new Set;
                            for (const Ys of Ps) {
                              const Ms = Fs(ss, Xs, qs, Ys, ds + Ys.atMs / 1e3, zs * Ys.level, (() => {
                                os.delete(Ms), 0 === os.size && (Xs.disconnect(), bs())
                              }));
                              os.add(Ms)
                            }
                            return () => {
                              const Ms = ss.currentTime;
                              Xs.gain.setTargetAtTime(0, Ms, vs);
                              for (const ss of os) try {
                                ss.stop(Ms + 5 * vs)
                              } catch {}
                            }
                          }

                          function Xs(ss, Ms) {
                            var qs;
                            const Ys = Ps.Howler.ctx,
                              bs = Ps.Howler.masterGain;
                            if (!Ys || !bs || !as.d.get("soundOnFromAd")) return () => {};
                            const gs = Ps.Howler;
                            return null === (qs = gs._autoResume) || void 0 === qs || qs.call(gs), zs(Ys, bs, ss, Ms, as.d.get("soundVolume"), (() => {
                              var ss;
                              null === (ss = gs._autoSuspend) || void 0 === ss || ss.call(gs)
                            }))
                          }
                        }, 6553: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            c: () => gs,
                            d: () => as,
                            e: () => vs,
                            f: () => bs,
                            g: () => Ys
                          });
                          var Ps = qs(6546);
                          const as = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Ys = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            bs = `${Ps.g} lists every page of the Bloxd Code API docs.`;

                          function gs(ss, Ms) {
                            return `${ss.url}${encodeURIComponent(Ms.toWellFormed())}`
                          }

                          function vs(ss) {
                            const Ms = gs(as, ss);
                            return Ms.length <= 3e4 ? {
                              url: Ms,
                              sendsPrompt: !0
                            } : {
                              url: new URL(as.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6575: (ss, Ms, qs) => {
                          qs.r(Ms), qs.d(Ms, {
                            Howl: () => as.Howl,
                            Howler: () => as.Howler,
                            howlerOutput: () => vs,
                            musicOutput: () => Zs,
                            readyAudioContext: () => Us,
                            whenAudioOutput: () => is
                          });
                          var Ps, as = qs(6577),
                            Ys = qs(5257),
                            bs = qs(6018);
                          const gs = as.Howler,
                            vs = gs;

                          function Fs() {
                            var ss, Ms;
                            if (gs.ctx || !gs.usingWebAudio || "undefined" === typeof AudioContext || !(0, bs.g)()) return;
                            const qs = navigator.audioSession;
                            let Ps;
                            "auto" === (null === qs || void 0 === qs ? void 0 : qs.type) && (qs.type = "ambient");
                            try {
                              Ps = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const as = Ps.createGain();
                            as.gain.setValueAtTime(gs._muted ? 0 : null !== (ss = gs._volume) && void 0 !== ss ? ss : 1, Ps.currentTime), as.connect(Ps.destination), gs.ctx = Ps, gs.masterGain = as, null === (Ms = gs._setup) || void 0 === Ms || Ms.call(gs)
                          }
                          gs._mobileUnloaded = !0;
                          const zs = gs.volume.bind(as.Howler);
                          gs.volume = function() {
                            return Fs(), zs(...arguments)
                          };
                          const Xs = gs.mute.bind(as.Howler);
                          gs.mute = ss => (Fs(), Xs(ss));
                          const ds = as.Howl.prototype,
                            os = ds.init;
                          ds.init = function(ss) {
                            return Fs(), os.call(this, ss)
                          };
                          let Bs = [];
                          const Os = gs._setup;

                          function is(ss) {
                            gs.ctx && gs.masterGain ? ss() : Bs.push(ss)
                          }

                          function Ds() {
                            for (; gs._html5AudioPool.length < gs.html5PoolSize;) {
                              const ss = new Audio;
                              ss._unlocked = !0, gs._releaseHtml5Audio(ss)
                            }
                            for (const Ms of gs._howls)
                              if (!Ms._webAudio)
                                for (const qs of Ms._getSoundIds()) {
                                  var ss;
                                  const Ps = null === (ss = Ms._soundById(qs)) || void 0 === ss ? void 0 : ss._node;
                                  Ps && !Ps._unlocked && (Ps._unlocked = !0, Ps.load())
                                }
                          }
                          gs._setup = function() {
                            if (null === Os || void 0 === Os || Os.call(this), gs.ctx && gs.masterGain && Bs.length > 0) {
                              const Ms = Bs;
                              Bs = [];
                              for (const qs of Ms) try {
                                qs()
                              } catch (ss) {
                                console.error("Audio output waiter failed", ss)
                              }
                            }
                          }, (0, bs.g)() && (gs._unlockAudio = () => {
                            const ss = gs.ctx;
                            if (gs._audioUnlocked || !ss) return;
                            gs.autoUnlock = !1;
                            const Ms = ss.createBuffer(1, 1, 22050);
                            gs._scratchBuffer = Ms;
                            const qs = new AbortController;
                            let Ps = "afterPaint";
                            const as = () => {
                                var Ps;
                                if (gs._audioUnlocked) return;
                                null === (Ps = gs._autoResume) || void 0 === Ps || Ps.call(gs);
                                const as = ss.createBufferSource();
                                as.buffer = Ms, as.connect(ss.destination), as.start(0), ss.resume().catch((() => {})), as.onended = () => {
                                  as.disconnect(0), gs._audioUnlocked = !0, qs.abort();
                                  for (const ss of gs._howls) ss._emit("unlock")
                                }
                              },
                              vs = () => {
                                Ds(), as()
                              },
                              Fs = Ms => {
                                if (Ds(), "inTap" === Ps) {
                                  if ("running" === ss.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), as()
                                } else "afterPaint" === Ps && (Ps = "queued", (0, Ys.d)(Ms.timeStamp, (() => {
                                  Ps = "inTap", as()
                                })))
                              };
                            for (const Ys of ["touchstart", "touchend"]) document.addEventListener(Ys, vs, {
                              capture: !0,
                              signal: qs.signal
                            });
                            for (const Ys of bs.b) document.addEventListener(Ys, Fs, {
                              capture: !0,
                              signal: qs.signal
                            })
                          });
                          let ts = 0;
                          const Gs = null === (Ps = gs._autoSuspend) || void 0 === Ps ? void 0 : Ps.bind(as.Howler);

                          function Zs() {
                            Us();
                            const {
                              ctx: ss,
                              masterGain: Ms
                            } = gs;
                            return ss && Ms ? {
                              ctx: ss,
                              destination: Ms,
                              holdAwake: ss => {
                                var Ms, qs;
                                (ts += ss ? 1 : -1, ss) ? null === (Ms = gs._autoResume) || void 0 === Ms || Ms.call(gs): null === (qs = gs._autoSuspend) || void 0 === qs || qs.call(gs)
                              },
                              sleep: () => {
                                var Ms;
                                if (ts > 0 || "suspending" === gs.state || "running" !== ss.state) return;
                                gs._suspendTimer && (clearTimeout(gs._suspendTimer), gs._suspendTimer = null), null === (Ms = gs._autoSuspend) || void 0 === Ms || Ms.call(gs);
                                const qs = gs._suspendTimer;
                                if (null === qs || void 0 === qs) return;
                                clearTimeout(qs), gs._suspendTimer = null, gs.state = "suspending";
                                const Ps = () => {
                                  var ss, Ms;
                                  (gs.state = "suspended", gs._resumeAfterSuspend) && (delete gs._resumeAfterSuspend, null === (ss = gs._autoResume) || void 0 === ss || ss.call(gs), null === (Ms = gs._autoSuspend) || void 0 === Ms || Ms.call(gs))
                                };
                                ss.suspend().then(Ps, Ps)
                              },
                              wake: () => {
                                var Ms;
                                "running" !== ss.state && (null === (Ms = gs._autoResume) || void 0 === Ms || Ms.call(gs), ss.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function Us() {
                            var ss;
                            (gs.volume(), gs.ctx && gs.autoUnlock) && (null === (ss = gs._unlockAudio) || void 0 === ss || ss.call(gs))
                          }
                          Gs && (gs._autoSuspend = () => ts > 0 ? as.Howler : Gs())
                        }, 6467: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            d: () => Ps,
                            h: () => bs,
                            k: () => is,
                            l: () => Os,
                            o: () => gs,
                            q: () => as,
                            r: () => Ys,
                            t: () => Bs,
                            w: () => os,
                            x: () => ds
                          });
                          const Ps = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function as(ss) {
                            try {
                              return decodeURIComponent(ss.slice(1))
                            } catch {
                              return ss.slice(1)
                            }
                          }

                          function Ys(ss) {
                            return ss.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const bs = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Ps.source}`, "g");

                          function gs(ss, Ms) {
                            return 2 === ss.length ? Ms.replace(/^ (.*) $/, "$1") : Ms
                          }

                          function vs(ss) {
                            return "" === ss.trim()
                          }

                          function Fs(ss) {
                            const Ms = [];
                            for (const qs of ss.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Ms.length > 0 && Ms[Ms.length - 1].endsWith("\\") ? Ms[Ms.length - 1] += `|${qs}` : Ms.push(qs);
                            return Ms.map((ss => ss.trim().replaceAll("\\|", "|")))
                          }
                          const zs = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Xs(ss) {
                            const Ms = [],
                              qs = [{
                                indent: -1,
                                items: Ms
                              }];
                            let Ps = null;
                            for (const as of ss) {
                              const ss = as.match(zs);
                              if (!ss) {
                                Ps && (Ps.text += ` ${as.trim()}`);
                                continue
                              }
                              const Ms = ss[1].replace(/\t/g, "  ").length;
                              for (; Ms <= qs[qs.length - 1].indent;) qs.pop();
                              Ps = {
                                text: ss[3].trim(),
                                children: []
                              }, qs[qs.length - 1].items.push(Ps), qs.push({
                                indent: Ms,
                                items: Ps.children
                              })
                            }
                            return Ms
                          }

                          function ds(ss) {
                            const Ms = ss.replace(/\r\n/g, "\n").split("\n"),
                              qs = [];
                            let Ps = 0;
                            for (; Ps < Ms.length;) {
                              const ss = Ms[Ps];
                              if (vs(ss)) {
                                Ps++;
                                continue
                              }
                              const as = ss.match(/^\s*```\s*(\w*)\s*$/);
                              if (as) {
                                const ss = [];
                                for (Ps++; Ps < Ms.length && !/^\s*```\s*$/.test(Ms[Ps]);) ss.push(Ms[Ps]), Ps++;
                                Ps++, qs.push({
                                  kind: "code",
                                  lang: as[1] || "text",
                                  code: ss.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const bs = ss.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (bs) {
                                const ss = bs[2].trim();
                                qs.push({
                                  kind: "heading",
                                  level: bs[1].length,
                                  text: ss,
                                  anchor: Ys(ss)
                                }), Ps++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ss)) {
                                qs.push({
                                  kind: "rule"
                                }), Ps++;
                                continue
                              }
                              if (ss.trim().startsWith("|") && Ps + 1 < Ms.length && /^\s*\|[\s:|-]+\|\s*$/.test(Ms[Ps + 1])) {
                                const as = Fs(ss),
                                  Ys = [];
                                for (Ps += 2; Ps < Ms.length && Ms[Ps].trim().startsWith("|");) Ys.push(Fs(Ms[Ps])), Ps++;
                                qs.push({
                                  kind: "table",
                                  header: as,
                                  rows: Ys
                                });
                                continue
                              }
                              if (ss.startsWith(">")) {
                                const ss = [];
                                for (; Ps < Ms.length && Ms[Ps].startsWith(">");) ss.push(Ms[Ps].replace(/^>\s?/, "")), Ps++;
                                qs.push({
                                  kind: "quote",
                                  blocks: ds(ss.join("\n"))
                                });
                                continue
                              }
                              if (zs.test(ss)) {
                                const as = [],
                                  Ys = /^\s*\d+\./.test(ss);
                                for (; Ps < Ms.length && !vs(Ms[Ps]) && (zs.test(Ms[Ps]) || /^\s+\S/.test(Ms[Ps]));) as.push(Ms[Ps]), Ps++;
                                qs.push({
                                  kind: "list",
                                  ordered: Ys,
                                  items: Xs(as)
                                });
                                continue
                              }
                              const gs = [];
                              for (; Ps < Ms.length && !vs(Ms[Ps]) && !/^\s*```/.test(Ms[Ps]) && !/^#{1,6}\s/.test(Ms[Ps]) && !Ms[Ps].startsWith(">") && !zs.test(Ms[Ps]) && (!Ms[Ps].trim().startsWith("|") || 0 !== gs.length);) gs.push(Ms[Ps].trim()), Ps++;
                              0 === gs.length && (gs.push(Ms[Ps].trim()), Ps++), qs.push({
                                kind: "paragraph",
                                text: gs.join(" ")
                              })
                            }
                            return qs
                          }

                          function os(ss) {
                            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const qs = ds(ss);
                            let Ps = "";
                            const as = [],
                              Ys = [],
                              bs = new Map;
                            for (const Fs of qs) {
                              if ("heading" === Fs.kind) {
                                var gs;
                                const ss = (null !== (gs = bs.get(Fs.anchor)) && void 0 !== gs ? gs : 0) + 1;
                                bs.set(Fs.anchor, ss), ss > 1 && (Fs.anchor = `${Fs.anchor}-${ss}`)
                              }
                              if ("heading" === Fs.kind && 1 === Fs.level && !Ps) {
                                Ps = Fs.text;
                                continue
                              }
                              if ("heading" === Fs.kind && Fs.level <= Ms) {
                                Ys.push({
                                  heading: Fs,
                                  blocks: []
                                });
                                continue
                              }
                              const ss = Ys.at(-1);
                              ss ? ss.blocks.push(Fs) : as.push(Fs)
                            }
                            const vs = ss => {
                              for (;
                                "rule" === (null === (Ms = ss.at(-1)) || void 0 === Ms ? void 0 : Ms.kind);) {
                                var Ms;
                                ss.pop()
                              }
                            };
                            vs(as);
                            for (const Fs of Ys) vs(Fs.blocks);
                            return {
                              title: Ps,
                              intro: as,
                              sections: Ys
                            }
                          }

                          function Bs(ss) {
                            return [{
                              heading: null,
                              blocks: ss.intro
                            }, ...ss.sections.map((ss => ({
                              heading: ss.heading,
                              blocks: ss.blocks
                            })))]
                          }

                          function Os(ss) {
                            return ss.flatMap((ss => "code" === ss.kind ? [ss] : "quote" === ss.kind ? Os(ss.blocks) : []))
                          }

                          function is(ss) {
                            switch (ss.kind) {
                              case "heading":
                              case "paragraph":
                                return ss.text;
                              case "code":
                                return ss.code;
                              case "table":
                                return [ss.header, ...ss.rows].map((ss => ss.join(" "))).join(" ");
                              case "list": {
                                const Ms = ss => ss.map((ss => `${ss.text} ${Ms(ss.children)}`)).join(" ");
                                return Ms(ss.items)
                              }
                              case "quote":
                                return ss.blocks.map(is).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6546: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            c: () => as,
                            d: () => vs,
                            e: () => Ys,
                            g: () => bs,
                            i: () => gs,
                            k: () => is,
                            l: () => zs,
                            m: () => Xs,
                            q: () => Os,
                            s: () => os
                          });
                          var Ps = qs(791);
                          const as = 24e3,
                            Ys = "/docs/llms.txt",
                            bs = `${Ps.b}${Ys}`,
                            gs = "/llms.txt",
                            vs = "/docs/llms-full.txt";

                          function Fs(ss) {
                            return ss || "index"
                          }

                          function zs(ss) {
                            return `/docs/${Fs(ss)}.md`
                          }

                          function Xs(ss, Ms) {
                            return `/docs/${Fs(ss)}/${Ms+1}.md`
                          }
                          const ds = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function os(ss) {
                            const Ms = ds.exec(ss);
                            return null === Ms ? null : {
                              name: Ms[1],
                              part: void 0 === Ms[2] ? null : Number(Ms[2])
                            }
                          }
                          const Bs = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function Os(ss) {
                            const Ms = Bs.exec(ss);
                            if (null === Ms) return null;
                            const [, qs = "", Ps] = Ms;
                            return void 0 === Ps ? zs(qs) : Xs(qs, Number(Ps) - 1)
                          }

                          function is(ss) {
                            return `/docsHtml/${Fs(ss)}.html`
                          }
                        }, 6581: (ss, Ms, qs) => {
                          function Ps(ss) {
                            return {
                              notAfter: ss
                            }
                          }
                          qs.d(Ms, {
                            e: () => vs,
                            h: () => Fs,
                            j: () => gs,
                            k: () => Ps,
                            l: () => as,
                            n: () => Ys,
                            o: () => bs,
                            r: () => zs,
                            s: () => Xs
                          });
                          const as = Ps("\\w$."),
                            Ys = Ps("\\w.,");

                          function bs(ss) {
                            return Ms => vs(Ms, ss)
                          }

                          function gs(ss) {
                            return Ms => !ss.test(Ms.input.slice(0, Ms.index))
                          }

                          function vs(ss, Ms) {
                            return ss.index > 0 && new RegExp(`[${Ms}]`).test(ss.input[ss.index - 1])
                          }

                          function Fs(ss, Ms, qs) {
                            return function(ss) {
                              return void 0 !== ss && "function" !== typeof ss
                            }(qs) ? function(ss, Ms, qs) {
                              const Ps = Ms.flags.replace(/[gy]/g, ""),
                                as = new RegExp(`[^${qs}](?:${Ms.source})`, `${Ps}g`),
                                Ys = [],
                                bs = qs => {
                                  const Ps = qs.index + qs[0].length;
                                  return ("" === qs[0] ? ds(ss, Ms, Ps) : Ps) - 1
                                },
                                gs = new RegExp(`(?:${Ms.source})`, `${Ps}y`).exec(ss);
                              if (gs) {
                                if (Ys.push(gs), !Ms.global) return Ys;
                                as.lastIndex = bs(gs)
                              }
                              for (let vs = as.exec(ss); vs; vs = as.exec(ss)) {
                                const qs = ds(ss, Ms, vs.index) - vs.index;
                                if (vs[0] = vs[0].slice(qs), vs.index += qs, Ys.push(vs), !Ms.global) break;
                                as.lastIndex = bs(vs)
                              }
                              return Ys
                            }(ss, Ms, qs.notAfter) : function(ss, Ms, qs) {
                              const Ps = new RegExp(Ms.source, `${Ms.flags.replace(/[gy]/g,"")}g`),
                                as = [];
                              for (let Ys = Ps.exec(ss); Ys; Ys = Ps.exec(ss))
                                if (!qs || qs(Ys)) {
                                  if (as.push(Ys), !Ms.global) break;
                                  "" === Ys[0] && (Ps.lastIndex = ds(ss, Ms, Ps.lastIndex))
                                } else Ps.lastIndex = ds(ss, Ms, Ys.index);
                              return as
                            }(ss, Ms, qs)
                          }

                          function zs(ss, Ms, qs, Ps) {
                            let as = "",
                              Ys = 0;
                            for (const bs of Fs(ss, Ms, qs)) as += ss.slice(Ys, bs.index) + Ps(bs), Ys = bs.index + bs[0].length;
                            return as + ss.slice(Ys)
                          }

                          function Xs(ss, Ms, qs) {
                            const Ps = [];
                            let as = 0;
                            for (const Ys of Fs(ss, Ms, qs)) Ps.push(ss.slice(as, Ys.index)), as = Ys.index + Ys[0].length;
                            return [...Ps, ss.slice(as)]
                          }

                          function ds(ss, Ms, qs) {
                            var Ps;
                            return qs + (Ms.unicode && (null !== (Ps = ss.codePointAt(qs)) && void 0 !== Ps ? Ps : 0) > 65535 ? 2 : 1)
                          }
                        }, 6570: (ss, Ms, qs) => {
                          qs.d(Ms, {
                            e: () => as,
                            g: () => Ps,
                            j: () => Ys,
                            m: () => vs,
                            q: () => bs
                          });
                          const Ps = ["sine", "triangle", "square", "sawtooth"],
                            as = 55,
                            Ys = {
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

                          function bs(ss) {
                            return "string" !== typeof ss ? ss : Object.hasOwn(Ys, ss) ? Ys[ss] : null
                          }

                          function gs(ss, Ms, qs) {
                            return Math.min(qs, Math.max(Ms, ss))
                          }

                          function vs(ss) {
                            const Ms = gs(ss.durationMs, 10, 500),
                              qs = gs(ss.attackMs, 0, Ms),
                              {
                                intonation: as
                              } = ss;
                            return {
                              waveform: Ps.includes(ss.waveform) ? ss.waveform : "sine",
                              pitchHz: gs(ss.pitchHz, 20, 4e3),
                              glideSemitones: gs(ss.glideSemitones, -24, 24),
                              durationMs: Ms,
                              attackMs: qs,
                              releaseMs: gs(ss.releaseMs, 0, Ms - qs),
                              lowpassHz: null === ss.lowpassHz ? null : gs(ss.lowpassHz, 20, 2e4),
                              volume: gs(ss.volume, 0, 2),
                              intonation: {
                                variationSemitones: gs(as.variationSemitones, 0, 6),
                                declineSemitones: gs(as.declineSemitones, 0, 12),
                                questionRiseSemitones: gs(as.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: gs(as.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: gs(ss.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const ss in modules) Object.freeze(modules[ss]);