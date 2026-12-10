export const id = 107;
export const ids = [107, 123];
export const modules = {
    7107: (ss, ws, Gs) => {
      Gs.d(ws, {
        d: () => Qs,
        g: () => Ms
      });
      var us = Gs(1294),
        ns = Gs.n(us),
        cs = Gs(67),
        Es = Gs(1389),
        Ks = Gs(7115),
        bs = Gs(2277),
        os = Gs(3882),
        Zs = Gs(7121),
        Us = Gs(1481);
      const Ps = new WeakMap;
      let xs = 0;

      function qs(ss) {
        let ws = Ps.get(ss);
        return void 0 === ws && (ws = xs++, Ps.set(ss, ws)), ws
      }

      function ks(ss) {
        let {
          piece: ws
        } = ss;
        return "space" === ws.kind ? (0, Us.jsx)(Us.Fragment, {
          children: ws.text
        }) : (0, Us.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${ws.delayMs}ms`
          },
          children: (0, Us.jsx)(Ks.d, {
            text: "icon" === ws.kind ? `[[${ws.icon}]]` : ws.text
          })
        })
      }

      function Qs(ss) {
        let {
          display: ws
        } = ss;
        const {
          selectedLanguage: Gs
        } = (0, Es.B)(), us = (0, cs.useMemo)((() => (0, Zs.e)((0, Zs.h)(ws).plan.pieces)), [ws, Gs.code]);
        return (0, Us.jsxs)("div", {
          className: ns()("Dialogue", {
            DialogueAnimateIn: !1 !== ws.animateIn
          }),
          children: [ws.speakerName && (0, Us.jsx)(bs.b, {
            text: ws.speakerName,
            className: "DialogueSpeaker"
          }), (0, Us.jsx)("p", {
            className: "DialogueLine",
            children: us.map(((ss, ws) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, Us.jsx)("span", {
              className: "DialogueGlue",
              children: ss.map(((ss, ws) => (0, Us.jsx)(ks, {
                piece: ss
              }, ws)))
            }, ws)))
          })]
        })
      }
      const Ms = (0, cs.memo)((function() {
        const ss = (0, os.i)("dialogue");
        return (0, Us.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: ss && (0, Us.jsx)(Qs, {
            display: ss
          }, qs(ss))
        })
      }))
    },
    6987: (ss, ws, Gs) => {
        Gs.r(ws), Gs.d(ws, {
          default: () => nE
        });
        var us = Gs(67),
          ns = Gs(1294),
          cs = Gs.n(ns),
          Es = Gs(1822),
          Ks = Gs(1826),
          bs = Gs(22),
          os = Gs(81),
          Zs = Gs(6991),
          Us = Gs(7e3),
          Ps = Gs(7002),
          xs = Gs(4814),
          qs = Gs(1481);
        const ks = "/textures/docs/icons";

        function Qs(ss) {
          let {
            name: ws,
            isTinted: Gs,
            className: us,
            style: ns
          } = ss;
          const Es = `${ks}/${ws}.png`;
          return Gs ? (0, qs.jsxs)("span", {
            className: cs()("DocsPixelIcon", "Tinted", us),
            "aria-hidden": "true",
            style: ns,
            children: [(0, qs.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Es}")`,
                WebkitMaskImage: `url("${Es}")`
              }
            }), (0, qs.jsx)("img", {
              src: Es,
              alt: ""
            })]
          }) : (0, qs.jsx)("img", {
            className: cs()("DocsPixelIcon", us),
            src: Es,
            alt: "",
            "aria-hidden": "true",
            style: ns
          })
        }
        const Ms = 1500;

        function ls() {
          const [ss, ws] = (0, us.useState)(null);
          (0, us.useEffect)((() => {
            if (null === ss) return;
            const Gs = setTimeout((() => {
              ws(null)
            }), Ms);
            return () => {
              clearTimeout(Gs)
            }
          }), [ss]);
          return [ss, ss => {
            (0, xs.f)(ss).then((() => {
              ws({
                text: ss,
                failed: !1
              })
            }), (Gs => {
              console.error("Could not copy to the clipboard", Gs), ws({
                text: ss,
                failed: !0
              })
            }))
          }]
        }

        function Cs(ss) {
          let {
            text: ws,
            label: Gs,
            className: us
          } = ss;
          const [ns, Es] = ls(), Ks = !1 === (null === ns || void 0 === ns ? void 0 : ns.failed);
          return (0, qs.jsxs)("button", {
            type: "button",
            className: cs()("DocsCopyButton", us, {
              Copied: Ks
            }),
            title: "Copy to clipboard",
            "aria-label": Gs ? void 0 : `Copy ${ws}`,
            onClick: ss => {
              ss.stopPropagation(), Es(ws)
            },
            children: [(0, qs.jsx)(Qs, {
              name: Ks ? "check" : "copy"
            }), Gs && (0, qs.jsx)("span", {
              children: Ks ? "Copied" : null !== ns && void 0 !== ns && ns.failed ? "Copy failed" : Gs
            })]
          })
        }
        Zs.d.registerLanguage("javascript", Us.e), Zs.d.registerLanguage("typescript", Ps.d);
        const ms = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          gs = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          rs = 24;

        function Ds(ss) {
          let {
            code: ws,
            lang: Gs,
            compact: ns = !1
          } = ss;
          const Es = (0, us.useMemo)((() => function(ss, ws) {
              const Gs = ms[ws];
              return Gs ? Zs.d.highlight(ss, {
                language: Gs
              }).value : ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(ws, Gs)), [ws, Gs]),
            Ks = ws.split("\n").length,
            bs = !ns && Ks > rs + 6,
            [os, Us] = (0, us.useState)(!1),
            Ps = ms[Gs];
          return (0, qs.jsxs)("div", {
            className: cs()("DocsCodeBlock", {
              Compact: ns,
              Collapsed: bs && !os
            }),
            children: [!ns && (0, qs.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, qs.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Ps ? gs[Ps] : "Text"
              }), (0, qs.jsx)(Cs, {
                text: ws,
                label: "Copy"
              })]
            }), (0, qs.jsx)("pre", {
              children: (0, qs.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Es
                }
              })
            }), bs && (0, qs.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": os,
              onClick: () => {
                Us(!os)
              },
              children: [(0, qs.jsx)(Qs, {
                name: os ? "chevron-up" : "chevron-down"
              }), os ? "Show less" : `Show all ${Ks} lines`]
            })]
          })
        }
        var ys = Gs(7030);
        var Fs = Gs(7005);
        const zs = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Os(ss) {
          const ws = new Map;
          let Gs, us = [],
            ns = !1;
          const cs = () => {
            Gs && ws.set(Gs.name, Gs.lines.join("\n").trimEnd())
          };
          for (const Es of ss.split("\n")) {
            const ss = Es.match(zs);
            ns || Es.startsWith("/*") ? (ns || (cs(), Gs = void 0), us.push(Es), ns = !Es.includes("*/")) : ss ? (cs(), Gs = {
              name: ss[1],
              lines: [...us, Es]
            }, us = []) : Gs && (Es.startsWith(" ") || Es.startsWith("\t") || /^[}\])|]/.test(Es)) ? Gs.lines.push(Es) : Gs && "" !== Es.trim() && (cs(), Gs = void 0)
          }
          return cs(), ws
        }

        function Is(ss) {
          return "methods" === ss || "callbacks" === ss || "settings" === ss
        }
        const es = {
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
              setterSnippet: (ss, ws) => `api.setClientOption(playerId, "${ss}", ${ws})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ss, ws) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ss}", ${ws})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ss, ws) => `api.setMobSetting(mobId, "${ss}", ${ws})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ss, ws) => `api.setVehicleSetting(vehicleId, "${ss}", ${ws})`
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
          Bs = {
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

        function Hs(ss) {
          return ss.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Ts(ss) {
          let ws = !1;
          return ss.split("\n").map((ss => (ss.startsWith("```") && (ws = !ws), !ws && /^#{3,} /.test(ss) ? ss.slice(1) : ss))).join("\n")
        }

        function hs(ss) {
          return "readme" === ss ? "getting-started" : Hs(ss)
        }
        const Ss = "## Glossary of Referenced Types";
        const ts = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Fs.d.flatMap((ss => {
            const ws = {
              id: ss.id,
              slug: hs(ss.id),
              title: ss.title,
              markdown: ss.content,
              ...es[ss.id]
            };
            if ("readme" === ss.id) return function(ss) {
              const ws = ss.markdown.indexOf(Ss),
                Gs = ss.markdown.indexOf("\n```", ws),
                us = ss.markdown.indexOf("\n```", Gs + 1);
              if (-1 === ws || -1 === Gs || -1 === us) throw new Error(`Getting started has no "${Ss}" section with a code block`);
              const ns = ss.markdown.slice(ws + 31, Gs).trim(),
                cs = [...Os(ss.markdown.slice(ss.markdown.indexOf("\n", Gs + 1) + 1, us))].map((ss => {
                  let [ws, Gs] = ss;
                  return `## ${ws}\n\n\`\`\`ts\n${Gs}\n\`\`\`\n`
                })),
                Es = ss.markdown.slice(ss.markdown.indexOf("\n", us + 1) + 1);
              return [{
                ...ss,
                markdown: `${ss.markdown.slice(0,ws)}${Es}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${ns}\n\n${cs.join("\n")}`
              }]
            }(ws);
            if ("howTo" === ss.id) {
              const {
                parent: ss,
                guides: Gs
              } = function(ss) {
                const [ws, ...Gs] = ss.markdown.split(/^(?=## )/m), us = [ws], ns = [];
                for (const Es of Gs) {
                  var cs;
                  const ws = Es.indexOf("\n"),
                    Gs = Es.slice(3, ws).trim(),
                    Ks = Es.slice(ws + 1);
                  if (!Ks.includes("```")) {
                    us.push(Es);
                    continue
                  }
                  const bs = null !== (cs = Bs[Gs]) && void 0 !== cs ? cs : {
                    icon: "lightbulb",
                    summary: `How to use ${Gs.toLowerCase()} in World Code.`
                  };
                  ns.push({
                    id: `${ss.id}${Gs.split(/[^A-Za-z0-9]+/).map((ss=>ss.charAt(0).toUpperCase()+ss.slice(1))).join("")}`,
                    slug: `${ss.slug}-${Hs(Gs)}`,
                    title: Gs,
                    layout: "article",
                    sourceAnchor: (0, ys.s)(Gs),
                    markdown: `# ${Gs}\n\n${Ts(Ks)}`,
                    ...bs
                  })
                }
                return {
                  parent: {
                    ...ss,
                    markdown: us.join(""),
                    childPageIds: ns.map((ss => ss.id))
                  },
                  guides: ns
                }
              }(ws);
              return [ss, ...Gs]
            }
            return [ws]
          }))],
          Rs = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...ts.filter((ss => void 0 !== ss.sourceAnchor)).map((ss => ss.id))]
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

        function Ws(ss) {
          return ts.find((ws => ws.id === ss))
        }
        const Vs = new Map;

        function Ls(ss) {
          let ws = Vs.get(ss.id);
          return ws || (ws = (0, ys.x)(ss.markdown, "changelog" === ss.layout ? 3 : 2), Vs.set(ss.id, ws)), ws
        }

        function ps(ss, ws) {
          return Ls(ss).sections.some((ss => ss.heading.anchor === ws || ss.blocks.some((ss => "heading" === ss.kind && ss.anchor === ws))))
        }

        function vs(ss) {
          const [ws, ...Gs] = ss.replace(/^#/, "").split("-"), us = ts.find((ss => ss.id === ws));
          if (!us) return null;
          const ns = Gs.length > 0 ? (0, ys.s)(Gs.join("-")) : "";
          for (const Es of null !== (cs = us.childPageIds) && void 0 !== cs ? cs : []) {
            var cs;
            const ss = Ws(Es);
            if (ss.sourceAnchor === ns) return {
              page: ss,
              anchor: ""
            };
            if (ps(ss, ns)) return {
              page: ss,
              anchor: ns
            }
          }
          return {
            page: us,
            anchor: ns
          }
        }
        const Ys = {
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

        function as(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const us = ws.slug ? `${ss}/${ws.slug}` : ss;
          return Gs ? `${us}#${Gs}` : us
        }
        var fs = Gs(7039);
        const Ns = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Xs = new Set(["GameApi", "Console", "_TypeOf"]),
          As = 4;

        function ds(ss) {
          let ws = ss.length;
          for (; ws > 0 && "" === ss[ws - 1].trim();) ws--;
          return ss.slice(0, ws)
        }

        function is(ss) {
          var ws;
          const Gs = ds(ss);
          if (null === (ws = Gs.at(-1)) || void 0 === ws || !ws.trimEnd().endsWith("*/")) return {
            lines: Gs,
            doc: ""
          };
          const us = Gs.findLastIndex((ss => ss.startsWith("/**")));
          return -1 === us ? {
            lines: Gs,
            doc: ""
          } : {
            lines: ds(Gs.slice(0, us)),
            doc: Gs.slice(us).join("\n")
          }
        }

        function sw(ss) {
          var ws;
          const Gs = ss.split("\n"),
            us = Gs.flatMap(((ss, ws) => Ns.test(ss) ? [ws] : []));
          let ns = is(Gs.slice(0, null !== (ws = us[0]) && void 0 !== ws ? ws : Gs.length)).doc;
          return us.map(((ss, ws) => {
            var cs;
            const Es = is(Gs.slice(ss, null !== (cs = us[ws + 1]) && void 0 !== cs ? cs : Gs.length)),
              Ks = {
                name: Gs[ss].match(Ns)[1],
                doc: ns,
                lines: Es.lines
              };
            return ns = Es.doc, Ks
          }))
        }

        function ww(ss) {
          var ws;
          const Gs = ss.match(/^readonly \[([\s\S]*)\]$/);
          return Gs ? null !== (ws = Gs[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== ws ? ws : [] : null
        }

        function Gw(ss) {
          if (!ss.startsWith("{") || !ss.endsWith("}")) return null;
          const ws = {
              keys: [],
              values: []
            },
            Gs = ss => {
              const Gs = ss.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Gs && (ws.keys.push(Gs[1].startsWith('"') ? Gs[1] : `"${Gs[1]}"`), ws.values.push(Gs[2].trim()))
            };
          let us = 0,
            ns = "";
          for (const cs of ss.slice(1, -1)) "{[(".includes(cs) ? us++ : "}])".includes(cs) && us--, ";" === cs && 0 === us ? (Gs(ns), ns = "") : ns += cs;
          return Gs(ns), ws
        }

        function uw(ss) {
          return ss.length > As ? `\n\t| ${ss.join("\n\t| ")}` : ss.join(" | ")
        }

        function nw(ss, ws) {
          const Gs = function(ss, ws) {
            return ss.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ss, Gs) => {
              var us;
              const ns = null === (us = ws.get(Gs)) || void 0 === us ? void 0 : us.object;
              return ns ? uw(ns.values) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ss, Gs) => {
              var us, ns;
              const cs = null === (us = ws.get(Gs)) || void 0 === us || null === (ns = us.object) || void 0 === ns ? void 0 : ns.values.map(ww);
              return null !== cs && void 0 !== cs && cs.every((ss => null !== ss)) ? uw([...new Set(cs.flat())]) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ss, Gs) => {
              var us;
              const ns = null === (us = ws.get(Gs)) || void 0 === us ? void 0 : us.members;
              return ns ? uw(ns) : ss
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ss, Gs) => {
              var us;
              const ns = null === (us = ws.get(Gs)) || void 0 === us ? void 0 : us.object;
              return ns ? uw(ns.keys) : ss
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ss, Gs) => {
              var us, ns;
              return null !== (us = null === (ns = ws.get(Gs)) || void 0 === ns ? void 0 : ns.text) && void 0 !== us ? us : ss
            }))
          }(ss.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), ws);
          return [ss.doc, Gs].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Ew(ss) {
          const ws = sw(ss),
            Gs = function(ss) {
              const ws = new Map,
                Gs = ss.find((ss => "_TypeOf" === ss.name));
              let us = null;
              const ns = () => {
                if (us) {
                  const ss = us.lines.join("\n");
                  ws.set(us.name, {
                    text: ss,
                    members: ww(ss),
                    object: Gw(ss)
                  })
                }
              };
              for (const cs of Gs.lines.slice(1, -1)) {
                const ss = cs.match(/^\t([\w$]+): (.+)$/);
                ss ? (ns(), us = {
                  name: ss[1],
                  lines: [ss[2]]
                }) : us && us.lines.push(cs.replace(/^\t/, ""))
              }
              return ns(), ws
            }(ws),
            us = new Map;
          for (const ns of ws) Xs.has(ns.name) || us.has(ns.name) || us.set(ns.name, nw(ns, Gs));
          return us
        }
        let Jw, Kw, jw;

        function bw() {
          return Kw ??= function(ss) {
            const ws = sw(ss).find((ss => "GameApi" === ss.name)),
              Gs = new Map,
              us = ws.lines;
            for (let cs = 0; cs < us.length; cs++) {
              var ns;
              if (!us[cs].trimStart().startsWith("/**")) continue;
              const ss = cs;
              for (; cs < us.length && !us[cs].includes("*/");) cs++;
              const ws = null === (ns = us[cs + 1]) || void 0 === ns ? void 0 : ns.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!ws) continue;
              let Es = null;
              const Ks = [];
              let bs = "description",
                os = !1;
              for (const Gs of us.slice(ss, cs + 1).join("\n").split("\n").map((ss => ss.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ss = Gs.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ss ? (Es = ss[1].trim(), bs = "deprecation") : Gs.startsWith("@") ? (bs = "otherTag", os = !0) : "" === Gs.trim() ? os || (bs = "description", Ks.push(Gs)) : "deprecation" !== bs || /^[A-Z]/.test(Gs.trim()) ? "otherTag" !== bs && (bs = "description", Ks.push(Gs)) : Es = `${Es} ${Gs.trim()}`.trim()
              }
              Gs.set(ws[1], {
                deprecation: Es,
                description: Ks.join("\n").trim()
              })
            }
            return Gs
          }(fs.default), Kw
        }

        function ow() {
          if (!jw) {
            jw = new Map;
            for (const ss of ts) {
              const ws = (0, ys.w)(Ls(ss)).flatMap((ss => ss.blocks));
              for (const ss of (0, ys.l)(ws))
                if ("ts" === ss.lang || "typescript" === ss.lang)
                  for (const [ws, Gs] of Os(ss.code)) jw.set(ws, Gs)
            }
            for (const [ss, ws] of(Jw ??= Ew(fs.default), Jw)) jw.has(ss) || jw.set(ss, ws)
          }
          return jw
        }
        const Zw = {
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
        let Uw;

        function Pw() {
          if (!Uw) {
            Uw = new Map;
            for (const ss of ts)
              if (Is(ss.layout))
                for (const ws of Ls(ss).sections) Uw.has(ws.heading.text) || Uw.set(ws.heading.text, {
                  pageId: ss.id,
                  anchor: ws.heading.anchor
                })
          }
          return Uw
        }

        function xw(ss) {
          const ws = ss.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return ws ? Pw().get(ws[1]) : void 0
        }
        var qw = Gs(1477);
        const kw = (0, us.createContext)("/docs"),
          Qw = (0, us.createContext)(null),
          Mw = (0, us.createContext)(!1),
          lw = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Cw(ss) {
          const ws = ss.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return ws ? ws[1] : null
        }

        function mw(ss) {
          let {
            colour: ws
          } = ss;
          return (0, qs.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: ws
            },
            "aria-hidden": "true"
          })
        }

        function gw(ss) {
          const ws = [];
          let Gs = 0;
          for (const us of ss.matchAll(lw)) ws.push(ss.slice(Gs, us.index), (0, qs.jsx)(mw, {
            colour: us[0]
          }), us[0]), Gs = us.index + us[0].length;
          return ws.push(ss.slice(Gs)), ws
        }

        function rw(ss) {
          let {
            href: ws,
            children: Gs
          } = ss;
          const ns = (0, us.useContext)(kw);
          if (ws.startsWith("#")) {
            const ss = vs(ws);
            if (ss) return (0, qs.jsx)(Es.e, {
              to: as(ns, ss.page, ss.anchor),
              children: (0, qs.jsx)(Mw.Provider, {
                value: !0,
                children: Gs
              })
            })
          }
          return (0, qs.jsx)("a", {
            href: ws,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, qs.jsx)(Mw.Provider, {
              value: !0,
              children: Gs
            })
          })
        }

        function Dw(ss) {
          let {
            code: ws
          } = ss;
          const Gs = (0, us.useContext)(kw);
          if ((0, us.useContext)(Mw)) return (0, qs.jsx)("code", {
            className: "DocsInlineCode",
            children: ws
          });
          if (ow().has(ws)) return (0, qs.jsx)(Ow, {
            type: ws
          });
          const ns = xw(ws);
          if (ns) return (0, qs.jsx)(Es.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: as(Gs, Ws(ns.pageId), ns.anchor),
            children: ws
          });
          const cs = Cw(ws);
          return (0, qs.jsxs)("code", {
            className: "DocsInlineCode",
            children: [cs && (0, qs.jsx)(mw, {
              colour: cs
            }), ws]
          })
        }

        function yw(ss) {
          let {
            text: ws
          } = ss;
          const Gs = [];
          let ns = 0;
          for (const us of ws.matchAll(ys.d)) {
            us.index > ns && Gs.push(...gw(ws.slice(ns, us.index)));
            const [, ss, cs, Es, Ks, bs] = us;
            ss ? Gs.push((0, qs.jsx)(Dw, {
              code: (0, ys.n)(ss, cs)
            })) : Es ? Gs.push((0, qs.jsx)("strong", {
              children: (0, qs.jsx)(yw, {
                text: Es
              })
            })) : Gs.push((0, qs.jsx)(rw, {
              href: bs,
              children: (0, qs.jsx)(yw, {
                text: Ks
              })
            })), ns = us.index + us[0].length
          }
          return ns < ws.length && Gs.push(...gw(ws.slice(ns))), (0, qs.jsx)(qs.Fragment, {
            children: Gs.map(((ss, ws) => (0, qs.jsx)(us.Fragment, {
              children: ss
            }, ws)))
          })
        }
        const Fw = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          zw = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Ow(ss) {
          let {
            type: ws
          } = ss;
          const Gs = ow(),
            ns = [];
          for (const us of ws.trim().matchAll(Fw)) {
            const [ss, ws, cs, Es, Ks] = us;
            ws ? ns.push((0, qs.jsx)("span", {
              className: "DocsTypeString",
              children: ss
            })) : cs && Gs.has(cs) ? ns.push((0, qs.jsx)(Hw, {
              name: cs,
              definition: Gs.get(cs)
            })) : cs ? ns.push((0, qs.jsx)("span", {
              className: zw.has(cs) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ss
            })) : Es ? ns.push((0, qs.jsx)("span", {
              className: "DocsTypeNumber",
              children: ss
            })) : Ks ? ns.push(" ") : ns.push((0, qs.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ss
            }))
          }
          return (0, qs.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: ns.map(((ss, ws) => (0, qs.jsx)(us.Fragment, {
              children: ss
            }, ws)))
          })
        }
        const Iw = 480,
          ew = 6;
        let Bw = 0;

        function Hw(ss) {
          let {
            name: ws,
            definition: Gs
          } = ss;
          const ns = (0, us.useContext)(kw),
            cs = Zw[ws],
            Ks = (0, us.useRef)(null),
            bs = (0, us.useRef)(null),
            Zs = (0, us.useRef)(null),
            [Us, Ps] = (0, us.useState)(!1),
            [xs, ks] = (0, us.useState)(null),
            Ms = (0, us.useRef)(),
            ls = (0, us.useContext)(Qw),
            [Cs] = (0, us.useState)((() => "DocsTypePopover-" + Bw++)),
            ms = () => {
              clearTimeout(Ms.current), Ps(!0)
            },
            gs = () => {
              clearTimeout(Ms.current), Ms.current = setTimeout((() => {
                Ps(!1)
              }), 120)
            };
          return (0, us.useEffect)((() => {
            if (!Us) return;
            const ss = ss => {
              if ("Escape" === ss.key) {
                var ws, Gs;
                if (null !== (ws = bs.current) && void 0 !== ws && ws.contains(document.activeElement)) null === (Gs = Ks.current) || void 0 === Gs || Gs.focus();
                Ps(!1)
              }
            };
            return document.addEventListener("keydown", ss), () => {
              document.removeEventListener("keydown", ss)
            }
          }), [Us]), (0, us.useEffect)((() => () => {
            clearTimeout(Ms.current)
          }), []), (0, us.useLayoutEffect)((() => {
            if (!Us || !Ks.current || !bs.current) return void ks(null);
            const ss = Ks.current.getBoundingClientRect(),
              ws = bs.current.offsetHeight,
              Gs = Math.min(Iw, window.innerWidth - 32),
              us = Math.min(Math.max(16, ss.left), window.innerWidth - Gs - 16),
              ns = ss.bottom + ew + ws < window.innerHeight;
            ks({
              left: us,
              top: ns ? ss.bottom + ew : Math.max(16, ss.top - ew - ws)
            })
          }), [Us]), (0, qs.jsxs)(qs.Fragment, {
            children: [(0, qs.jsx)("button", {
              type: "button",
              ref: Ks,
              className: "DocsTypeLink",
              "aria-expanded": Us,
              "aria-describedby": Us ? Cs : void 0,
              onMouseEnter: ms,
              onMouseLeave: gs,
              onFocus: ms,
              onBlur: gs,
              onKeyDown: ss => {
                "Tab" === ss.key && !ss.shiftKey && Zs.current && (ss.preventDefault(), Zs.current.focus())
              },
              onClick: ms,
              children: ws
            }), Us && (0, os.createPortal)((0, qs.jsxs)("span", {
              ref: bs,
              id: Cs,
              className: "DocsTypePopover",
              role: "tooltip",
              style: xs ? {
                left: xs.left,
                top: xs.top,
                maxWidth: Iw
              } : {
                visibility: "hidden"
              },
              onMouseEnter: ms,
              onMouseLeave: gs,
              onFocus: ms,
              onBlur: gs,
              children: [(0, qs.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, qs.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: ws
                }), cs && (0, qs.jsxs)(Es.e, {
                  ref: Zs,
                  className: "DocsTypePopoverLink",
                  to: as(ns, Ws(cs)),
                  onClick: () => {
                    Ps(!1)
                  },
                  onKeyDown: ss => {
                    if ("Tab" === ss.key) {
                      var ws;
                      if (ss.preventDefault(), ss.shiftKey || !Ks.current || ! function(ss, ws) {
                          const Gs = [...document.querySelectorAll(qw.e)],
                            us = Gs.slice(Gs.indexOf(ss) + 1).find((ss => ss.getClientRects().length > 0 && !(null !== ws && void 0 !== ws && ws.contains(ss))));
                          return null === us || void 0 === us || us.focus(), void 0 !== us
                        }(Ks.current, bs.current)) null === (ws = Ks.current) || void 0 === ws || ws.focus();
                      ss.shiftKey || Ps(!1)
                    }
                  },
                  children: [Ws(cs).title, (0, qs.jsx)(Qs, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, qs.jsx)(Ds, {
                lang: "ts",
                code: Gs,
                compact: !0
              })]
            }), null !== ls && void 0 !== ls ? ls : document.body)]
          })
        }
        var Tw = Gs(838),
          hw = Gs(7047),
          Sw = Gs(7050),
          tw = Gs(7055);
        const Rw = {
          progressBar: {
            Bn: 30,
            Hn: .075,
            Tn: 5,
            hn: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Sn: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Rn: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Wn: !0,
            scale: 3,
            rotation: 15,
            Vn: !1
          },
          gravityBar: {
            Bn: 30,
            pn: .25,
            vn: 3,
            Yn: .8,
            gravity: 1,
            fn: 1.5,
            Nn: 8,
            Xn: 4,
            hn: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            sc: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Gc: 5,
            uc: 1200,
            nc: .15,
            Ec: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Ww = Gs(405),
          Vw = Gs(2289);

        function Lw(ss) {
          return ss.startsWith("fa-")
        }
        const pw = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          vw = {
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

        function Yw(ss) {
          return "string" === typeof ss ? "text" : "entityName" in ss || "translationKey" in ss ? "other" : (0, Ww.xb)(ss) ? "progressBar" : (0, Ww.vb)(ss) ? "keyBinding" : "icon" in ss ? "icon" : "str" in ss && "string" === typeof ss.str ? "text" : "other"
        }
        const aw = [{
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
          fw = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...aw],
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
                options: Vw.k
              },
              isRequired: !0
            }, ...aw],
            other: []
          };

        function Nw(ss) {
          return "string" === typeof ss ? {
            str: ss
          } : ss
        }

        function Xw(ss, ws) {
          let Gs = Nw(ss);
          for (const us of ws) Gs = Gs && "object" === typeof Gs ? Gs[us] : void 0;
          return Gs
        }

        function Aw(ss, ws, Gs) {
          const us = (ss, ns) => {
            var cs;
            const Es = ws[ns],
              Ks = {
                ...ss
              };
            if (ns === ws.length - 1) return void 0 === Gs ? delete Ks[Es] : Ks[Es] = Gs, Ks;
            const bs = us(null !== (cs = ss[Es]) && void 0 !== cs ? cs : {}, ns + 1);
            return 0 === Object.keys(bs).length ? delete Ks[Es] : Ks[Es] = bs, Ks
          };
          return function(ss) {
            const ws = Object.keys(ss);
            return "string" === typeof ss.str && 1 === ws.length ? ss.str : ss
          }(us(Nw(ss), 0))
        }

        function dw(ss, ws) {
          const Gs = Yw(ss),
            us = fw[Gs].find((ss => ss.path.join(".") === ws.join("."))),
            ns = null !== us && void 0 !== us && us.isRequired && "other" !== Gs ? Xw(vw[Gs], ws) : void 0;
          return Aw(ss, ws, ns)
        }

        function iw(ss) {
          switch (Yw(ss)) {
            case "text":
              return String(Xw(ss, ["str"]));
            case "icon":
              return String(Xw(ss, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Xw(ss,["progress"])))}%`;
            case "keyBinding":
              return String(Xw(ss, ["action"]));
            case "other":
              return JSON.stringify(ss)
          }
        }
        const sG = /^[A-Za-z_$][\w$]*$/;

        function wG(ss) {
          if (Array.isArray(ss)) return `[${ss.map(wG).join(", ")}]`;
          if (ss && "object" === typeof ss) {
            const ws = Object.entries(ss).map((ss => {
              let [ws, Gs] = ss;
              return `${sG.test(ws)?ws:JSON.stringify(ws)}: ${wG(Gs)}`
            }));
            return 0 === ws.length ? "{}" : `{ ${ws.join(", ")} }`
          }
          return JSON.stringify(ss)
        }

        function GG(ss) {
          const ws = ss.map(wG),
            Gs = `[${ws.join(", ")}]`;
          return Gs.length <= 60 ? Gs : `[\n${ws.map((ss=>`    ${ss},`)).join("\n")}\n]`
        }
        const uG = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function nG(ss) {
          let ws = "";
          for (let ns = 0; ns < ss.length; ns++) {
            const cs = ss[ns];
            if ("\\" === cs) {
              var Gs;
              const us = null !== (Gs = ss[ns + 1]) && void 0 !== Gs ? Gs : "";
              ws += "'" === us ? "'" : cs + us, ns++
            } else if ('"' === cs) ws += '\\"';
            else {
              var us;
              ws += null !== (us = uG[cs]) && void 0 !== us ? us : cs
            }
          }
          return `"${ws}"`
        }

        function cG(ss) {
          if ("string" === typeof ss) return !0;
          if (!ss || "object" !== typeof ss || Array.isArray(ss)) return !1;
          const ws = ss;
          return "ProgressBar" === ws.type ? "number" === typeof ws.progress : "StyledKeyBinding" === ws.type ? Vw.k.includes(ws.action) : "string" === typeof ws.icon || "string" === typeof ws.str || "string" === typeof ws.entityName || "string" === typeof ws.translationKey
        }

        function EG(ss) {
          let ws;
          try {
            ws = function(ss) {
              let ws = "",
                Gs = "",
                us = 0;
              const ns = () => {
                ws += Gs.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Gs = ""
              };
              for (; us < ss.length;) {
                const cs = ss.slice(us).search(/["'`]|\/\//);
                if (-1 === cs) {
                  Gs += ss.slice(us);
                  break
                }
                Gs += ss.slice(us, us + cs);
                const Es = us + cs,
                  Ks = ss[Es];
                if ("/" === Ks) {
                  const ws = ss.indexOf("\n", Es);
                  us = -1 === ws ? ss.length : ws;
                  continue
                }
                if (ns(), "`" === Ks) throw new Error("Use quotes rather than template strings.");
                let bs = Es + 1;
                for (; bs < ss.length && ss[bs] !== Ks;) bs += "\\" === ss[bs] ? 2 : 1;
                if (bs >= ss.length) throw new Error("A string is missing its closing quote.");
                const os = ss.slice(Es + 1, bs);
                ws += nG(os), us = bs + 1
              }
              return ns(), JSON.parse(ws)
            }(ss.trim())
          } catch (us) {
            return {
              parts: null,
              error: us instanceof SyntaxError ? "This isn't a valid array yet." : us.message
            }
          }
          if (!Array.isArray(ws)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Gs = ws.findIndex((ss => !cG(ss)));
          return -1 !== Gs ? {
            parts: null,
            error: `Part ${Gs+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: ws,
            error: null
          }
        }
        const JG = 1 / Tw.i.clientTicksPerSecond,
          KG = 700,
          jG = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          bG = {
            progressBar: Rw.progressBar.Sn,
            timedClick: Rw.timedClick.icon,
            gravityBar: Rw.gravityBar.icon,
            precisionBar: Rw.precisionBar.icon,
            rhythmClick: Rw.rhythmClick.icon
          };

        function oG(ss) {
          let {
            type: ws
          } = ss;
          const [Gs, ns] = (0, us.useState)("ready"), [Es, Ks] = (0, us.useState)(1), [bs, os] = (0, us.useState)(!0), Zs = (0, us.useRef)(null), Us = (0, us.useRef)(null), Ps = (0, us.useRef)(null), xs = (0, us.useRef)(new Set), ks = (0, us.useRef)(!1), Ms = bG[ws], ls = (0, us.useMemo)((() => ({
            getState: () => {
              var ss, ws;
              return null !== (ss = null === (ws = Ps.current) || void 0 === ws ? void 0 : ws.getState()) && void 0 !== ss ? ss : jG
            },
            onFrame: ss => (xs.current.add(ss), () => {
              xs.current.delete(ss)
            })
          })), []);
          (0, us.useEffect)((() => {
            const ss = Zs.current,
              ws = Us.current;
            if (!ss || !ws) return;
            const Gs = new ResizeObserver((() => {
              Ks(ss.clientWidth / Math.max(1, ws.offsetWidth))
            }));
            return Gs.observe(ss), () => {
              Gs.disconnect()
            }
          }), []), (0, us.useEffect)((() => {
            var ss;
            if ("playing" !== Gs) return;
            let us = !1;
            const cs = new tw.g[ws](Rw[ws], (ss => {
              us = !0, os(!1), ns(ss ? "succeeded" : "failed")
            }), (() => {}));
            Ps.current = cs;
            let Es = 0,
              Ks = performance.now(),
              bs = requestAnimationFrame((function ss(ws) {
                for (Es += Math.min(.25, (ws - Ks) / 1e3), Ks = ws; Es >= JG && !us;) Es -= JG, cs.handleTick(JG);
                for (const Gs of xs.current) Gs();
                us || (bs = requestAnimationFrame(ss))
              }));
            return null === (ss = Zs.current) || void 0 === ss || ss.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(bs), cs.tearDown(), Ps.current = null, ks.current = !1
            }
          }), [Gs, ws]), (0, us.useEffect)((() => {
            if (bs) return;
            const ss = setTimeout((() => {
              os(!0)
            }), KG);
            return () => {
              clearTimeout(ss)
            }
          }), [bs]);
          const Cs = ss => {
            var ws;
            "playing" === Gs && ks.current !== ss && (ks.current = ss, null === (ws = Ps.current) || void 0 === ws || ws.handleMouseInput(ss))
          };
          return (0, qs.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, qs.jsxs)("div", {
              ref: Zs,
              className: cs()("DocsQteStage", {
                Playing: "playing" === Gs
              }),
              tabIndex: "playing" === Gs ? 0 : -1,
              role: "playing" === Gs ? "button" : void 0,
              "aria-label": "playing" === Gs ? `${ws} quick time event: click or press Space` : void 0,
              onPointerDown: ss => {
                0 === ss.button && Cs(!0)
              },
              onPointerUp: () => {
                Cs(!1)
              },
              onPointerLeave: () => {
                Cs(!1)
              },
              onPointerCancel: () => {
                Cs(!1)
              },
              onKeyDown: ss => {
                "playing" !== Gs || " " !== ss.key && "Enter" !== ss.key || (ss.preventDefault(), Cs(!0))
              },
              onKeyUp: ss => {
                "playing" !== Gs || " " !== ss.key && "Enter" !== ss.key || Cs(!1)
              },
              children: [(0, qs.jsx)("div", {
                ref: Us,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Es})`
                },
                children: "playing" === Gs && (0, qs.jsx)(Sw.b.Provider, {
                  value: ls,
                  children: (0, qs.jsx)(hw.d, {
                    qte: {
                      type: ws,
                      parameters: Rw[ws]
                    }
                  })
                })
              }), "playing" !== Gs && (0, qs.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Gs && (0, qs.jsxs)("div", {
                  className: cs()("DocsQteResult", "succeeded" === Gs ? "Succeeded" : "Failed"),
                  children: [(0, qs.jsx)(Qs, {
                    name: "succeeded" === Gs ? "check" : "cross",
                    isTinted: !0
                  }), (0, qs.jsx)("span", {
                    children: "succeeded" === Gs ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, qs.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !bs,
                  onClick: () => {
                    ns("playing")
                  },
                  children: [(0, qs.jsx)(Qs, {
                    name: "ready" === Gs ? "play" : "replay"
                  }), (0, qs.jsx)("span", {
                    children: "ready" === Gs ? `Try ${ws}` : "Play again"
                  })]
                })]
              })]
            }), Ms && !Lw(Ms) && (0, qs.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, qs.jsx)("code", {
                children: Ms
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function ZG(ss) {
          let {
            level: ws,
            text: Gs,
            anchor: us,
            className: ns
          } = ss;
          const Es = `h${Math.min(ws,6)}`;
          return (0, qs.jsxs)(Es, {
                id: us,
                className: cs()("DocsHeading", ns),
                children: [(0, qs.jsx)(yw, {
                      text: Gs
                    }), (0, qs.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${us}`,
                        "aria-label": `Link to ${Gs.replace(/`/g,"")}`,children:"#"})]})}function UG(ss){let{items:ws,ordered:Gs}=ss;const us=Gs?"ol":"ul";return(0,qs.jsx)(us,{className:"DocsList",children:ws.map(((ss,ws)=>(0,qs.jsxs)("li",{children:[(0,qs.jsx)(yw,{text:ss.text}),ss.children.length>0&&(0,qs.jsx)(UG,{items:ss.children,ordered:Gs})]},ws)))})}function PG(ss){const ws=ss[0],Gs="paragraph"===(null===ws||void 0===ws?void 0:ws.kind)?ws.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Gs)?"warning":/^\*\*(tip|prefer)/.test(Gs)?"tip":"note"}function xG(ss){let{block:ws}=ss;switch(ws.kind){case"heading":return(0,qs.jsx)(ZG,{level:ws.level,text:ws.text,anchor:ws.anchor});case"paragraph":return(0,qs.jsx)("p",{children:(0,qs.jsx)(yw,{text:ws.text})});case"code":{const ss="ts"===ws.lang?function(ss){const ws=ss.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return ws&&Object.hasOwn(Rw,ws[1])?ws[1]:null}(ws.code):null;return(0,qs.jsxs)(qs.Fragment,{children:[(0,qs.jsx)(Ds,{code:ws.code,lang:ws.lang}),ss&&(0,qs.jsx)(oG,{type:ss})]})}case"table":return(0,qs.jsx)("div",{className:"DocsTableScroll",children:(0,qs.jsxs)("table",{className:"DocsTable",children:[(0,qs.jsx)("thead",{children:(0,qs.jsx)("tr",{children:ws.header.map(((ss,ws)=>(0,qs.jsx)("th",{children:(0,qs.jsx)(yw,{text:ss})},ws)))})}),(0,qs.jsx)("tbody",{children:ws.rows.map(((ss,ws)=>(0,qs.jsx)("tr",{children:ss.map(((ss,ws)=>(0,qs.jsx)("td",{children:(0,qs.jsx)(yw,{text:ss})},ws)))},ws)))})]})});case"list":return(0,qs.jsx)(UG,{items:ws.items,ordered:ws.ordered});case"quote":return(0,qs.jsx)("aside",{className:cs()("DocsCallout",PG(ws.blocks)),children:(0,qs.jsx)(qG,{blocks:ws.blocks})});case"rule":return(0,qs.jsx)("hr",{className:"DocsRule"})}}function qG(ss){let{blocks:ws}=ss;return(0,qs.jsx)(qs.Fragment,{children:ws.map(((ss,ws)=>(0,qs.jsx)(xG,{block:ss},ws)))})}var kG=Gs(7014),QG=Gs(7022);function MG(ss){return"blocks"===ss||"items"===ss}const lG=new Map;function CG(ss){let ws=lG.get(ss);return ws||(ws=function(ss){const ws={entries:[],legend:[],notes:[],examples:[]};let Gs=!1;for(const cs of ss.split(/\r?\n/).slice(1)){if(cs.startsWith("#")){const ss=cs.replace(/^# ?/,""),us=ss.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);us?ws.legend.push({code:us[1],meaning:us[2],usage:us[3].trim()}):/^Examples:/.test(ss.trim())?Gs=!0:Gs&&ss.trim()?ws.examples.push(ss.trim()):ss.trim()&&!/^\s/.test(ss)&&ws.notes.push(ss.trim());continue}const ss=cs.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var us,ns;ss&&ws.entries.push({name:ss[1],variants:null!==(us=null===(ns=ss[2])||void 0===ns?void 0:ns.split(","))&&void 0!==us?us:[]})}return ws}("blocks"===ss?kG:QG),lG.set(ss,ws)),ws}function mG(ss){let{className:ws,value:Gs,placeholder:us,label:ns,onChange:cs,count:Es,children:Ks}=ss;return(0,qs.jsxs)("div",{className:ws,children:[(0,qs.jsx)(Qs,{name:"magnifying-glass"}),(0,qs.jsx)("input",{type:"search",value:Gs,placeholder:us,"aria-label":ns,onChange:ss=>{cs(ss.target.value)}}),Ks,Es&&(0,qs.jsxs)("span",{className:"DocsFilterCount",children:[Es.visible," of ",Es.total]})]})}var gG=Gs(1656);function rG(ss){const ws=ss.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return ws?ws[2]:null}function DG(ss){return"paragraph"===ss.kind&&""===ss.text.trim()}function yG(ss){const ws={name:ss.heading.text,description:[],params:[],returns:null};let Gs="description";for(const ns of ss.blocks)if(!DG(ns))if("heading"===ns.kind&&/^Parameters:?$/.test(ns.text))Gs="params";else if("heading"===ns.kind&&/^Returns:?$/.test(ns.text))Gs="returns",ws.returns={type:"",description:[]};else if("params"!==Gs||"table"!==ns.kind){if("returns"===Gs&&"paragraph"===ns.kind&&""===ws.returns.type){const ss=rG(ns.text);if(null!==ss){ws.returns.type=ss.replaceAll("\\|","|");continue}}"returns"===Gs?ws.returns.description.push(ns):ws.description.push(ns)}else for(const[ss,Gs,cs]of ns.rows){var us;ws.params.push({name:ss,type:null!==(us=rG(Gs))&&void 0!==us?us:Gs,description:null!==cs&&void 0!==cs?cs:""})}return ws}const FG=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function zG(ss){return ss.filter((ss=>!DG(ss)))}const OG=/^[\w][\w .'&!:()-]*$/,IG=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function eG(ss){var ws;if("code"===ss.kind&&"text"===ss.lang){const ws=ss.code.split("\n").map((ss=>ss.trim())).filter(Boolean);return ws.length>0&&ws.every((ss=>OG.test(ss)))?ws.map((ss=>({name:ss}))):null}return"paragraph"===ss.kind&&IG.test(ss.text.trim())?[...ss.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ss => ss[1].split(/,\s*/).map((ss => ({
                              name: ss.trim()
                            }))))): "table" === ss.kind && null !== (ws = ss.header[0]) && void 0 !== ws && ws.startsWith("Song") ? ss.rows.map((ss => {
                              let [ws, Gs] = ss;
                              return {
                                name: ws.replace(/`/g, ""),
                                caption: Gs
                              }
                            })) : null
                          }

                          function BG(ss) {
                            const ws = [];
                            for (const Gs of ss) {
                              const ss = eG(Gs),
                                us = ws.at(-1),
                                ns = "table" === Gs.kind;
                              ss ? "names" === (null === us || void 0 === us ? void 0 : us.kind) && us.isSongs === ns ? us.names.push(...ss) : ws.push({
                                kind: "names",
                                names: ss,
                                isSongs: ns
                              }) : ws.push({
                                kind: "block",
                                block: Gs
                              })
                            }
                            return ws
                          }
                          const HG = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function TG(ss, ws) {
                            return `${HG[ss]}-${(0,ys.s)(ws)}`
                          }
                          const hG = new WeakMap;

                          function SG(ss, ws, Gs) {
                            let us = hG.get(ws);
                            if (!us) {
                              us = new Map;
                              const Gs = new Set;
                              for (const ns of (0, ys.w)(ws)) {
                                const ws = BG(zG(ns.blocks)).map((ws => {
                                  if ("block" === ws.kind) return ws;
                                  return {
                                    kind: "names",
                                    names: ws.names.map((ws => {
                                      var us, cs;
                                      const Es = TG(ss, ws.name);
                                      let Ks = Es;
                                      for (let ss = 2; Gs.has(Ks); ss++) Ks = `${Es}-${ss}`;
                                      return Gs.add(Ks), {
                                        ...ws,
                                        anchor: Ks,
                                        heading: null !== (us = null === (cs = ns.heading) || void 0 === cs ? void 0 : cs.text) && void 0 !== us ? us : ""
                                      }
                                    })),
                                    isSongs: ws.isSongs
                                  }
                                }));
                                us.set(ns.blocks, ws)
                              }
                              hG.set(ws, us)
                            }
                            const ns = us.get(Gs);
                            if (!ns) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return ns
                          }
                          const tG = "/textures/docs/skinPreviews",
                            RG = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var WG = Gs(3589),
                            VG = Gs(3603);

                          function LG(ss) {
                            return Object.hasOwn(WG.g, ss) ? WG.g[ss] : null
                          }
                          const pG = {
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
                            blendMode: VG.e.Standard
                          };

                          function vG(ss, ws, Gs) {
                            return ws + (Gs - ws) * ss()
                          }

                          function YG(ss, ws, Gs) {
                            return ss + (ws - ss) * Gs
                          }

                          function aG(ss) {
                            return ss.length > 0 && "timeFraction" in ss[0]
                          }

                          function fG(ss, ws) {
                            if (0 === ss.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!aG(ss.colorGradients)) {
                              const Gs = ss.colorGradients,
                                {
                                  color: us
                                } = Gs[Math.floor(ws() * Gs.length) % Gs.length];
                              return [{
                                at: 0,
                                colour: [us[0] / 255, us[1] / 255, us[2] / 255, 1]
                              }]
                            }
                            return [...ss.colorGradients].sort(((ss, ws) => ss.timeFraction - ws.timeFraction)).map((ss => {
                              var Gs, us, ns;
                              const cs = ss.minColor,
                                Es = null !== (Gs = ss.maxColor) && void 0 !== Gs ? Gs : cs,
                                Ks = ws(),
                                bs = [YG(cs[0], Es[0], Ks) / 255, YG(cs[1], Es[1], Ks) / 255, YG(cs[2], Es[2], Ks) / 255, YG(null !== (us = cs[3]) && void 0 !== us ? us : 1, null !== (ns = Es[3]) && void 0 !== ns ? ns : 1, Ks)];
                              return {
                                at: ss.timeFraction,
                                colour: bs
                              }
                            }))
                          }

                          function NG(ss, ws, Gs, us) {
                            const ns = vG(us, ss.minEmitPower, ss.maxEmitPower),
                              cs = ws => vG(us, Math.min(ss.dir1[ws], ss.dir2[ws]), Math.max(ss.dir1[ws], ss.dir2[ws])) * ns,
                              Es = [...ss.velocityGradients].sort(((ss, ws) => ss.timeFraction - ws.timeFraction)).map((ss => ({
                                at: ss.timeFraction,
                                factor: vG(us, ss.factor, ss.factor2)
                              })));
                            return {
                              pos: [vG(us, ws[0], Gs[0]), vG(us, ws[1], Gs[1]), vG(us, ws[2], Gs[2])],
                              dir: [cs(0), cs(1), cs(2)],
                              age: 0,
                              life: vG(us, ss.minLifeTime, ss.maxLifeTime),
                              size: vG(us, ss.minSize, ss.maxSize),
                              colours: fG(ss, us),
                              velocityFactors: Es
                            }
                          }

                          function XG(ss, ws, Gs, us) {
                            if (ws < ss[0].at) return Gs(Math.min(1, ss.length - 1));
                            for (let ns = 0; ns < ss.length - 1; ns++)
                              if (ws <= ss[ns + 1].at) {
                                const cs = ss[ns + 1].at - ss[ns].at;
                                return us(Gs(ns), Gs(ns + 1), cs > 0 ? (ws - ss[ns].at) / cs : 1)
                              } return Gs(ss.length - 1)
                          }

                          function AG(ss) {
                            return XG(ss.colours, ss.age / ss.life, (ws => ss.colours[ws].colour), ((ss, ws, Gs) => [YG(ss[0], ws[0], Gs), YG(ss[1], ws[1], Gs), YG(ss[2], ws[2], Gs), YG(ss[3], ws[3], Gs)]))
                          }

                          function dG(ss, ws, Gs) {
                            if (ss.age += Gs, ss.age >= ss.life) return !1;
                            const us = function(ss) {
                              return 0 === ss.velocityFactors.length ? 1 : XG(ss.velocityFactors, ss.age / ss.life, (ws => ss.velocityFactors[ws].factor), YG)
                            }(ss) * Gs;
                            for (let cs = 0; cs < 3; cs++) {
                              var ns;
                              ss.pos[cs] += ss.dir[cs] * us, ss.dir[cs] += (null !== (ns = ws[cs]) && void 0 !== ns ? ns : 0) * Gs
                            }
                            return !0
                          }

                          function iG(ss) {
                            return String(Math.round(1e6 * ss) / 1e6)
                          }

                          function su(ss) {
                            return `[${ss.map(iG).join(", ")}]`
                          }

                          function wu(ss, ws) {
                            const Gs = `${ws}    `;
                            return `[\n${(aG(ss)?ss.map((ss=>{const ws=[`${Gs}    timeFraction: ${iG(ss.timeFraction)},`,`${Gs}    minColor: ${su(ss.minColor)},`];return ss.maxColor&&ws.push(`${Gs}    maxColor: ${su(ss.maxColor)},`),`${Gs}{\n${ws.join("\n")}\n${Gs}},`})):ss.map((ss=>`
                            $ {
                              Gs
                            } {
                              color: $ {
                                su(ss.color)
                              }
                            }, `))).join("\n")}\n${ws}]`
                          }
                          const Gu = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            uu = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const nu = .6;

                          function cu(ss, ws) {
                            return `${ws?"song":"sound"}:${ss}`
                          }
                          let Eu = {
                              track: null,
                              volume: nu
                            },
                            Ju = null,
                            Ku = 0,
                            ju = 0;
                          const bu = new Set;

                          function ou(ss) {
                            Eu = {
                              ...Eu,
                              ...ss
                            }, bu.forEach((ss => {
                              ss()
                            }))
                          }

                          function Zu(ss) {
                            Eu.track && ou({
                              track: {
                                ...Eu.track,
                                ...ss
                              }
                            })
                          }

                          function Uu(ss) {
                            const [ws, Gs] = (0, us.useState)((() => ss(Eu))), ns = (0, us.useRef)(ss);
                            return ns.current = ss, (0, us.useEffect)((() => {
                              const ss = () => {
                                Gs((() => ns.current(Eu)))
                              };
                              return bu.add(ss), ss(), () => {
                                bu.delete(ss)
                              }
                            }), []), ws
                          }

                          function Pu() {
                            Ku++;
                            const ss = Ju;
                            Ju = null, null === ss || void 0 === ss || ss.stop()
                          }

                          function xu(ss, ws) {
                            let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Pu();
                            const ns = Ku,
                              {
                                track: cs
                              } = Eu,
                              Es = cs && cs.name === ss && cs.isSong === ws ? cs.duration : 0;
                            ju = us, ou({
                              track: {
                                name: ss,
                                isSong: ws,
                                status: "loading",
                                duration: Es
                              }
                            }), Promise.all([Gs.e(289), Gs.e(324)]).then((() => Gs(44330))).then((Gs => {
                              let {
                                playDocsSound: cs
                              } = Gs;
                              ns === Ku && (Ju = cs(ss, ws, Eu.volume, us, {
                                onPlay: ss => {
                                  ns === Ku && Zu({
                                    status: "playing",
                                    duration: ss
                                  })
                                },
                                onEnd: ss => {
                                  var ws, Gs;
                                  ns === Ku && (Ju = null, ss ? ou({
                                    track: null
                                  }) : (ju = null !== (ws = null === (Gs = Eu.track) || void 0 === Gs ? void 0 : Gs.duration) && void 0 !== ws ? ws : 0, Zu({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((ws => {
                              console.error(`Could not play docs sound ${ss}`, ws), ns === Ku && ou({
                                track: null
                              })
                            }))
                          }

                          function qu() {
                            const {
                              track: ss
                            } = Eu;
                            if (!ss) return;
                            if ("playing" === ss.status && Ju) return ju = Ju.zC(), Ju.pause(), void Zu({
                              status: "paused"
                            });
                            if ("loading" === ss.status) return Pu(), void Zu({
                              status: "paused"
                            });
                            if (Ju) return void Ju.resume();
                            const ws = ss.duration > 0 && ju >= ss.duration - .05;
                            xu(ss.name, ss.isSong, ws ? 0 : ju)
                          }

                          function ku() {
                            var ss;
                            return Ju && "playing" === (null === (ss = Eu.track) || void 0 === ss ? void 0 : ss.status) ? Ju.zC() : ju
                          }

                          function Qu(ss) {
                            var ws;
                            null === (ws = Ju) || void 0 === ws || ws.setVolume(ss), ou({
                              volume: ss
                            })
                          }

                          function Mu() {
                            Pu(), ju = 0, ou({
                              track: null
                            })
                          }
                          const lu = (0, us.createContext)(null);
                          let Cu = null;

                          function mu() {
                            const [ss, ws] = (0, us.useState)(null);
                            return (0, us.useEffect)((() => {
                              let ss = !1;
                              return Cu ??= Promise.all([Gs.e(94), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(96), Gs.e(97), Gs.e(229), Gs.e(39), Gs.e(299)]).then((() => Gs(44327))), Cu.then((Gs => {
                                ss || ws(Gs)
                              }), (ss => {
                                console.error("Could not load the docs gallery's textures", ss), Cu = null
                              })), () => {
                                ss = !0
                              }
                            }), []), ss
                          }
                          const gu = 24,
                            ru = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Du(ss, ws) {
                            const Gs = "skins" === ss ? function(ss, ws) {
                              const Gs = RG.find((ws => ss.startsWith(ws.heading)));
                              return Gs ? function(ss, ws) {
                                return `${ss}-${ws}`
                              }(Gs.prefix, ws) : null
                            }(ws.heading, ws.name) : null;
                            return null === Gs ? null : `${tG}/${Gs}.webp`
                          }

                          function yu(ss) {
                            let {
                              kind: ws,
                              entry: Gs,
                              assets: ns,
                              renderedUrl: Es
                            } = ss;
                            const {
                              name: Ks
                            } = Gs, [bs, os] = (0, us.useState)(!1);
                            if ("icons" === ws && Lw(Ks)) return (0, qs.jsx)(gG.e, {
                              className: "DocsTileIcon",
                              name: Ks
                            });
                            let Zs = null;
                            var Us;
                            if ("icons" === ws) Zs = null !== (Us = null === ns || void 0 === ns ? void 0 : ns.getIngameIconUrl(Ks)) && void 0 !== Us ? Us : null;
                            else if ("particles" === ws) {
                              var Ps, xs, ks;
                              Zs = null !== (Ps = null === ns || void 0 === ns ? void 0 : ns.getParticleTextureUrl(null !== (xs = null === (ks = LG(Ks)) || void 0 === ks ? void 0 : ks.texture) && void 0 !== xs ? xs : Ks)) && void 0 !== Ps ? Ps : null
                            } else "skins" === ws && (Zs = null !== Es && void 0 !== Es ? Es : ru.test(Ks) ? `/textures/charSkins/previews/${Ks}_preview.png` : null);
                            return !Zs || bs ? (0, qs.jsx)(Qs, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === ws ? "person" : "image"
                            }) : (0, qs.jsx)("img", {
                              className: cs()("DocsTileImage", {
                                Pixelated: "skins" !== ws
                              }),
                              src: Zs,
                              srcSet: Zs === Es ? `${Zs} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Zs}`), os(!0)
                              }
                            })
                          }

                          function Fu(ss) {
                            let {
                              entry: ws,
                              isSong: Gs
                            } = ss;
                            const us = Uu((ss => {
                                let {
                                  track: us
                                } = ss;
                                return (null === us || void 0 === us ? void 0 : us.name) === ws.name && us.isSong === Gs ? us.status : null
                              })),
                              ns = null !== us && "paused" !== us;
                            return (0, qs.jsxs)("button", {
                              type: "button",
                              id: ws.anchor,
                              className: cs()("DocsSoundTile", {
                                Playing: ns
                              }),
                              "data-docs-track": cu(ws.name, Gs),
                              "aria-label": ns ? `Pause ${ws.name}` : `Play ${ws.name}`,
                              onClick: () => {
                                null !== us ? qu() : xu(ws.name, Gs)
                              },
                              children: [(0, qs.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, qs.jsx)(Qs, {
                                  name: ns ? "pause" : "play"
                                })
                              }), (0, qs.jsx)("code", {
                                className: "DocsSoundName",
                                children: ws.name
                              }), ws.caption && (0, qs.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: ws.caption
                              })]
                            })
                          }

                          function zu(ss) {
                            let {
                              kind: ws,
                              names: Gs,
                              isSongs: ns
                            } = ss;
                            const Es = mu(),
                              [Ks, bs] = ls(),
                              os = !1 === (null === Ks || void 0 === Ks ? void 0 : Ks.failed) ? Ks.text : null,
                              Zs = (0, us.useContext)(lu),
                              [Us, Ps] = (0, us.useState)(""),
                              xs = Us.trim().toLowerCase(),
                              ks = xs ? Gs.filter((ss => ss.name.toLowerCase().includes(xs))) : Gs;
                            return (0, qs.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Gs.length > gu && (0, qs.jsx)(mG, {
                                className: "DocsGalleryFilter",
                                value: Us,
                                placeholder: `Filter ${Gs.length} names\u2026`,
                                label: "Filter names",
                                onChange: Ps,
                                count: xs ? {
                                  visible: ks.length,
                                  total: Gs.length
                                } : null
                              }), (0, qs.jsx)("div", {
                                className: cs()("DocsGalleryGrid", `Kind-${ws}`, {
                                  Songs: ns
                                }),
                                children: ks.map((ss => {
                                  if ("sounds" === ws) return (0, qs.jsx)(Fu, {
                                    entry: ss,
                                    isSong: ns
                                  }, ss.anchor);
                                  if (Zs && "particles" === ws && LG(ss.name)) return (0, qs.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: cs()("DocsTile Previewable", {
                                      Copied: os === ss.name
                                    }),
                                    title: `Play "${ss.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Zs(ss.name), bs(ss.name)
                                    },
                                    children: [(0, qs.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, qs.jsx)(yu, {
                                        kind: ws,
                                        entry: ss,
                                        assets: Es,
                                        renderedUrl: null
                                      }), (0, qs.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, qs.jsx)(Qs, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, qs.jsx)("span", {
                                      className: "DocsTileName",
                                      children: os === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor);
                                  const Gs = Du(ws, ss);
                                  return (0, qs.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: cs()("DocsTile", {
                                      Copied: os === ss.name
                                    }),
                                    title: `Copy "${ss.name}"`,
                                    onClick: () => {
                                      bs(ss.name)
                                    },
                                    children: [(0, qs.jsx)("span", {
                                      className: cs()("DocsTilePreview", {
                                        Rendered: null !== Gs
                                      }),
                                      children: (0, qs.jsx)(yu, {
                                        kind: ws,
                                        entry: ss,
                                        assets: Es,
                                        renderedUrl: Gs
                                      })
                                    }), (0, qs.jsx)("span", {
                                      className: "DocsTileName",
                                      children: os === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor)
                                }))
                              })]
                            })
                          }

                          function Ou(ss) {
                            let {
                              kind: ws,
                              content: Gs,
                              blocks: us
                            } = ss;
                            return (0, qs.jsx)(qs.Fragment, {
                              children: SG(ws, Gs, us).map(((ss, Gs) => "block" === ss.kind ? (0, qs.jsx)(xG, {
                                block: ss.block
                              }, Gs) : (0, qs.jsx)(zu, {
                                kind: ws,
                                names: ss.names,
                                isSongs: ss.isSongs
                              }, Gs)))
                            })
                          }
                          const Iu = [{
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

                          function eu(ss) {
                            let {
                              cards: ws = Iu,
                              label: Gs = "Start here"
                            } = ss;
                            const ns = (0, us.useContext)(kw);
                            return (0, qs.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Gs,
                              children: ws.map((ss => {
                                let {
                                  pageId: ws,
                                  countNoun: Gs
                                } = ss;
                                const us = Ws(ws);
                                return (0, qs.jsxs)(Es.e, {
                                  to: as(ns, us),
                                  className: "DocsLandingCard",
                                  children: [(0, qs.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, qs.jsx)(Qs, {
                                      name: us.icon
                                    })
                                  }), (0, qs.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: us.title
                                  }), (0, qs.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: us.summary
                                  }), Gs && (0, qs.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Ls(us).sections.length, " ", Gs]
                                  })]
                                }, ws)
                              }))
                            })
                          }
                          const Bu = 240;

                          function Hu(ss) {
                            let {
                              faces: ws
                            } = ss;
                            return (0, qs.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, qs.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${ws.top}")`
                                }
                              }), (0, qs.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${ws.left}")`
                                }
                              }), (0, qs.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${ws.right}")`
                                }
                              })]
                            })
                          }

                          function Tu(ss) {
                            let {
                              src: ws
                            } = ss;
                            const [Gs, ns] = (0, us.useState)(!1);
                            return Gs ? null : (0, qs.jsx)("img", {
                              src: ws,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${ws}`), ns(!0)
                              }
                            })
                          }

                          function hu(ss) {
                            let {
                              kind: ws
                            } = ss;
                            const Gs = CG(ws),
                              ns = mu(),
                              Es = (0, Ks.p)(),
                              [bs, os] = (0, us.useState)(""),
                              [Zs, Us] = (0, us.useState)(null),
                              [Ps, xs] = (0, us.useState)(Bu),
                              [ks, Ms] = (0, us.useState)(null),
                              ls = (0, us.useRef)(null),
                              ms = bs.trim().toLowerCase();
                            (0, us.useEffect)((() => {
                              const ss = (0, ys.p)(Es.hash),
                                us = Gs.entries.find((Gs => TG(ws, Gs.name) === ss));
                              if (us) ls.current = us.name, os(us.name), Us(null), Ms(us.name);
                              else if (null !== ls.current) {
                                const ss = ls.current;
                                ls.current = null, os((ws => ws === ss ? "" : ws)), Ms(null)
                              }
                            }), [Gs, ws, Es.hash, Es.key]), (0, us.useEffect)((() => {
                              var ss;
                              null !== ks && (null === (ss = document.getElementById(TG(ws, ks))) || void 0 === ss || ss.scrollIntoView({
                                block: "center"
                              }))
                            }), [ws, ks]);
                            const gs = Gs.entries.filter((ss => (!ms || ss.name.toLowerCase().includes(ms)) && (!Zs || ss.variants.includes(Zs))));
                            return (0, qs.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Gs.notes.length > 0 && (0, qs.jsx)("div", {
                                className: "DocsProse",
                                children: Gs.notes.map((ss => (0, qs.jsx)("p", {
                                  children: ss
                                }, ss)))
                              }), Gs.legend.length > 0 && (0, qs.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, qs.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, qs.jsx)("thead", {
                                    children: (0, qs.jsxs)("tr", {
                                      children: [(0, qs.jsx)("th", {
                                        children: "Code"
                                      }), (0, qs.jsx)("th", {
                                        children: "Variant"
                                      }), (0, qs.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, qs.jsx)("tbody", {
                                    children: Gs.legend.map((ss => (0, qs.jsxs)("tr", {
                                      children: [(0, qs.jsx)("td", {
                                        children: (0, qs.jsx)("button", {
                                          type: "button",
                                          className: cs()("DocsVariantChip", {
                                            Active: Zs === ss.code
                                          }),
                                          "aria-pressed": Zs === ss.code,
                                          title: `Show only ${ws} with ${ss.meaning} variants`,
                                          onClick: () => {
                                            Us(Zs === ss.code ? null : ss.code)
                                          },
                                          children: ss.code
                                        })
                                      }), (0, qs.jsx)("td", {
                                        children: ss.meaning
                                      }), (0, qs.jsx)("td", {
                                        children: (0, qs.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ss.usage
                                        })
                                      })]
                                    }, ss.code)))
                                  })]
                                })
                              }), Gs.examples.length > 0 && (0, qs.jsx)(Ds, {
                                lang: "text",
                                code: Gs.examples.join("\n")
                              }), (0, qs.jsx)(mG, {
                                className: "DocsFilterBar",
                                value: bs,
                                placeholder: `Search ${Gs.entries.length} ${ws}\u2026`,
                                label: `Search ${ws}`,
                                onChange: ss => {
                                  os(ss), xs(Bu)
                                },
                                count: ms || Zs ? {
                                  visible: gs.length,
                                  total: Gs.entries.length
                                } : null,
                                children: Zs && (0, qs.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Us(null)
                                  },
                                  children: [Zs, " ", (0, qs.jsx)(Qs, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, qs.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: gs.slice(0, Ps).map((ss => {
                                  const Gs = "blocks" === ws ? null === ns || void 0 === ns ? void 0 : ns.getBlockFaces(ss.name) : null,
                                    us = ns && !Gs ? ns.getItemTextureUrl(ss.name) : null;
                                  return (0, qs.jsxs)("div", {
                                    id: TG(ws, ss.name),
                                    className: cs()("DocsCatalogueTile", {
                                      Linked: ss.name === ks
                                    }),
                                    children: [(0, qs.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Gs && (0, qs.jsx)(Hu, {
                                        faces: Gs
                                      }), us && (0, qs.jsx)(Tu, {
                                        src: us
                                      })]
                                    }), (0, qs.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ss.name
                                    }), ss.variants.length > 0 && (0, qs.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ss.variants.map((ss => (0, qs.jsx)("span", {
                                        children: ss
                                      }, ss)))
                                    }), (0, qs.jsx)(Cs, {
                                      text: ss.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ss.name)
                                }))
                              }), gs.length > Ps && (0, qs.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  xs(gs.length)
                                },
                                children: ["Show all ", gs.length]
                              }), 0 === gs.length && (0, qs.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", ws, " match."]
                              })]
                            })
                          }
                          var Su = Gs(7095),
                            tu = Gs(746);
                          const Ru = .95 * Su.c;

                          function Wu(ss) {
                            return /^\s*```/.test(ss)
                          }

                          function Vu(ss, ws) {
                            const Gs = [
                              []
                            ];
                            let us = !1;
                            for (const ns of ss.split("\n")) !us && ws(ns) && Gs.at(-1).length > 0 && Gs.push([]), Wu(ns) && (us = !us), Gs.at(-1).push(ns);
                            return Gs.map((ss => ss.join("\n").trim())).filter(Boolean)
                          }

                          function Lu(ss, ws) {
                            const Gs = `${"#".repeat(ws)} `,
                              us = [];
                            let ns = !1;
                            for (const cs of ss.split("\n")) Wu(cs) ? ns = !ns : !ns && cs.startsWith(Gs) && us.push(cs.slice(Gs.length).trim());
                            return us
                          }

                          function pu(ss) {
                            return ss.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class vu {
                            constructor(ss, ws) {
                              this.origin = ws, this.pages = void 0, this.partPaths = new Map;
                              const Gs = ss.map((ss => {
                                const ws = ws => this.resolveLinks(ss, ws).length,
                                  Gs = function(ss, ws) {
                                    const Gs = ss.map((ss => ws(ss.markdown) + 2)),
                                      us = Gs.reduce(((ss, ws) => ss + ws), 0),
                                      ns = us / Math.ceil(us / Ru),
                                      cs = [];
                                    let Es = 0;
                                    return ss.forEach(((ss, ws) => {
                                      const us = Gs[ws];
                                      (0 === cs.length || Es + us > Ru || Es + us / 2 > ns) && (cs.push([]), Es = 0), cs.at(-1).push(ss), Es += us
                                    })), cs
                                  }(function(ss, ws) {
                                    return Vu(ss, (ss => ss.startsWith("## "))).flatMap((ss => {
                                      var Gs;
                                      const us = null !== (Gs = Lu(ss, 2)[0]) && void 0 !== Gs ? Gs : "";
                                      if (ws(ss) <= Ru) return [{
                                        markdown: ss,
                                        section: us
                                      }];
                                      let ns = !1,
                                        cs = "";
                                      return Vu(ss, (ss => {
                                        const ws = ns && "" !== ss.trim();
                                        return ns = "" === ss.trim(), ws
                                      })).map((ss => {
                                        var ws;
                                        const Gs = Lu(ss, 3),
                                          ns = ss.startsWith("### ") ? Gs[0] : cs;
                                        return cs = null !== (ws = Gs.at(-1)) && void 0 !== ws ? ws : cs, {
                                          markdown: ss,
                                          section: us || ns
                                        }
                                      }))
                                    }))
                                  }(pu(ss), ws), ws);
                                return {
                                  page: ss,
                                  groups: Gs.length > 1 ? Gs : []
                                }
                              }));
                              for (const {
                                  page: us,
                                  groups: ns
                                }
                                of Gs) ns.forEach(((ss, ws) => {
                                const Gs = (0, Su.s)(us.slug, ws);
                                for (const ns of ss.flatMap((ss => [...Lu(ss.markdown, 2), ...Lu(ss.markdown, 3)]))) {
                                  const ss = `${us.id}#${(0,ys.s)(ns)}`;
                                  this.partPaths.has(ss) || this.partPaths.set(ss, Gs)
                                }
                              }));
                              this.pages = Gs.map((ss => {
                                let {
                                  page: ws,
                                  groups: Gs
                                } = ss;
                                return {
                                  page: ws,
                                  path: (0, Su.q)(ws.slug),
                                  markdown: `# ${ws.title}\n\n${this.resolveLinks(ws,pu(ws))}\n`,
                                  parts: Gs.map(((ss, us) => this.renderPart(ws, ss, us, Gs.length)))
                                }
                              }))
                            }
                            url(ss) {
                              return `${this.origin}${ss}`
                            }
                            getPage(ss) {
                              return this.pages.find((ws => ws.page.id === ss))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ss => (ss.parts.length > 0 ? ss.parts : [{
                                path: ss.path,
                                label: "",
                                markdown: ss.markdown
                              }]).filter((ss => ss.markdown.length > Su.c))))
                            }
                            markdownUrl(ss, ws) {
                              const Gs = ws && this.partPaths.get(`${ss.id}#${ws}`) || (0, Su.q)(ss.slug);
                              return this.url(ws ? `${Gs}#${ws}` : Gs)
                            }
                            resolveLinks(ss, ws) {
                              return ws.replace(/\]\((#[^)]+)\)/g, ((ws, Gs) => {
                                var us;
                                const ns = null !== (us = vs(Gs)) && void 0 !== us ? us : this.samePageTarget(ss, Gs);
                                return ns ? `](${this.markdownUrl(ns.page,ns.anchor)})` : ws
                              }))
                            }
                            samePageTarget(ss, ws) {
                              const Gs = (0, ys.s)(ws.slice(1));
                              return ps(ss, Gs) ? {
                                page: ss,
                                anchor: Gs
                              } : null
                            }
                            renderPart(ss, ws, Gs, us) {
                              const ns = function(ss) {
                                  const ws = ss.map((ss => ss.section)).filter(Boolean);
                                  if (0 === ws.length) return "";
                                  const Gs = ws[0],
                                    us = ws.at(-1);
                                  return Gs === us ? Gs : `${Gs} to ${us}`
                                }(ws),
                                cs = ws.map((ss => ss.markdown)).join("\n\n"),
                                Es = ns ? `It covers ${ns}. ` : "",
                                Ks = `Part ${Gs+1} of ${us} of [${ss.title}](${this.url((0,Su.q)(ss.slug))}). ${Es}[llms.txt](${this.url(Su.e)}) lists every part.`;
                              return {
                                path: (0, Su.s)(ss.slug, Gs),
                                label: ns,
                                markdown: `# ${ss.title}, part ${Gs+1} of ${us}\n\n${Ks}\n\n${this.resolveLinks(ss,cs)}\n`
                              }
                            }
                            llmsTxt(ss) {
                              const ws = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Yu(Su.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Gs of Rs) {
                                ws.push("", `## ${Gs.title}`, "");
                                for (const ss of Gs.pageIds) {
                                  const Gs = this.getPage(ss),
                                    {
                                      page: us,
                                      parts: ns
                                    } = Gs,
                                    cs = `About ${Yu(Gs.markdown.length)} tokens${ns.length>0?`, in ${ns.length} parts:`:"."}`;
                                  ws.push(`- [${us.title}](${this.url(Gs.path)}): ${us.summary} ${cs}`), ns.forEach(((ss, Gs) => {
                                    ws.push(`  - [Part ${Gs+1}${ss.label?`: ${ss.label}`:""}](${this.url(ss.path)})`)
                                  }))
                                }
                              }
                              return ws.push("", "## Optional", "", `- [Every page in one file](${this.url(Su.d)}): About ${Yu(ss.length)} tokens, for a model with a large context window.`, ""), ws.join("\n")
                            }
                            llmsFullTxt() {
                              return Rs.flatMap((ss => ss.pageIds.map((ss => this.getPage(ss).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ss = this.llmsFullTxt(),
                                ws = this.llmsTxt(ss),
                                Gs = new Map([
                                  [Su.l, ws],
                                  [Su.e, ws],
                                  [Su.d, ss]
                                ]);
                              for (const us of this.pages) {
                                Gs.set(us.path, us.markdown);
                                for (const ss of us.parts) Gs.set(ss.path, ss.markdown)
                              }
                              return Gs
                            }
                          }

                          function Yu(ss) {
                            return `${Math.max(1,Math.round(ss/4e3))}K`
                          }
                          let au = null;

                          function fu() {
                            return au ??= new vu(ts, tu.e), au
                          }
                          var Nu = Gs(7099);
                          const Xu = [Nu.f, Nu.o];

                          function Au(ss) {
                            return fu().getPage(ss.id).parts.length > 0 ? `Read ${Su.i}, then the parts of the Bloxd Code API's ${ss.title} page it lists, so I can ask questions about it.` : `Read ${tu.e}${(0,Su.q)(ss.slug)} so I can ask questions about it. ${Nu.l}`
                          }

                          function du(ss) {
                            let {
                              page: ws
                            } = ss;
                            const [Gs, us] = ls();
                            return (0, qs.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, qs.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  us(fu().getPage(ws.id).markdown)
                                },
                                children: [(0, qs.jsx)(Qs, {
                                  name: !1 === (null === Gs || void 0 === Gs ? void 0 : Gs.failed) ? "check" : "copy"
                                }), (0, qs.jsx)("span", {
                                  children: Gs ? Gs.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Xu.map((ss => (0, qs.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Nu.c)(ss, Au(ws)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, qs.jsx)(Qs, {
                                  name: "external-link"
                                }), (0, qs.jsxs)("span", {
                                  children: ["Open in ", ss.name]
                                })]
                              }, ss.name)))]
                            })
                          }
                          var iu = Gs(7103);

                          function sn(ss) {
                            let {
                              label: ws,
                              min: Gs,
                              max: us,
                              step: ns,
                              low: cs,
                              high: Es,
                              onChange: Ks
                            } = ss;
                            return (0, qs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, qs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, qs.jsx)("span", {
                                  children: ws
                                }), (0, qs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: cs === Es ? cs : `${cs}\u2013${Es}`
                                })]
                              }), (0, qs.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, qs.jsx)("input", {
                                  type: "range",
                                  min: Gs,
                                  max: us,
                                  step: ns,
                                  value: Math.min(us, cs),
                                  "aria-label": `Minimum ${ws.toLowerCase()}`,
                                  onChange: ss => {
                                    const ws = Number(ss.target.value);
                                    Ks(ws, Math.max(ws, Es))
                                  }
                                }), (0, qs.jsx)("input", {
                                  type: "range",
                                  min: Gs,
                                  max: us,
                                  step: ns,
                                  value: Math.min(us, Es),
                                  "aria-label": `Maximum ${ws.toLowerCase()}`,
                                  onChange: ss => {
                                    const ws = Number(ss.target.value);
                                    Ks(Math.min(ws, cs), ws)
                                  }
                                })]
                              })]
                            })
                          }

                          function wn(ss) {
                            let {
                              label: ws,
                              min: Gs,
                              max: us,
                              step: ns,
                              value: cs,
                              onChange: Es,
                              format: Ks = String
                            } = ss;
                            return (0, qs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, qs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, qs.jsx)("span", {
                                  children: ws
                                }), (0, qs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Ks(cs)
                                })]
                              }), (0, qs.jsx)("input", {
                                type: "range",
                                min: Gs,
                                max: us,
                                step: ns,
                                value: Math.min(us, Math.max(Gs, cs)),
                                "aria-label": ws,
                                onChange: ss => {
                                  Es(Number(ss.target.value))
                                }
                              })]
                            })
                          }

                          function Gn(ss) {
                            let {
                              opts: ws,
                              onChange: Gs
                            } = ss;
                            const us = ws.colorGradients;
                            if (!aG(us)) return (0, qs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, qs.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, qs.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, qs.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: us.map(((ss, ws) => (0, qs.jsx)("input", {
                                  type: "color",
                                  value: (0, iu.d)(ss.color),
                                  "aria-label": `Colour ${ws+1}`,
                                  onChange: ss => {
                                    const ns = [...us];
                                    ns[ws] = {
                                      color: (0, iu.b)(ss.target.value)
                                    }, Gs(ns)
                                  }
                                }, ws)))
                              })]
                            });
                            const ns = (ss, ws) => {
                              const ns = [...us];
                              ns[ss] = ws, Gs(ns)
                            };
                            return (0, qs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, qs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, qs.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, qs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), us.map(((ss, ws) => {
                                var Gs;
                                const us = null !== (Gs = ss.maxColor) && void 0 !== Gs ? Gs : ss.minColor;
                                return (0, qs.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, qs.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ss.timeFraction), "%"]
                                  }), (0, qs.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,iu.d)(ss.minColor)}, ${(0,iu.d)(us)})`
                                    }
                                  }), (0, qs.jsx)("input", {
                                    type: "color",
                                    value: (0, iu.d)(ss.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: Gs => {
                                      ns(ws, {
                                        ...ss,
                                        minColor: [...(0, iu.b)(Gs.target.value), ss.minColor[3]]
                                      })
                                    }
                                  }), (0, qs.jsx)("input", {
                                    type: "color",
                                    value: (0, iu.d)(us),
                                    "aria-label": `Maximum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: Gs => {
                                      ns(ws, {
                                        ...ss,
                                        maxColor: [...(0, iu.b)(Gs.target.value), us[3]]
                                      })
                                    }
                                  })]
                                }, ws)
                              }))]
                            })
                          }
                          const un = [-.5, -.5, -.5],
                            nn = [.5, .5, .5],
                            cn = [0, 1, 2, 3, 4, 5, 6, 7].map((ss => [1 & ss ? nn[0] : un[0], 2 & ss ? nn[1] : un[1], 4 & ss ? nn[2] : un[2]]));class En {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ss, ws, Gs, us) {
                              const ns = Math.round(31 * ws),
                                cs = Math.round(31 * Gs),
                                Es = Math.round(31 * us),
                                Ks = `${ns}|${cs}|${Es}`;
                              let bs = this.tints.get(ss);
                              (!bs || bs.size > 2e3) && (bs = new Map, this.tints.set(ss, bs));
                              let os = bs.get(Ks);
                              if (os) return os;
                              os = document.createElement("canvas"), os.width = ss.naturalWidth || 16, os.height = ss.naturalHeight || 16;
                              const Zs = os.getContext("2d");
                              return Zs ? (Zs.imageSmoothingEnabled = !1, Zs.drawImage(ss, 0, 0, os.width, os.height), Zs.globalCompositeOperation = "multiply", Zs.fillStyle = `rgb(${ns/31*255}, ${cs/31*255}, ${Es/31*255})`, Zs.fillRect(0, 0, os.width, os.height), Zs.globalCompositeOperation = "destination-in", Zs.drawImage(ss, 0, 0, os.width, os.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), bs.set(Ks, os), os
                            }
                          }

                          function Jn(ss) {
                            let {
                              opts: ws,
                              textureUrl: Gs,
                              burst: ns,
                              paused: cs
                            } = ss;
                            const Es = (0, us.useRef)(null),
                              Ks = (0, us.useRef)(ws);
                            Ks.current = ws;
                            const bs = (0, us.useRef)(cs);
                            bs.current = cs;
                            const os = (0, us.useRef)(null),
                              Zs = (0, us.useRef)(null),
                              Us = (0, us.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ss) {
                                let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Gs = [-.5, -.5, -.5],
                                  us = [.5, .5, .5];
                                let ns = .5;
                                for (let cs = 0; cs < 40; cs++) {
                                  const cs = NG(ss, Gs, us, ws),
                                    Es = Math.max(cs.life / 30, .001);
                                  for (; dG(cs, ss.gravity, Es);) ns = Math.max(ns, Math.hypot(cs.pos[0], cs.pos[1], cs.pos[2]) + cs.size / 2)
                                }
                                return ns
                              }(ws)))), [ws]),
                              Ps = (0, us.useRef)(Us);
                            return Ps.current = Us, (0, us.useEffect)((() => {
                              if (os.current = null, !Gs) return;
                              const ss = new Image;
                              let ws = !1;
                              return ss.onload = () => {
                                ws || (os.current = ss)
                              }, ss.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Gs}`)
                              }, ss.src = Gs, () => {
                                ws = !0
                              }
                            }), [Gs]), (0, us.useEffect)((() => {
                              var ss;
                              null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
                            }), [ws, ns]), (0, us.useEffect)((() => {
                              const ss = Es.current,
                                ws = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
                              if (!ss || !ws) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Gs = new En;
                              let us = [],
                                ns = 0,
                                cs = -.7,
                                Us = Ps.current,
                                xs = performance.now(),
                                qs = 0,
                                ks = !0,
                                Qs = null;
                              const Ms = () => {
                                const ss = Ks.current,
                                  ws = Math.min(400, Math.max(0, Math.ceil(ss.manualEmitCount)));
                                us = [];
                                for (let Gs = 0; Gs < ws; Gs++) us.push(NG(ss, un, nn, Math.random));
                                ns = 0
                              };
                              Zs.current = Ms, Ms();
                              const ls = Es => {
                                qs = requestAnimationFrame(ls);
                                const Zs = Math.min(.05, (Es - xs) / 1e3);
                                if (xs = Es, !ks) return;
                                const Cs = window.devicePixelRatio || 1,
                                  ms = Math.round(ss.clientWidth * Cs),
                                  gs = Math.round(ss.clientHeight * Cs);
                                if (0 === ms || 0 === gs) return;
                                ss.width === ms && ss.height === gs || (ss.width = ms, ss.height = gs);
                                const rs = Ks.current;
                                null === Qs && (cs += .18 * Zs), Us += (Ps.current - Us) * Math.min(1, 4 * Zs);
                                const Ds = .6 * Zs;
                                us = us.filter((ss => dG(ss, rs.gravity, Ds))), 0 !== us.length || bs.current || (ns += Zs, ns > .6 && Ms());
                                const ys = function(ss, ws, Gs, us) {
                                  const ns = 3.2 * us,
                                    cs = .44 * Math.min(ss, ws) * ns / us,
                                    Es = Math.cos(Gs),
                                    Ks = Math.sin(Gs),
                                    bs = Math.cos(.42),
                                    os = Math.sin(.42);
                                  return (Gs, us, Zs) => {
                                    const Us = Gs * Ks + Zs * Es,
                                      Ps = ns - (us * os + Us * bs);
                                    if (Ps < .05) return null;
                                    const xs = cs / Ps;
                                    return {
                                      x: ss / 2 + (Gs * Es - Zs * Ks) * xs,
                                      y: ws / 2 - (us * bs - Us * os) * xs,
                                      scale: xs,
                                      depth: Ps
                                    }
                                  }
                                }(ms, gs, cs, Us);
                                ! function(ss, ws, Gs, us, ns) {
                                  const cs = ss.createLinearGradient(0, 0, 0, Gs);
                                  cs.addColorStop(0, "#23262d"), cs.addColorStop(1, "#16181c"), ss.globalCompositeOperation = "source-over", ss.globalAlpha = 1, ss.fillStyle = cs, ss.fillRect(0, 0, ws, Gs);
                                  const Es = (ws, Gs) => {
                                      const ns = us(ws[0], ws[1], ws[2]),
                                        cs = us(Gs[0], Gs[1], Gs[2]);
                                      ns && cs && (ss.beginPath(), ss.moveTo(ns.x, ns.y), ss.lineTo(cs.x, cs.y), ss.stroke())
                                    },
                                    Ks = Math.ceil(ns) + 1,
                                    bs = un[1];
                                  ss.lineWidth = 1, ss.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let os = -Ks; os <= Ks; os++) Es([os + .5, bs, .5 - Ks], [os + .5, bs, Ks + .5]), Es([.5 - Ks, bs, os + .5], [Ks + .5, bs, os + .5]);
                                  ss.strokeStyle = "rgba(255, 255, 255, 0.28)", ss.setLineDash([4, 4]);
                                  for (const os of cn)
                                    for (const ss of cn) {
                                      const ws = [0, 1, 2].filter((ws => os[ws] !== ss[ws]));
                                      1 === ws.length && os[ws[0]] < ss[ws[0]] && Es(os, ss)
                                    }
                                  ss.setLineDash([])
                                }(ws, ms, gs, ys, Us);
                                const Fs = os.current,
                                  zs = us.map((ss => ({
                                    particle: ss,
                                    at: ys(ss.pos[0], ss.pos[1], ss.pos[2])
                                  }))).filter((ss => null !== ss.at)).sort(((ss, ws) => ws.at.depth - ss.at.depth));
                                ws.imageSmoothingEnabled = !1;
                                for (const ss of function(ss) {
                                    switch (ss) {
                                      case VG.e.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case VG.e.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case VG.e.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case VG.e.MultiplyAdd:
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
                                  }(rs.blendMode)) {
                                  ws.globalCompositeOperation = ss.operation;
                                  for (const {
                                      particle: us,
                                      at: ns
                                    }
                                    of zs) {
                                    const [cs, Es, Ks, bs] = AG(us), os = Math.max(1, us.size * ns.scale);
                                    ws.globalAlpha = ss.usesAlpha ? Math.min(1, Math.max(0, bs)) : 1, Fs ? ws.drawImage(Gs.get(Fs, cs, Es, Ks), ns.x - os / 2, ns.y - os / 2, os, os) : (ws.fillStyle = `rgb(${255*cs}, ${255*Es}, ${255*Ks})`, ws.fillRect(ns.x - os / 2, ns.y - os / 2, os, os))
                                  }
                                }
                                ws.globalCompositeOperation = "source-over", ws.globalAlpha = 1
                              };
                              qs = requestAnimationFrame(ls);
                              const Cs = new IntersectionObserver((ss => {
                                let [ws] = ss;
                                ks = ws.isIntersecting
                              }));
                              Cs.observe(ss);
                              const ms = ws => {
                                  Qs = ws.clientX, ss.setPointerCapture(ws.pointerId)
                                },
                                gs = ss => {
                                  null !== Qs && (cs += .01 * (ss.clientX - Qs), Qs = ss.clientX)
                                },
                                rs = () => {
                                  Qs = null
                                };
                              return ss.addEventListener("pointerdown", ms), ss.addEventListener("pointermove", gs), ss.addEventListener("pointerup", rs), ss.addEventListener("pointercancel", rs), () => {
                                cancelAnimationFrame(qs), Cs.disconnect(), Zs.current = null, ss.removeEventListener("pointerdown", ms), ss.removeEventListener("pointermove", gs), ss.removeEventListener("pointerup", rs), ss.removeEventListener("pointercancel", rs)
                              }
                            }), []), (0, qs.jsx)("canvas", {
                              ref: Es,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${ws.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Kn = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            jn = [{
                              mode: VG.e.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: VG.e.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: VG.e.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: VG.e.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: VG.e.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            bn = (0, us.forwardRef)((function(ss, ws) {
                              var Gs, ns;
                              let {
                                textures: Es
                              } = ss;
                              const Ks = mu(),
                                bs = (0, us.useRef)(null),
                                [os, Zs] = (0, us.useState)(pG),
                                [Us, Ps] = (0, us.useState)("example"),
                                [xs, ks] = (0, us.useState)(0),
                                [Ms, ls] = (0, us.useState)(!1),
                                ms = ss => {
                                  const ws = "example" === ss ? pG : LG(ss);
                                  ws && (Zs(ws), Ps(ss))
                                };
                              (0, us.useImperativeHandle)(ws, (() => ({
                                preview: ss => {
                                  var ws;
                                  ms(ss), null === (ws = bs.current) || void 0 === ws || ws.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const gs = ss => {
                                  Zs({
                                    ...os,
                                    ...ss
                                  }), Ps(null)
                                },
                                rs = function(ss, ws) {
                                  if (null !== ws) return `${Gu}    presetId: "${ws}",\n${uu}\n})`;
                                  const Gs = ss.velocityGradients.map((ss => `        {\n            timeFraction: ${iG(ss.timeFraction)},\n            factor: ${iG(ss.factor)},\n            factor2: ${iG(ss.factor2)},\n        },`)),
                                    us = [`    dir1: ${su(ss.dir1)},`, `    dir2: ${su(ss.dir2)},`, uu, `    texture: "${ss.texture}",`, `    minLifeTime: ${iG(ss.minLifeTime)},`, `    maxLifeTime: ${iG(ss.maxLifeTime)},`, `    minEmitPower: ${iG(ss.minEmitPower)},`, `    maxEmitPower: ${iG(ss.maxEmitPower)},`, `    minSize: ${iG(ss.minSize)},`, `    maxSize: ${iG(ss.maxSize)},`, `    manualEmitCount: ${iG(ss.manualEmitCount)},`, `    gravity: ${su(ss.gravity)},`, `    colorGradients: ${wu(ss.colorGradients,"    ")},`, `    velocityGradients: ${Gs.length>0?`[\n${Gs.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${iG(ss.blendMode)},`];
                                  return void 0 !== ss.hideDist && us.push(`    hideDist: ${iG(ss.hideDist)},`), `${Gu}${us.join("\n")}\n})`
                                }(os, null === Us || "example" === Us ? null : Us),
                                ys = Es.includes(os.texture) ? Es : [...Es, os.texture];
                              return (0, qs.jsxs)("section", {
                                ref: bs,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, qs.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, qs.jsxs)("div", {
                                    children: [(0, qs.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, qs.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, qs.jsx)(Cs, {
                                    text: rs,
                                    label: "Copy code"
                                  })]
                                }), (0, qs.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, qs.jsx)("button", {
                                    type: "button",
                                    className: cs()("DocsVariantChip", {
                                      Active: "example" === Us
                                    }),
                                    onClick: () => {
                                      ms("example")
                                    },
                                    children: "Example"
                                  }), Kn.filter((ss => null !== LG(ss))).map((ss => (0, qs.jsx)("button", {
                                    type: "button",
                                    className: cs()("DocsVariantChip", {
                                      Active: Us === ss
                                    }),
                                    onClick: () => {
                                      ms(ss)
                                    },
                                    children: ss
                                  }, ss))), (0, qs.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Us && void 0 !== Us ? Us : "custom",
                                    "aria-label": "Preset",
                                    onChange: ss => {
                                      ms(ss.target.value)
                                    },
                                    children: [(0, qs.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Us && (0, qs.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), WG.e.map((ss => (0, qs.jsx)("option", {
                                      value: ss,
                                      children: ss
                                    }, ss)))]
                                  })]
                                }), (0, qs.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, qs.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, qs.jsx)(Jn, {
                                      opts: os,
                                      textureUrl: null !== (Gs = null === Ks || void 0 === Ks ? void 0 : Ks.getParticleTextureUrl(os.texture)) && void 0 !== Gs ? Gs : null,
                                      burst: xs,
                                      paused: Ms
                                    }), (0, qs.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, qs.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          ks(xs + 1)
                                        },
                                        children: [(0, qs.jsx)(Qs, {
                                          name: "replay"
                                        }), (0, qs.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, qs.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Ms,
                                        onClick: () => {
                                          ls(!Ms)
                                        },
                                        children: [(0, qs.jsx)(Qs, {
                                          name: Ms ? "play" : "pause"
                                        }), (0, qs.jsx)("span", {
                                          children: Ms ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, qs.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, qs.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, qs.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, qs.jsx)("span", {
                                          children: "Texture"
                                        }), (0, qs.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: os.texture
                                        })]
                                      }), (0, qs.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: ys.map((ss => {
                                          var ws;
                                          const Gs = null !== (ws = null === Ks || void 0 === Ks ? void 0 : Ks.getParticleTextureUrl(ss)) && void 0 !== ws ? ws : null;
                                          return (0, qs.jsx)("button", {
                                            type: "button",
                                            className: cs()("DocsParticleTexture", {
                                              Active: os.texture === ss
                                            }),
                                            title: ss,
                                            "aria-label": ss,
                                            "aria-pressed": os.texture === ss,
                                            onClick: () => {
                                              gs({
                                                texture: ss
                                              })
                                            },
                                            children: Gs ? (0, qs.jsx)("img", {
                                              src: Gs,
                                              alt: ""
                                            }) : (0, qs.jsx)(Qs, {
                                              name: "image"
                                            })
                                          }, ss)
                                        }))
                                      })]
                                    }), (0, qs.jsx)(wn, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: os.manualEmitCount,
                                      onChange: ss => {
                                        gs({
                                          manualEmitCount: ss
                                        })
                                      }
                                    }), (0, qs.jsx)(sn, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: os.minLifeTime,
                                      high: os.maxLifeTime,
                                      onChange: (ss, ws) => {
                                        gs({
                                          minLifeTime: ss,
                                          maxLifeTime: ws
                                        })
                                      }
                                    }), (0, qs.jsx)(sn, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: os.minEmitPower,
                                      high: os.maxEmitPower,
                                      onChange: (ss, ws) => {
                                        gs({
                                          minEmitPower: ss,
                                          maxEmitPower: ws
                                        })
                                      }
                                    }), (0, qs.jsx)(sn, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: os.minSize,
                                      high: os.maxSize,
                                      onChange: (ss, ws) => {
                                        gs({
                                          minSize: ss,
                                          maxSize: ws
                                        })
                                      }
                                    }), (0, qs.jsx)(wn, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (ns = os.gravity[1]) && void 0 !== ns ? ns : 0,
                                      onChange: ss => {
                                        var ws, Gs;
                                        gs({
                                          gravity: [null !== (ws = os.gravity[0]) && void 0 !== ws ? ws : 0, ss, null !== (Gs = os.gravity[2]) && void 0 !== Gs ? Gs : 0]
                                        })
                                      }
                                    }), (0, qs.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, qs.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, qs.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, qs.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: os.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ss => {
                                          gs({
                                            blendMode: Number(ss.target.value)
                                          })
                                        },
                                        children: jn.map((ss => {
                                          let {
                                            mode: ws,
                                            label: Gs
                                          } = ss;
                                          return (0, qs.jsx)("option", {
                                            value: ws,
                                            children: Gs
                                          }, ws)
                                        }))
                                      })]
                                    }), (0, qs.jsx)(Gn, {
                                      opts: os,
                                      onChange: ss => {
                                        gs({
                                          colorGradients: ss
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, qs.jsx)(Ds, {
                                  code: rs,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Zn = Gs(6278),
                            Un = Gs(2277);

                          function Pn(ss, ws) {
                            return ss ? Zn.e.includes(ws) ? ss.getIngameIconUrl(ws) : ss.getItemIconUrl(ws) : null
                          }

                          function xn(ss) {
                            var ws, Gs, us;
                            let {
                              part: ns,
                              assets: Es
                            } = ss;
                            const Ks = Pn(Es, ns.icon),
                              bs = null !== (ws = null === (Gs = ns.style) || void 0 === Gs ? void 0 : Gs.fontSize) && void 0 !== ws ? ws : "1.8em",
                              os = (0, Ww.$b)(ns.style);
                            return (0, qs.jsxs)("span", {
                              className: cs()("DocsBloxdTextIcon", {
                                Missing: !Ks
                              }),
                              style: {
                                width: bs,
                                height: bs,
                                opacity: null === (us = ns.style) || void 0 === us ? void 0 : us.opacity
                              },
                              title: Ks ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Ks && os && (0, qs.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: os,
                                  maskImage: `url("${Ks}")`,
                                  WebkitMaskImage: `url("${Ks}")`
                                }
                              }), Ks ? (0, qs.jsx)("img", {
                                src: Ks,
                                alt: "",
                                className: cs()({
                                  Tinted: os
                                })
                              }) : (0, qs.jsx)(Qs, {
                                name: "image"
                              })]
                            })
                          }

                          function qn(ss) {
                            let {
                              parts: ws,
                              className: Gs
                            } = ss;
                            const us = mu(),
                              ns = [];
                            let Es = [];
                            const Ks = ss => {
                              Es.length > 0 && (ns.push((0, qs.jsx)(Un.b, {
                                text: Es
                              }, `run-${ss}`)), Es = [])
                            };
                            return ws.forEach(((ss, ws) => {
                              "icon" !== Yw(ss) || Lw(ss.icon) ? Es.push(ss) : (Ks(ws), ns.push((0, qs.jsx)(xn, {
                                part: ss,
                                assets: us
                              }, `icon-${ws}`)))
                            })), Ks(ws.length), (0, qs.jsx)("div", {
                              className: cs()("DocsStyledTextPreview", Gs),
                              children: ns
                            })
                          }
                          const kn = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Qn = null;

                          function Mn(ss) {
                            if (Qn ??= document.createElement("canvas").getContext("2d"), !Qn) return "#000000";
                            Qn.fillStyle = "#000000", Qn.fillStyle = ss;
                            const ws = Qn.fillStyle;
                            return ws.startsWith("#") ? ws : "#000000"
                          }

                          function Cn(ss) {
                            let {
                              value: ws,
                              label: Gs,
                              onChange: us
                            } = ss;
                            return (0, qs.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, qs.jsx)("input", {
                                type: "color",
                                value: Mn(ws),
                                "aria-label": `${Gs} picker`,
                                onChange: ss => {
                                  us(ss.target.value)
                                }
                              }), (0, qs.jsx)("input", {
                                type: "text",
                                value: ws,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Gs,
                                spellCheck: !1,
                                onChange: ss => {
                                  us(ss.target.value)
                                }
                              })]
                            })
                          }

                          function mn(ss) {
                            let {
                              value: ws,
                              fontAwesomeIcons: Gs,
                              onChange: ns
                            } = ss;
                            const Es = mu(),
                              [Ks, bs] = (0, us.useState)(Lw(ws) ? "fontAwesome" : "bloxd"),
                              [os, Zs] = (0, us.useState)(""),
                              Us = os.trim().toLowerCase(),
                              Ps = "bloxd" === Ks ? Zn.e : Gs,
                              xs = Us ? Ps.filter((ss => ss.toLowerCase().includes(Us))) : Ps;
                            return (0, qs.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, qs.jsx)("input", {
                                type: "text",
                                value: ws,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ss => {
                                  ns(ss.target.value)
                                }
                              }), (0, qs.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, qs.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ss => (0, qs.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Ks === ss,
                                    className: cs()("DocsVariantChip", {
                                      Active: Ks === ss
                                    }),
                                    onClick: () => {
                                      bs(ss)
                                    },
                                    children: "bloxd" === ss ? `Bloxd icons (${Zn.e.length})` : `Font Awesome (${Gs.length})`
                                  }, ss))), (0, qs.jsx)("input", {
                                    type: "search",
                                    value: os,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ss => {
                                      Zs(ss.target.value)
                                    }
                                  })
                                ]
                              }), (0, qs.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [xs.map((ss => {
                                  const Gs = "bloxd" === Ks ? Pn(Es, ss) : null;
                                  return (0, qs.jsx)("button", {
                                    type: "button",
                                    title: ss,
                                    "aria-label": ss,
                                    "aria-pressed": ss === ws,
                                    className: cs()("DocsIconPickerOption", {
                                      Active: ss === ws
                                    }),
                                    onClick: () => {
                                      ns(ss)
                                    },
                                    children: "fontAwesome" === Ks ? (0, qs.jsx)(gG.e, {
                                      name: ss
                                    }) : Gs ? (0, qs.jsx)("img", {
                                      src: Gs,
                                      alt: ""
                                    }) : (0, qs.jsx)(Qs, {
                                      name: "image"
                                    })
                                  }, ss)
                                })), 0 === xs.length && (0, qs.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", os, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function gn(ss) {
                            let {
                              property: ws,
                              value: Gs,
                              fontAwesomeIcons: us,
                              onChange: ns
                            } = ss;
                            const {
                              field: cs,
                              label: Es
                            } = ws, Ks = ss => "" !== ss || ws.isRequired ? ss : void 0;
                            switch (cs.kind) {
                              case "text":
                                return cs.multiline ? (0, qs.jsx)("textarea", {
                                  value: String(null !== Gs && void 0 !== Gs ? Gs : ""),
                                  rows: 2,
                                  "aria-label": Es,
                                  onChange: ss => {
                                    ns(ss.target.value)
                                  }
                                }) : (0, qs.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Gs && void 0 !== Gs ? Gs : ""),
                                  "aria-label": Es,
                                  onChange: ss => {
                                    ns(Ks(ss.target.value))
                                  }
                                });
                              case "size":
                                return (0, qs.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Gs && void 0 !== Gs ? Gs : ""),
                                  placeholder: ws.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Es,
                                  spellCheck: !1,
                                  onChange: ss => {
                                    ns(Ks(ss.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, qs.jsx)(Cn, {
                                  value: String(null !== Gs && void 0 !== Gs ? Gs : ""),
                                  label: Es,
                                  onChange: ss => {
                                    ns(Ks(ss))
                                  }
                                });
                              case "colours": {
                                const ss = Array.isArray(Gs) ? Gs : [],
                                  ws = ss => {
                                    ns(ss.length > 0 ? ss : void 0)
                                  };
                                return (0, qs.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ss.map(((Gs, us) => (0, qs.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, qs.jsx)(Cn, {
                                      value: Gs,
                                      label: `${Es} ${us+1}`,
                                      onChange: Gs => {
                                        ws(ss.map(((ss, ws) => ws === us ? Gs : ss)))
                                      }
                                    }), (0, qs.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${us+1}`,
                                      onClick: () => {
                                        ws(ss.filter(((ss, ws) => ws !== us)))
                                      },
                                      children: (0, qs.jsx)(Qs, {
                                        name: "cross"
                                      })
                                    })]
                                  }, us))), (0, qs.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Gs;
                                      ws([...ss, null !== (Gs = ss.at(-1)) && void 0 !== Gs ? Gs : "#ffffff"])
                                    },
                                    children: [(0, qs.jsx)(Qs, {
                                      name: "plus"
                                    }), 0 === ss.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var bs;
                                const ss = "number" === typeof Gs ? Gs : Number(null !== (bs = ws.defaultText) && void 0 !== bs ? bs : 0);
                                return (0, qs.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, qs.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ss,
                                    "aria-label": Es,
                                    onChange: ss => {
                                      ns(Number(ss.target.value))
                                    }
                                  }), (0, qs.jsx)("output", {
                                    children: ss.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, qs.jsxs)("select", {
                                  value: String(null !== Gs && void 0 !== Gs ? Gs : ""),
                                  "aria-label": Es,
                                  onChange: ss => {
                                    ns(Ks(ss.target.value))
                                  },
                                  children: [!ws.isRequired && (0, qs.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", ws.defaultText, ")"]
                                  }), cs.options.map((ss => (0, qs.jsx)("option", {
                                    value: ss,
                                    children: ss
                                  }, ss)))]
                                });
                              case "icon":
                                return (0, qs.jsx)(mn, {
                                  value: String(null !== Gs && void 0 !== Gs ? Gs : ""),
                                  fontAwesomeIcons: us,
                                  onChange: ns
                                })
                            }
                          }

                          function rn(ss) {
                            let ws;
                            try {
                              ws = JSON.parse(ss)
                            } catch (Gs) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Gs.message}`
                              }
                            }
                            return cG(ws) ? {
                              part: ws,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Dn(ss) {
                            let {
                              parts: ws,
                              index: Gs,
                              fontAwesomeIcons: ns,
                              onChange: cs,
                              uL: Es,
                              onClose: Ks
                            } = ss;
                            const bs = (0, us.useContext)(Qw),
                              Zs = (0, us.useRef)(null),
                              Us = ws[Gs],
                              Ps = Yw(Us),
                              [xs, ks] = (0, us.useState)((() => JSON.stringify(Us, null, 2))),
                              Ms = (0, us.useMemo)((() => "other" === Ps ? rn(xs).error : null), [Ps, xs]);
                            (0, us.useEffect)((() => {
                              var ss;
                              null === (ss = Zs.current) || void 0 === ss || ss.focus()
                            }), []);
                            const ls = (0, qs.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && Ks()
                              },
                              children: (0, qs.jsxs)("div", {
                                ref: Zs,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Gs+1}: ${pw[Ps]}`,
                                tabIndex: -1,
                                onKeyDown: ss => {
                                  "Escape" === ss.key ? (ss.stopPropagation(), Ks()) : "Tab" === ss.key && Zs.current && function(ss, ws) {
                                    const Gs = Array.from(ss.querySelectorAll(qw.e)),
                                      us = Gs[0],
                                      ns = Gs.at(-1);
                                    if (!us || !ns) return;
                                    const cs = document.activeElement;
                                    !ws.shiftKey || cs !== us && cs !== ss ? ws.shiftKey || cs !== ns || (ws.preventDefault(), us.focus()) : (ws.preventDefault(), ns.focus())
                                  }(Zs.current, ss)
                                },
                                children: [(0, qs.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, qs.jsxs)("div", {
                                    children: [(0, qs.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Gs + 1]
                                    }), (0, qs.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: pw[Ps]
                                    })]
                                  }), (0, qs.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Ks,
                                    children: (0, qs.jsx)(Qs, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, qs.jsx)(qn, {
                                  parts: ws,
                                  className: "DocsTextDialogPreview"
                                }), (0, qs.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Ps ? (0, qs.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, qs.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, qs.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: xs,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ss => {
                                        ks(ss.target.value);
                                        const ws = rn(ss.target.value);
                                        null !== ws.part && cs(ws.part)
                                      }
                                    }), Ms && (0, qs.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Ms
                                    })]
                                  }) : fw[Ps].map((ss => {
                                    const ws = Xw(Us, ss.path),
                                      Gs = ss.isRequired ? JSON.stringify(dw(Us, ss.path)) === JSON.stringify(Us) : void 0 === ws;
                                    return (0, qs.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, qs.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, qs.jsx)("span", {
                                          children: ss.label
                                        }), (0, qs.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Gs,
                                          "aria-label": `Reset ${ss.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            cs(dw(Us, ss.path))
                                          },
                                          children: [(0, qs.jsx)(Qs, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, qs.jsx)(gn, {
                                        property: ss,
                                        value: ws,
                                        fontAwesomeIcons: ns,
                                        onChange: ws => {
                                          cs(Aw(Us, ss.path, ws))
                                        }
                                      }), !ss.isRequired && (0, qs.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ss.defaultText]
                                      })]
                                    }, ss.path.join("."))
                                  }))
                                }), (0, qs.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, qs.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Es,
                                    children: [(0, qs.jsx)(Qs, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, qs.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Ks,
                                    children: "Done"
                                  })]
                                }), (0, qs.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: kn.map((ss => (0, qs.jsx)("option", {
                                    value: ss
                                  }, ss)))
                                })]
                              })
                            });
                            return bs ? (0, os.createPortal)(ls, bs) : ls
                          }
                          const yn = [{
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
                            Fn = Object.keys(vw);

                          function zn(ss) {
                            let {
                              fontAwesomeIcons: ws
                            } = ss;
                            const [Gs, ns] = (0, us.useState)(yn[0].parts), [Es, Ks] = (0, us.useState)((() => GG(yn[0].parts))), [bs, os] = (0, us.useState)(null), [Zs, Us] = (0, us.useState)(!1), [Ps, xs] = (0, us.useState)(null), [ks, Ms] = (0, us.useState)(!1), [ls, Cs] = (0, us.useState)(null), ms = (0, us.useRef)(null), gs = GG(Gs);
                            (0, us.useLayoutEffect)((() => {
                              var ss;
                              if (!ls) return;
                              const ws = ss => {
                                  var ws;
                                  return null === (ws = ms.current) || void 0 === ws ? void 0 : ws.querySelector(`[data-focus-key="${ss}"]`)
                                },
                                Gs = ws(ls.key);
                              null === (ss = Gs && !Gs.disabled ? Gs : ws(ls.fallback)) || void 0 === ss || ss.focus(), Cs(null)
                            }), [ls]);
                            const rs = ss => {
                                ns(ss), Ks(GG(ss)), os(null)
                              },
                              ys = ss => {
                                rs(Gs.filter(((ws, Gs) => Gs !== ss))), Cs({
                                  key: `edit-${Math.min(ss,Gs.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Fs = (ss, ws) => {
                                const us = [...Gs],
                                  [ns] = us.splice(ss, 1);
                                us.splice(ss + ws, 0, ns), rs(us);
                                Cs({
                                  key: `${ws<0?"up":"down"}-${ss+ws}`,
                                  fallback: `edit-${ss+ws}`
                                })
                              };
                            return (0, qs.jsxs)("section", {
                              ref: ms,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, qs.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, qs.jsxs)("div", {
                                  children: [(0, qs.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, qs.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, qs.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: yn.map((ss => (0, qs.jsx)("button", {
                                  type: "button",
                                  className: cs()("DocsVariantChip", {
                                    Active: gs === GG(ss.parts)
                                  }),
                                  onClick: () => {
                                    rs(ss.parts)
                                  },
                                  children: ss.label
                                }, ss.label)))
                              }), (0, qs.jsx)(qn, {
                                parts: Gs,
                                className: "DocsTextEditorPreview"
                              }), (0, qs.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, qs.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, qs.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, qs.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Gs.map(((ss, ws) => {
                                      const us = Yw(ss);
                                      return (0, qs.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, qs.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${ws}`,
                                          "aria-label": `Edit part ${ws+1}, ${pw[us]}`,
                                          onClick: () => {
                                            xs(ws)
                                          },
                                          children: [(0, qs.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: pw[us]
                                          }), (0, qs.jsx)(qn, {
                                            parts: [ss],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== us && (0, qs.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: iw(ss)
                                          })]
                                        }), (0, qs.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, qs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ws+1} up`,
                                            "data-focus-key": `up-${ws}`,
                                            disabled: 0 === ws,
                                            onClick: () => {
                                              Fs(ws, -1)
                                            },
                                            children: (0, qs.jsx)(Qs, {
                                              name: "chevron-up"
                                            })
                                          }), (0, qs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ws+1} down`,
                                            "data-focus-key": `down-${ws}`,
                                            disabled: ws === Gs.length - 1,
                                            onClick: () => {
                                              Fs(ws, 1)
                                            },
                                            children: (0, qs.jsx)(Qs, {
                                              name: "chevron-down"
                                            })
                                          }), (0, qs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${ws+1}`,
                                            onClick: () => {
                                              ys(ws)
                                            },
                                            children: (0, qs.jsx)(Qs, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, ws)
                                    })), 0 === Gs.length && (0, qs.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, qs.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ss => {
                                      "Escape" === ss.key && ks && (ss.stopPropagation(), Ms(!1), Cs({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, qs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": ks,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Ms(!ks)
                                      },
                                      children: [(0, qs.jsx)(Qs, {
                                        name: "plus"
                                      }), "Add a part", (0, qs.jsx)(Qs, {
                                        name: ks ? "chevron-up" : "chevron-down"
                                      })]
                                    }), ks && (0, qs.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Fn.map((ss => (0, qs.jsx)("li", {
                                        children: (0, qs.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ss => {
                                              rs([...Gs, vw[ss]]), Ms(!1), xs(Gs.length)
                                            })(ss)
                                          },
                                          children: pw[ss]
                                        })
                                      }, ss)))
                                    })]
                                  })]
                                }), (0, qs.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, qs.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, qs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Zs,
                                      onClick: () => {
                                        Us(!Zs)
                                      },
                                      children: [(0, qs.jsx)(Qs, {
                                        name: Zs ? "check" : "pencil"
                                      }), Zs ? "Done" : "Edit"]
                                    })]
                                  }), Zs ? (0, qs.jsxs)(qs.Fragment, {
                                    children: [(0, qs.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Es,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ss => {
                                        Ks(ss.target.value);
                                        const ws = EG(ss.target.value);
                                        os(ws.error), ws.parts && ns(ws.parts)
                                      }
                                    }), bs && (0, qs.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: bs
                                    })]
                                  }) : (0, qs.jsx)(Ds, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${gs})`
                                  })]
                                })]
                              }), null !== Ps && Ps < Gs.length && (0, qs.jsx)(Dn, {
                                parts: Gs,
                                index: Ps,
                                fontAwesomeIcons: ws,
                                onChange: ss => {
                                  ((ss, ws) => {
                                    rs(Gs.map(((Gs, us) => us === ss ? ws : Gs)))
                                  })(Ps, ss)
                                },
                                uL: () => {
                                  ys(Ps), xs(null)
                                },
                                onClose: () => {
                                  xs(null), Cs({
                                    key: `edit-${Ps}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var On = Gs(7128),
                            In = Gs(7107),
                            en = Gs(7121),
                            Bn = Gs(7136);
                          const Hn = 40,
                            Tn = 800,
                            hn = 150,
                            Sn = 8e3,
                            tn = 2e3;

                          function Rn(ss, ws) {
                            return 12 * Math.log2(ws / ss)
                          }

                          function Wn(ss, ws) {
                            return Math.round(ss * 2 ** (ws / 12) * 10) / 10
                          }

                          function Vn(ss) {
                            return `${ss} ms`
                          }

                          function Ln(ss) {
                            return `${ss} st`
                          }
                          const pn = [{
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

                          function vn(ss) {
                            let {
                              synth: ws,
                              onChange: Gs
                            } = ss;
                            const us = (0, On.j)(ws);
                            return (0, qs.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, qs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, qs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, qs.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, qs.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, qs.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, qs.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: On.e.map((ss => (0, qs.jsx)("button", {
                                      type: "button",
                                      className: cs()("DocsVariantChip", {
                                        Active: ws.waveform === ss
                                      }),
                                      "aria-pressed": ws.waveform === ss,
                                      onClick: () => {
                                        Gs({
                                          waveform: ss
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  })]
                                }), (0, qs.jsx)(wn, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Rn(Hn, Tn),
                                  step: .1,
                                  value: Rn(Hn, ws.pitchHz),
                                  format: () => `${ws.pitchHz} Hz`,
                                  onChange: ss => {
                                    Gs({
                                      pitchHz: Wn(Hn, ss)
                                    })
                                  }
                                }), (0, qs.jsx)(wn, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: ws.syllableMs,
                                  format: Vn,
                                  onChange: ss => {
                                    Gs({
                                      syllableMs: ss
                                    })
                                  }
                                }), (0, qs.jsx)(wn, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: ws.volume,
                                  onChange: ss => {
                                    Gs({
                                      volume: ss
                                    })
                                  }
                                })]
                              }), (0, qs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, qs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, qs.jsx)(wn, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: ws.durationMs,
                                  format: Vn,
                                  onChange: ss => {
                                    Gs({
                                      durationMs: ss
                                    })
                                  }
                                }), (0, qs.jsx)(wn, {
                                  label: "Fade in",
                                  min: 0,
                                  max: us.durationMs,
                                  step: 1,
                                  value: us.attackMs,
                                  format: Vn,
                                  onChange: ss => {
                                    Gs({
                                      attackMs: ss
                                    })
                                  }
                                }), (0, qs.jsx)(wn, {
                                  label: "Fade out",
                                  min: 0,
                                  max: us.durationMs - us.attackMs,
                                  step: 1,
                                  value: us.releaseMs,
                                  format: Vn,
                                  onChange: ss => {
                                    Gs({
                                      releaseMs: ss
                                    })
                                  }
                                }), (0, qs.jsx)(wn, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: ws.glideSemitones,
                                  format: Ln,
                                  onChange: ss => {
                                    Gs({
                                      glideSemitones: ss
                                    })
                                  }
                                }), (0, qs.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, qs.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== ws.lowpassHz,
                                    onChange: ss => {
                                      Gs({
                                        lowpassHz: ss.target.checked ? tn : null
                                      })
                                    }
                                  }), (0, qs.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== ws.lowpassHz && (0, qs.jsx)(wn, {
                                  label: "Filter",
                                  min: 0,
                                  max: Rn(hn, Sn),
                                  step: .1,
                                  value: Rn(hn, ws.lowpassHz),
                                  format: () => `${ws.lowpassHz} Hz`,
                                  onChange: ss => {
                                    Gs({
                                      lowpassHz: Wn(hn, ss)
                                    })
                                  }
                                })]
                              }), (0, qs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, qs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), pn.map((ss => {
                                  let {
                                    key: us,
                                    label: ns,
                                    max: cs
                                  } = ss;
                                  return (0, qs.jsx)(wn, {
                                    label: ns,
                                    min: 0,
                                    max: cs,
                                    step: .1,
                                    value: ws.intonation[us],
                                    format: Ln,
                                    onChange: ss => {
                                      Gs({
                                        intonation: {
                                          ...ws.intonation,
                                          [us]: ss
                                        }
                                      })
                                    }
                                  }, us)
                                }))]
                              })]
                            })
                          }
                          const Yn = Object.keys(On.f),
                            an = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function fn(ss) {
                            var ws;
                            const Gs = JSON.stringify((0, On.j)(ss));
                            return null !== (ws = Yn.find((ss => JSON.stringify((0, On.j)(On.f[ss])) === Gs))) && void 0 !== ws ? ws : null
                          }

                          function Nn(ss) {
                            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ss || null === ss) return JSON.stringify(ss);
                            return `{\n${Object.entries(ss).map((ss=>{let[Gs,us]=ss;return`${ws}    ${Gs}: ${Nn(us,`${ws}    `)},`})).join("\n")}\n${ws}}`
                          }

                          function Xn(ss, ws, Gs) {
                            const us = fn(ss),
                              ns = [`    line: ${JSON.stringify(ws)},`];
                            return Gs && ns.push(`    speakerName: ${JSON.stringify(Gs)},`), ns.push("    voice,"), `const voice = ${us?JSON.stringify(us):Nn((0,On.j)(ss))}\n\napi.setClientOption(playerId, "dialogue", {\n${ns.join("\n")}\n})`
                          }
                          const An = 400,
                            dn = 90;
                          let sc = null;

                          function wc(ss, ws, Gs) {
                            return sc ??= new AudioContext, sc.resume(), (0, Bn.c)(sc, sc.destination, ss, ws, Gs, (() => {}))
                          }

                          function Gc() {
                            const [ss, ws] = (0, us.useState)(On.f.regular), [Gs, ns] = (0, us.useState)(an[0]), [Es, Ks] = (0, us.useState)("Innkeeper"), [bs, os] = (0, us.useState)(0), Zs = Uu((ss => ss.volume)), Us = (0, us.useRef)(null), Ps = (0, us.useRef)(0), xs = (0, us.useRef)(0), ks = () => {
                              var ss;
                              null === (ss = Us.current) || void 0 === ss || ss.call(Us), Us.current = null
                            };
                            (0, us.useEffect)((() => () => {
                              var ss;
                              null === (ss = Us.current) || void 0 === ss || ss.call(Us), window.clearTimeout(Ps.current)
                            }), []);
                            const Ms = (0, us.useMemo)((() => ({
                                line: Gs,
                                speakerName: Es || void 0,
                                voice: ss
                              })), [Gs, Es, ss]),
                              ls = (0, us.useRef)(Ms);
                            ls.current = Ms;
                            const ms = fn(ss),
                              gs = ss => {
                                window.clearTimeout(Ps.current), ks();
                                const {
                                  plan: ws,
                                  synth: Gs
                                } = (0, en.h)(ss);
                                Gs && (Us.current = wc(Gs, ws.blips, Zs)), os((ss => ss + 1))
                              },
                              rs = Xn(ss, Gs, Es);
                            return (0, qs.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, qs.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, qs.jsxs)("div", {
                                  children: [(0, qs.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, qs.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, qs.jsx)(Cs, {
                                  text: rs,
                                  label: "Copy code"
                                })]
                              }), (0, qs.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Yn.map((ss => (0, qs.jsx)("button", {
                                  type: "button",
                                  className: cs()("DocsVariantChip", {
                                    Active: ms === ss
                                  }),
                                  "aria-pressed": ms === ss,
                                  onClick: () => {
                                    (ss => {
                                      const Gs = On.f[ss];
                                      ws(Gs), gs({
                                        ...Ms,
                                        voice: Gs
                                      })
                                    })(ss)
                                  },
                                  children: ss
                                }, ss))), !ms && (0, qs.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, qs.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, qs.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, qs.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, qs.jsx)(In.d, {
                                      display: Ms
                                    }, bs)
                                  }), (0, qs.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ss => {
                                      ss.preventDefault(), gs(Ms)
                                    },
                                    children: [(0, qs.jsx)("input", {
                                      value: Gs,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ss => {
                                        ns(ss.target.value)
                                      }
                                    }), (0, qs.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, qs.jsx)(Qs, {
                                        name: "play"
                                      }), (0, qs.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, qs.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: an.map((ss => (0, qs.jsx)("button", {
                                      type: "button",
                                      className: cs()("DocsVariantChip", {
                                        Active: Gs === ss
                                      }),
                                      onClick: () => {
                                        var ws;
                                        ns(ws = ss), gs({
                                          ...Ms,
                                          line: ws
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  }), (0, qs.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, qs.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, qs.jsx)("input", {
                                      value: Es,
                                      placeholder: "No name",
                                      onChange: ss => {
                                        Ks(ss.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, qs.jsx)(vn, {
                                  synth: ss,
                                  onChange: Gs => {
                                    const us = {
                                      ...ss,
                                      ...Gs
                                    };
                                    ws(us);
                                    const ns = {
                                        ...Ms,
                                        voice: us
                                      },
                                      cs = performance.now();
                                    if (cs - xs.current >= dn) {
                                      xs.current = cs, ks();
                                      const ss = (0, en.h)(ns).plan.blips[0];
                                      ss && (Us.current = wc((0, On.j)(us), [{
                                        ...ss,
                                        atMs: 0
                                      }], Zs))
                                    }
                                    window.clearTimeout(Ps.current), Ps.current = window.setTimeout((() => {
                                      gs(ls.current)
                                    }), An)
                                  }
                                })]
                              }), (0, qs.jsx)(Ds, {
                                code: rs,
                                lang: "ts"
                              })]
                            })
                          }
                          var uc = Gs(7152);
                          const nc = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            cc = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Ec = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${cc}`, "g"), uc.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, uc.m]
                            ];

                          function Jc(ss) {
                            return `${ss.pageId}#${ss.anchor}`
                          }
                          let Kc, jc, bc;

                          function oc(ss) {
                            const ws = (0, ys.h)(ss),
                              Gs = new Set;
                            for (const [, , us] of ws.matchAll(ys.b)) {
                              const ss = us.startsWith("#") ? vs(us) : null,
                                ws = ss ? Jc({
                                  pageId: ss.page.id,
                                  anchor: ss.anchor
                                }) : null;
                              null !== ws && (Kc || (Kc = new Set(ts.flatMap((ss => Is(ss.layout) ? Ls(ss).sections.map((ws => Jc({
                                pageId: ss.id,
                                anchor: ws.heading.anchor
                              }))) : [])))), Kc).has(ws) && Gs.add(ws)
                            }
                            for (const [, , us] of ws.matchAll(nc)) {
                              const ss = xw(us);
                              ss && Gs.add(Jc(ss))
                            }
                            return Gs
                          }

                          function Zc(ss, ws) {
                            const Gs = new Set,
                              us = function(ss) {
                                return ss.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ss);
                            for (const [, ns] of us.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Gs.add(ns);
                            for (const [ns, cs] of Ec)
                              for (const [, ss] of(0, uc.e)(us, ns, cs)) ws.has(ss) && Gs.add(ss);
                            return Gs
                          }

                          function Uc(ss, ws, Gs, us) {
                            const ns = ss.get(ws);
                            ns ? !us && ns.some((ss => ss.pageId === Gs.pageId)) || ns.push(Gs) : ss.set(ws, [Gs])
                          }
                          const Pc = /^[A-Za-z_$][\w$]*$/;

                          function xc(ss) {
                            return Pc.test(ss.name) ? ss.name : "options"
                          }

                          function qc(ss, ws) {
                            const Gs = ss.params.map(xc).join(", ");
                            return ws ? `${ss.name} = (${Gs}) => {\n\t\n}` : `api.${ss.name}(${Gs})`
                          }

                          function kc(ss) {
                            let {
                              method: ws,
                              isCallback: Gs
                            } = ss;
                            return (0, qs.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, qs.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Gs ? (0, qs.jsxs)(qs.Fragment, {
                                  children: [(0, qs.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ws.name
                                  }), (0, qs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, qs.jsxs)(qs.Fragment, {
                                  children: [(0, qs.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, qs.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ws.name
                                  }), (0, qs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), ws.params.map(((ss, Gs) => (0, qs.jsxs)(us.Fragment, {
                                  children: [Gs > 0 && (0, qs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, qs.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${ws.name}-${xc(ss)}`,
                                    children: ss.name
                                  })]
                                }, ss.name))), (0, qs.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Gs ? ") => " : ")"
                                }), Gs && !ws.returns && (0, qs.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), ws.returns && ws.returns.type && (0, qs.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Gs && (0, qs.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, qs.jsx)(Ow, {
                                  type: ws.returns.type
                                })]
                              })]
                            })
                          }

                          function Qc(ss) {
                            let {
                              title: ws,
                              references: Gs
                            } = ss;
                            const ns = (0, us.useContext)(kw);
                            return (0, qs.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, qs.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: ws
                              }), Gs.map((ss => (0, qs.jsx)(Es.e, {
                                to: as(ns, Ws(ss.pageId), ss.anchor),
                                children: ss.label
                              }, `${ss.pageId}#${ss.anchor}`)))]
                            })
                          }

                          function Mc(ss) {
                            var ws, Gs;
                            let {
                              pageId: us,
                              anchor: ns
                            } = ss;
                            const cs = Jc({
                                pageId: us,
                                anchor: ns
                              }),
                              Es = null !== (ws = function() {
                                if (!bc) {
                                  bc = new Map;
                                  const us = new Set(ts.filter((ss => "callbacks" === ss.layout)).flatMap((ss => Ls(ss).sections.map((ss => ss.heading.text)))));
                                  for (const ns of ts)
                                    if ("article" === ns.layout || "snippets" === ns.layout)
                                      for (const cs of (0, ys.w)(Ls(ns)))
                                        for (const {
                                            code: Es
                                          }
                                          of(0, ys.l)(cs.blocks))
                                          for (const Ks of Zc(Es, us)) {
                                            const us = Pw().get(Ks);
                                            if (us) {
                                              var ss, ws, Gs;
                                              const Es = {
                                                pageId: ns.id,
                                                anchor: null !== (ss = null === (ws = cs.heading) || void 0 === ws ? void 0 : ws.anchor) && void 0 !== ss ? ss : "",
                                                label: null !== (Gs = ns.navTitle) && void 0 !== Gs ? Gs : ns.title
                                              };
                                              Uc(bc, Jc(us), Es, !1)
                                            }
                                          }
                                }
                                return bc
                              }().get(cs)) && void 0 !== ws ? ws : [],
                              Ks = null !== (Gs = function() {
                                if (!jc) {
                                  jc = new Map;
                                  const ss = Ws("changelog");
                                  for (const ws of Ls(ss).sections) {
                                    const Gs = new Set(ws.blocks.flatMap((ss => [...oc(ss)])));
                                    for (const us of Gs) {
                                      const Gs = {
                                        pageId: ss.id,
                                        anchor: ws.heading.anchor,
                                        label: ws.heading.text
                                      };
                                      Uc(jc, us, Gs, !0)
                                    }
                                  }
                                }
                                return jc
                              }().get(cs)) && void 0 !== Gs ? Gs : [];
                            return 0 === Es.length && 0 === Ks.length ? null : (0, qs.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Es.length > 0 && (0, qs.jsx)(Qc, {
                                title: "Used in",
                                references: Es
                              }), Ks.length > 0 && (0, qs.jsx)(Qc, {
                                title: "Changelog",
                                references: Ks
                              })]
                            })
                          }

                          function lc(ss) {
                            let {
                              method: ws,
                              pageId: Gs,
                              anchor: us,
                              isCallback: ns
                            } = ss;
                            const cs = ns ? void 0 : bw().get(ws.name),
                              Es = ws.description.length > 0 || null === cs || void 0 === cs || !cs.description ? ws.description : (0, ys.y)(cs.description);
                            return (0, qs.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, qs.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, qs.jsx)(ZG, {
                                  level: 2,
                                  text: ws.name,
                                  anchor: us,
                                  className: "DocsCardTitle"
                                }), (0, qs.jsx)(Cs, {
                                  text: qc(ws, ns),
                                  label: ns ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, qs.jsx)(kc, {
                                method: ws,
                                isCallback: ns
                              }), cs && null !== cs.deprecation && (0, qs.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, qs.jsx)("strong", {
                                  children: "Deprecated"
                                }), cs.deprecation && (0, qs.jsxs)(qs.Fragment, {
                                  children: [": ", (0, qs.jsx)(yw, {
                                    text: (Ks = cs.deprecation, (0, uc.x)(Ks, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, uc.j)("`\\w"), (ss => {
                                      let [ws] = ss;
                                      return Pw().has(ws) ? `\`${ws}\`` : ws
                                    })))
                                  })]
                                })]
                              }), Es.length > 0 && (0, qs.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, qs.jsx)(qG, {
                                  blocks: Es
                                })
                              }), ws.params.length > 0 && (0, qs.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, qs.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, qs.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: ws.params.map((ss => (0, qs.jsxs)("div", {
                                    id: `${ws.name}-${xc(ss)}`,
                                    className: "DocsParam",
                                    children: [(0, qs.jsxs)("dt", {
                                      children: [(0, qs.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ss.name
                                      }), (0, qs.jsx)(Ow, {
                                        type: ss.type
                                      })]
                                    }), ss.description && (0, qs.jsx)("dd", {
                                      children: (0, qs.jsx)(yw, {
                                        text: ss.description
                                      })
                                    })]
                                  }, ss.name)))
                                })]
                              }), ws.returns && (ws.returns.type || ws.returns.description.length > 0) && (0, qs.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, qs.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, qs.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [ws.returns.type && (0, qs.jsx)(Ow, {
                                    type: ws.returns.type
                                  }), ws.returns.description.length > 0 && (0, qs.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, qs.jsx)(qG, {
                                      blocks: ws.returns.description
                                    })
                                  })]
                                })]
                              }), (0, qs.jsx)(Mc, {
                                pageId: Gs,
                                anchor: us
                              })]
                            });
                            var Ks
                          }

                          function Cc(ss) {
                            var ws;
                            return null !== ss.defaultValue && "undefined" !== ss.defaultValue ? ss.defaultValue : null !== (ws = ss.example) && void 0 !== ws ? ws : "value"
                          }

                          function mc(ss) {
                            let {
                              setting: ws,
                              pageId: Gs,
                              anchor: us,
                              setterSnippet: ns
                            } = ss;
                            const cs = null === ws.defaultValue ? null : Cw(ws.defaultValue);
                            return (0, qs.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, qs.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, qs.jsx)(ZG, {
                                  level: 2,
                                  text: ws.name,
                                  anchor: us,
                                  className: "DocsCardTitle"
                                }), (0, qs.jsx)(Cs, {
                                  text: ns(ws.name, Cc(ws)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, qs.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, qs.jsxs)("div", {
                                  children: [(0, qs.jsx)("dt", {
                                    children: "Type"
                                  }), (0, qs.jsx)("dd", {
                                    children: (0, qs.jsx)(Ow, {
                                      type: ws.type
                                    })
                                  })]
                                }), null !== ws.defaultValue && (0, qs.jsxs)("div", {
                                  children: [(0, qs.jsx)("dt", {
                                    children: "Default"
                                  }), (0, qs.jsx)("dd", {
                                    children: (0, qs.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [cs && (0, qs.jsx)(mw, {
                                        colour: cs
                                      }), ws.defaultValue]
                                    })
                                  })]
                                }), null !== ws.example && (0, qs.jsxs)("div", {
                                  children: [(0, qs.jsx)("dt", {
                                    children: "Example"
                                  }), (0, qs.jsx)("dd", {
                                    children: (0, qs.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: ws.example
                                    })
                                  })]
                                })]
                              }), ws.description.length > 0 && (0, qs.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, qs.jsx)(qG, {
                                  blocks: ws.description
                                })
                              }), (0, qs.jsx)(Mc, {
                                pageId: Gs,
                                anchor: us
                              })]
                            })
                          }

                          function gc(ss) {
                            let {
                              section: ws
                            } = ss;
                            return (0, qs.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, qs.jsx)(ZG, {
                                level: 2,
                                text: ws.heading.text,
                                anchor: ws.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, qs.jsx)("div", {
                                className: "DocsProse",
                                children: (0, qs.jsx)(qG, {
                                  blocks: ws.blocks
                                })
                              })]
                            })
                          }

                          function rc(ss) {
                            let {
                              section: ws
                            } = ss;
                            return (0, qs.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, qs.jsx)(ZG, {
                                level: ws.heading.level,
                                text: ws.heading.text,
                                anchor: ws.heading.anchor
                              }), (0, qs.jsx)(qG, {
                                blocks: ws.blocks
                              })]
                            })
                          }
                          const Dc = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function yc(ss) {
                            let {
                              page: ws,
                              section: Gs
                            } = ss;
                            if ("methods" === ws.layout || "callbacks" === ws.layout) return (0, qs.jsx)(lc, {
                              method: yG(Gs),
                              pageId: ws.id,
                              anchor: Gs.heading.anchor,
                              isCallback: "callbacks" === ws.layout
                            });
                            if ("settings" === ws.layout) {
                              const ss = function(ss) {
                                const ws = {
                                  name: ss.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const us of ss.blocks) {
                                  var Gs;
                                  if (DG(us)) continue;
                                  const ss = "paragraph" === us.kind ? us.text.match(FG) : null;
                                  if (!ss) {
                                    ws.description.push(us);
                                    continue
                                  }
                                  const ns = null !== (Gs = rG(ss[2])) && void 0 !== Gs ? Gs : ss[2];
                                  "Type" === ss[1] ? ws.type = ns : "Default" === ss[1] ? ws.defaultValue = ns : "" !== ns && (ws.example = ns)
                                }
                                return ws.type ? ws : null
                              }(Gs);
                              if (ss) return (0, qs.jsx)(mc, {
                                setting: ss,
                                pageId: ws.id,
                                anchor: Gs.heading.anchor,
                                setterSnippet: ws.setterSnippet
                              })
                            }
                            return "snippets" === ws.layout ? (0, qs.jsx)(gc, {
                              section: Gs
                            }) : "changelog" === ws.layout ? (0, qs.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, qs.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, qs.jsx)(ZG, {
                                  level: 2,
                                  text: Gs.heading.text,
                                  anchor: Gs.heading.anchor
                                })
                              }), (0, qs.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, qs.jsx)(qG, {
                                  blocks: zG(Gs.blocks)
                                })
                              })]
                            }) : ws.gallery ? (0, qs.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, qs.jsx)(ZG, {
                                level: Gs.heading.level,
                                text: Gs.heading.text,
                                anchor: Gs.heading.anchor
                              }), (0, qs.jsx)(Ou, {
                                kind: ws.gallery,
                                content: Ls(ws),
                                blocks: Gs.blocks
                              })]
                            }) : (0, qs.jsx)(rc, {
                              section: Gs
                            })
                          }

                          function Fc(ss) {
                            let {
                              page: ws,
                              onTocChange: Gs
                            } = ss;
                            const ns = Ls(ws),
                              [cs, Es] = (0, us.useState)(""),
                              Ks = "article" !== ws.layout,
                              bs = MG(ws.gallery) ? ws.gallery : null,
                              os = null !== bs,
                              Zs = cs.trim().toLowerCase(),
                              Us = (0, us.useRef)(null),
                              Ps = (0, us.useCallback)((ss => {
                                var ws;
                                null === (ws = Us.current) || void 0 === ws || ws.preview(ss)
                              }), []),
                              xs = (0, us.useMemo)((() => {
                                if (!ws.hasParticlePlayground) return [];
                                const ss = BG(ns.intro).find((ss => "names" === ss.kind && !ss.names.some((ss => null !== LG(ss.name)))));
                                return "names" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.names.map((ss => ss.name)) : []
                              }), [ws, ns]),
                              ks = (0, us.useMemo)((() => {
                                if (!ws.hasTextPlayground) return [];
                                const ss = ns.sections.flatMap((ss => ss.blocks.flatMap((ss => {
                                  var ws;
                                  return (null !== (ws = eG(ss)) && void 0 !== ws ? ws : []).flatMap((ss => Lw(ss.name) ? [ss.name] : []))
                                }))));
                                return [...new Set(ss)]
                              }), [ws, ns]),
                              Qs = (0, us.useMemo)((() => Zs ? ns.sections.filter((ss => function(ss, ws) {
                                return !!ss.heading.text.toLowerCase().includes(ws) || ss.blocks.some((ss => (0, ys.h)(ss).toLowerCase().includes(ws)))
                              }(ss, Zs))) : ns.sections), [ns, Zs]),
                              Ms = (0, us.useMemo)((() => function(ss, ws) {
                                return "article" !== ss.layout ? ws.map((ss => ({
                                  anchor: ss.heading.anchor,
                                  text: ss.heading.text,
                                  level: 2
                                }))) : ws.flatMap((ss => {
                                  const ws = ss.blocks.flatMap((ss => "heading" === ss.kind && 3 === ss.level ? [{
                                    anchor: ss.anchor,
                                    text: ss.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ss.heading.anchor,
                                    text: ss.heading.text,
                                    level: 2
                                  }, ...ws]
                                }))
                              }(ws, Qs)), [ws, Qs]);
                            return (0, us.useEffect)((() => {
                              Gs(Ms)
                            }), [Ms, Gs]), (0, qs.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, qs.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, qs.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: ns.title || ws.title
                                }), (0, qs.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: ws.summary
                                }), (0, qs.jsx)(du, {
                                  page: ws
                                }), Ks && (0, qs.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, qs.jsxs)("span", {
                                    children: [(0, qs.jsx)("strong", {
                                      children: ns.sections.length
                                    }), " ", Dc[ws.layout]]
                                  })
                                })]
                              }), "" === ws.slug && (0, qs.jsx)(eu, {}), bs && (0, qs.jsx)(hu, {
                                kind: bs
                              }, bs), ws.hasParticlePlayground && (0, qs.jsx)(bn, {
                                ref: Us,
                                textures: xs
                              }), !os && ns.intro.length > 0 && (0, qs.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: ws.gallery ? (0, qs.jsx)(lu.Provider, {
                                  value: ws.hasParticlePlayground ? Ps : null,
                                  children: (0, qs.jsx)(Ou, {
                                    kind: ws.gallery,
                                    content: ns,
                                    blocks: ns.intro
                                  })
                                }) : (0, qs.jsx)(qG, {
                                  blocks: zG(ns.intro)
                                })
                              }), ws.hasTextPlayground && (0, qs.jsx)(zn, {
                                fontAwesomeIcons: ks
                              }), ws.hasVoicePlayground && (0, qs.jsx)(Gc, {}), ws.childPageIds && (0, qs.jsx)(eu, {
                                cards: ws.childPageIds.map((ss => ({
                                  pageId: ss
                                }))),
                                label: ws.title
                              }), Ks && (0, qs.jsx)(mG, {
                                className: "DocsFilterBar",
                                value: cs,
                                placeholder: `Filter ${ns.sections.length} ${Dc[ws.layout]}\u2026`,
                                label: `Filter ${Dc[ws.layout]}`,
                                onChange: Es,
                                count: Zs ? {
                                  visible: Qs.length,
                                  total: ns.sections.length
                                } : null
                              }), !os && (0, qs.jsxs)("div", {
                                className: `DocsSections Layout-${ws.layout}`,
                                children: [Qs.map((ss => (0, qs.jsx)(yc, {
                                  page: ws,
                                  section: ss
                                }, ss.heading.anchor))), 0 === Qs.length && (0, qs.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Dc[ws.layout], " match \u201c", cs, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const zc = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Oc(ss) {
                            let {
                              entry: ws,
                              isActive: Gs,
                              onNavigate: us,
                              label: ns,
                              children: Es
                            } = ss;
                            return (0, qs.jsx)("a", {
                              href: `#${ws.anchor}`,
                              "aria-label": ns,
                              className: cs()(`Level${ws.level}`, {
                                Active: Gs
                              }),
                              "aria-current": Gs ? "location" : void 0,
                              onClick: ss => {
                                ss.preventDefault(), us(ws.anchor)
                              },
                              children: Es
                            })
                          }

                          function Ic(ss) {
                            let {
                              toc: ws,
                              activeAnchor: Gs,
                              onNavigate: ns
                            } = ss;
                            const Es = Math.max(0, ws.findIndex((ss => ss.anchor === Gs))),
                              Ks = (0, us.useRef)(null),
                              bs = (0, us.useRef)(!1);
                            (0, us.useEffect)((() => {
                              var ss, Gs;
                              const us = null === (ss = Ks.current) || void 0 === ss ? void 0 : ss.closest(".DocsToc"),
                                ns = null === (Gs = Ks.current) || void 0 === Gs ? void 0 : Gs.querySelector(".DocsTimelineNotch.Active");
                              if (!us || !ns) return;
                              let cs = 0;
                              if (Es === ws.length - 1) cs = us.scrollHeight;
                              else if (Es > 0) {
                                const ss = us.getBoundingClientRect(),
                                  ws = ns.getBoundingClientRect();
                                cs = us.scrollTop + ws.top + ws.height / 2 - (ss.top + us.clientHeight / 2)
                              }
                              us.scrollTo({
                                top: cs,
                                behavior: bs.current ? "smooth" : "auto"
                              }), bs.current = !0
                            }), [Es, ws.length]);
                            const os = [];
                            return ws.forEach(((ss, ws) => {
                              var Gs, us, ns;
                              const cs = function(ss) {
                                  const ws = ss.trim().match(zc);
                                  return ws ? {
                                    day: ws[1],
                                    month: `${ws[2]} ${ws[3]}`
                                  } : null
                                }(ss.text),
                                Es = null !== (Gs = null === cs || void 0 === cs ? void 0 : cs.month) && void 0 !== Gs ? Gs : null;
                              null !== Es && (null === (us = os.at(-1)) || void 0 === us ? void 0 : us.month) === Es || os.push({
                                month: Es,
                                entries: []
                              }), os.at(-1).entries.push({
                                entry: ss,
                                day: null !== (ns = null === cs || void 0 === cs ? void 0 : cs.day) && void 0 !== ns ? ns : null,
                                index: ws
                              })
                            })), (0, qs.jsx)("ol", {
                              ref: Ks,
                              className: "DocsTimeline",
                              children: os.map((ss => {
                                let {
                                  month: ws,
                                  entries: Gs
                                } = ss;
                                return (0, qs.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [ws && (0, qs.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: ws
                                  }), (0, qs.jsx)("ol", {
                                    children: Gs.map((ss => {
                                      let {
                                        entry: ws,
                                        day: Gs,
                                        index: us
                                      } = ss;
                                      return (0, qs.jsx)("li", {
                                        className: cs()("DocsTimelineNotch", {
                                          Passed: us < Es,
                                          Active: us === Es
                                        }),
                                        children: (0, qs.jsx)(Oc, {
                                          entry: ws,
                                          isActive: us === Es,
                                          onNavigate: ns,
                                          label: ws.text,
                                          children: (0, qs.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Gs && void 0 !== Gs ? Gs : ws.text
                                          })
                                        })
                                      }, ws.anchor)
                                    }))
                                  })]
                                }, Gs[0].entry.anchor)
                              }))
                            })
                          }

                          function ec(ss) {
                            let {
                              isChangelog: ws,
                              toc: Gs,
                              activeAnchor: us,
                              onNavigate: ns
                            } = ss;
                            return 0 === Gs.length ? null : (0, qs.jsxs)(qs.Fragment, {
                              children: [(0, qs.jsx)("div", {
                                className: "DocsTocTitle",
                                children: ws ? "Updates" : "On this page"
                              }), ws ? (0, qs.jsx)(Ic, {
                                toc: Gs,
                                activeAnchor: us,
                                onNavigate: ns
                              }) : (0, qs.jsx)("ul", {
                                children: Gs.map((ss => (0, qs.jsx)("li", {
                                  children: (0, qs.jsx)(Oc, {
                                    entry: ss,
                                    isActive: ss.anchor === us,
                                    onNavigate: ns,
                                    children: ss.text.replace(/`/g, "")
                                  })
                                }, ss.anchor)))
                              })]
                            })
                          }
                          const Bc = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            Hc = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Tc = 20,
                            hc = 10,
                            Sc = 40,
                            tc = 120;
                          let Rc;

                          function Wc(ss) {
                            const ws = ss.gallery;
                            if (!ws) return [];
                            if (MG(ws)) return function(ss) {
                              return CG(ss).entries.map((ss => ss.name))
                            }(ws).map((Gs => ({
                              page: ss,
                              anchor: TG(ws, Gs),
                              title: Gs,
                              kind: Hc[ws],
                              text: "",
                              listedUnder: ss.title
                            })));
                            const Gs = Ls(ss);
                            return (0, ys.w)(Gs).flatMap((us => {
                              const ns = us.heading ? `${ss.title} \u203a ${us.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ss.title;
                              return SG(ws, Gs, us.blocks).flatMap((Gs => "names" !== Gs.kind ? [] : Gs.names.map((us => {
                                const cs = Gs.isSongs ? "Song" : Hc[ws];
                                return {
                                  page: ss,
                                  anchor: us.anchor,
                                  title: us.name,
                                  kind: cs,
                                  text: "",
                                  listedUnder: ns
                                }
                              }))))
                            }))
                          }

                          function Vc(ss, ws, Gs) {
                            const us = ss.title.toLowerCase();
                            let ns = 0;
                            if (us === ws) ns = 100;
                            else if (us.startsWith(ws)) ns = 80;
                            else if (us.includes(ws)) ns = 60;
                            else if (Gs.every((ss => us.includes(ss)))) ns = 45;
                            else {
                              if (!ss.text.toLowerCase().includes(ws)) return 0;
                              ns = 20
                            }
                            return ns - Math.min(us.length / 10, 9) + ("Page" === ss.kind ? 8 : "Method" === ss.kind ? 3 : 0) - (ss.listedUnder ? Tc : 0)
                          }

                          function Lc(ss, ws) {
                            const Gs = ss.toLowerCase().indexOf(ws),
                              us = Math.max(0, Gs - tc / 3);
                            return `${us>0?"\u2026":""}${ss.slice(us,us+tc)}${us+tc<ss.length?"\u2026":""}`
                          }

                          function pc(ss) {
                            let {
                              text: ws,
                              query: Gs
                            } = ss;
                            const us = Gs ? ws.toLowerCase().indexOf(Gs) : -1;
                            return -1 === us ? (0, qs.jsx)(qs.Fragment, {
                              children: ws
                            }) : (0, qs.jsxs)(qs.Fragment, {
                              children: [ws.slice(0, us), (0, qs.jsx)("mark", {
                                children: ws.slice(us, us + Gs.length)
                              }), ws.slice(us + Gs.length)]
                            })
                          }

                          function vc(ss) {
                            let {
                              basePath: ws,
                              onClose: Gs
                            } = ss;
                            const ns = (0, Ks.t)(),
                              [Es, bs] = (0, us.useState)(""),
                              [os, Zs] = (0, us.useState)(0),
                              Us = (0, us.useRef)(null),
                              Ps = (0, us.useRef)(null),
                              xs = Es.trim().toLowerCase(),
                              ks = (0, us.useMemo)((() => {
                                const ss = (Rc || (Rc = ts.flatMap((ss => {
                                  const ws = Ls(ss);
                                  return [{
                                    page: ss,
                                    anchor: "",
                                    title: ss.title,
                                    kind: "Page",
                                    text: ss.summary
                                  }, ...ws.sections.flatMap((ws => {
                                    const Gs = ws.blocks.filter((ss => "paragraph" === ss.kind)).map(ys.h).join(" ").replace(/[`*]/g, ""),
                                      us = {
                                        page: ss,
                                        anchor: ws.heading.anchor,
                                        title: ws.heading.text.replace(/`/g, ""),
                                        kind: Bc[ss.layout],
                                        text: Gs
                                      },
                                      ns = ws.blocks.flatMap((ws => "article" === ss.layout && "heading" === ws.kind && 3 === ws.level ? [{
                                        page: ss,
                                        anchor: ws.anchor,
                                        title: ws.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: us.title
                                      }] : []));
                                    return [us, ...ns]
                                  })), ...Wc(ss)]
                                }))), Rc);
                                if (!xs) return ss.filter((ss => "Page" === ss.kind));
                                const ws = xs.split(/\s+/);
                                let Gs = 0;
                                return ss.map((ss => ({
                                  entry: ss,
                                  score: Vc(ss, xs, ws)
                                }))).filter((ss => ss.score > 0)).sort(((ss, ws) => ws.score - ss.score)).filter((ss => !ss.entry.listedUnder || (Gs++, Gs <= hc))).slice(0, Sc).map((ss => ss.entry))
                              }), [xs]);
                            (0, us.useEffect)((() => {
                              Zs(0)
                            }), [xs]), (0, us.useEffect)((() => {
                              const ss = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ss || void 0 === ss || ss.focus()
                              }
                            }), []), (0, us.useEffect)((() => {
                              var ss, ws;
                              null === (ss = Us.current) || void 0 === ss || null === (ws = ss.querySelector(".Active")) || void 0 === ws || ws.scrollIntoView({
                                block: "nearest"
                              })
                            }), [os]);
                            const Ms = ss => {
                              ns(as(ws, ss.page, ss.anchor)), Gs()
                            };
                            return (0, qs.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && Gs()
                              },
                              children: (0, qs.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ss => {
                                  ss.target !== Ps.current && ss.preventDefault()
                                },
                                onKeyDown: ss => {
                                  if ("Escape" === ss.key) Gs();
                                  else if ("Tab" === ss.key) {
                                    var ws;
                                    ss.preventDefault(), null === (ws = Ps.current) || void 0 === ws || ws.focus()
                                  }
                                },
                                children: [(0, qs.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, qs.jsx)(Qs, {
                                    name: "magnifying-glass"
                                  }), (0, qs.jsx)("input", {
                                    ref: Ps,
                                    autoFocus: !0,
                                    value: Es,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": ks.length > 0 ? `DocsSearchResult-${os}` : void 0,
                                    onChange: ss => {
                                      bs(ss.target.value)
                                    },
                                    onKeyDown: ss => {
                                      if ("ArrowDown" === ss.key || "ArrowUp" === ss.key) {
                                        ss.preventDefault();
                                        const ws = "ArrowDown" === ss.key ? 1 : -1;
                                        Zs((os + ws + ks.length) % Math.max(ks.length, 1))
                                      } else "Enter" === ss.key && ks[os] && Ms(ks[os])
                                    }
                                  }), (0, qs.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, qs.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Us,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!xs && (0, qs.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), ks.map(((ss, ws) => {
                                    var Gs;
                                    return (0, qs.jsxs)("li", {
                                      id: `DocsSearchResult-${ws}`,
                                      role: "option",
                                      "aria-selected": ws === os,
                                      className: cs()("DocsSearchResult", {
                                        Active: ws === os
                                      }),
                                      onMouseMove: () => {
                                        Zs(ws)
                                      },
                                      onClick: () => {
                                        Ms(ss)
                                      },
                                      children: [(0, qs.jsx)(Qs, {
                                        name: ss.page.icon
                                      }), (0, qs.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, qs.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, qs.jsx)(pc, {
                                            text: ss.title,
                                            query: xs
                                          })
                                        }), ss.text && (0, qs.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, qs.jsx)(pc, {
                                            text: Lc(ss.text, xs),
                                            query: xs
                                          })
                                        })]
                                      }), (0, qs.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ss.kind ? "Page" : null !== (Gs = ss.listedUnder) && void 0 !== Gs ? Gs : `${ss.kind} \xb7 ${ss.page.title}`
                                      })]
                                    }, `${ss.page.id}#${ss.anchor}`)
                                  })), xs && 0 === ks.length && (0, qs.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Es, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Yc(ss, ws) {
                            if (ws < 10) return `${ss.toFixed(1)}s`;
                            const Gs = Math.floor(ss);
                            return `${Math.floor(Gs/60)}:${String(Gs%60).padStart(2,"0")}`
                          }

                          function ac() {
                            const ss = Uu((ss => ss.track)),
                              ws = Uu((ss => ss.volume)),
                              [Gs, ns] = (0, us.useState)(0),
                              Es = (0, us.useRef)(nu);
                            if ((0, us.useEffect)((() => {
                                if (!ss) return;
                                if (ns(ku()), "playing" !== ss.status) return;
                                let ws = 0;
                                const Gs = () => {
                                  ns(ku()), ws = requestAnimationFrame(Gs)
                                };
                                return ws = requestAnimationFrame(Gs), () => {
                                  cancelAnimationFrame(ws)
                                }
                              }), [ss]), !ss) return null;
                            const Ks = "paused" !== ss.status,
                              bs = Math.min(Gs, ss.duration);
                            return (0, qs.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, qs.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, qs.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Ks ? `Pause ${ss.name}` : `Play ${ss.name}`,
                                  onClick: qu,
                                  children: (0, qs.jsx)(Qs, {
                                    name: Ks ? "pause" : "play"
                                  })
                                }), (0, qs.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, qs.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, qs.jsx)("code", {
                                      children: ss.name
                                    }), (0, qs.jsx)("span", {
                                      children: ss.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, qs.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, qs.jsx)("span", {
                                      children: Yc(bs, ss.duration)
                                    }), (0, qs.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ss.duration || 1,
                                      step: .01,
                                      value: bs,
                                      disabled: 0 === ss.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Yc(bs,ss.duration)} of ${Yc(ss.duration,ss.duration)}`,
                                      onChange: ss => {
                                        const ws = Number(ss.target.value);
                                        ! function(ss) {
                                          var ws;
                                          ju = ss, null === (ws = Ju) || void 0 === ws || ws.seek(ss)
                                        }(ws), ns(ws)
                                      }
                                    }), (0, qs.jsx)("span", {
                                      children: ss.duration > 0 ? Yc(ss.duration, ss.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, qs.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, qs.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === ws ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === ws ? Qu(Es.current) : (Es.current = ws, Qu(0))
                                    },
                                    children: (0, qs.jsx)(Qs, {
                                      name: "volume",
                                      className: cs()({
                                        Muted: 0 === ws
                                      })
                                    })
                                  }), (0, qs.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ws,
                                    "aria-label": "Volume",
                                    onChange: ss => {
                                      Qu(Number(ss.target.value))
                                    }
                                  })]
                                }), (0, qs.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var ws;
                                    null === (ws = document.querySelector(`[data-docs-track="${CSS.escape(cu(ss.name,ss.isSong))}"]`)) || void 0 === ws || ws.focus(), Mu()
                                  },
                                  children: (0, qs.jsx)(Qs, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var fc = Gs(41);
                          const Nc = "docsTheme",
                            Xc = window.matchMedia("(prefers-color-scheme: light)");

                          function Ac(ss) {
                            let {
                              theme: ws,
                              onChange: Gs
                            } = ss;
                            const us = "dark" === ws ? "light" : "dark";
                            return (0, qs.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${us} theme`,
                              title: `Switch to ${us} theme`,
                              onClick: () => {
                                Gs(us)
                              },
                              children: (0, qs.jsx)(Qs, {
                                name: "dark" === ws ? "moon" : "sun"
                              })
                            })
                          }
                          const dc = "https://github.com/Bloxdy/code-api",
                            ic = "https://discord.gg/playbloxd",
                            sE = 180,
                            wE = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function GE(ss) {
                            let {
                              basePath: ws,
                              activePageId: Gs,
                              onNavigate: us
                            } = ss;
                            return (0, qs.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Rs.map((ss => (0, qs.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, qs.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ss.title
                                }), ss.pageIds.map((ss => {
                                  var ns;
                                  const Ks = Ws(ss);
                                  return (0, qs.jsxs)(Es.e, {
                                    to: as(ws, Ks),
                                    className: cs()("DocsNavLink", {
                                      Active: Ks.id === Gs
                                    }),
                                    "aria-current": Ks.id === Gs ? "page" : void 0,
                                    onClick: us,
                                    children: [(0, qs.jsx)(Qs, {
                                      name: Ks.icon
                                    }), (0, qs.jsx)("span", {
                                      children: null !== (ns = Ks.navTitle) && void 0 !== ns ? ns : Ks.title
                                    })]
                                  }, Ks.id)
                                }))]
                              }, ss.title)))
                            })
                          }

                          function uE(ss) {
                            let {
                              basePath: ws,
                              pageId: Gs
                            } = ss;
                            const us = Rs.flatMap((ss => ss.pageIds)),
                              ns = us.indexOf(Gs),
                              cs = ns > 0 ? Ws(us[ns - 1]) : null,
                              Ks = ns < us.length - 1 ? Ws(us[ns + 1]) : null;
                            return (0, qs.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [cs ? (0, qs.jsxs)(Es.e, {
                                className: "DocsPagerLink Previous",
                                to: as(ws, cs),
                                children: [(0, qs.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, qs.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: cs.title
                                })]
                              }) : (0, qs.jsx)("span", {}), Ks && (0, qs.jsxs)(Es.e, {
                                className: "DocsPagerLink Next",
                                to: as(ws, Ks),
                                children: [(0, qs.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, qs.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ks.title
                                })]
                              })]
                            })
                          }

                          function nE(ss) {
                            let {
                              basePath: ws,
                              embedded: Gs = !1
                            } = ss;
                            const {
                              pageSlug: ns = ""
                            } = (0, Ks.y)(), os = (0, Ks.p)(), Zs = (0, Ks.t)(), Us = (Ps = ns, ts.find((ss => ss.slug === Ps)));
                            var Ps;
                            const [xs, ks] = function() {
                              const [ss, ws] = (0, us.useState)((() => {
                                const ss = fc.f.getItem(Nc);
                                return "dark" === ss || "light" === ss ? ss : null
                              })), [Gs, ns] = (0, us.useState)(Xc.matches ? "light" : "dark");
                              return (0, us.useEffect)((() => {
                                const ss = () => {
                                  ns(Xc.matches ? "light" : "dark")
                                };
                                return Xc.addEventListener("change", ss), () => {
                                  Xc.removeEventListener("change", ss)
                                }
                              }), []), [null !== ss && void 0 !== ss ? ss : Gs, ss => {
                                fc.f.setItem(Nc, ss), ws(ss)
                              }]
                            }(), [Ms, ls] = (0, us.useState)(null), [Cs, ms] = (0, us.useState)(!1), [gs, rs] = (0, us.useState)(!1), [Ds, Fs] = (0, us.useState)([]), zs = function(ss, ws) {
                              const [Gs, ns] = (0, us.useState)("");
                              return (0, us.useEffect)((() => {
                                if (!ws) return;
                                let Gs = 0;
                                const us = () => {
                                    var us, cs;
                                    Gs = 0;
                                    const Es = ws.getBoundingClientRect().top + sE;
                                    let Ks = null !== (us = null === (cs = ss[0]) || void 0 === cs ? void 0 : cs.anchor) && void 0 !== us ? us : "";
                                    for (const ws of ss) {
                                      const ss = document.getElementById(ws.anchor);
                                      ss && ss.getBoundingClientRect().top <= Es && (Ks = ws.anchor)
                                    }
                                    ws.scrollTop + ws.clientHeight >= ws.scrollHeight - 2 && ws.scrollTop > 0 && ss.length > 0 && (Ks = ss[ss.length - 1].anchor), ns(Ks)
                                  },
                                  cs = () => {
                                    Gs || (Gs = requestAnimationFrame(us))
                                  };
                                return us(), ws.addEventListener("scroll", cs, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Gs), ws.removeEventListener("scroll", cs)
                                }
                              }), [ss, ws]), Gs
                            }(Ds, Ms), Os = "" === ns && os.hash ? function(ss) {
                              const ws = (0, ys.p)(ss);
                              if (ps(Ws("welcome"), ws)) return null;
                              const Gs = Object.hasOwn(Ys, ws) ? Ys[ws] : null;
                              if (Gs) return {
                                page: Ws(Gs.pageId),
                                anchor: Gs.anchor
                              };
                              const us = Ws("readme");
                              return ps(us, ws) ? {
                                page: us,
                                anchor: ws
                              } : vs(`#${ws}`)
                            }(os.hash) : null;
                            (0, us.useEffect)((() => (bs.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              bs.e.set({
                                musicOnFromPage: !0
                              }), Mu()
                            })), []), (0, us.useEffect)((() => {
                              const ss = ss => {
                                const ws = ss.target;
                                if (ws.closest(".DocsTextDialog")) return;
                                const Gs = ws.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(ws.tagName);
                                "k" === ss.key && (ss.metaKey || ss.ctrlKey) || "/" === ss.key && !Gs ? (ss.preventDefault(), rs(!0)) : "Escape" === ss.key && ms(!1)
                              };
                              return window.addEventListener("keydown", ss), () => {
                                window.removeEventListener("keydown", ss)
                              }
                            }), []);
                            const Is = (0, us.useRef)(null);
                            (0, us.useLayoutEffect)((() => {
                              var ss, ws;
                              if (!Ms) return;
                              const Gs = Is.current === os.pathname;
                              Is.current = os.pathname;
                              const us = (0, ys.p)(os.hash),
                                ns = us ? document.getElementById(us) : null;
                              if (null === (ss = Ms.querySelector(".DocsTargeted")) || void 0 === ss || ss.classList.remove("DocsTargeted"), null === ns || void 0 === ns || null === (ws = ns.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === ws || ws.classList.add("DocsTargeted"), ns) {
                                var cs;
                                const ss = ns.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (cs = ns.closest(".DocsChangelogEntry")) && void 0 !== cs ? cs : ns).scrollIntoView({
                                  block: ss ? "center" : "start",
                                  behavior: Gs ? "smooth" : "auto"
                                })
                              } else Gs || Ms.scrollTo({
                                top: 0
                              })
                            }), [Ms, os.pathname, os.hash, os.key]);
                            const es = (0, us.useCallback)((() => {
                                ms(!1)
                              }), []),
                              Bs = (0, us.useCallback)((ss => {
                                Zs({
                                  hash: ss
                                })
                              }), [Zs]);
                            if (Os) return (0, qs.jsx)(Ks.b, {
                              replace: !0,
                              to: as(ws, Os.page, Os.anchor)
                            });
                            if (!Us) return (0, qs.jsx)(Ks.b, {
                              replace: !0,
                              to: ws
                            });
                            const Hs = Gs ? "div" : "main";
                            return (0, qs.jsx)(kw.Provider, {
                              value: ws,
                              children: (0, qs.jsx)(Qw.Provider, {
                                value: Ms,
                                children: (0, qs.jsxs)("div", {
                                  ref: ls,
                                  className: cs()("DocsSite", {
                                    Embedded: Gs,
                                    NavOpen: Cs
                                  }),
                                  "data-theme": xs,
                                  children: [(0, qs.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, qs.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Cs ? "Close menu" : "Open menu",
                                      "aria-expanded": Cs,
                                      onClick: () => {
                                        ms(!Cs)
                                      },
                                      children: (0, qs.jsx)(Qs, {
                                        name: Cs ? "cross" : "menu"
                                      })
                                    }), (0, qs.jsxs)(Es.e, {
                                      to: ws,
                                      className: "DocsBrand",
                                      children: [(0, qs.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, qs.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, qs.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, qs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        rs(!0)
                                      },
                                      children: [(0, qs.jsx)(Qs, {
                                        name: "magnifying-glass"
                                      }), (0, qs.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, qs.jsxs)("kbd", {
                                        children: [wE ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, qs.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, qs.jsxs)("a", {
                                        href: ic,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, qs.jsx)(Qs, {
                                          name: "discord"
                                        }), (0, qs.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, qs.jsxs)("a", {
                                        href: dc,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, qs.jsx)(Qs, {
                                          name: "external-link"
                                        }), (0, qs.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Gs && (0, qs.jsxs)(Es.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, qs.jsx)(Qs, {
                                          name: "play"
                                        }), (0, qs.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, qs.jsx)(Ac, {
                                        theme: xs,
                                        onChange: ks
                                      })]
                                    })]
                                  }), (0, qs.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, qs.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, qs.jsx)(GE, {
                                        basePath: ws,
                                        activePageId: Us.id,
                                        onNavigate: es
                                      })
                                    }), (0, qs.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: es
                                    }), (0, qs.jsxs)(Hs, {
                                      className: "DocsMain",
                                      children: [(0, qs.jsx)(Fc, {
                                        page: Us,
                                        onTocChange: Fs
                                      }, Us.id), (0, qs.jsx)(uE, {
                                        basePath: ws,
                                        pageId: Us.id
                                      })]
                                    }), (0, qs.jsx)("aside", {
                                      className: cs()("DocsToc", {
                                        Timeline: "changelog" === Us.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, qs.jsx)(ec, {
                                        isChangelog: "changelog" === Us.layout,
                                        toc: Ds,
                                        activeAnchor: zs,
                                        onNavigate: Bs
                                      })
                                    })]
                                  }), (0, qs.jsx)(ac, {}), gs && (0, qs.jsx)(vc, {
                                    basePath: ws,
                                    onClose: () => {
                                      rs(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7115: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            d: () => Ks
                          });
                          var us = Gs(67),
                            ns = Gs(405),
                            cs = Gs(2437),
                            Es = Gs(1481);

                          function Ks(ss) {
                            let {
                              text: ws
                            } = ss;
                            const Gs = [];
                            let Ks = "";
                            return (0, ns.gc)(ws).forEach(((ss, ws) => {
                              if ("string" === typeof ss || !(0, cs.h)(ss.icon)) return void(Ks += "string" === typeof ss ? ss : ss.icon);
                              const ns = Math.max(0, Ks.trimEnd().search(/\S{1,12}$/));
                              Gs.push((0, Es.jsxs)(us.Fragment, {
                                children: [Ks.slice(0, ns), (0, Es.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [Ks.slice(ns), (0, Es.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": ss.icon,
                                    children: (0, Es.jsx)(cs.e, {
                                      itemName: ss.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, ws)), Ks = ""
                            })), Gs.push(Ks), (0, Es.jsx)(Es.Fragment, {
                              children: Gs
                            })
                          }
                        }, 7047: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            e: () => ls,
                            d: () => Ms
                          });
                          var us = Gs(67),
                            ns = Gs(1730),
                            cs = Gs(2277),
                            Es = Gs(7050),
                            Ks = Gs(1481);
                          const bs = (0, us.memo)((function(ss) {
                            let {
                              initialParameters: ws
                            } = ss;
                            const Gs = (0, us.useRef)(null),
                              ns = (0, us.useRef)(null),
                              bs = (0, us.useRef)(0),
                              os = (0, us.useRef)(null),
                              Zs = ws.description,
                              Us = ws.Sn,
                              {
                                scale: Ps,
                                rotation: xs
                              } = null !== ws && void 0 !== ws ? ws : {},
                              qs = (0, Es.c)();
                            return (0, us.useEffect)((() => {
                              const ss = qs.onFrame((() => {
                                const ss = qs.getState();
                                if (!ss.isActive || !Gs.current || !ns.current) return;
                                const ws = ss.state;
                                if (Gs.current.value = ws.progress, ws.clickCount > bs.current) {
                                  bs.current = ws.clickCount;
                                  const ss = ns.current;
                                  ss.classList.add("pulse"), os.current = setTimeout((() => {
                                    ss.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(os.current), ss()
                              }
                            }), [qs]), (0, Ks.jsx)(Ks.Fragment, {
                              children: (0, Ks.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== Ps && {
                                    "--scale": Ps
                                  },
                                  ...null !== xs && {
                                    "--rotation": `${xs}deg`
                                  }
                                },
                                children: [(0, Ks.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: Gs
                                }), (0, Ks.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: ns,
                                  children: (0, Ks.jsx)(cs.b, {
                                    text: [{
                                      icon: Us
                                    }]
                                  })
                                }), (0, Ks.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, Ks.jsx)(cs.b, {
                                    text: Zs
                                  })
                                })]
                              })
                            })
                          }));
                          var os = Gs(1294),
                            Zs = Gs.n(os);
                          const Us = 2 * Math.PI * 90,
                            Ps = (0, us.memo)((function(ss) {
                              let {
                                initialParameters: ws
                              } = ss;
                              const Gs = (0, us.useRef)(null),
                                ns = (0, us.useRef)(null),
                                bs = (0, us.useRef)(null),
                                os = ws.label,
                                Ps = ws.icon,
                                xs = ws.Wn,
                                {
                                  scale: qs,
                                  rotation: ks,
                                  Vn: Qs
                                } = null !== ws && void 0 !== ws ? ws : {},
                                Ms = (0, Es.c)();
                              return (0, us.useEffect)((() => {
                                const ss = Ms.onFrame((() => {
                                  var ss, ws;
                                  const us = Ms.getState();
                                  if (!us.isActive || !ns.current) return;
                                  const cs = us.state,
                                    Es = null !== (ss = cs.timeRemaining) && void 0 !== ss ? ss : 0,
                                    Ks = null !== (ws = cs.Rn) && void 0 !== ws ? ws : 1,
                                    os = Us * (1 - Es / Ks);
                                  ns.current.style.strokeDashoffset = `${os}`, Gs.current && (Gs.current.style.opacity = Es > 0 ? "1" : "0"), bs.current && xs && (bs.current.textContent = `${(Es/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Ms, xs]), (0, Ks.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: Gs,
                                style: {
                                  ...null !== qs && {
                                    "--scale": qs
                                  },
                                  ...null !== ks && {
                                    "--rotation": `${ks}deg`
                                  }
                                },
                                children: [(0, Ks.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, Ks.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Ks.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, Ks.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: Us,
                                      ref: ns
                                    })]
                                  }), (0, Ks.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, Ks.jsx)(cs.b, {
                                      text: [{
                                        icon: Ps
                                      }],
                                      className: Zs()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Qs
                                      })
                                    })
                                  })]
                                }), (0, Ks.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, Ks.jsx)(cs.b, {
                                    text: os,
                                    className: "QTETimedClickLabelText"
                                  }), xs && (0, Ks.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: bs
                                  })]
                                })]
                              })
                            })),
                            xs = (0, us.memo)((function(ss) {
                              let {
                                initialParameters: ws
                              } = ss;
                              const Gs = (0, us.useRef)(null),
                                ns = (0, us.useRef)(null),
                                bs = (0, us.useRef)(null),
                                os = (0, us.useRef)(!1),
                                Zs = ws.description,
                                Us = null === ws || void 0 === ws ? void 0 : ws.icon,
                                Ps = (0, Es.c)();
                              return (0, us.useEffect)((() => {
                                const ss = Ps.onFrame((() => {
                                  const ss = Ps.getState();
                                  if (!ss.isActive) return;
                                  const ws = ss.state;
                                  if (Gs.current) {
                                    const ss = 100 * (ws.catchZonePosition - ws.pn / 2);
                                    Gs.current.style.left = `${ss}%`, Gs.current.style.width = 100 * ws.pn + "%", ws.isCatching !== os.current && (os.current = ws.isCatching, ws.isCatching ? Gs.current.classList.add("catching") : Gs.current.classList.remove("catching"))
                                  }
                                  ns.current && (ns.current.style.left = 100 * ws.moverPosition + "%"), bs.current && (bs.current.value = ws.progress)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Ps]), (0, Ks.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, Ks.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, Ks.jsx)(cs.b, {
                                    text: Zs
                                  })
                                }), (0, Ks.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: bs
                                }), (0, Ks.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, Ks.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: Gs
                                  }), (0, Ks.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: ns,
                                    children: (0, Ks.jsx)("span", {
                                      children: Us && (0, Ks.jsx)(cs.b, {
                                        text: [{
                                          icon: Us,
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
                          var qs = Gs(701);
                          const ks = (0, us.memo)((function(ss) {
                              let {
                                initialParameters: ws
                              } = ss;
                              const Gs = (0, us.useRef)(null),
                                ns = ws.label,
                                bs = ws.sc,
                                {
                                  icon: os,
                                  scale: Zs,
                                  rotation: Us
                                } = null !== ws && void 0 !== ws ? ws : {},
                                Ps = 100 * (.5 - bs / 2),
                                xs = 100 * bs,
                                ks = (0, Es.c)();
                              return (0, us.useEffect)((() => {
                                const ss = ks.onFrame((() => {
                                  const ss = ks.getState();
                                  if (!ss.isActive || !Gs.current) return;
                                  const ws = ss.state;
                                  Gs.current.style.left = 100 * ws.markerPosition + "%"
                                }));
                                return () => {
                                  ss()
                                }
                              }), [ks]), (0, Ks.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, qs.H)(Zs) && {
                                    "--scale": Zs
                                  },
                                  ...!(0, qs.H)(Us) && {
                                    "--rotation": `${Us}deg`
                                  }
                                },
                                children: [os && (0, Ks.jsx)(cs.b, {
                                  text: [{
                                    icon: os
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, Ks.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, Ks.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${Ps}%`,
                                      width: `${xs}%`
                                    }
                                  }), (0, Ks.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: Gs
                                  })]
                                }), (0, Ks.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, Ks.jsx)(cs.b, {
                                    text: ns
                                  })
                                })]
                              })
                            })),
                            Qs = (0, us.memo)((function(ss) {
                              let {
                                initialParameters: ws
                              } = ss;
                              const Gs = (0, us.useRef)(null),
                                [ns, bs] = (0, us.useState)((() => new Array(ws.Gc).fill("pending"))),
                                [os, Zs] = (0, us.useState)((() => {
                                  const ss = ws.Ec;
                                  return (0, qs.H)(ss) || ss <= 0 ? [] : new Array(ss).fill("pending")
                                })),
                                Us = ws.label,
                                {
                                  icon: Ps
                                } = ws,
                                xs = (0, us.useRef)(0),
                                ks = (0, us.useRef)(0),
                                Qs = (0, us.useRef)([]),
                                Ms = (0, Es.c)();
                              return (0, us.useEffect)((() => {
                                const ss = Ms.onFrame((() => {
                                  const ss = Ms.getState();
                                  if (!ss.isActive || !Gs.current) return;
                                  const ws = ss.state,
                                    us = 30 + 60 * ws.outerCircleProgress;
                                  if (Gs.current.setAttribute("r", String(us)), !0 === ws.lastClickResult && ws.successes > xs.current) {
                                    Gs.current.classList.remove("QTERhythmClickOuterCircle--miss"), Gs.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = Gs.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Qs.current.push(ss)
                                  } else if (!1 === ws.lastClickResult && ws.misses > ks.current) {
                                    Gs.current.classList.remove("QTERhythmClickOuterCircle--hit"), Gs.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = Gs.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Qs.current.push(ss)
                                  }
                                  ws.successes === xs.current && ws.misses === ks.current || (xs.current = ws.successes, ks.current = ws.misses, bs((ss => {
                                    const Gs = [...ss];
                                    for (let us = 0; us < ws.Gc; us++) Gs[us] = us < ws.successes ? "success" : "pending";
                                    return Gs
                                  })), Zs((ss => {
                                    if (0 === ss.length) return ss;
                                    const Gs = [...ss];
                                    for (let us = 0; us < Gs.length; us++) Gs[us] = us < ws.misses ? "miss" : "pending";
                                    return Gs
                                  })))
                                }));
                                return () => {
                                  ss();
                                  for (const ss of Qs.current) clearTimeout(ss);
                                  Qs.current = []
                                }
                              }), [Ms]), (0, Ks.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, Ks.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: ns.map(((ss, ws) => (0, Ks.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === ss ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, ws)))
                                }), (0, Ks.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, Ks.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Ks.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, Ks.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: Gs
                                    })]
                                  }), Ps && (0, Ks.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, Ks.jsx)(cs.b, {
                                      text: [{
                                        icon: Ps
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), os.length > 0 && (0, Ks.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: os.map(((ss, ws) => (0, Ks.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === ss ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, ws)))
                                }), (0, Ks.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, Ks.jsx)(cs.b, {
                                    text: Us
                                  })
                                })]
                              })
                            }));

                          function Ms(ss) {
                            let {
                              qte: ws
                            } = ss;
                            switch (ws.type) {
                              case "progressBar":
                                return (0, Ks.jsx)(bs, {
                                  initialParameters: ws.parameters
                                });
                              case "timedClick":
                                return (0, Ks.jsx)(Ps, {
                                  initialParameters: ws.parameters
                                });
                              case "gravityBar":
                                return (0, Ks.jsx)(xs, {
                                  initialParameters: ws.parameters
                                });
                              case "precisionBar":
                                return (0, Ks.jsx)(ks, {
                                  initialParameters: ws.parameters
                                });
                              case "rhythmClick":
                                return (0, Ks.jsx)(Qs, {
                                  initialParameters: ws.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const ls = (0, us.memo)((function() {
                            const [ss, ws] = (0, us.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, ns.i)("qteStateUpdated", (ss => {
                              ws(ss)
                            })), ss.isActive && ss.type ? (0, Ks.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, Ks.jsx)(Ms, {
                                qte: ss
                              })
                            }) : null
                          }))
                        }, 7050: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            b: () => Ks,
                            c: () => bs
                          });
                          var us = Gs(67),
                            ns = Gs(1505),
                            cs = Gs(7055);
                          const Es = {
                              getState: () => cs.c.getCurrentState(),
                              onFrame: ns.S
                            },
                            Ks = (0, us.createContext)(Es);

                          function bs() {
                            return (0, us.useContext)(Ks)
                          }
                        }, 7121: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            e: () => hs,
                            h: () => Ts
                          });
                          var us = Gs(7128),
                            ns = Gs(405);
                          const cs = 120,
                            Es = 260,
                            Ks = 1.15,
                            bs = 1.2,
                            os = 2,
                            Zs = 1.08,
                            Us = .8,
                            Ps = .95,
                            xs = 8,
                            qs = "[\"')\\]\u300d\u300f\uff09]*",
                            ks = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${qs}$`),
                            Qs = new RegExp(`[?\uff1f]${qs}$`),
                            Ms = new RegExp(`[!\uff01]${qs}$`),
                            ls = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            Cs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            ms = new RegExp(`[${Cs}]`),
                            gs = new RegExp(`[${Cs}]|[^${Cs}]+`, "g"),
                            rs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function Ds(ss) {
                            let ws = 2166136261;
                            for (let Gs = 0; Gs < ss.length; Gs++) ws ^= ss.charCodeAt(Gs), ws = Math.imul(ws, 16777619);
                            return (ws >>> 0) / 4294967295 * 2 - 1
                          }

                          function ys(ss) {
                            var ws;
                            if (ms.test(ss)) return 1;
                            const Gs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              us = Gs.replace(/[^0-9]/g, "");
                            if (us.length > 0 && !/\p{L}/u.test(Gs)) return Math.min(us.length, 4);
                            const ns = null !== (ws = Gs.match(rs)) && void 0 !== ws ? ws : [];
                            if (0 === ns.length) {
                              var cs, Es;
                              const ss = null !== (cs = null === (Es = Gs.match(/\p{L}/gu)) || void 0 === Es ? void 0 : Es.length) && void 0 !== cs ? cs : 0;
                              return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), xs)
                            }
                            const Ks = Gs.replace(/[^\p{L}]/gu, ""),
                              bs = ns.length > 1 && "e" === ns.at(-1) && Ks.endsWith("e") && !Ks.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
                            return Math.min(ns.length - (bs ? 1 : 0), xs)
                          }

                          function Fs(ss) {
                            return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function zs(ss) {
                            const ws = ss.replace(/[^\p{L}]/gu, "");
                            return ws.length >= 2 && ws === ws.toUpperCase() && ws !== ws.toLowerCase()
                          }

                          function Os(ss, ws) {
                            var Gs;
                            const xs = ws && (0, us.j)(ws),
                              qs = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.syllableMs) && void 0 !== Gs ? Gs : us.b,
                              Cs = function(ss) {
                                const ws = [];
                                for (const us of (0, ns.gc)(ss))
                                  if ("string" === typeof us)
                                    for (const ss of us.split(/(\s+)/)) {
                                      if ("" === ss) continue;
                                      if (/^\s+$/.test(ss)) {
                                        ws.push({
                                          kind: "space",
                                          text: ss
                                        });
                                        continue
                                      }
                                      if (!ms.test(ss)) {
                                        ws.push({
                                          kind: "word",
                                          text: ss,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let us = !0;
                                      for (const ns of null !== (Gs = ss.match(gs)) && void 0 !== Gs ? Gs : []) {
                                        var Gs;
                                        const ss = ws.at(-1);
                                        us || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || ms.test(ns) || /[\p{L}\p{N}]/u.test(ns) ? (us || ws.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), ws.push({
                                          kind: "word",
                                          text: ns,
                                          delayMs: 0
                                        }), us = !1) : ss.text += ns
                                      }
                                    } else ws.push({
                                      kind: "icon",
                                      text: us.icon,
                                      delayMs: 0
                                    });
                                return ws
                              }(ss),
                              rs = [];
                            let Os = [];
                            for (const us of Cs) "space" !== us.kind && (Os.push(us), ks.test(us.text) && (rs.push(Os), Os = []));
                            rs.push(Os);
                            const Is = [];
                            let es = 0;
                            for (const us of rs) {
                              var Bs, Hs;
                              const ss = null !== (Bs = null === (Hs = us.at(-1)) || void 0 === Hs ? void 0 : Hs.text) && void 0 !== Bs ? Bs : "",
                                ws = Qs.test(ss),
                                Gs = Ms.test(ss),
                                ns = us.map((ss => "word" === ss.kind ? ys(ss.text) : 1)),
                                Cs = ns.findLastIndex((ss => ss > 0));
                              for (const [Qs, Ms] of us.entries()) {
                                const ss = "word" === Ms.kind,
                                  us = ns[Qs];
                                Ms.delayMs = es;
                                for (let ns = 0; xs && ns < us; ns++) {
                                  const {
                                    intonation: cs
                                  } = xs;
                                  let Es = Cs > 0 ? -cs.declineSemitones * (Qs / Cs) : 0;
                                  Es += Ds(`${Fs(Ms.text)}|${ns}`) * cs.variationSemitones;
                                  const ks = Math.min(1, cs.variationSemitones);
                                  let ls = xs.glideSemitones,
                                    ms = 1;
                                  Gs && (Es += cs.exclaimLiftSemitones, ms *= Ks), ws && Qs === Cs && (Es += cs.questionRiseSemitones * (us > 1 ? .5 + .5 * ns / (us - 1) : 1), ns === us - 1 && (ls = Math.abs(ls) + cs.questionRiseSemitones / 2)), ss && zs(Ms.text) && (Es += os * ks, ms *= bs), us > 1 && 0 === ns && (Es += Us * ks, ms *= Zs), Is.push({
                                    atMs: es + ns * qs,
                                    semitones: Es,
                                    glideSemitones: ls,
                                    durationMs: ns < us - 1 ? Math.min(xs.durationMs, qs * Ps) : xs.durationMs,
                                    level: ms
                                  })
                                }
                                es += us * qs + (ks.test(Ms.text) ? Es : ls.test(Ms.text) ? cs : 0)
                              }
                            }
                            return {
                              pieces: Cs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
                                kind: "icon",
                                icon: ss.text,
                                delayMs: ss.delayMs
                              } : {
                                kind: "word",
                                text: ss.text,
                                delayMs: ss.delayMs
                              })),
                              blips: Is
                            }
                          }
                          var Is = Gs(1389),
                            es = Gs(1436),
                            Bs = Gs(2314);

                          function Hs(ss) {
                            if ("string" === typeof ss) return ss;
                            const ws = es.f.get().getCurrentLanguageCode();
                            return (0, Is.w)(ws, ss.translationKey, (0, Is.u)(ss.params, Bs.b.shown))
                          }

                          function Ts(ss) {
                            const ws = void 0 === ss.voice ? null : (0, us.m)(ss.voice),
                              Gs = ws && (0, us.j)(ws);
                            return {
                              plan: Os(Hs(ss.line), Gs),
                              synth: Gs
                            }
                          }

                          function hs(ss) {
                            const ws = [];
                            let Gs = [];
                            for (const [ns, cs] of ss.entries()) {
                              var us;
                              "space" === cs.kind && (" " !== cs.text || "icon" !== (null === (us = ss[ns + 1]) || void 0 === us ? void 0 : us.kind)) ? (Gs.length > 0 && ws.push(Gs), ws.push([cs]), Gs = []) : Gs.push(cs)
                            }
                            return Gs.length > 0 && ws.push(Gs), ws
                          }
                        }, 7136: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            c: () => Zs,
                            d: () => Us
                          });
                          var us = Gs(7143),
                            ns = Gs(22);
                          const cs = .25,
                            Es = .85,
                            Ks = .02,
                            bs = .01;

                          function os(ss, ws, Gs, us, ns, cs, Ks) {
                            const {
                              waveform: bs,
                              pitchHz: os,
                              attackMs: Zs,
                              releaseMs: Us,
                              lowpassHz: Ps
                            } = Gs, xs = ns + us.durationMs / 1e3, qs = os * 2 ** (us.semitones / 12), ks = ss.createOscillator();
                            ks.type = bs, ks.frequency.setValueAtTime(qs, ns), ks.frequency.exponentialRampToValueAtTime(qs * 2 ** (us.glideSemitones / 12), xs);
                            const Qs = ns + Math.min(Zs, us.durationMs) / 1e3,
                              Ms = ss.createGain();
                            Ms.gain.setValueAtTime(0, ns), Ms.gain.linearRampToValueAtTime(cs, Qs), Ms.gain.linearRampToValueAtTime(cs * Es, Math.max(Qs, xs - Us / 1e3)), Ms.gain.linearRampToValueAtTime(0, xs);
                            const ls = [ks];
                            if (null !== Ps) {
                              const ws = ss.createBiquadFilter();
                              ws.type = "lowpass", ws.frequency.value = Ps, ls.push(ws)
                            }
                            ls.push(Ms, ws);
                            for (let Es = 1; Es < ls.length; Es++) ls[Es - 1].connect(ls[Es]);
                            return ks.onended = () => {
                              for (const ss of ls.slice(0, -1)) ss.disconnect();
                              Ks()
                            }, ks.start(ns), ks.stop(xs), ks
                          }

                          function Zs(ss, ws, Gs, us, ns, Es) {
                            if (0 === us.length) return Es(), () => {};
                            const Zs = cs * Gs.volume * ns,
                              Us = ss.createGain();
                            Us.connect(ws);
                            const Ps = ss.currentTime + Ks,
                              xs = new Set;
                            for (const cs of us) {
                              const ws = os(ss, Us, Gs, cs, Ps + cs.atMs / 1e3, Zs * cs.level, (() => {
                                xs.delete(ws), 0 === xs.size && (Us.disconnect(), Es())
                              }));
                              xs.add(ws)
                            }
                            return () => {
                              const ws = ss.currentTime;
                              Us.gain.setTargetAtTime(0, ws, bs);
                              for (const ss of xs) try {
                                ss.stop(ws + 5 * bs)
                              } catch {}
                            }
                          }

                          function Us(ss, ws) {
                            var Gs;
                            const cs = us.Howler.ctx,
                              Es = us.Howler.masterGain;
                            if (!cs || !Es || !ns.e.get("soundOnFromAd")) return () => {};
                            const Ks = us.Howler;
                            return null === (Gs = Ks._autoResume) || void 0 === Gs || Gs.call(Ks), Zs(cs, Es, ss, ws, ns.e.get("soundVolume"), (() => {
                              var ss;
                              null === (ss = Ks._autoSuspend) || void 0 === ss || ss.call(Ks)
                            }))
                          }
                        }, 7099: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            c: () => Ks,
                            f: () => ns,
                            i: () => bs,
                            l: () => Es,
                            o: () => cs
                          });
                          var us = Gs(7095);
                          const ns = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            cs = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Es = `${us.i} lists every page of the Bloxd Code API docs.`;

                          function Ks(ss, ws) {
                            return `${ss.url}${encodeURIComponent(ws.toWellFormed())}`
                          }

                          function bs(ss) {
                            const ws = Ks(ns, ss);
                            return ws.length <= 3e4 ? {
                              url: ws,
                              sendsPrompt: !0
                            } : {
                              url: new URL(ns.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7103: (ss, ws, Gs) => {
                          function us(ss) {
                            return `#${[0,1,2].map((ws=>Math.round(Math.min(255,Math.max(0,ss[ws]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function ns(ss) {
                            return [parseInt(ss.slice(1, 3), 16), parseInt(ss.slice(3, 5), 16), parseInt(ss.slice(5, 7), 16)]
                          }
                          Gs.d(ws, {
                            b: () => ns,
                            d: () => us
                          })
                        }, 7143: (ss, ws, Gs) => {
                          Gs.r(ws), Gs.d(ws, {
                            Howl: () => ns.Howl,
                            Howler: () => ns.Howler,
                            howlerOutput: () => bs,
                            howlerResumed: () => Ds,
                            musicOutput: () => ms,
                            readyAudioContext: () => Fs,
                            resumeHowler: () => rs,
                            whenAudioOutput: () => Qs
                          });
                          var us, ns = Gs(7147),
                            cs = Gs(5767),
                            Es = Gs(6523);
                          const Ks = ns.Howler,
                            bs = Ks;

                          function os() {
                            var ss, ws;
                            if (Ks.ctx || !Ks.usingWebAudio || "undefined" === typeof AudioContext || !(0, Es.l)()) return;
                            const Gs = navigator.audioSession;
                            let us;
                            "auto" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && (Gs.type = "ambient");
                            try {
                              us = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const ns = us.createGain();
                            ns.gain.setValueAtTime(Ks._muted ? 0 : null !== (ss = Ks._volume) && void 0 !== ss ? ss : 1, us.currentTime), ns.connect(us.destination), Ks.ctx = us, Ks.masterGain = ns, null === (ws = Ks._setup) || void 0 === ws || ws.call(Ks)
                          }
                          Ks._mobileUnloaded = !0;
                          const Zs = Ks.volume.bind(ns.Howler);
                          Ks.volume = function() {
                            return os(), Zs(...arguments)
                          };
                          const Us = Ks.mute.bind(ns.Howler);
                          Ks.mute = ss => (os(), Us(ss));
                          const Ps = ns.Howl.prototype,
                            xs = Ps.init;
                          Ps.init = function(ss) {
                            return os(), xs.call(this, ss)
                          };
                          let qs = [];
                          const ks = Ks._setup;

                          function Qs(ss) {
                            Ks.ctx && Ks.masterGain ? ss() : qs.push(ss)
                          }

                          function Ms() {
                            for (; Ks._html5AudioPool.length < Ks.html5PoolSize;) {
                              const ss = new Audio;
                              ss._unlocked = !0, Ks._releaseHtml5Audio(ss)
                            }
                            for (const ws of Ks._howls)
                              if (!ws._webAudio)
                                for (const Gs of ws._getSoundIds()) {
                                  var ss;
                                  const us = null === (ss = ws._soundById(Gs)) || void 0 === ss ? void 0 : ss._node;
                                  us && !us._unlocked && (us._unlocked = !0, us.load())
                                }
                          }
                          Ks._setup = function() {
                            if (null === ks || void 0 === ks || ks.call(this), Ks.ctx && Ks.masterGain && qs.length > 0) {
                              const ws = qs;
                              qs = [];
                              for (const Gs of ws) try {
                                Gs()
                              } catch (ss) {
                                console.error("Audio output waiter failed", ss)
                              }
                            }
                          }, (0, Es.l)() && (Ks._unlockAudio = () => {
                            const ss = Ks.ctx;
                            if (Ks._audioUnlocked || !ss) return;
                            Ks.autoUnlock = !1;
                            const ws = ss.createBuffer(1, 1, 22050);
                            Ks._scratchBuffer = ws;
                            const Gs = new AbortController;
                            let us = "afterPaint";
                            const ns = () => {
                                var us;
                                if (Ks._audioUnlocked) return;
                                null === (us = Ks._autoResume) || void 0 === us || us.call(Ks);
                                const ns = ss.createBufferSource();
                                ns.buffer = ws, ns.connect(ss.destination), ns.start(0), ss.resume().catch((() => {})), ns.onended = () => {
                                  ns.disconnect(0), Ks._audioUnlocked = !0, Gs.abort();
                                  for (const ss of Ks._howls) ss._emit("unlock")
                                }
                              },
                              bs = () => {
                                Ms(), ns()
                              },
                              os = ws => {
                                if (Ms(), "inTap" === us) {
                                  if ("running" === ss.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ns()
                                } else "afterPaint" === us && (us = "queued", (0, cs.b)(ws.timeStamp, (() => {
                                  us = "inTap", ns()
                                })))
                              };
                            for (const cs of ["touchstart", "touchend"]) document.addEventListener(cs, bs, {
                              capture: !0,
                              signal: Gs.signal
                            });
                            for (const cs of Es.d) document.addEventListener(cs, os, {
                              capture: !0,
                              signal: Gs.signal
                            })
                          });
                          let ls = 0;
                          const Cs = null === (us = Ks._autoSuspend) || void 0 === us ? void 0 : us.bind(ns.Howler);

                          function ms() {
                            Fs();
                            const {
                              ctx: ss,
                              masterGain: ws
                            } = Ks;
                            return ss && ws ? {
                              ctx: ss,
                              destination: ws,
                              holdAwake: ss => {
                                var ws, Gs;
                                (ls += ss ? 1 : -1, ss) ? null === (ws = Ks._autoResume) || void 0 === ws || ws.call(Ks): null === (Gs = Ks._autoSuspend) || void 0 === Gs || Gs.call(Ks)
                              },
                              sleep: () => {
                                var ws;
                                if (ls > 0 || "suspending" === Ks.state || "running" !== ss.state) return;
                                gs(), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks);
                                const Gs = Ks._suspendTimer;
                                if (null === Gs || void 0 === Gs) return;
                                clearTimeout(Gs), Ks._suspendTimer = null, Ks.state = "suspending";
                                const us = () => {
                                  var ss, ws;
                                  (Ks.state = "suspended", Ks._resumeAfterSuspend) && (delete Ks._resumeAfterSuspend, null === (ss = Ks._autoResume) || void 0 === ss || ss.call(Ks), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks))
                                };
                                ss.suspend().then(us, us)
                              },
                              wake: rs
                            } : null
                          }

                          function gs() {
                            Ks._suspendTimer && (clearTimeout(Ks._suspendTimer), Ks._suspendTimer = null)
                          }

                          function rs() {
                            const ss = Ks.ctx;
                            if (ss && "running" !== ss.state) {
                              if ("suspending" === Ks.state) return Ks._resumeAfterSuspend = !0, void ss.resume().catch((() => {}));
                              gs(), ss.resume().then(ys, (() => {}))
                            }
                          }

                          function Ds() {
                            "suspending" !== Ks.state ? ys() : Ks._resumeAfterSuspend = !0
                          }

                          function ys() {
                            var ss;
                            Ks.state = "running";
                            for (const ws of Ks._howls) ws._emit("resume");
                            null === (ss = Ks._autoSuspend) || void 0 === ss || ss.call(Ks)
                          }

                          function Fs() {
                            var ss;
                            (Ks.volume(), Ks.ctx && Ks.autoUnlock) && (null === (ss = Ks._unlockAudio) || void 0 === ss || ss.call(Ks))
                          }
                          Cs && (Ks._autoSuspend = () => ls > 0 ? ns.Howler : Cs())
                        }, 7030: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            b: () => us,
                            d: () => Es,
                            h: () => Qs,
                            l: () => ks,
                            n: () => Ks,
                            p: () => ns,
                            s: () => cs,
                            w: () => qs,
                            x: () => xs,
                            y: () => Ps
                          });
                          const us = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function ns(ss) {
                            try {
                              return decodeURIComponent(ss.slice(1))
                            } catch {
                              return ss.slice(1)
                            }
                          }

                          function cs(ss) {
                            return ss.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Es = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${us.source}`, "g");

                          function Ks(ss, ws) {
                            return 2 === ss.length ? ws.replace(/^ (.*) $/, "$1") : ws
                          }

                          function bs(ss) {
                            return "" === ss.trim()
                          }

                          function os(ss) {
                            const ws = [];
                            for (const Gs of ss.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) ws.length > 0 && ws[ws.length - 1].endsWith("\\") ? ws[ws.length - 1] += `|${Gs}` : ws.push(Gs);
                            return ws.map((ss => ss.trim().replaceAll("\\|", "|")))
                          }
                          const Zs = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Us(ss) {
                            const ws = [],
                              Gs = [{
                                indent: -1,
                                items: ws
                              }];
                            let us = null;
                            for (const ns of ss) {
                              const ss = ns.match(Zs);
                              if (!ss) {
                                us && (us.text += ` ${ns.trim()}`);
                                continue
                              }
                              const ws = ss[1].replace(/\t/g, "  ").length;
                              for (; ws <= Gs[Gs.length - 1].indent;) Gs.pop();
                              us = {
                                text: ss[3].trim(),
                                children: []
                              }, Gs[Gs.length - 1].items.push(us), Gs.push({
                                indent: ws,
                                items: us.children
                              })
                            }
                            return ws
                          }

                          function Ps(ss) {
                            const ws = ss.replace(/\r\n/g, "\n").split("\n"),
                              Gs = [];
                            let us = 0;
                            for (; us < ws.length;) {
                              const ss = ws[us];
                              if (bs(ss)) {
                                us++;
                                continue
                              }
                              const ns = ss.match(/^\s*```\s*(\w*)\s*$/);
                              if (ns) {
                                const ss = [];
                                for (us++; us < ws.length && !/^\s*```\s*$/.test(ws[us]);) ss.push(ws[us]), us++;
                                us++, Gs.push({
                                  kind: "code",
                                  lang: ns[1] || "text",
                                  code: ss.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Es = ss.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Es) {
                                const ss = Es[2].trim();
                                Gs.push({
                                  kind: "heading",
                                  level: Es[1].length,
                                  text: ss,
                                  anchor: cs(ss)
                                }), us++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ss)) {
                                Gs.push({
                                  kind: "rule"
                                }), us++;
                                continue
                              }
                              if (ss.trim().startsWith("|") && us + 1 < ws.length && /^\s*\|[\s:|-]+\|\s*$/.test(ws[us + 1])) {
                                const ns = os(ss),
                                  cs = [];
                                for (us += 2; us < ws.length && ws[us].trim().startsWith("|");) cs.push(os(ws[us])), us++;
                                Gs.push({
                                  kind: "table",
                                  header: ns,
                                  rows: cs
                                });
                                continue
                              }
                              if (ss.startsWith(">")) {
                                const ss = [];
                                for (; us < ws.length && ws[us].startsWith(">");) ss.push(ws[us].replace(/^>\s?/, "")), us++;
                                Gs.push({
                                  kind: "quote",
                                  blocks: Ps(ss.join("\n"))
                                });
                                continue
                              }
                              if (Zs.test(ss)) {
                                const ns = [],
                                  cs = /^\s*\d+\./.test(ss);
                                for (; us < ws.length && !bs(ws[us]) && (Zs.test(ws[us]) || /^\s+\S/.test(ws[us]));) ns.push(ws[us]), us++;
                                Gs.push({
                                  kind: "list",
                                  ordered: cs,
                                  items: Us(ns)
                                });
                                continue
                              }
                              const Ks = [];
                              for (; us < ws.length && !bs(ws[us]) && !/^\s*```/.test(ws[us]) && !/^#{1,6}\s/.test(ws[us]) && !ws[us].startsWith(">") && !Zs.test(ws[us]) && (!ws[us].trim().startsWith("|") || 0 !== Ks.length);) Ks.push(ws[us].trim()), us++;
                              0 === Ks.length && (Ks.push(ws[us].trim()), us++), Gs.push({
                                kind: "paragraph",
                                text: Ks.join(" ")
                              })
                            }
                            return Gs
                          }

                          function xs(ss) {
                            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const Gs = Ps(ss);
                            let us = "";
                            const ns = [],
                              cs = [],
                              Es = new Map;
                            for (const os of Gs) {
                              if ("heading" === os.kind) {
                                var Ks;
                                const ss = (null !== (Ks = Es.get(os.anchor)) && void 0 !== Ks ? Ks : 0) + 1;
                                Es.set(os.anchor, ss), ss > 1 && (os.anchor = `${os.anchor}-${ss}`)
                              }
                              if ("heading" === os.kind && 1 === os.level && !us) {
                                us = os.text;
                                continue
                              }
                              if ("heading" === os.kind && os.level <= ws) {
                                cs.push({
                                  heading: os,
                                  blocks: []
                                });
                                continue
                              }
                              const ss = cs.at(-1);
                              ss ? ss.blocks.push(os) : ns.push(os)
                            }
                            const bs = ss => {
                              for (;
                                "rule" === (null === (ws = ss.at(-1)) || void 0 === ws ? void 0 : ws.kind);) {
                                var ws;
                                ss.pop()
                              }
                            };
                            bs(ns);
                            for (const os of cs) bs(os.blocks);
                            return {
                              title: us,
                              intro: ns,
                              sections: cs
                            }
                          }

                          function qs(ss) {
                            return [{
                              heading: null,
                              blocks: ss.intro
                            }, ...ss.sections.map((ss => ({
                              heading: ss.heading,
                              blocks: ss.blocks
                            })))]
                          }

                          function ks(ss) {
                            return ss.flatMap((ss => "code" === ss.kind ? [ss] : "quote" === ss.kind ? ks(ss.blocks) : []))
                          }

                          function Qs(ss) {
                            switch (ss.kind) {
                              case "heading":
                              case "paragraph":
                                return ss.text;
                              case "code":
                                return ss.code;
                              case "table":
                                return [ss.header, ...ss.rows].map((ss => ss.join(" "))).join(" ");
                              case "list": {
                                const ws = ss => ss.map((ss => `${ss.text} ${ws(ss.children)}`)).join(" ");
                                return ws(ss.items)
                              }
                              case "quote":
                                return ss.blocks.map(Qs).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7095: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            c: () => ns,
                            d: () => bs,
                            e: () => cs,
                            i: () => Es,
                            l: () => Ks,
                            o: () => Qs,
                            q: () => Zs,
                            s: () => Us,
                            t: () => ks,
                            w: () => xs
                          });
                          var us = Gs(746);
                          const ns = 24e3,
                            cs = "/docs/llms.txt",
                            Es = `${us.e}${cs}`,
                            Ks = "/llms.txt",
                            bs = "/docs/llms-full.txt";

                          function os(ss) {
                            return ss || "index"
                          }

                          function Zs(ss) {
                            return `/docs/${os(ss)}.md`
                          }

                          function Us(ss, ws) {
                            return `/docs/${os(ss)}/${ws+1}.md`
                          }
                          const Ps = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function xs(ss) {
                            const ws = Ps.exec(ss);
                            return null === ws ? null : {
                              name: ws[1],
                              part: void 0 === ws[2] ? null : Number(ws[2])
                            }
                          }
                          const qs = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function ks(ss) {
                            const ws = qs.exec(ss);
                            if (null === ws) return null;
                            const [, Gs = "", us] = ws;
                            return void 0 === us ? Zs(Gs) : Us(Gs, Number(us) - 1)
                          }

                          function Qs(ss) {
                            return `/docsHtml/${os(ss)}.html`
                          }
                        }, 7152: (ss, ws, Gs) => {
                          function us(ss) {
                            return {
                              notAfter: ss
                            }
                          }
                          Gs.d(ws, {
                            A: () => Us,
                            b: () => bs,
                            e: () => os,
                            g: () => Ks,
                            j: () => us,
                            m: () => ns,
                            q: () => cs,
                            u: () => Es,
                            x: () => Zs
                          });
                          const ns = us("\\w$."),
                            cs = us("\\w.,");

                          function Es(ss) {
                            return ws => bs(ws, ss)
                          }

                          function Ks(ss) {
                            return ws => !ss.test(ws.input.slice(0, ws.index))
                          }

                          function bs(ss, ws) {
                            return ss.index > 0 && new RegExp(`[${ws}]`).test(ss.input[ss.index - 1])
                          }

                          function os(ss, ws, Gs) {
                            return function(ss) {
                              return void 0 !== ss && "function" !== typeof ss
                            }(Gs) ? function(ss, ws, Gs) {
                              const us = ws.flags.replace(/[gy]/g, ""),
                                ns = new RegExp(`[^${Gs}](?:${ws.source})`, `${us}g`),
                                cs = [],
                                Es = Gs => {
                                  const us = Gs.index + Gs[0].length;
                                  return ("" === Gs[0] ? Ps(ss, ws, us) : us) - 1
                                },
                                Ks = new RegExp(`(?:${ws.source})`, `${us}y`).exec(ss);
                              if (Ks) {
                                if (cs.push(Ks), !ws.global) return cs;
                                ns.lastIndex = Es(Ks)
                              }
                              for (let bs = ns.exec(ss); bs; bs = ns.exec(ss)) {
                                const Gs = Ps(ss, ws, bs.index) - bs.index;
                                if (bs[0] = bs[0].slice(Gs), bs.index += Gs, cs.push(bs), !ws.global) break;
                                ns.lastIndex = Es(bs)
                              }
                              return cs
                            }(ss, ws, Gs.notAfter) : function(ss, ws, Gs) {
                              const us = new RegExp(ws.source, `${ws.flags.replace(/[gy]/g,"")}g`),
                                ns = [];
                              for (let cs = us.exec(ss); cs; cs = us.exec(ss))
                                if (!Gs || Gs(cs)) {
                                  if (ns.push(cs), !ws.global) break;
                                  "" === cs[0] && (us.lastIndex = Ps(ss, ws, us.lastIndex))
                                } else us.lastIndex = Ps(ss, ws, cs.index);
                              return ns
                            }(ss, ws, Gs)
                          }

                          function Zs(ss, ws, Gs, us) {
                            let ns = "",
                              cs = 0;
                            for (const Es of os(ss, ws, Gs)) ns += ss.slice(cs, Es.index) + us(Es), cs = Es.index + Es[0].length;
                            return ns + ss.slice(cs)
                          }

                          function Us(ss, ws, Gs) {
                            const us = [];
                            let ns = 0;
                            for (const cs of os(ss, ws, Gs)) us.push(ss.slice(ns, cs.index)), ns = cs.index + cs[0].length;
                            return [...us, ss.slice(ns)]
                          }

                          function Ps(ss, ws, Gs) {
                            var us;
                            return Gs + (ws.unicode && (null !== (us = ss.codePointAt(Gs)) && void 0 !== us ? us : 0) > 65535 ? 2 : 1)
                          }
                        }, 7128: (ss, ws, Gs) => {
                          Gs.d(ws, {
                            b: () => ns,
                            e: () => us,
                            f: () => cs,
                            j: () => bs,
                            m: () => Es
                          });
                          const us = ["sine", "triangle", "square", "sawtooth"],
                            ns = 55,
                            cs = {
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

                          function Es(ss) {
                            return "string" !== typeof ss ? ss : Object.hasOwn(cs, ss) ? cs[ss] : null
                          }

                          function Ks(ss, ws, Gs) {
                            return Math.min(Gs, Math.max(ws, ss))
                          }

                          function bs(ss) {
                            const ws = Ks(ss.durationMs, 10, 500),
                              Gs = Ks(ss.attackMs, 0, ws),
                              {
                                intonation: ns
                              } = ss;
                            return {
                              waveform: us.includes(ss.waveform) ? ss.waveform : "sine",
                              pitchHz: Ks(ss.pitchHz, 20, 4e3),
                              glideSemitones: Ks(ss.glideSemitones, -24, 24),
                              durationMs: ws,
                              attackMs: Gs,
                              releaseMs: Ks(ss.releaseMs, 0, ws - Gs),
                              lowpassHz: null === ss.lowpassHz ? null : Ks(ss.lowpassHz, 20, 2e4),
                              volume: Ks(ss.volume, 0, 2),
                              intonation: {
                                variationSemitones: Ks(ns.variationSemitones, 0, 6),
                                declineSemitones: Ks(ns.declineSemitones, 0, 12),
                                questionRiseSemitones: Ks(ns.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: Ks(ns.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: Ks(ss.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const ss in modules) Object.freeze(modules[ss]);